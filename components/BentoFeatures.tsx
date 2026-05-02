import { cn } from "@/lib/utils";
import { Sparkles, Zap, Shield, Cpu, Layers, GitMerge } from "lucide-react";

const features = [
  { 
    title: "Universal AST (UAST)", 
    desc: "15 languages mapped into a single syntax tree. Zero-copy data transfer, no serialization overhead.", 
    class: "col-span-1 md:col-span-2 row-span-1 relative",
    icon: <GitMerge className="w-8 h-8 text-[#002FA7] mb-4" />
  },
  { 
    title: "LLVM-Omni Backend", 
    desc: "Highly optimized native compilation targeting x86_64, ARM64, WASM32, and RISC-V.", 
    class: "col-span-1 md:col-span-1 row-span-2",
    icon: <Cpu className="w-8 h-8 text-white mb-4" />
  },
  { 
    title: "Domain Layers", 
    desc: "Strictly segregated layers for System, Network, Compute, Interface, and Business logic.", 
    class: "col-span-1 md:col-span-1 row-span-1",
    icon: <Layers className="w-8 h-8 text-[#002FA7] mb-4" />
  },
  { 
    title: "Monadic Errors", 
    desc: "No more try/catch. All fallible functions return Result<T, E>.", 
    class: "col-span-1 md:col-span-1 row-span-1",
    icon: <Shield className="w-8 h-8 text-white mb-4" />
  },
  { 
    title: "Unikernel Deploy", 
    desc: "Compile down to a 3-8MB unikernel with sub 10ms cold starts.", 
    class: "col-span-1 md:col-span-2 row-span-1 relative hover:bg-[#002FA7] group transition-colors",
    icon: <Zap className="w-8 h-8 text-[#002FA7] group-hover:text-white mb-4" />
  },
];

export default function BentoFeatures() {
  return (
    <section id="features" className="max-w-7xl mx-auto px-6 py-24 border-t border-[#27272a] bg-[#040405]">
      <div className="mb-16">
        <h2 className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tight font-cabinet uppercase">CORE <span className="text-[#002FA7]">CAPABILITIES</span></h2>
        <p className="text-zinc-400 text-lg md:text-xl max-w-2xl leading-relaxed font-satoshi">The architectural innovations powering the next generation of software engineering.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[250px] md:auto-rows-[300px]">
        {features.map((f, i) => (
          <div 
            key={i} 
            className={cn(
              "brutal-box p-8 flex flex-col justify-start hover:border-white transition-colors group",
              f.class
            )}
          >
            {f.icon}
            <h3 className="text-2xl font-bold text-white mb-3 tracking-tight font-cabinet group-hover:text-white">{f.title}</h3>
            <p className="text-zinc-400 text-sm md:text-base leading-relaxed group-hover:text-zinc-200">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
