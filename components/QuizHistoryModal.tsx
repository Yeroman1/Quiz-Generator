"use client";

export interface PastQuizRecord {
  id: string;
  title: string;
  topic: string;
  difficulty: string;
  date: string;
  score: number;
  total: number;
  percentage: number;
}

interface QuizHistoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  history: PastQuizRecord[];
  onClearHistory: () => void;
}

export default function QuizHistoryModal({
  isOpen,
  onClose,
  history,
  onClearHistory,
}: QuizHistoryModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[500] flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-xl max-h-[85vh] flex flex-col rounded-2xl bg-slate-900/95 border border-blue-500/30 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.7)] text-slate-200">
        <div className="flex justify-between items-center pb-4 mb-4 border-b border-white/10">
          <div className="flex items-center gap-2">
            <span className="text-xl">📊</span>
            <h2 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">
              Quiz History & Stats
            </h2>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white text-xl p-1 rounded-lg transition-colors"
          >
            ✕
          </button>
        </div>

        <div className="flex-1 overflow-y-auto pr-1 space-y-3">
          {history.length === 0 ? (
            <div className="text-center py-10 text-slate-400">
              <p className="text-3xl mb-2">📝</p>
              <p className="font-medium">No quiz attempts yet.</p>
              <p className="text-xs text-slate-500 mt-1">
                Complete a quiz to see your performance stats recorded here!
              </p>
            </div>
          ) : (
            history.map((item) => (
              <div
                key={item.id}
                className="p-3.5 rounded-xl bg-slate-800/60 border border-white/10 flex items-center justify-between hover:border-blue-400/40 transition-colors"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-slate-100">{item.title}</span>
                    <span className="px-2 py-0.5 rounded-md bg-purple-900/40 text-purple-300 text-[10px] uppercase font-bold border border-purple-500/30">
                      {item.difficulty}
                    </span>
                  </div>
                  <div className="text-xs text-slate-400 mt-1">
                    {new Date(item.date).toLocaleDateString()} at{" "}
                    {new Date(item.date).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                  </div>
                </div>

                <div className="text-right">
                  <div
                    className={`text-lg font-extrabold ${
                      item.percentage >= 80
                        ? "text-green-400"
                        : item.percentage >= 50
                        ? "text-blue-400"
                        : "text-red-400"
                    }`}
                  >
                    {item.score} / {item.total}
                  </div>
                  <div className="text-xs text-slate-400">{item.percentage}% Score</div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="flex justify-between items-center pt-4 mt-4 border-t border-white/10">
          {history.length > 0 ? (
            <button
              onClick={onClearHistory}
              className="text-xs text-red-400 hover:text-red-300 transition-colors"
            >
              Clear History
            </button>
          ) : (
            <div />
          )}
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl text-sm font-semibold bg-slate-800 text-slate-200 hover:bg-slate-700"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
