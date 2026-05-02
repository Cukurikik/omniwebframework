"use client";
import { useState } from "react";
import Link from "next/link";
import { Menu, X, ArrowRight, Star } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="h-16 sticky top-0 z-50 flex items-center justify-between px-4 sm:px-8 border-b border-[#27272a] bg-[#040405]">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-sm bg-[#002FA7] flex items-center justify-center font-bold text-white font-mono leading-none">
          Ω
        </div>
        <Link href="/" className="text-xl font-bold tracking-tight uppercase text-white hidden sm:block font-cabinet">
          OMNI<span className="text-[#002FA7] opacity-80">Framework</span>
        </Link>
      </div>
      
      {/* Desktop Menu */}
      <nav className="hidden md:flex gap-8 text-sm font-medium text-zinc-400">
        <Link href="/#features" className="hover:text-white transition-colors uppercase tracking-widest font-mono text-[11px]">Overview</Link>
        <Link href="/#architecture" className="hover:text-white transition-colors uppercase tracking-widest font-mono text-[11px]">UAST Engine</Link>
        <Link href="/#languages" className="hover:text-white transition-colors uppercase tracking-widest font-mono text-[11px]">NEXUS Registry</Link>
        <Link href="/docs" className="hover:text-white transition-colors uppercase tracking-widest font-mono text-[11px]">Documentation</Link>
      </nav>

      {/* Desktop Actions */}
      <div className="hidden md:flex flex-row items-center gap-4">
        <div className="flex items-center gap-2 border border-[#27272a] px-3 py-1.5 bg-[#09090b]">
          <Star className="text-[#002FA7] w-3 h-3 fill-[#002FA7]" />
          <span className="text-[11px] font-mono text-zinc-300">14.2k Stars</span>
        </div>
        <button className="bg-[#002FA7] hover:bg-[#001D6E] text-white px-5 py-1.5 text-[11px] font-mono tracking-widest uppercase transition-all">
          Deploy Now
        </button>
      </div>

      {/* Mobile Toggle */}
      <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? <X className="w-5 h-5"/> : <Menu className="w-5 h-5"/>}
      </button>
      
      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-[#040405] border-b border-[#27272a] p-4 absolute top-16 left-0 w-full z-50">
          <div className="flex flex-col space-y-4 font-mono text-sm">
            <Link href="/#features" className="text-zinc-300 hover:text-white uppercase tracking-widest" onClick={() => setIsOpen(false)}>Overview</Link>
            <Link href="/#architecture" className="text-zinc-300 hover:text-white uppercase tracking-widest" onClick={() => setIsOpen(false)}>UAST Engine</Link>
            <Link href="/#languages" className="text-zinc-300 hover:text-white uppercase tracking-widest" onClick={() => setIsOpen(false)}>NEXUS Registry</Link>
            <Link href="/docs" className="flex items-center text-[#002FA7] uppercase tracking-widest font-bold" onClick={() => setIsOpen(false)}>
              Documentation <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
