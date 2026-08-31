"use client";

interface LoadingCardProps {
  text?: string;
}

export default function LoadingCard({ text = "Generating your quiz with AI..." }: LoadingCardProps) {
  return (
    <div className="glass-card p-8 text-center space-y-4 my-4 animate-fadeIn">
      <div className="relative w-16 h-16 mx-auto">
        <div className="absolute inset-0 rounded-full border-4 border-purple-500/20 border-t-purple-400 animate-spin"></div>
        <div className="absolute inset-2 rounded-full border-4 border-cyan-500/20 border-b-cyan-400 animate-spin [animation-direction:reverse]"></div>
        <div className="absolute inset-0 flex items-center justify-center text-xl">
          ✨
        </div>
      </div>

      <div>
        <h3 className="text-base sm:text-lg font-bold text-slate-100 mb-1">{text}</h3>
        <p className="text-xs text-slate-400">
          Formulating questions, verifying answers, and generating clear explanations...
        </p>
      </div>

      <div className="flex justify-center gap-1.5 pt-2">
        <span className="w-2.5 h-2.5 rounded-full bg-purple-400 animate-bounce"></span>
        <span className="w-2.5 h-2.5 rounded-full bg-indigo-400 animate-bounce [animation-delay:0.15s]"></span>
        <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-bounce [animation-delay:0.3s]"></span>
      </div>
    </div>
  );
}
