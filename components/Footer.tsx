export default function Footer() {
  return (
    <footer className="h-12 border-t border-[#27272a] px-8 flex flex-col md:flex-row items-center justify-between text-[10px] font-mono text-zinc-500 bg-[#040405] py-4 md:py-0">
      <div className="flex gap-6 uppercase mb-2 md:mb-0 tracking-widest font-bold">
        <span>Cluster: ID-JKT-01</span>
        <span>Node: 0x82f...a12</span>
        <span>Load: 12%</span>
      </div>
      <div className="flex gap-4 items-center tracking-widest font-bold">
        <span className="flex items-center gap-2">
          <span className="w-2 h-2 bg-green-500"></span> 
          ALL SYSTEMS NOMINAL
        </span>
        <span className="text-[#27272a] hidden md:inline">|</span>
        <span className="hidden md:inline text-zinc-400">OMNI FOUNDATION © 2026</span>
      </div>
    </footer>
  );
}
