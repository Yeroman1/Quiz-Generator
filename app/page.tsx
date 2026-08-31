"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import QuizForm, { QuizFormData } from "@/components/QuizForm";
import LoadingCard from "@/components/LoadingCard";
import ProgressBar from "@/components/ProgressBar";
import QuizHeader from "@/components/QuizHeader";
import QuestionCard, { QuizData, QuizState } from "@/components/QuestionCard";
import Scoreboard from "@/components/Scoreboard";
import SettingsModal, { AISettings } from "@/components/SettingsModal";
import QuizHistoryModal, { PastQuizRecord } from "@/components/QuizHistoryModal";

export default function Home() {
  const [state, setState] = useState<QuizState | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);

  // Settings State persisted in localStorage
  const [settings, setSettings] = useState<AISettings>({
    apiKey: "",
    baseURL: "",
    model: "openai/gpt-4o-mini",
    demoMode: false,
  });

  // History State persisted in localStorage
  const [history, setHistory] = useState<PastQuizRecord[]>([]);

  const questionCardRef = useRef<HTMLDivElement>(null);

  // Load local preferences on mount
  useEffect(() => {
    try {
      const savedSettings = localStorage.getItem("ai_quiz_settings");
      if (savedSettings) {
        setSettings(JSON.parse(savedSettings));
      }
      const savedHistory = localStorage.getItem("ai_quiz_history");
      if (savedHistory) {
        setHistory(JSON.parse(savedHistory));
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const handleSaveSettings = (newSettings: AISettings) => {
    setSettings(newSettings);
    try {
      localStorage.setItem("ai_quiz_settings", JSON.stringify(newSettings));
    } catch {
      // Ignore storage errors
    }
  };

  const handleClearHistory = () => {
    setHistory([]);
    try {
      localStorage.removeItem("ai_quiz_history");
    } catch {
      // Ignore storage errors
    }
  };

  const handleGenerate = async (formData: QuizFormData) => {
    setLoading(true);
    setError(null);
    setState(null);

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic: formData.topic,
          count: formData.count,
          description: formData.description,
          difficulty: formData.difficulty,
          apiKey: settings.apiKey,
          baseURL: settings.baseURL,
          model: settings.model,
          demoMode: settings.demoMode,
        }),
      });

      const result = await res.json();
      if (!res.ok) {
        setError(result.error || "Failed to generate quiz.");
        return;
      }
      startQuizFlow(result, formData.timerSeconds);
    } catch {
      setError("Network connection issue. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const startQuizFlow = (data: QuizData, timerSeconds: number) => {
    if (!data || !Array.isArray(data.questions) || data.questions.length === 0) {
      setError("Invalid quiz data received. Please try another topic.");
      return;
    }
    const newState: QuizState = {
      data,
      index: 0,
      selectedAnswers: Array(data.questions.length).fill(null),
      submitted: false,
      score: 0,
      timerLimitSeconds: timerSeconds,
      timeSpent: 0,
      timedOut: false,
    };
    setState(newState);
  };

  useEffect(() => {
    if (questionCardRef.current && state) {
      questionCardRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [state?.index, state?.submitted]);

  const handleSelect = (value: string) => {
    if (!state || state.submitted) return;
    setState((prev) => {
      if (!prev) return prev;
      const newAnswers = [...prev.selectedAnswers];
      newAnswers[prev.index] = value;
      return { ...prev, selectedAnswers: newAnswers };
    });
  };

  const handlePrev = () => {
    setState((prev) => (prev && prev.index > 0 ? { ...prev, index: prev.index - 1 } : prev));
  };

  const handleNext = () => {
    setState((prev) => {
      if (!prev || prev.index >= prev.data.questions.length - 1) return prev;
      return { ...prev, index: prev.index + 1 };
    });
  };

  const handleJumpToIndex = (index: number) => {
    setState((prev) => {
      if (!prev || index < 0 || index >= prev.data.questions.length) return prev;
      return { ...prev, index };
    });
  };

  const handleTimeUpdate = useCallback((spentSeconds: number) => {
    setState((prev) => {
      if (!prev || prev.submitted) return prev;
      return { ...prev, timeSpent: spentSeconds };
    });
  }, []);

  const handleSubmit = useCallback(
    (isTimedOut = false) => {
      setState((prev) => {
        if (!prev) return prev;
        const score = prev.data.questions.reduce(
          (acc, question, i) => acc + (prev.selectedAnswers[i] === question.answer ? 1 : 0),
          0
        );
        const finalState: QuizState = {
          ...prev,
          score,
          submitted: true,
          index: 0,
          timedOut: isTimedOut,
        };

        // Save attempt to history
        try {
          const total = prev.data.questions.length;
          const newRecord: PastQuizRecord = {
            id: `quiz-${Date.now()}`,
            title: prev.data.title,
            topic: prev.data.topic,
            difficulty: prev.data.difficulty,
            date: new Date().toISOString(),
            score,
            total,
            percentage: total ? Math.round((score / total) * 100) : 0,
          };
          const updatedHistory = [newRecord, ...history].slice(0, 50);
          setHistory(updatedHistory);
          localStorage.setItem("ai_quiz_history", JSON.stringify(updatedHistory));
        } catch {
          // Ignore storage errors
        }

        return finalState;
      });
    },
    [history]
  );

  const handleTimeout = useCallback(() => {
    handleSubmit(true);
  }, [handleSubmit]);

  const handleRetake = () => {
    if (!state) return;
    setState((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        index: 0,
        selectedAnswers: Array(prev.data.questions.length).fill(null),
        submitted: false,
        score: 0,
        timeSpent: 0,
        timedOut: false,
      };
    });
  };

  const handleNewQuiz = () => {
    setState(null);
    setError(null);
  };

  return (
    <main className="w-full max-w-3xl mx-auto px-4 py-8 relative z-10 animate-fadeIn">
      {/* Header Title Banner */}
      <div className="text-center mb-6">
        <div className="inline-flex items-center justify-center gap-2 px-3 py-1 rounded-full bg-purple-900/40 border border-purple-500/30 text-purple-300 text-xs font-semibold mb-3 shadow-[0_0_15px_rgba(168,85,247,0.3)]">
          <span>⚡ Next-Gen Assessment Platform</span>
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-300 to-cyan-400 tracking-tight">
          AI Quiz Generator
        </h1>
        <p className="text-slate-400 text-sm sm:text-base mt-2 max-w-lg mx-auto">
          Generate instant, tailored multiple-choice quizzes with custom timers, in-depth explanations, and interactive scorecards.
        </p>
      </div>

      {/* Main App Container */}
      <div className="glass-container">
        {!state && (
          <QuizForm
            onSubmit={handleGenerate}
            loading={loading}
            onOpenSettings={() => setIsSettingsOpen(true)}
            onOpenHistory={() => setIsHistoryOpen(true)}
            historyCount={history.length}
            isDemoMode={settings.demoMode || !settings.apiKey}
          />
        )}

        {loading && <LoadingCard />}

        {error && (
          <div className="glass-card border-red-500/40 bg-red-950/40 p-4 my-4 flex items-center justify-between gap-3 text-red-200 text-sm">
            <div className="flex items-center gap-2">
              <span>⚠️</span>
              <span>{error}</span>
            </div>
            <button
              onClick={() => setError(null)}
              className="text-xs px-2 py-1 rounded bg-red-900/60 hover:bg-red-800 text-white"
            >
              Dismiss
            </button>
          </div>
        )}

        {state && (
          <div ref={questionCardRef} className="space-y-4">
            <QuizHeader
              state={state}
              onExit={handleNewQuiz}
              onTimeout={handleTimeout}
              onTimeUpdate={handleTimeUpdate}
            />
            <ProgressBar state={state} />

            {state.submitted && (
              <Scoreboard state={state} onRetake={handleRetake} onNewQuiz={handleNewQuiz} />
            )}

            <QuestionCard
              state={state}
              onSelect={handleSelect}
              onPrev={handlePrev}
              onNext={handleNext}
              onSubmit={() => handleSubmit(false)}
              onJumpToIndex={handleJumpToIndex}
              onRetake={handleRetake}
              onNewQuiz={handleNewQuiz}
            />
          </div>
        )}
      </div>

      {/* Settings Modal */}
      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        settings={settings}
        onSave={handleSaveSettings}
      />

      {/* History Modal */}
      <QuizHistoryModal
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        history={history}
        onClearHistory={handleClearHistory}
      />

      {/* Footer */}
      <footer className="mt-8 text-center text-xs text-slate-400 space-y-1">
        <p>
          AI Quiz Generator &copy; {new Date().getFullYear()} • Built with Next.js, React & TailwindCSS
        </p>
        <p>
          Developed by{" "}
          <a
            href="https://github.com/yeroman1"
            target="_blank"
            rel="noopener noreferrer"
            className="text-cyan-400 hover:text-cyan-300 underline"
          >
            Yeroman Diriba
          </a>{" "}
          |{" "}
          <a
            href="mailto:yeritti2017@gmail.com"
            className="text-cyan-400 hover:text-cyan-300 underline"
          >
            yeritti2017@gmail.com
          </a>
        </p>
      </footer>
    </main>
  );
}
