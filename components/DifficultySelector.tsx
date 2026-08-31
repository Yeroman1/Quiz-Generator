"use client";

import { useState, useRef, useEffect } from "react";

interface DifficultySelectorProps {
  value: string;
  onChange: (value: string) => void;
}

export default function DifficultySelector({ value, onChange }: DifficultySelectorProps) {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const options = [
    { label: "Easy", value: "easy" },
    { label: "Medium", value: "medium" },
    { label: "Hard", value: "hard" },
  ];

  const selectedLabel = options.find((o) => o.value === value)?.label || "Medium";

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <label htmlFor="difficulty" className="block mb-1.5 text-purple-300 font-semibold">
        Difficulty
      </label>
      <input type="hidden" id="difficulty" value={value} />
      <div className="relative z-[80]">
        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="w-full text-left px-3 py-3 rounded-xl border border-white/24 bg-transparent backdrop-blur-[20px] shadow-[0_10px_26px_rgba(0,0,0,0.25)] text-slate-200 font-medium transition-all duration-200 ease hover:shadow-[0_10px_28px_rgba(96,165,250,0.25)] hover:-translate-y-0.5"
        >
          {selectedLabel}
        </button>
        <div
          className={`absolute top-full left-0 right-0 z-[200] mt-2 p-1 rounded-xl border border-white/18 bg-slate-900/90 backdrop-blur-[20px] shadow-[0_14px_34px_rgba(0,0,0,0.3)] transition-all duration-180 ease ${
            open ? "opacity-100 translate-y-0 pointer-events-auto animate-[menuIn_180ms_ease]" : "opacity-0 -translate-y-2 pointer-events-none"
          }`}
        >
          {options.map((opt) => (
            <button
              key={opt.value}
              type="button"
              className="w-full text-left px-3 py-2.5 rounded-xl text-slate-200 transition-all duration-150 ease hover:text-blue-200 hover:translate-x-0.5"
              onClick={() => {
                onChange(opt.value);
                setOpen(false);
              }}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
