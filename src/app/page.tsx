import Hero3D from "@/components/Hero3D";
import CapabilityGrid from "@/components/CapabilityGrid";
import MockTerminal from "@/components/MockTerminal";
import { Terminal } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white selection:bg-indigo-500/30 overflow-x-hidden">
      {/* Background Decor */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
      </div>

      {/* Hero Section */}
      <div className="relative h-screen flex flex-col items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Hero3D />
        </div>
        
        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto pointer-events-none">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-400 text-sm font-medium mb-8 backdrop-blur-md animate-fade-in pointer-events-auto">
            <Terminal className="w-4 h-4" />
            <span>Introducing Gemini CLI v2.0</span>
          </div>
          
          <h1 className="text-7xl md:text-9xl font-black tracking-tighter mb-8 bg-gradient-to-b from-white via-white to-gray-500 bg-clip-text text-transparent drop-shadow-2xl">
            Code at the <br /> <span className="text-indigo-500">quantum</span> speed.
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto mb-12 font-light leading-relaxed">
            The autonomous AI agent that builds, refactors, and manages your entire codebase directly from your terminal.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pointer-events-auto">
            <button className="px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-full font-bold transition-all transform hover:scale-105 shadow-[0_0_20px_rgba(79,70,229,0.4)] cursor-pointer">
              Get Started Free
            </button>
            <button className="px-8 py-4 bg-white/5 hover:bg-white/10 text-white rounded-full font-bold border border-white/10 transition-all backdrop-blur-sm cursor-pointer">
              View Documentation
            </button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 animate-bounce">
            <div className="w-6 h-10 rounded-full border-2 border-white/20 flex justify-center p-2">
                <div className="w-1 h-2 bg-white/40 rounded-full" />
            </div>
        </div>
      </div>

      {/* Terminal Preview Section */}
      <section className="py-32 px-6 relative z-10 border-y border-white/5 bg-black/40 backdrop-blur-xl">
        <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Command your codebase.</h2>
            <p className="text-gray-400 text-lg">See how Gemini CLI orchestrates complex engineering tasks in real-time.</p>
        </div>
        <MockTerminal />
      </section>

      {/* Capabilities Section */}
      <CapabilityGrid />

      {/* CTA Section */}
      <section className="py-32 px-6 text-center relative z-10">
        <div className="max-w-4xl mx-auto p-12 rounded-3xl bg-gradient-to-b from-indigo-600/20 to-transparent border border-indigo-500/20">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to accelerate?</h2>
          <p className="text-gray-400 text-xl mb-10">Join thousands of developers building the future with Gemini CLI.</p>
          <button className="px-10 py-5 bg-white text-black hover:bg-gray-200 rounded-full font-black transition-all transform hover:scale-105 cursor-pointer">
            Install Gemini CLI
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 border-t border-white/5 bg-black/80">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="flex items-center gap-3 font-black text-2xl tracking-tighter group cursor-default">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center group-hover:rotate-12 transition-transform shadow-[0_0_15px_rgba(79,70,229,0.5)]">G</div>
            GEMINI CLI
          </div>
          <div className="flex flex-wrap justify-center gap-8 text-gray-400 text-sm">
            <a href="#" className="hover:text-white transition-colors">Twitter</a>
            <a href="#" className="hover:text-white transition-colors">GitHub</a>
            <a href="#" className="hover:text-white transition-colors">Discord</a>
            <a href="#" className="hover:text-white transition-colors">Docs</a>
            <a href="#" className="hover:text-white transition-colors">Status</a>
          </div>
          <p className="text-gray-500 text-sm">© 2026 Gemini Technologies Inc.</p>
        </div>
      </footer>
    </main>
  );
}
