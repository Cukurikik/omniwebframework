import { Terminal, Box, Layers, Cloud } from "lucide-react";

export default function ArchitectureDiagram() {
  return (
    <section id="architecture" className="py-24 border-y border-[#27272a] bg-[#09090b] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="mb-16 text-center">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tight font-cabinet uppercase">THE OMNI <span className="text-[#002FA7]">ARCHITECTURE</span></h2>
          <p className="text-zinc-400 text-lg md:text-xl max-w-2xl mx-auto font-satoshi">A layered approach that prevents coupling while maximizing performance.</p>
        </div>

        <div className="flex justify-center w-full">
          {/* Abstract architecture representation */}
          <div className="w-full max-w-4xl grid gap-4">
            
            {/* Top row */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="col-span-1 flex flex-col items-center justify-center p-6 brutal-box hover:border-[#002FA7] transition-colors group cursor-crosshair">
                <Terminal className="text-white group-hover:text-[#002FA7] mb-2 w-6 h-6 transition-colors"/>
                <span className="font-mono text-xs text-zinc-300 font-bold tracking-widest uppercase">CLI (omni.mjs)</span>
              </div>
              <div className="col-span-1 flex flex-col items-center justify-center p-6 brutal-box hover:border-[#002FA7] transition-colors group cursor-crosshair">
                <Box className="text-white group-hover:text-[#002FA7] mb-2 w-6 h-6 transition-colors"/>
                <span className="font-mono text-xs text-zinc-300 font-bold tracking-widest uppercase">LSP (omnils)</span>
              </div>
              <div className="col-span-1 flex flex-col items-center justify-center p-6 brutal-box hover:border-[#002FA7] transition-colors group cursor-crosshair">
                <Layers className="text-white group-hover:text-[#002FA7] mb-2 w-6 h-6 transition-colors"/>
                <span className="font-mono text-xs text-zinc-300 font-bold tracking-widest uppercase">OMNI-NEXUS</span>
              </div>
              <div className="col-span-1 flex flex-col items-center justify-center p-6 brutal-box hover:border-[#002FA7] transition-colors group cursor-crosshair">
                <Cloud className="text-white group-hover:text-[#002FA7] mb-2 w-6 h-6 transition-colors"/>
                <span className="font-mono text-xs text-zinc-300 font-bold tracking-widest uppercase">OMNI Cloud</span>
              </div>
            </div>

            {/* Arrows */}
            <div className="flex justify-around py-2 text-zinc-600">
              <div className="w-1/4 flex justify-center">↓</div>
              <div className="w-1/4 flex justify-center">↓</div>
              <div className="w-1/4 flex justify-center">↓</div>
              <div className="w-1/4 flex justify-center">↓</div>
            </div>

            {/* Orchestrator */}
            <div className="bg-[#002FA7] border border-[#27272a] p-6 text-center glow-blue">
              <h3 className="font-bold text-white mb-1 uppercase tracking-widest font-mono text-sm">OMNI Orchestrator (Go API Gateway)</h3>
              <p className="text-zinc-200 text-xs font-mono font-medium tracking-wide">HTTP/3 Gateway • Load Balancer • Router</p>
            </div>

            {/* Arrows */}
            <div className="flex justify-center py-2 text-zinc-600">↓</div>

            {/* UAST */}
            <div className="brutal-box p-6 text-center">
              <h3 className="font-bold text-white mb-2 uppercase tracking-widest font-mono text-sm">Universal AST (UAST) Engine</h3>
              <p className="text-zinc-400 text-xs font-mono uppercase tracking-widest">Lexer → Parser → IR Generator → Codegen</p>
            </div>

            {/* Arrows */}
            <div className="flex justify-center py-2 text-zinc-600">↓</div>

            {/* LLVM */}
            <div className="brutal-box p-6 text-center">
              <h3 className="font-bold text-white mb-2 uppercase tracking-widest font-mono text-sm">LLVM-Omni Backend Compiler</h3>
              <p className="text-zinc-400 text-xs font-mono uppercase tracking-widest">x86_64 • ARM64 • WASM32 • RISC-V</p>
            </div>

            {/* Layers */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-5 brutal-border overflow-hidden text-sm bg-[#040405]">
              <div className="p-4 text-center border-b md:border-b-0 md:border-r border-[#27272a] flex flex-col items-center justify-center hover:bg-[#18181b] transition-colors">
                <span className="font-bold text-zinc-400 mb-2 uppercase tracking-widest text-[10px]">System</span>
                <span className="font-mono text-zinc-200 font-bold text-xs">C, C++, Rust</span>
              </div>
              <div className="p-4 text-center border-b md:border-b-0 md:border-r border-[#27272a] flex flex-col items-center justify-center hover:bg-[#18181b] transition-colors">
                <span className="font-bold text-zinc-400 mb-2 uppercase tracking-widest text-[10px]">Network</span>
                <span className="font-mono text-zinc-200 font-bold text-xs">Go, JS</span>
              </div>
              <div className="p-4 text-center border-b md:border-b-0 md:border-r border-[#27272a] flex flex-col items-center justify-center hover:bg-[#18181b] transition-colors">
                <span className="font-bold text-zinc-400 mb-2 uppercase tracking-widest text-[10px]">Compute</span>
                <span className="font-mono text-zinc-200 font-bold text-xs">Py, Julia, R</span>
              </div>
              <div className="p-4 text-center border-b md:border-b-0 md:border-r border-[#27272a] flex flex-col items-center justify-center hover:bg-[#18181b] transition-colors">
                <span className="font-bold text-zinc-400 mb-2 uppercase tracking-widest text-[10px]">Interface</span>
                <span className="font-mono text-zinc-200 font-bold text-xs">TS, Swift</span>
              </div>
              <div className="p-4 text-center flex flex-col items-center justify-center hover:bg-[#18181b] transition-colors">
                <span className="font-bold text-zinc-400 mb-2 uppercase tracking-widest text-[10px]">Business</span>
                <span className="font-mono text-zinc-200 font-bold text-xs">C#, Ruby, PHP</span>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
