"use client";
import { useState } from "react";

export default function SOPWriter() {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");
  const [title, setTitle] = useState("");

  const handleGenerate = async () => {
    if (!input.trim()) return;
    setLoading(true);
    setResult("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ input }),
      });
      const data = await res.json();
      setResult(data.result || data.error || "No response received.");
      if (data.title) setTitle(data.title);
    } catch {
      setResult("Error generating SOP. Please try again.");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white font-sans">
      {/* Header */}
      <header className="border-b border-white/10">
        <div className="max-w-5xl mx-auto px-6 py-5 flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-violet-600 flex items-center justify-center font-bold text-sm">SOP</div>
          <div>
            <h1 className="font-semibold text-lg leading-tight">AI SOP Writer</h1>
            <p className="text-xs text-gray-400">Standard Operating Procedure Generator</p>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-10 space-y-8">
        {/* Input Section */}
        <section className="space-y-4">
          <label className="block text-sm font-medium text-gray-300">
            Describe your process
          </label>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="e.g., Describe how your team handles customer onboarding — from sign-up to first successful login..."
            className="w-full h-44 bg-white/5 border border-white/10 rounded-xl p-4 text-sm text-white placeholder-gray-500 resize-none focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500"
          />
          <div className="flex items-center justify-between">
            <p className="text-xs text-gray-500">
              Include: process steps, tools used, team roles, decision points, and expected outcomes
            </p>
            <button
              onClick={handleGenerate}
              disabled={loading || !input.trim()}
              className="px-6 py-2.5 bg-violet-600 hover:bg-violet-500 disabled:opacity-40 disabled:cursor-not-allowed rounded-lg text-sm font-medium transition-colors"
            >
              {loading ? "Generating..." : "Generate SOP"}
            </button>
          </div>
        </section>

        {/* Loading */}
        {loading && (
          <div className="flex flex-col items-center gap-3 py-10">
            <div className="w-8 h-8 border-2 border-violet-500 border-t-transparent rounded-full animate-spin" />
            <p className="text-sm text-gray-400">Crafting your SOP with AI...</p>
          </div>
        )}

        {/* Result */}
        {result && !loading && (
          <section className="space-y-4">
            {title && (
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-violet-500" />
                <h2 className="font-semibold text-violet-300">{title}</h2>
              </div>
            )}
            <div className="bg-white/5 border border-white/10 rounded-xl p-6">
              <pre className="text-sm text-gray-300 whitespace-pre-wrap font-mono leading-relaxed">
                {result}
              </pre>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => navigator.clipboard.writeText(result)}
                className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-xs transition-colors"
              >
                Copy to Clipboard
              </button>
              <button
                onClick={handleGenerate}
                className="px-4 py-2 bg-violet-600/20 hover:bg-violet-600/30 border border-violet-500/30 rounded-lg text-xs text-violet-300 transition-colors"
              >
                Regenerate
              </button>
            </div>
          </section>
        )}

        {/* Features */}
        <section className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-4">
          {[
            { label: "Step-by-step structure", icon: "📋" },
            { label: "RACI assignment", icon: "👥" },
            { label: "Decision points", icon: "🔀" },
            { label: "Safety callouts", icon: "⚠️" },
          ].map((f) => (
            <div key={f.label} className="bg-white/5 border border-white/10 rounded-lg p-3 text-center">
              <div className="text-xl mb-1">{f.icon}</div>
              <p className="text-xs text-gray-400">{f.label}</p>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}
