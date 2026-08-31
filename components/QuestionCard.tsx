"use client";

import { useState } from "react";

export interface QuestionData {
  id?: string;
  question: string;
  options: string[];
  answer: string;
  explanation?: string;
}

export interface QuizData {
  title: string;
  topic: string;
  description: string;
  difficulty: string;
  questions: QuestionData[];
}

export interface QuizState {
  data: QuizData;
  index: number;
  selectedAnswers: (string | null)[];
  submitted: boolean;
  score: number;
  timerLimitSeconds: number; // 0 = stopwatch / untimed, >0 = countdown
  timeSpent: number; // elapsed seconds
  timedOut?: boolean; // whether quiz was auto-submitted
}

interface QuestionCardProps {
  state: QuizState;
  onSelect: (value: string) => void;
  onPrev: () => void;
  onNext: () => void;
  onSubmit: () => void;
  onJumpToIndex: (index: number) => void;
  onRetake: () => void;
  onNewQuiz: () => void;
}

const OPTION_LETTERS = ["A", "B", "C", "D", "E", "F"];

export default function QuestionCard({
  state,
  onSelect,
  onPrev,
  onNext,
  onSubmit,
  onJumpToIndex,
  onRetake,
  onNewQuiz,
}: QuestionCardProps) {
  const total = state.data.questions.length;
  const q = state.data.questions[state.index];
  const selected = state.selectedAnswers[state.index];
  const isLast = state.index === total - 1;
  const isCorrect = selected === q.answer;

  const answeredCount = state.selectedAnswers.filter(Boolean).length;
  const allAnswered = answeredCount === total;

  return (
    <div className="space-y-4">
      {/* Question Number Pills Navigation */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 py-0.5">
        {state.data.questions.map((_, i) => {
          const isCurrent = i === state.index;
          const hasAnswer = Boolean(state.selectedAnswers[i]);
          const isQCorrect = state.submitted && state.selectedAnswers[i] === state.data.questions[i].answer;

          let badgeColor = "bg-slate-800/80 text-slate-400 border-white/10";
          if (state.submitted) {
            badgeColor = isQCorrect
              ? "bg-green-600/30 border-green-500 text-green-300 shadow-[0_0_8px_rgba(74,222,128,0.4)]"
              : "bg-red-600/30 border-red-500 text-red-300 shadow-[0_0_8px_rgba(248,113,113,0.4)]";
          } else if (isCurrent) {
            badgeColor = "bg-purple-600 border-purple-400 text-white shadow-[0_0_12px_rgba(168,85,247,0.5)]";
          } else if (hasAnswer) {
            badgeColor = "bg-blue-600/30 border-blue-400 text-blue-200";
          }

          return (
            <button
              key={i}
              type="button"
              onClick={() => onJumpToIndex(i)}
              className={`w-8 h-8 rounded-lg text-xs font-bold border transition-all flex items-center justify-center flex-shrink-0 ${badgeColor} ${
                isCurrent ? "scale-105" : "hover:brightness-125"
              }`}
              title={`Jump to Question ${i + 1}`}
            >
              {i + 1}
            </button>
          );
        })}
      </div>

      {/* Main Question Box */}
      <div className="glass-card relative overflow-hidden">
        <div className="flex justify-between items-start gap-4 mb-3">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-md bg-purple-900/50 border border-purple-400/30 text-purple-300 text-xs font-bold">
              Question {state.index + 1} of {total}
            </span>
            {state.submitted && (
              <span
                className={`px-2 py-0.5 rounded-md text-xs font-bold border ${
                  isCorrect
                    ? "bg-green-500/20 text-green-300 border-green-500/40"
                    : "bg-red-500/20 text-red-300 border-red-500/40"
                }`}
              >
                {isCorrect ? "✓ Correct (+1)" : "✗ Incorrect"}
              </span>
            )}
          </div>
        </div>

        <h3 className="text-lg sm:text-xl font-bold text-slate-100 mb-4 leading-relaxed">
          {q.question}
        </h3>

        {/* Options List */}
        <div className="grid gap-2.5">
          {q.options.map((opt, optIdx) => {
            const isOptionSelected = selected === opt;
            const isOptionCorrect = opt === q.answer;
            const letter = OPTION_LETTERS[optIdx] || String(optIdx + 1);

            let optionStyle = "border-white/15 bg-slate-900/45 hover:bg-slate-800/60 hover:border-purple-400/40 text-slate-200";

            if (state.submitted) {
              if (isOptionCorrect) {
                optionStyle = "border-green-500/80 bg-green-950/40 text-green-200 shadow-[0_0_15px_rgba(74,222,128,0.25)]";
              } else if (isOptionSelected && !isOptionCorrect) {
                optionStyle = "border-red-500/80 bg-red-950/40 text-red-200 shadow-[0_0_15px_rgba(248,113,113,0.25)]";
              } else {
                optionStyle = "border-white/10 bg-slate-900/20 text-slate-400 opacity-60";
              }
            } else if (isOptionSelected) {
              optionStyle = "border-purple-400 bg-purple-950/40 text-purple-100 shadow-[0_0_18px_rgba(168,85,247,0.3)] ring-1 ring-purple-400";
            }

            return (
              <button
                key={opt}
                type="button"
                onClick={() => onSelect(opt)}
                disabled={state.submitted}
                className={`w-full text-left flex items-center gap-3 p-3.5 rounded-xl border transition-all duration-200 cursor-pointer ${optionStyle} ${
                  state.submitted ? "cursor-default" : ""
                }`}
              >
                <span
                  className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold flex-shrink-0 transition-colors ${
                    state.submitted && isOptionCorrect
                      ? "bg-green-500 text-slate-950"
                      : state.submitted && isOptionSelected && !isOptionCorrect
                      ? "bg-red-500 text-white"
                      : isOptionSelected
                      ? "bg-purple-500 text-white"
                      : "bg-slate-800 text-slate-400 border border-white/10"
                  }`}
                >
                  {state.submitted && isOptionCorrect
                    ? "✓"
                    : state.submitted && isOptionSelected && !isOptionCorrect
                    ? "✗"
                    : letter}
                </span>
                <span className="text-sm sm:text-base leading-snug flex-1">{opt}</span>
              </button>
            );
          })}
        </div>

        {/* Explanation Card when submitted */}
        {state.submitted && (
          <div className="mt-4 p-4 rounded-xl bg-purple-950/30 border border-purple-400/30 text-sm text-slate-200">
            <div className="flex items-center gap-2 font-bold text-purple-300 mb-1">
              <span>💡 Explanation:</span>
            </div>
            <p className="text-slate-300 leading-relaxed text-xs sm:text-sm">
              {q.explanation || `The correct answer is "${q.answer}".`}
            </p>
          </div>
        )}

        {/* Action / Navigation Buttons */}
        <div className="mt-5 pt-4 border-t border-white/10 flex flex-wrap gap-2.5 items-center justify-between">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={onPrev}
              disabled={state.index === 0}
              className="px-4 py-2.5 rounded-xl text-sm font-semibold bg-slate-800/80 border border-white/15 text-slate-300 hover:bg-slate-700 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-all"
            >
              ← Previous
            </button>
            <button
              type="button"
              onClick={onNext}
              disabled={isLast}
              className="px-4 py-2.5 rounded-xl text-sm font-semibold bg-slate-800/80 border border-white/15 text-slate-300 hover:bg-slate-700 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-all"
            >
              Next →
            </button>
          </div>

          <div className="flex gap-2 flex-1 justify-end">
            {state.submitted ? (
              <>
                <button
                  type="button"
                  onClick={onRetake}
                  className="px-4 py-2.5 rounded-xl text-sm font-semibold bg-slate-800 border border-purple-500/40 text-purple-200 hover:bg-purple-900/40 transition-all"
                >
                  🔄 Retake Quiz
                </button>
                <button
                  type="button"
                  onClick={onNewQuiz}
                  className="px-4 py-2.5 rounded-xl text-sm font-bold bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-[0_0_16px_rgba(168,85,247,0.4)] hover:brightness-110 transition-all"
                >
                  ✨ New Quiz
                </button>
              </>
            ) : isLast ? (
              <button
                type="button"
                onClick={onSubmit}
                className={`px-6 py-2.5 rounded-xl text-sm font-bold shadow-[0_0_20px_rgba(74,222,128,0.4)] transition-all ${
                  allAnswered
                    ? "bg-gradient-to-r from-green-500 to-emerald-600 text-white hover:brightness-110"
                    : "bg-gradient-to-r from-purple-500 to-blue-500 text-white hover:brightness-110"
                }`}
              >
                {allAnswered ? "Submit & View Results" : `Submit Quiz (${answeredCount}/${total})`}
              </button>
            ) : (
              <button
                type="button"
                onClick={onNext}
                className="px-5 py-2.5 rounded-xl text-sm font-bold bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-[0_0_16px_rgba(168,85,247,0.4)] hover:brightness-110 transition-all"
              >
                Next Question →
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
