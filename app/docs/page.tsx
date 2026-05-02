"use client";
import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { categories, docsData } from "@/lib/docs-data";
import { Search, Hash, ChevronRight, Menu, X, BookOpen, Clock, Globe, ArrowLeft, ArrowRight, CornerDownRight } from "lucide-react";
import { cn } from "@/lib/utils";

export default function DocsPage() {
  const [activeDocId, setActiveDocId] = useState(docsData[0].id);
  const [searchQuery, setSearchQuery] = useState("");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Group docs by category, filtering by search query if present
  const filteredDocs = useMemo(() => {
    if (!searchQuery) {
      return docsData;
    }
    const lowerQuery = searchQuery.toLowerCase();
    return docsData.filter(doc => 
      doc.title.toLowerCase().includes(lowerQuery) || 
      doc.content.toLowerCase().includes(lowerQuery)
    );
  }, [searchQuery]);

  const activeDoc = useMemo(() => {
    return docsData.find(d => d.id === activeDocId) || docsData[0];
  }, [activeDocId]);

  const activeDocIndex = docsData.findIndex(d => d.id === activeDocId);
  const nextDoc = docsData[activeDocIndex + 1];
  const prevDoc = docsData[activeDocIndex - 1];

  // Scroll to top when doc changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeDocId]);

  return (
    <div className="w-full flex flex-col min-h-screen bg-[#040405] text-[#f4f4f5] blueprint-pattern">
      <div className="absolute inset-0 bg-gradient-to-b from-[#040405]/50 to-[#040405] pointer-events-none"></div>
      <Navbar />

      <div className="flex-1 max-w-[1600px] w-full mx-auto px-4 md:px-8 py-12 flex flex-col lg:flex-row gap-8 relative z-10">
        
        {/* Mobile Toggle for Sidebar */}
        <div className="lg:hidden block mb-4">
           <button 
             onClick={() => setIsSidebarOpen(!isSidebarOpen)}
             className="w-full flex items-center justify-between p-4 brutal-box border border-[#27272a] text-white font-mono text-[10px] uppercase tracking-widest font-bold bg-[#09090b]"
           >
             <span className="flex items-center gap-3">
               <Menu className="w-4 h-4 text-[#002FA7]" /> 
               DOCUMENTATION HUB ({docsData.length})
             </span>
             <ChevronRight className={cn("w-4 h-4 transition-transform", isSidebarOpen && "rotate-90")} />
           </button>
        </div>

        {/* Sidebar Navigation */}
        <aside className={cn(
          "w-full lg:w-80 lg:flex-shrink-0 flex flex-col border border-[#27272a] bg-[#09090b] h-fit lg:sticky lg:top-24 mb-6 lg:mb-0 transition-all z-40 overflow-hidden",
          !isSidebarOpen ? "hidden lg:flex" : "flex fixed inset-y-0 left-0 w-[85%] z-50 shadow-2xl bg-[#040405] border-r border-[#002FA7] lg:relative lg:inset-auto lg:w-80"
        )}>
          {/* Sidebar Header */}
          <div className="p-6 border-b border-[#27272a] bg-[#040405] flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-[#002FA7] animate-pulse"></div>
                <span className="text-[10px] font-mono font-bold tracking-widest uppercase text-zinc-500">v2.4.0 Engine</span>
              </div>
              {isSidebarOpen && (
                <button onClick={() => setIsSidebarOpen(false)} className="lg:hidden text-zinc-500">
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>
            
            <div className="relative group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600 group-focus-within:text-[#002FA7] transition-colors" />
              <input 
                type="text"
                placeholder="PROMPT SEARCH..."
                className="w-full bg-[#09090b] border border-[#27272a] focus:border-[#002FA7] focus:outline-none py-2 pl-10 pr-4 text-[11px] text-zinc-200 font-mono placeholder:text-zinc-700 tracking-widest uppercase transition-all"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto max-h-[60vh] lg:max-h-[70vh] p-4 custom-scrollbar">
            {categories.map((category) => {
              const categoryDocs = filteredDocs.filter(d => d.category === category);
              if (categoryDocs.length === 0) return null;

              return (
                <div key={category} className="mb-8 last:mb-0">
                  <h3 className="text-[10px] uppercase tracking-[0.2em] font-black text-[#002FA7] mb-4 px-3 font-mono flex items-center gap-2">
                    <CornerDownRight className="w-3 h-3" />
                    {category}
                  </h3>
                  <div className="flex flex-col gap-1">
                    {categoryDocs.map((doc) => (
                      <button
                        key={doc.id}
                        onClick={() => {
                           setActiveDocId(doc.id);
                           if(isSidebarOpen) setIsSidebarOpen(false);
                        }}
                        className={cn(
                          "text-left px-4 py-3 text-[11px] font-bold transition-all flex items-center gap-3 font-mono tracking-widest uppercase group relative border border-transparent",
                          activeDocId === doc.id 
                            ? "bg-[#002FA7] text-white border-[#002FA7]" 
                            : "text-zinc-500 hover:text-white hover:bg-[#18181b] hover:border-[#27272a]"
                        )}
                      >
                         <span className="truncate flex-1">{doc.title}</span>
                         {activeDocId === doc.id && <ChevronRight className="w-3 h-3" />}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
            
            {filteredDocs.length === 0 && (
              <div className="text-center text-zinc-600 text-[10px] py-12 font-mono uppercase tracking-[0.3em]">
                NO MATCHES FOUND // STACK EMPTY
              </div>
            )}
          </div>
          
          <div className="p-4 bg-[#09090b] border-t border-[#27272a]">
            <Link href="/" className="flex items-center gap-2 text-[10px] font-mono font-bold text-zinc-500 hover:text-white transition-colors uppercase tracking-widest">
              <ArrowLeft className="w-3 h-3" /> EXIT TO MAIN_HUB
            </Link>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 min-w-0">
           {/* Breadcrumbs */}
           <div className="mb-6 flex items-center gap-3 text-[10px] font-mono font-bold uppercase tracking-widest text-zinc-500 overflow-x-auto whitespace-nowrap">
             <span className="hover:text-zinc-300 cursor-pointer">CORE</span>
             <ChevronRight className="w-3 h-3 text-[#002FA7]" />
             <span className="hover:text-zinc-300 cursor-pointer">{activeDoc.category}</span>
             <ChevronRight className="w-3 h-3 text-[#002FA7]" />
             <span className="text-white bg-[#002FA7] px-2 py-0.5">{activeDoc.title}</span>
           </div>

           <div className="border border-[#27272a] bg-[#09090b] overflow-hidden relative glow-blue">
              {/* Terminal-ish Top Bar */}
              <div className="terminal-header sticky top-0 z-20 w-full bg-[#040405] border-b border-[#27272a] px-6">
                 <div className="flex items-center gap-2">
                    <div className="dot dot-red"></div>
                    <div className="dot dot-yellow"></div>
                    <div className="dot dot-green"></div>
                 </div>
                 <span className="flex-1 text-center text-[10px] font-mono text-zinc-500 uppercase tracking-widest font-bold">
                    SYSTEM_VIEWER {"//"} {activeDoc.id.toUpperCase()} {"//"} PROD_RUNTIME
                 </span>
                 <div className="flex items-center gap-4 text-zinc-600">
                    <Clock className="w-3 h-3" />
                    <span className="text-[9px] font-mono uppercase">Last Sync: 0.1s ago</span>
                 </div>
              </div>
              
              <div className="p-8 md:p-16 lg:p-20">
                 <div className="mb-12">
                   <div className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.25em] font-mono font-black text-white mb-8 px-4 py-1.5 bg-[#002FA7] shadow-[4px_4px_0px_#f4f4f5]">
                     {activeDoc.category}
                   </div>

                   <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-8 text-white uppercase font-cabinet tracking-tight leading-[0.85]">
                     {activeDoc.title}
                   </h1>
                   
                   <div className="flex flex-wrap gap-6 text-[10px] font-mono text-zinc-500 uppercase tracking-widest font-bold mt-4 pt-6 border-t border-[#27272a]/50">
                     <span className="flex items-center gap-2"><Globe className="w-3 h-3 text-[#002FA7]" /> UAST MAPPING: ENABLED</span>
                     <span className="flex items-center gap-2"><BookOpen className="w-3 h-3 text-[#002FA7]" /> READ TIME: 3 MIN</span>
                     <span className="flex items-center gap-2 text-white"><Hash className="w-3 h-3 text-[#002FA7]" /> REF_ID: {activeDoc.id.toUpperCase()}</span>
                   </div>
                 </div>
                 
                 <div className="prose prose-invert max-w-none prose-headings:font-cabinet prose-headings:text-white prose-headings:uppercase prose-headings:tracking-tight prose-a:text-[#002FA7] prose-strong:text-white prose-code:text-[#002FA7] prose-pre:bg-[#040405] prose-pre:border prose-pre:border-[#27272a]">
                    <div className="text-zinc-300 leading-[1.8] text-lg md:text-xl font-satoshi font-medium space-y-8">
                      {/* Robust Markdown Parsing for simple content */}
                      {activeDoc.content.split(/(```[\s\S]*?```|`[^`]+`)/).map((part, i) => {
                        if (part.startsWith('```')) {
                          const code = part.replace(/```[a-z]*\n?/i, '').replace(/```$/, '');
                          return (
                            <div key={i} className="my-8 relative group">
                              <div className="absolute -top-3 left-4 px-2 py-0.5 bg-[#002FA7] text-white text-[9px] font-mono font-bold tracking-widest uppercase z-10 shadow-sm">
                                SOURCE_BLOCK
                              </div>
                              <pre className="m-0 p-8 pt-10 bg-[#040405] border border-[#27272a] font-mono text-[13px] leading-relaxed overflow-x-auto text-zinc-400">
                                {code.trim()}
                              </pre>
                            </div>
                          );
                        }
                        if (part.startsWith('`') && part.endsWith('`')) {
                          return (
                            <code key={i} className="bg-[#18181b] text-white px-2 py-0.5 font-mono text-sm border border-[#27272a] mx-0.5 font-bold uppercase tracking-tight">
                              {part.slice(1, -1)}
                            </code>
                          );
                        }
                        return <span key={i} className="whitespace-pre-wrap">{part}</span>;
                      })}
                    </div>
                 </div>

                 {/* Pagination between docs */}
                 <div className="mt-24 pt-12 border-t border-[#27272a] grid grid-cols-1 md:grid-cols-2 gap-6">
                    {prevDoc ? (
                      <button 
                        onClick={() => setActiveDocId(prevDoc.id)}
                        className="p-8 brutal-box border-l-4 border-l-zinc-500 hover:border-l-[#002FA7] transition-all group text-left"
                      >
                        <div className="text-[10px] font-mono text-zinc-500 uppercase tracking-[0.2em] mb-2 font-bold group-hover:text-[#002FA7]">Previous Section</div>
                        <div className="text-lg font-bold text-white uppercase font-cabinet tracking-tight group-hover:translate-x-1 transition-transform flex items-center gap-2">
                           <ArrowLeft className="w-4 h-4 text-[#002FA7]" /> {prevDoc.title}
                        </div>
                      </button>
                    ) : <div></div>}

                    {nextDoc ? (
                      <button 
                        onClick={() => setActiveDocId(nextDoc.id)}
                        className="p-8 brutal-box border-r-4 border-r-zinc-500 hover:border-r-[#002FA7] transition-all group text-right"
                      >
                        <div className="text-[10px] font-mono text-zinc-500 uppercase tracking-[0.2em] mb-2 font-bold group-hover:text-[#002FA7]">Next Section</div>
                        <div className="text-lg font-bold text-white uppercase font-cabinet tracking-tight group-hover:-translate-x-1 transition-transform flex items-center justify-end gap-2">
                           {nextDoc.title} <ArrowRight className="w-4 h-4 text-[#002FA7]" />
                        </div>
                      </button>
                    ) : <div></div>}
                 </div>
              </div>
           </div>

           {/* Footer Info Hub */}
           <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="brutal-box p-6 flex flex-col gap-2">
                <div className="text-[9px] font-mono font-black text-zinc-500 uppercase tracking-widest">Compiler Target</div>
                <div className="text-sm font-bold text-white font-mono uppercase tracking-widest">X86_64 // UNIKERNEL</div>
              </div>
              <div className="brutal-box p-6 flex flex-col gap-2 bg-[#002FA7] border-[#002FA7] text-white">
                <div className="text-[9px] font-mono font-black text-zinc-200 uppercase tracking-widest">Network Logic</div>
                <div className="text-sm font-bold font-mono uppercase tracking-widest">GO // QUIC_PROTOCOL</div>
              </div>
              <div className="brutal-box p-6 flex flex-col gap-2">
                <div className="text-[9px] font-mono font-black text-zinc-500 uppercase tracking-widest">Business Layer</div>
                <div className="text-sm font-bold text-white font-mono uppercase tracking-widest">C# // Mediator_PATTERN</div>
              </div>
           </div>
        </main>
      </div>
      
      <Footer />

      {/* Backdrop for mobile menu */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[45] lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        ></div>
      )}
    </div>
  );
}
