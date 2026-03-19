"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const lines = [
  { text: "gemini-cli implement-feature 'interactive-3d-hero'", type: "input" },
  { text: "⠋ Thinking...", type: "system" },
  { text: "✔ Strategy formulated: Use React Three Fiber with Canvas.", type: "system" },
  { text: "⠋ Implementing Hero3D.tsx...", type: "system" },
  { text: "✔ File created: src/components/Hero3D.tsx", type: "system" },
  { text: "⠋ Running tests...", type: "system" },
  { text: "✔ Verification complete: 3 tests passed.", type: "system" },
  { text: "Feature implemented successfully. 🚀", type: "success" },
];

export default function MockTerminal() {
  const [visibleLines, setVisibleLines] = useState<number>(0);

  useEffect(() => {
    if (visibleLines < lines.length) {
      const timer = setTimeout(() => {
        setVisibleLines((v) => v + 1);
      }, 1200);
      return () => clearTimeout(timer);
    }
  }, [visibleLines]);

  return (
    <div className="w-full max-w-2xl mx-auto mt-12 overflow-hidden rounded-xl border border-white/10 bg-black/80 shadow-2xl backdrop-blur-md relative z-20">
      <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5 bg-white/5">
        <div className="w-3 h-3 rounded-full bg-red-500/50" />
        <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
        <div className="w-3 h-3 rounded-full bg-green-500/50" />
        <span className="ml-2 text-xs font-mono text-gray-500 uppercase tracking-widest">bash — gemini-cli</span>
      </div>
      <div className="p-6 font-mono text-sm md:text-base min-h-[320px]">
        {lines.slice(0, visibleLines).map((line, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className={`mb-2 leading-relaxed ${
              line.type === "input" ? "text-indigo-400" : 
              line.type === "success" ? "text-emerald-400" : 
              "text-slate-300"
            }`}
          >
            {line.type === "input" && <span className="mr-2 text-indigo-600 font-bold">$</span>}
            {line.text}
          </motion.div>
        ))}
        {visibleLines < lines.length && (
          <span className="inline-block w-2 h-4 ml-1 bg-indigo-500 animate-pulse align-middle" />
        )}
      </div>
    </div>
  );
}
