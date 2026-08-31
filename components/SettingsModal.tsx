"use client";

import { useState, useEffect } from "react";

export interface AISettings {
  apiKey: string;
  baseURL: string;
  model: string;
  demoMode: boolean;
}

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: AISettings;
  onSave: (newSettings: AISettings) => void;
}

export default function SettingsModal({ isOpen, onClose, settings, onSave }: SettingsModalProps) {
  const [apiKey, setApiKey] = useState(settings.apiKey);
  const [baseURL, setBaseURL] = useState(settings.baseURL);
  const [model, setModel] = useState(settings.model);
  const [demoMode, setDemoMode] = useState(settings.demoMode);

  useEffect(() => {
    setApiKey(settings.apiKey);
    setBaseURL(settings.baseURL);
    setModel(settings.model);
    setDemoMode(settings.demoMode);
  }, [settings, isOpen]);

  if (!isOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      apiKey: apiKey.trim(),
      baseURL: baseURL.trim(),
      model: model.trim() || "openai/gpt-4o-mini",
      demoMode,
    });
    onClose();
  };

  const handlePreset = (provider: "openrouter" | "openai" | "groq" | "demo") => {
    if (provider === "demo") {
      setDemoMode(true);
      setApiKey("");
      setBaseURL("");
      setModel("demo-procedural");
    } else if (provider === "openrouter") {
      setDemoMode(false);
      setBaseURL("https://openrouter.ai/api/v1");
      setModel("openai/gpt-4o-mini");
    } else if (provider === "openai") {
      setDemoMode(false);
      setBaseURL("https://api.openai.com/v1");
      setModel("gpt-4o-mini");
    } else if (provider === "groq") {
      setDemoMode(false);
      setBaseURL("https://api.groq.com/openai/v1");
      setModel("llama-3.3-70b-versatile");
    }
  };

  return (
    <div className="fixed inset-0 z-[500] flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-lg rounded-2xl bg-slate-900/95 border border-purple-500/30 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.7)] text-slate-200">
        <div className="flex justify-between items-center pb-4 mb-4 border-b border-white/10">
          <h2 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-cyan-400">
            AI Provider & Settings
          </h2>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white text-sm px-2 py-1 rounded-lg transition-colors"
            title="Close"
          >
            Close
          </button>
        </div>

        <div className="mb-4">
          <p className="text-xs text-slate-400 mb-2">Quick Presets:</p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => handlePreset("demo")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                demoMode
                  ? "bg-purple-600/30 border-purple-400 text-purple-200 shadow-[0_0_12px_rgba(168,85,247,0.4)]"
                  : "bg-slate-800 border-white/10 text-slate-300 hover:bg-slate-700"
              }`}
            >
              Demo / Instant Mode (No Key Needed)
            </button>
            <button
              type="button"
              onClick={() => handlePreset("openrouter")}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 border border-white/10 text-slate-300 hover:bg-slate-700 hover:border-cyan-400/50"
            >
              OpenRouter
            </button>
            <button
              type="button"
              onClick={() => handlePreset("openai")}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 border border-white/10 text-slate-300 hover:bg-slate-700 hover:border-green-400/50"
            >
              OpenAI
            </button>
            <button
              type="button"
              onClick={() => handlePreset("groq")}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 border border-white/10 text-slate-300 hover:bg-slate-700 hover:border-amber-400/50"
            >
              Groq
            </button>
          </div>
        </div>

        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="flex items-center gap-2 cursor-pointer mb-2">
              <input
                type="checkbox"
                checked={demoMode}
                onChange={(e) => setDemoMode(e.target.checked)}
                className="w-4 h-4 rounded text-purple-500 bg-slate-800 border-slate-600 focus:ring-purple-400"
              />
              <span className="text-sm font-medium text-purple-300">
                Enable Instant Offline Generator (Zero Latency / Testing)
              </span>
            </label>
          </div>

          {!demoMode && (
            <>
              <div>
                <label className="block text-xs text-slate-300 font-semibold mb-1">
                  API Key (Stored locally in browser):
                </label>
                <input
                  type="password"
                  placeholder="sk-..."
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-800/80 border border-white/15 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-purple-400"
                />
              </div>

              <div>
                <label className="block text-xs text-slate-300 font-semibold mb-1">
                  Base URL (optional):
                </label>
                <input
                  type="text"
                  placeholder="https://openrouter.ai/api/v1"
                  value={baseURL}
                  onChange={(e) => setBaseURL(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-800/80 border border-white/15 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-purple-400"
                />
              </div>

              <div>
                <label className="block text-xs text-slate-300 font-semibold mb-1">
                  Model Identifier:
                </label>
                <input
                  type="text"
                  placeholder="openai/gpt-4o-mini"
                  value={model}
                  onChange={(e) => setModel(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-800/80 border border-white/15 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-purple-400"
                />
              </div>
            </>
          )}

          <div className="flex justify-end gap-3 pt-4 border-t border-white/10">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-sm font-medium bg-slate-800 text-slate-300 hover:bg-slate-700"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl text-sm font-bold bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-[0_0_20px_rgba(168,85,247,0.4)] hover:brightness-110"
            >
              Save Settings
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
