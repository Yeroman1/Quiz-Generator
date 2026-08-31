"use client";

import { useEffect, useState, useRef } from "react";
import { QuizState } from "@/components/QuestionCard";

interface QuizHeaderProps {
  state: QuizState;
  onExit: () => void;
  onTimeout: () => void;
  onTimeUpdate: (secondsSpent: number) => void;
}

export default function QuizHeader({
  state,
  onExit,
  onTimeout,
  onTimeUpdate,
}: QuizHeaderProps) {
  const total = state.data.questions.length;
  const isCountdown = state.timerLimitSeconds > 0;

  const [timeRemaining, setTimeRemaining] = useState<number>(
    isCountdown ? state.timerLimitSeconds : 0
  );
  const [secondsSpent, setSecondsSpent] = useState<number>(state.timeSpent || 0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Sync timer on state change or retake
  useEffect(() => {
    if (isCountdown) {
      setTimeRemaining(state.timerLimitSeconds);
    }
    setSecondsSpent(0);
  }, [state.timerLimitSeconds, state.submitted]);

  useEffect(() => {
    if (state.submitted) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    timerRef.current = setInterval(() => {
      setSecondsSpent((prevSpent) => {
        const nextSpent = prevSpent + 1;
        onTimeUpdate(nextSpent);
        return nextSpent;
      });

      if (isCountdown) {
        setTimeRemaining((prevRemaining) => {
          if (prevRemaining <= 1) {
            if (timerRef.current) clearInterval(timerRef.current);
            onTimeout();
            return 0;
          }
          return prevRemaining - 1;
        });
      }
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [state.submitted, isCountdown, onTimeout, onTimeUpdate]);

  const formatTime = (totalSec: number) => {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const diffColors: Record<string, string> = {
    easy: "border-green-400/40 bg-green-950/40 text-green-300",
    medium: "border-blue-400/40 bg-blue-950/40 text-blue-300",
    hard: "border-red-400/40 bg-red-950/40 text-red-300",
  };

  const diffClass = diffColors[state.data.difficulty.toLowerCase()] || diffColors.medium;

  // Timer color states
  let timerBadgeClass = "border-cyan-400/30 bg-cyan-950/40 text-cyan-300";
  if (isCountdown && !state.submitted) {
    if (timeRemaining <= 10) {
      timerBadgeClass =
        "border-red-500 bg-red-950/80 text-red-300 animate-pulse shadow-[0_0_15px_rgba(239,68,68,0.6)]";
    } else if (timeRemaining <= 30) {
      timerBadgeClass = "border-amber-400/60 bg-amber-950/50 text-amber-300 shadow-[0_0_10px_rgba(251,191,36,0.3)]";
    }
  }

  return (
    <div className="glass-card mb-4 p-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
        <div>
          <h2 className="text-xl sm:text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-purple-300 to-cyan-300">
            {state.data.title}
          </h2>
          {state.data.description && (
            <p className="text-xs sm:text-sm text-slate-300 mt-1 leading-relaxed">
              {state.data.description}
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={onExit}
          className="self-start sm:self-center px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-800/80 border border-white/15 text-slate-300 hover:text-white hover:border-red-400/50 hover:bg-red-950/30 transition-all flex items-center gap-1"
        >
          <span>✕</span>
          <span>{state.submitted ? "Close" : "Exit Quiz"}</span>
        </button>
      </div>

      <div className="flex items-center gap-2 flex-wrap pt-2 border-t border-white/10 text-xs">
        <span className={`px-2.5 py-1 rounded-lg border font-bold uppercase ${diffClass}`}>
          🎯 {state.data.difficulty}
        </span>
        <span className="px-2.5 py-1 rounded-lg border border-purple-400/30 bg-purple-950/40 text-purple-200 font-semibold">
          🏷️ {state.data.topic}
        </span>
        <span className="px-2.5 py-1 rounded-lg border border-white/15 bg-slate-800/60 text-slate-300 font-semibold">
          🔢 {total} Questions
        </span>

        <span
          className={`px-3 py-1 rounded-lg border font-bold flex items-center gap-1.5 ml-auto transition-all ${timerBadgeClass}`}
        >
          {isCountdown ? (
            <>
              <span>⏳</span>
              <span>{formatTime(timeRemaining)} remaining</span>
            </>
          ) : (
            <>
              <span>⏱️</span>
              <span>{formatTime(secondsSpent)}</span>
            </>
          )}
        </span>
      </div>
    </div>
  );
}
