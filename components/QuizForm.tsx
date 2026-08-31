"use client";

import { useState } from "react";
import DifficultySelector from "@/components/DifficultySelector";

export interface QuizFormData {
  topic: string;
  count: number;
  description: string;
  difficulty: string;
  timerSeconds: number;
}

interface QuizFormProps {
  onSubmit: (data: QuizFormData) => void;
  loading: boolean;
  onOpenSettings: () => void;
  onOpenHistory: () => void;
  historyCount: number;
  isDemoMode: boolean;
}

const TOPIC_PRESETS = [
  { label: "⚡ JavaScript", value: "JavaScript" },
  { label: "🐍 Python", value: "Python" },
  { label: "⚛️ React & Next.js", value: "React & Next.js" },
  { label: "🧠 AI & ML", value: "Artificial Intelligence & Machine Learning" },
  { label: "🌐 Web Security", value: "Cybersecurity & Web Security" },
  { label: "🌌 Astronomy & Physics", value: "Astronomy and Quantum Physics" },
];

const COUNT_PRESETS = [3, 5, 10, 15];

const TIMER_PRESETS = [
  { label: "⏱️ Untimed", value: 0 },
  { label: "⚡ 1 min", value: 60 },
  { label: "⏳ 2 mins", value: 120 },
  { label: "⏱️ 5 mins", value: 300 },
  { label: "🎯 30s/Q", value: -30 }, // dynamic per question
  { label: "⚙️ Custom", value: -1 }, // custom
];

export default function QuizForm({
  onSubmit,
  loading,
  onOpenSettings,
  onOpenHistory,
  historyCount,
  isDemoMode,
}: QuizFormProps) {
  const [topic, setTopic] = useState("");
  const [count, setCount] = useState(5);
  const [description, setDescription] = useState("");
  const [difficulty, setDifficulty] = useState("medium");
  const [timerMode, setTimerMode] = useState<number>(0); // 0 = untimed
  const [customMinutes, setCustomMinutes] = useState(3);
  const [customSeconds, setCustomSeconds] = useState(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    if (!topic.trim()) {
      alert("Please enter or select a quiz topic.");
      return;
    }
    const safeCount = Math.max(1, Number(count) || 5);

    let effectiveTimerSeconds = 0;
    if (timerMode === -1) {
      effectiveTimerSeconds = Math.max(10, customMinutes * 60 + customSeconds);
    } else if (timerMode === -30) {
      effectiveTimerSeconds = safeCount * 30;
    } else {
      effectiveTimerSeconds = timerMode;
    }

    onSubmit({
      topic: topic.trim(),
      count: safeCount,
      description,
      difficulty,
      timerSeconds: effectiveTimerSeconds,
    });
  };

  const handleSelectPreset = (presetTopic: string) => {
    setTopic(presetTopic);
  };

  return (
    <div className="space-y-4">
      {/* Top Action Bar */}
      <div className="flex items-center justify-between gap-2 pb-2">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-400/30 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
            {isDemoMode ? "Instant Demo Mode" : "AI Powered"}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenHistory}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800/80 border border-white/15 text-xs text-slate-300 hover:text-white hover:border-blue-400/50 transition-all"
            title="View Past Quizzes"
          >
            <span>📊</span>
            <span>History ({historyCount})</span>
          </button>
          <button
            type="button"
            onClick={onOpenSettings}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800/80 border border-white/15 text-xs text-slate-300 hover:text-white hover:border-purple-400/50 transition-all"
            title="Configure AI Model & Keys"
          >
            <span>⚙️</span>
            <span>Settings</span>
          </button>
        </div>
      </div>

      {/* Suggested Topics */}
      <div>
        <label className="block text-xs font-semibold text-slate-300 mb-2">
          Quick Topic Suggestions:
        </label>
        <div className="flex flex-wrap gap-2">
          {TOPIC_PRESETS.map((p) => (
            <button
              key={p.value}
              type="button"
              onClick={() => handleSelectPreset(p.value)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-all ${
                topic === p.value
                  ? "bg-purple-600/30 border-purple-400 text-purple-200 shadow-[0_0_12px_rgba(168,85,247,0.3)]"
                  : "bg-slate-900/50 border-white/10 text-slate-300 hover:bg-slate-800/80 hover:border-white/30"
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Topic Input */}
        <div>
          <label htmlFor="topic-input" className="block text-xs font-semibold text-slate-300 mb-1.5">
            Quiz Topic:
          </label>
          <input
            id="topic-input"
            type="text"
            placeholder="e.g. Docker & Kubernetes, Quantum Computing, World War II..."
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            disabled={loading}
            className="w-full px-4 py-3 rounded-xl border border-white/20 bg-slate-900/60 text-slate-100 placeholder-slate-400 text-base outline-none focus:border-purple-400 focus:ring-1 focus:ring-purple-400 disabled:opacity-60 transition-all"
          />
        </div>

        {/* Question Count & Presets */}
        <div>
          <div className="flex justify-between items-center mb-1.5">
            <label className="text-xs font-semibold text-slate-300">
              Number of Questions: <span className="text-purple-300 font-bold">{count}</span>
            </label>
            <div className="flex gap-1.5">
              {COUNT_PRESETS.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCount(c)}
                  disabled={loading}
                  className={`px-2 py-0.5 rounded-md text-xs font-semibold border transition-all ${
                    count === c
                      ? "bg-blue-600/40 border-blue-400 text-blue-200"
                      : "bg-slate-900/40 border-white/10 text-slate-400 hover:text-slate-200"
                  }`}
                >
                  {c} Qs
                </button>
              ))}
            </div>
          </div>
          <input
            type="range"
            min="1"
            max="20"
            step="1"
            value={count}
            onChange={(e) => setCount(Number(e.target.value))}
            disabled={loading}
            className="w-full accent-purple-500 cursor-pointer"
          />
        </div>

        {/* Custom Timer Configuration */}
        <div className="p-3.5 rounded-xl bg-slate-900/50 border border-white/10 space-y-2">
          <div className="flex justify-between items-center">
            <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
              <span>⏳</span>
              <span>Custom Timer & Time Limit:</span>
            </label>
            <span className="text-xs text-purple-300 font-medium">
              {timerMode === 0
                ? "Untimed (Stopwatch)"
                : timerMode === -30
                ? `${count * 30}s (${count} × 30s)`
                : timerMode === -1
                ? `${customMinutes}m ${customSeconds}s`
                : `${timerMode / 60} min${timerMode > 60 ? "s" : ""}`}
            </span>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {TIMER_PRESETS.map((t) => (
              <button
                key={t.label}
                type="button"
                onClick={() => setTimerMode(t.value)}
                disabled={loading}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                  timerMode === t.value
                    ? "bg-purple-600/40 border-purple-400 text-purple-100 shadow-[0_0_10px_rgba(168,85,247,0.3)]"
                    : "bg-slate-800/80 border-white/10 text-slate-300 hover:bg-slate-700 hover:text-white"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* Custom Time Inputs when Custom Mode is selected */}
          {timerMode === -1 && (
            <div className="pt-2 flex items-center gap-3 animate-fadeIn">
              <div className="flex items-center gap-1.5">
                <input
                  type="number"
                  min="0"
                  max="60"
                  value={customMinutes}
                  onChange={(e) => setCustomMinutes(Math.max(0, Number(e.target.value)))}
                  disabled={loading}
                  className="w-16 px-2.5 py-1.5 rounded-lg bg-slate-800 border border-white/20 text-center text-sm text-slate-100 focus:outline-none focus:border-purple-400"
                />
                <span className="text-xs text-slate-400 font-medium">Minutes</span>
              </div>
              <div className="flex items-center gap-1.5">
                <input
                  type="number"
                  min="0"
                  max="59"
                  value={customSeconds}
                  onChange={(e) =>
                    setCustomSeconds(Math.min(59, Math.max(0, Number(e.target.value))))
                  }
                  disabled={loading}
                  className="w-16 px-2.5 py-1.5 rounded-lg bg-slate-800 border border-white/20 text-center text-sm text-slate-100 focus:outline-none focus:border-purple-400"
                />
                <span className="text-xs text-slate-400 font-medium">Seconds</span>
              </div>
            </div>
          )}
        </div>

        {/* Optional Focus / Description */}
        <div>
          <label htmlFor="description-input" className="block text-xs font-semibold text-slate-300 mb-1.5">
            Focus Areas / Specific Context (Optional):
          </label>
          <textarea
            id="description-input"
            placeholder="Optional notes or instructions (e.g. 'Focus strictly on Async/Await and Promises in ES2022')..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            disabled={loading}
            rows={2}
            className="w-full px-3 py-2.5 rounded-xl border border-white/20 bg-slate-900/60 text-slate-100 placeholder-slate-400 text-sm outline-none focus:border-purple-400 focus:ring-1 focus:ring-purple-400 resize-none disabled:opacity-60 transition-all"
          />
        </div>

        {/* Difficulty & Generate Button */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-end pt-1">
          <div>
            <DifficultySelector value={difficulty} onChange={setDifficulty} />
          </div>
          <div>
            <button
              type="submit"
              disabled={loading || !topic.trim()}
              className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-purple-500 via-indigo-500 to-blue-500 text-white font-bold text-base shadow-[0_0_24px_rgba(168,85,247,0.45)] hover:shadow-[0_0_32px_rgba(96,165,250,0.6)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 ease disabled:opacity-45 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                  <span>Generating Quiz...</span>
                </>
              ) : (
                <>
                  <span>✨ Generate Quiz</span>
                </>
              )}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
