"use client";

import { QuizState } from "@/components/QuestionCard";

interface ProgressBarProps {
  state: QuizState;
}

export default function ProgressBar({ state }: ProgressBarProps) {
  const total = state.data.questions.length;
  const answeredCount = state.selectedAnswers.filter(Boolean).length;
  const answeredPercent = total ? Math.round((answeredCount / total) * 100) : 0;
  const currentPosPercent = total ? Math.round(((state.index + 1) / total) * 100) : 0;

  return (
    <div className="glass-card mb-4 p-4">
      <div className="flex justify-between items-center mb-2 text-xs sm:text-sm text-slate-300">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-slate-200">
            Question {state.index + 1} of {total}
          </span>
          <span className="text-slate-400">
            • {answeredCount} of {total} answered
          </span>
        </div>
        <span className="font-bold text-purple-300">{answeredPercent}% Answered</span>
      </div>

      <div className="relative w-full h-2.5 rounded-full bg-slate-900/80 border border-white/10 overflow-hidden">
        {/* Background active track */}
        <div
          className="h-full bg-slate-700/50 absolute left-0 top-0 transition-all duration-300"
          style={{ width: `${currentPosPercent}%` }}
        />
        {/* Answered progress track */}
        <div
          className="h-full bg-gradient-to-r from-purple-500 via-indigo-500 to-cyan-400 relative transition-all duration-300 ease-out shadow-[0_0_12px_rgba(168,85,247,0.5)]"
          style={{ width: `${answeredPercent}%` }}
        >
          <span className="absolute top-1/2 right-0 w-2.5 h-2.5 -translate-y-1/2 rounded-full bg-white shadow-[0_0_8px_#ffffff]" />
        </div>
      </div>
    </div>
  );
}
