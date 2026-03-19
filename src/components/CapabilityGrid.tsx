"use client";

import { motion } from "framer-motion";
import { Code2, Search, Zap, Layers } from "lucide-react";

const capabilities = [
  {
    title: "Autonomous Implementation",
    description: "Build entire features from scratch. Gemini CLI handles planning, coding, and verification.",
    icon: <Code2 className="w-8 h-8 text-indigo-500" />,
  },
  {
    title: "Codebase Analysis",
    description: "Map complex dependencies and architectural patterns in seconds with high-signal insights.",
    icon: <Search className="w-8 h-8 text-indigo-500" />,
  },
  {
    title: "Surgical Refactoring",
    description: "Precise, context-aware code modifications that respect your project's existing style and standards.",
    icon: <Zap className="w-8 h-8 text-indigo-500" />,
  },
  {
    title: "Multi-Step Planning",
    description: "Strategic execution of complex tasks through autonomous orchestration and sub-agent delegation.",
    icon: <Layers className="w-8 h-8 text-indigo-500" />,
  },
];

export default function CapabilityGrid() {
  return (
    <section className="py-24 px-6 relative z-10 bg-black/50 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent"
          >
            Built for the modern engineer.
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 text-lg max-w-2xl mx-auto"
          >
            Experience the next generation of developer productivity with Gemini CLI's core capabilities.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {capabilities.map((cap, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-indigo-500/50 transition-colors group"
            >
              <div className="mb-6 p-3 rounded-lg bg-indigo-500/10 w-fit group-hover:scale-110 transition-transform">
                {cap.icon}
              </div>
              <h3 className="text-xl font-semibold mb-3 text-white">{cap.title}</h3>
              <p className="text-gray-400 leading-relaxed">{cap.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
