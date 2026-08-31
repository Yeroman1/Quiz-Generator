"use client";

import { useState } from "react";
import { QuizState } from "@/components/QuestionCard";

interface ScoreboardProps {
  state: QuizState;
  onRetake: () => void;
  onNewQuiz: () => void;
}

export default function Scoreboard({ state, onRetake, onNewQuiz }: ScoreboardProps) {
  const [copied, setCopied] = useState(false);
  const total = state.data.questions.length;
  const correct = state.score;
  const wrong = total - correct;
  const pct = total ? Math.round((correct / total) * 100) : 0;

  const formatSeconds = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const remainingSecs = sec % 60;
    if (mins === 0) return `${remainingSecs}s`;
    return `${mins}m ${remainingSecs.toString().padStart(2, "0")}s`;
  };

  const avgPerQuestion = total ? (state.timeSpent / total).toFixed(1) : "0";

  let grade = "C";
  let gradeColor = "from-amber-400 to-orange-500 text-amber-300";
  let feedbackMessage = "Good attempt! Review the answers below to master this topic.";

  if (pct === 100) {
    grade = "A+";
    gradeColor = "from-emerald-400 to-green-500 text-emerald-300";
    feedbackMessage = "🌟 Flawless Mastery! You answered every question correctly.";
  } else if (pct >= 80) {
    grade = "A";
    gradeColor = "from-green-400 to-emerald-500 text-green-300";
    feedbackMessage = "🎉 Outstanding Performance! You have a solid grasp of this topic.";
  } else if (pct >= 60) {
    grade = "B";
    gradeColor = "from-blue-400 to-cyan-500 text-blue-300";
    feedbackMessage = "👍 Solid effort! With a little more review, you'll reach 100%.";
  } else if (pct < 40) {
    grade = "Needs Review";
    gradeColor = "from-red-400 to-pink-500 text-red-300";
    feedbackMessage = "Keep practicing! Review the detailed explanations below to improve.";
  }

  const handleCopySummary = async () => {
    const timeInfo = state.timerLimitSeconds > 0
      ? `⏱️ Time: ${formatSeconds(state.timeSpent)} (Limit: ${formatSeconds(state.timerLimitSeconds)})`
      : `⏱️ Time: ${formatSeconds(state.timeSpent)}`;
    const summary = `🏆 Quiz Results: ${state.data.title}\n📊 Score: ${correct}/${total} (${pct}%)\n🎯 Difficulty: ${state.data.difficulty}\n${timeInfo}\n⚡ Generated with AI Quiz Generator`;
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      alert("Score summary copied!");
    }
  };

  const handleExportJSON = () => {
    const jsonString = `data:text/json;charset=utf-8,${encodeURIComponent(
      JSON.stringify(
        {
          quiz: state.data,
          result: {
            score: correct,
            total,
            percentage: pct,
            timeSpentSeconds: state.timeSpent,
            timerLimitSeconds: state.timerLimitSeconds,
            timedOut: Boolean(state.timedOut),
            date: new Date().toISOString(),
          },
        },
        null,
        2
      )
    )}`;
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", jsonString);
    downloadAnchor.setAttribute(
      "download",
      `${state.data.topic.toLowerCase().replace(/\s+/g, "_")}_quiz_results.json`
    );
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="glass-card mb-4 border border-purple-400/30 p-6 relative overflow-hidden space-y-4">
      {/* Timed Out Warning Alert if auto-submitted */}
      {state.timedOut && (
        <div className="p-3.5 rounded-xl bg-red-950/70 border border-red-500/50 flex items-center gap-3 text-red-200 text-xs sm:text-sm animate-fadeIn">
          <span className="text-xl">⏰</span>
          <div>
            <p className="font-bold">Time Expired!</p>
            <p className="text-slate-300">
              The custom time limit ran out. Your quiz was automatically submitted with your completed answers.
            </p>
          </div>
        </div>
      )}

      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-2xl">🏆</span>
            <h2 className="text-xl sm:text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-purple-300 via-pink-300 to-blue-400">
              Quiz Completed!
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-300">{feedbackMessage}</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-right">
            <div className="text-3xl font-black bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-cyan-400">
              {pct}%
            </div>
            <div className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold">
              Final Score
            </div>
          </div>
          <div
            className={`px-3 py-1.5 rounded-xl border border-white/20 bg-gradient-to-br ${gradeColor} bg-clip-border font-black text-lg`}
          >
            {grade}
          </div>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <div className="p-3 rounded-xl bg-slate-900/60 border border-green-500/30 text-center">
          <div className="text-[11px] text-slate-400 font-semibold">Correct</div>
          <div className="mt-0.5 text-xl font-black text-green-400">{correct}</div>
        </div>
        <div className="p-3 rounded-xl bg-slate-900/60 border border-red-500/30 text-center">
          <div className="text-[11px] text-slate-400 font-semibold">Incorrect</div>
          <div className="mt-0.5 text-xl font-black text-red-400">{wrong}</div>
        </div>
        <div className="p-3 rounded-xl bg-slate-900/60 border border-blue-500/30 text-center">
          <div className="text-[11px] text-slate-400 font-semibold">Time Spent</div>
          <div className="mt-0.5 text-lg font-black text-cyan-300">
            {formatSeconds(state.timeSpent)}
          </div>
        </div>
        <div className="p-3 rounded-xl bg-slate-900/60 border border-purple-500/30 text-center">
          <div className="text-[11px] text-slate-400 font-semibold">Avg / Question</div>
          <div className="mt-0.5 text-lg font-black text-purple-300">{avgPerQuestion}s</div>
        </div>
      </div>

      {/* Progress Line */}
      <div className="relative w-full h-2.5 rounded-full bg-slate-900/80 border border-white/10 overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 transition-all duration-700 ease-out"
          style={{ width: `${pct}%` }}
        />
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={handleCopySummary}
            className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-800/80 border border-white/15 text-slate-300 hover:text-white hover:bg-slate-700 transition-all flex items-center gap-1.5"
          >
            <span>{copied ? "✓ Copied!" : "📋 Copy Score"}</span>
          </button>
          <button
            type="button"
            onClick={handleExportJSON}
            className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-800/80 border border-white/15 text-slate-300 hover:text-white hover:bg-slate-700 transition-all flex items-center gap-1.5"
          >
            <span>💾 Export JSON</span>
          </button>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={onRetake}
            className="px-4 py-2.5 rounded-xl text-sm font-semibold bg-slate-800/90 border border-purple-400/40 text-purple-200 hover:bg-purple-900/40 transition-all flex items-center gap-1.5"
          >
            <span>🔄 Retake</span>
          </button>
          <button
            type="button"
            onClick={onNewQuiz}
            className="px-5 py-2.5 rounded-xl text-sm font-bold bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-[0_0_18px_rgba(168,85,247,0.4)] hover:brightness-110 transition-all flex items-center gap-1.5"
          >
            <span>✨ Create New Quiz</span>
          </button>
        </div>
      </div>
    </div>
  );
}
