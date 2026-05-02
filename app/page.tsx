import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import BentoFeatures from "@/components/BentoFeatures";
import ArchitectureDiagram from "@/components/ArchitectureDiagram";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="w-full flex flex-col relative bg-[#040405] text-[#f4f4f5]">
      <main className="flex-1 overflow-x-hidden">
        <Navbar />
        <Hero />
        <BentoFeatures />
        <ArchitectureDiagram />
        
        {/* 15 Languages Section */}
        <section id="languages" className="py-24 max-w-7xl mx-auto px-6 text-center">
           <h2 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tight font-cabinet uppercase">15 LANGUAGES. <span className="text-[#002FA7]">ONE SYSTEM.</span></h2>
           <p className="text-zinc-400 text-lg md:text-xl max-w-2xl mx-auto mb-16 leading-relaxed font-satoshi">
              Write code in your preferred language, seamlessly integrated via Universal AST. No microservice boundaries. No serialization costs.
           </p>
           
           <div className="flex flex-wrap items-center justify-center gap-3">
              {['PYTHON', 'RUST', 'GO', 'TYPESCRIPT', 'C++', 'JULIA', 'SWIFT', 'RUBY', 'PHP', 'C#', 'C', 'R', 'HTML', 'GRAPHQL'].map(lang => (
                <div key={lang} className="px-5 py-2 brutal-border bg-[#09090b] hover:bg-[#002FA7] transition-colors flex items-center justify-center font-mono tracking-widest text-[11px] font-bold text-zinc-300 hover:text-white cursor-crosshair">
                   {lang}
                </div>
              ))}
           </div>
        </section>
        
        {/* Benchmark CTA */}
        <section id="benchmark" className="py-24 border-t border-[#27272a] bg-[#09090b]">
          <div className="max-w-5xl mx-auto px-6 text-center">
            <h2 className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tight font-cabinet uppercase">PERFORM AT THE <span className="text-[#002FA7]">LIMIT</span></h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
              <div className="brutal-box p-8 flex flex-col items-center justify-center hover:border-white transition-colors group">
                 <div className="text-5xl font-black text-white mb-2 font-mono group-hover:text-[#002FA7] transition-colors">{"<10ms"}</div>
                 <div className="text-zinc-500 font-mono text-[10px] uppercase tracking-widest mt-2 font-bold group-hover:text-zinc-300">Cold Start</div>
              </div>
              <div className="brutal-box p-8 flex flex-col items-center justify-center bg-[#002FA7] border-[#002FA7]">
                 <div className="text-5xl font-black text-white mb-2 font-mono">{"4MB"}</div>
                 <div className="text-zinc-200 font-mono text-[10px] uppercase tracking-widest mt-2 font-bold">Unikernel Size</div>
              </div>
              <div className="brutal-box p-8 flex flex-col items-center justify-center hover:border-white transition-colors group">
                 <div className="text-5xl font-black text-white mb-2 font-mono group-hover:text-[#002FA7] transition-colors">ZERO</div>
                 <div className="text-zinc-500 font-mono text-[10px] uppercase tracking-widest mt-2 font-bold group-hover:text-zinc-300">Serialization Overhead</div>
              </div>
            </div>
            
            <div className="mt-20">
               <button className="bg-[#002FA7] hover:bg-[#001D6E] text-white px-8 py-4 font-mono tracking-widest text-sm font-bold transition-all uppercase">
                 Initialize OMNI Environment
               </button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
