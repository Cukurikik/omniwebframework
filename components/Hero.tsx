"use client";
import { motion } from "motion/react";
import { ChevronRight, Code2, Zap } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative pt-24 pb-20 overflow-hidden flex min-h-[90vh] items-center bg-[#040405] blueprint-pattern">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#040405] pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-6 w-full z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
        
        {/* Left Column */}
        <motion.div 
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.5 }}
           className="lg:col-span-7 flex flex-col gap-8"
        >
          <div className="flex flex-col gap-4">
            <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.3em] font-mono text-[#002FA7] font-bold">
              <span className="w-2 h-2 bg-[#002FA7] animate-pulse"></span> 
              System Ready // v2.4.0-ULTRA
            </div>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black leading-[0.9] tracking-tight text-white uppercase font-cabinet">
              UNIFYING <br/>
              <span className="text-[#002FA7] text-glow">15 LANGUAGES</span> <br/>
              ONE RUNTIME.
            </h1>
            
            <p className="text-zinc-400 text-lg md:text-xl max-w-xl mt-4 leading-relaxed font-satoshi font-medium">
              Omni unifies the power of Rust, Python, Go, and JS into a single Universal AST. Compile once, deploy as a 4MB Unikernel with 10ms cold starts.
            </p>
          </div>
          
          {/* Stats inline */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
            <div className="brutal-box p-5 border-l-4 border-l-[#002FA7]">
              <div className="text-[10px] font-mono text-zinc-500 mb-1 uppercase tracking-widest">Execution Latency</div>
              <div className="text-3xl font-bold text-white font-cabinet tracking-tight">0.04ms</div>
              <div className="w-full bg-[#27272a] h-1 mt-3">
                <div className="bg-[#002FA7] h-full w-[92%] shadow-[0_0_10px_rgba(0,47,167,0.8)]"></div>
              </div>
            </div>
            <div className="brutal-box p-5 border-l-4 border-l-white">
              <div className="text-[10px] font-mono text-zinc-500 mb-1 uppercase tracking-widest">Memory Overhead</div>
              <div className="text-3xl font-bold text-white font-cabinet tracking-tight">2.4MB</div>
              <div className="w-full bg-[#27272a] h-1 mt-3">
                <div className="bg-white h-full w-[15%] shadow-[0_0_10px_rgba(255,255,255,0.8)]"></div>
              </div>
            </div>
            <div className="brutal-box p-5 border-l-4 border-l-zinc-500">
              <div className="text-[10px] font-mono text-zinc-500 mb-1 uppercase tracking-widest">Registry Ops/s</div>
              <div className="text-3xl font-bold text-white font-cabinet tracking-tight">128k</div>
              <div className="w-full bg-[#27272a] h-1 mt-3">
                <div className="bg-zinc-500 h-full w-[78%]"></div>
              </div>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-2 opacity-80 mt-4">
             {['PYTHON', 'RUST', 'GO', 'TYPESCRIPT', 'C++', 'JULIA', 'SWIFT', 'RUBY', 'PHP', 'C#'].map((lang) => (
               <span key={lang} className="px-2 py-1 bg-[#18181b] border border-[#27272a] text-[10px] font-mono text-zinc-400 font-bold uppercase tracking-widest">
                 {lang}
               </span>
             ))}
          </div>
        </motion.div>
        
        {/* Right Column: Terminal */}
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.5, delay: 0.2 }}
           className="lg:col-span-5 flex flex-col gap-6"
        >
          <div className="flex-1 flex flex-col brutal-border bg-[#09090b] mt-4 lg:mt-0 glow-blue">
            <div className="terminal-header">
              <div className="dot dot-red"></div>
              <div className="dot dot-yellow"></div>
              <div className="dot dot-green"></div>
              <span className="text-[10px] font-mono text-zinc-500 ml-4 tracking-widest uppercase">main.omni — 1024x768.runtime</span>
            </div>
            <div className="flex-1 p-6 font-mono text-sm overflow-x-auto text-zinc-300">
               <div className="flex gap-4"><span className="text-zinc-600 select-none">01</span><span className="text-[#002FA7] font-bold">import</span> <span className="text-zinc-300">@core/system</span></div>
               <div className="flex gap-4"><span className="text-zinc-600 select-none">02</span><span className="text-[#002FA7] font-bold">import</span> <span className="text-zinc-300">@rust/crypto</span></div>
               <div className="flex gap-4"><span className="text-zinc-600 select-none">03</span><span>&nbsp;</span></div>
               <div className="flex gap-4"><span className="text-zinc-600 select-none">04</span><span className="text-white font-bold bg-[#002FA7] px-1">@entry</span></div>
               <div className="flex gap-4"><span className="text-zinc-600 select-none">05</span><span className="text-[#002FA7] font-bold">fn</span> <span className="text-white font-bold">main</span>() {'{'}</div>
               <div className="flex gap-4"><span className="text-zinc-600 select-none">06</span><span>&nbsp;&nbsp;<span className="text-zinc-500">{'// Zero-copy data transfer'}</span></span></div>
               <div className="flex gap-4"><span className="text-zinc-600 select-none">07</span><span>&nbsp;&nbsp;<span className="text-[#002FA7] font-bold">let</span> hash = crypto::<span className="text-zinc-100">sha256</span>(<span className="text-zinc-400">&quot;OMNI&quot;</span>);</span></div>
               <div className="flex gap-4"><span className="text-zinc-600 select-none">08</span><span>&nbsp;&nbsp;system::<span className="text-zinc-100">log</span>(hash);</span></div>
               <div className="flex gap-4"><span className="text-zinc-600 select-none">09</span><span>{'}'}</span></div>
               
               <div className="mt-8 p-4 bg-[#040405] border border-[#27272a] text-zinc-400 text-xs tracking-widest uppercase leading-loose">
                 Compiling to UAST via LLVM-Omni... <br/>
                 Optimization pass: Level 3 (Aggressive)<br/>
                 Target: x86_64-unikernel-omni
               </div>
            </div>
          </div>
          
          <div className="brutal-box p-6 flex flex-col gap-4 border-t-4 border-t-[#002FA7]">
             <div className="flex items-center justify-between font-bold">
               <span className="text-[11px] uppercase tracking-widest font-mono text-zinc-400">OMNI-NEXUS Monitor</span>
               <span className="text-[10px] text-white flex items-center gap-2 font-mono tracking-widest"><span className="w-2 h-2 bg-[#002FA7] animate-pulse"></span> ACTIVE</span>
             </div>
             <div className="space-y-3">
               <div className="flex justify-between items-center py-3 border-b border-[#27272a]">
                 <div className="flex gap-4 items-center">
                   <div className="w-8 h-8 bg-[#18181b] border border-[#27272a] flex items-center justify-center font-bold text-xs font-mono text-[#002FA7]">OS</div>
                   <div className="text-xs font-bold text-white font-mono tracking-wide">omni-std-lib <span className="text-zinc-500 font-normal">v1.0</span></div>
                 </div>
                 <div className="text-[10px] bg-[#002FA7] text-white px-2 py-1 font-mono tracking-widest uppercase font-bold">Verified</div>
               </div>
               <div className="flex justify-between items-center py-3 border-b border-[#27272a]">
                 <div className="flex gap-4 items-center">
                   <div className="w-8 h-8 bg-[#18181b] border border-[#27272a] flex items-center justify-center font-bold text-xs font-mono text-white">ML</div>
                   <div className="text-xs font-bold text-white font-mono tracking-wide">omni-torch-fast <span className="text-zinc-500 font-normal">v3.2</span></div>
                 </div>
                 <div className="text-[10px] border border-[#27272a] text-zinc-400 px-2 py-1 font-mono tracking-widest uppercase font-bold">Core</div>
               </div>
             </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
