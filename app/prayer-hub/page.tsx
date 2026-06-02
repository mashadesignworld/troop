"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ArrowRight, 
  Play, 
  ShieldCheck, 
  Clock, 
  Users, 
  HeartHandshake, 
  Sparkles,
  ChevronRight,
  Send
} from "lucide-react";

// Types for structural data blocks
interface PrayerNeed {
  id: string;
  category: string;
  title: string;
  excerpt: string;
  count: number;
  timeAgo: string;
}

const activeWallNeeds: PrayerNeed[] = [
  {
    id: "p1",
    category: "Restoration",
    title: "Family reconciliation and guidance",
    excerpt: "Standing with a family unit navigating intense transition and structural restoration...",
    count: 42,
    timeAgo: "12 mins ago",
  },
  {
    id: "p2",
    category: "Healing",
    title: "Physical recovery post-surgery",
    excerpt: "Lifting up a community leader recovering from unexpected medical intervention...",
    count: 128,
    timeAgo: "1 hour ago",
  },
  {
    id: "p3",
    category: "Guidance",
    title: "Direction for local marketplace leaders",
    excerpt: "Praying for clear vision and uncompromising structural alignment across teams...",
    count: 87,
    timeAgo: "3 hours ago",
  },
];

export default function PrayerHub() {
  const [activeTab, setActiveTab] = useState<"wall" | "submit" | "watch">("wall");
  const [isPlaying, setIsPlaying] = useState(false);
  const [interactedNeeds, setInteractedNeeds] = useState<Record<string, boolean>>({});

  const handlePrayFor = (id: string) => {
    setInteractedNeeds(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <main className="w-full bg-[#FAFAFA] text-[#18181B] min-h-screen font-sans selection:bg-[#064e3b] selection:text-white">
      
      {/* 1. HIGH-END EDITORIAL EMERALD HERO */}
      <section className="w-full pt-44 pb-32 bg-[#064e3b] text-white relative overflow-hidden">
        {/* Subtle geometric structural patterns */}
        <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:24px_24px]" />
        
        <div className="w-full mx-auto px-6 md:px-12 lg:px-24 xl:px-32 relative z-10">
          <span className="text-[10px] font-bold tracking-[0.4em] uppercase text-emerald-300 block mb-6">
            The Intercessory Space
          </span>
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
            <div className="lg:col-span-8">
              <h1 className="text-4xl sm:text-5xl md:text-7xl font-light uppercase tracking-tight leading-[1.05]">
                Carrying one another <br />
                <span className="font-normal border-b-2 border-emerald-400/30 pb-2">in constant prayer</span> <br />
                before the father.
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-emerald-100/80 text-sm md:text-base leading-relaxed font-light mb-8">
                Prayer is not an secondary thought; it is our primary infrastructure. Join thousands globally as we petition, stand guard, and align our desires with heaven.
              </p>
              <div className="flex flex-wrap gap-4">
                <button 
                  onClick={() => setActiveTab("submit")}
                  className="px-6 py-3.5 bg-white text-[#064e3b] text-xs font-mono font-bold uppercase tracking-wider hover:bg-emerald-50 transition-all duration-200"
                >
                  Submit a Request
                </button>
                <button 
                  onClick={() => setActiveTab("wall")}
                  className="px-6 py-3.5 bg-emerald-800 border border-emerald-700 text-white text-xs font-mono font-bold uppercase tracking-wider hover:bg-emerald-700 transition-all duration-200"
                >
                  View Live Wall
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. THREE-PANEL DYNAMIC ENGINE (Live Interaction Tabs) */}
      <section className="w-full py-16 bg-white border-b border-zinc-100">
        <div className="w-full mx-auto px-6 md:px-12 lg:px-24 xl:px-32">
          
          {/* Minimal Tab Nav */}
          <div className="flex border-b border-zinc-100 mb-16 overflow-x-auto scrollbar-none">
            {(["wall", "submit", "watch"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-4 px-6 text-xs font-mono uppercase tracking-widest border-b-2 transition-all whitespace-nowrap ${
                  activeTab === tab 
                    ? "border-[#064e3b] text-[#064e3b] font-bold" 
                    : "border-transparent text-zinc-400 hover:text-zinc-900"
                }`}
              >
                {tab === "wall" && "01 / Live Prayer Wall"}
                {tab === "submit" && "02 / Request Infrastructure"}
                {tab === "watch" && "03 / Intercessory Media Room"}
              </button>
            ))}
          </div>

          {/* Tab Windows */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="min-h-[450px]"
            >
              
              {/* TAB 1: THE WALL */}
              {activeTab === "wall" && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {activeWallNeeds.map((need) => {
                    const isPrayed = interactedNeeds[need.id];
                    return (
                      <div key={need.id} className="bg-[#FAFAFA] border border-zinc-200/60 p-8 flex flex-col justify-between hover:border-zinc-400 hover:bg-white transition-all group">
                        <div>
                          <div className="flex justify-between items-center mb-6">
                            <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 border border-zinc-200 px-2.5 py-1 bg-white">
                              {need.category}
                            </span>
                            <span className="text-xs text-zinc-400 font-light flex items-center gap-1">
                              <Clock className="w-3 h-3" /> {need.timeAgo}
                            </span>
                          </div>
                          <h3 className="text-lg font-bold uppercase tracking-wide text-zinc-900 mb-3 group-hover:text-[#064e3b] transition-colors">
                            {need.title}
                          </h3>
                          <p className="text-zinc-500 text-sm font-light leading-relaxed mb-8">
                            {need.excerpt}
                          </p>
                        </div>
                        
                        <div className="pt-4 border-t border-zinc-100 flex items-center justify-between">
                          <span className="text-xs text-zinc-400 font-mono">
                            {need.count + (isPrayed ? 1 : 0)} Intercessions
                          </span>
                          <button
                            onClick={() => handlePrayFor(need.id)}
                            className={`px-4 py-2 text-[10px] font-mono uppercase tracking-wider border transition-all ${
                              isPrayed 
                                ? "bg-[#064e3b] text-white border-[#064e3b]" 
                                : "bg-white text-zinc-900 border-zinc-200 hover:border-zinc-900"
                            }`}
                          >
                            {isPrayed ? "Covered ✓" : "I Prayed"}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* TAB 2: REQUEST ENGINE */}
              {activeTab === "submit" && (
                <div className="max-w-2xl mx-auto bg-[#FAFAFA] border border-zinc-200/80 p-8 md:p-12">
                  <div className="mb-8">
                    <h3 className="text-xl font-bold uppercase tracking-wide mb-2">Submit Your Petition</h3>
                    <p className="text-zinc-500 text-sm font-light">Your request can be fully anonymous or shared directly with our structural leadership framework.</p>
                  </div>
                  <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-[10px] font-mono uppercase tracking-widest text-zinc-400 mb-2">Identification</label>
                        <input type="text" placeholder="Anonymous or Full Name" className="w-full bg-white border border-zinc-200 px-4 py-3 text-sm focus:outline-none focus:border-[#064e3b] rounded-none font-light" />
                      </div>
                      <div>
                        <label className="block text-[10px] font-mono uppercase tracking-widest text-zinc-400 mb-2">Category</label>
                        <select className="w-full bg-white border border-zinc-200 px-4 py-3 text-sm focus:outline-none focus:border-[#064e3b] rounded-none font-light text-zinc-500">
                          <option>Healing / Physical Restoration</option>
                          <option>Family & Relationships</option>
                          <option>Marketplace / Financial Strategy</option>
                          <option>Spiritual Realignment</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono uppercase tracking-widest text-zinc-400 mb-2">The Petition Content</label>
                      <textarea rows={5} placeholder="Describe the environment or context we are standing with you for..." className="w-full bg-white border border-zinc-200 px-4 py-3 text-sm focus:outline-none focus:border-[#064e3b] rounded-none font-light" />
                    </div>
                    <div className="flex items-center gap-3 py-2">
                      <input type="checkbox" id="publicWall" className="accent-[#064e3b] w-4 h-4" defaultChecked />
                      <label htmlFor="publicWall" className="text-xs text-zinc-500 font-light selection:bg-transparent">
                        Authorize this block to display transparently on the Live Wall
                      </label>
                    </div>
                    <button className="w-full bg-zinc-950 text-white font-mono text-xs uppercase tracking-widest py-4 hover:bg-zinc-800 transition-colors flex items-center justify-center gap-2">
                      Transmit Request <Send className="w-3.5 h-3.5" />
                    </button>
                  </form>
                </div>
              )}

              {/* TAB 3: MEDIA ROOM (VIDEO ARCHIVE) */}
              {activeTab === "watch" && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                  <div className="lg:col-span-7">
                    {/* Architectural Video Container */}
                    <div className="relative aspect-video w-full bg-zinc-950 border border-zinc-800 overflow-hidden group shadow-sm">
                      {!isPlaying ? (
                        <>
                          <Image 
                            src="/hero1.jpg" // Swap with your actual intercessory room production image
                            alt="Intercessory Room Gathering"
                            fill
                            className="object-cover opacity-60 transition-transform duration-700 group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                          <button 
                            onClick={() => setIsPlaying(true)}
                            className="absolute inset-0 m-auto w-16 h-16 bg-white text-zinc-950 flex items-center justify-center rounded-none shadow-xl hover:scale-110 hover:bg-[#064e3b] hover:text-white transition-all duration-300 group/btn"
                          >
                            <Play className="w-6 h-6 fill-current ml-1 group-hover/btn:scale-105 transition-transform" />
                          </button>
                          <div className="absolute bottom-6 left-6 text-white pointer-events-none">
                            <span className="text-[9px] font-mono tracking-widest text-emerald-400 uppercase block mb-1">Featured Room Session</span>
                            <h4 className="text-lg font-bold uppercase tracking-wide">Understanding Structural Intercession</h4>
                          </div>
                        </>
                      ) : (
                        <iframe 
                          src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1" // Replace with actual streaming endpoint
                          title="Intercessory Video Player"
                          allow="accelerplay; encrypted-media"
                          allowFullScreen
                          className="w-full h-full border-0"
                        />
                      )}
                    </div>
                  </div>
                  <div className="lg:col-span-5 flex flex-col gap-6">
                    <span className="text-[10px] font-mono text-zinc-400 tracking-widest uppercase">Guided Environments</span>
                    <h3 className="text-2xl md:text-3xl font-light uppercase tracking-tight text-zinc-900">Audio-Visual Devotionals</h3>
                    <p className="text-zinc-500 text-sm font-light leading-relaxed">
                      If you cannot find the terminology for your space, align your environment with our recorded soundscapes, scriptural deep dives, and guided strategic prayer sessions.
                    </p>
                    <div className="space-y-3 mt-2">
                      {["Midnight Vigil Track (45m)", "Strategic Declarations Over Cities (20m)", "The Liturgy of Rest (60m)"].map((track, i) => (
                        <div key={i} className="flex items-center justify-between p-4 bg-[#FAFAFA] border border-zinc-200/60 hover:border-zinc-400 transition-colors cursor-pointer">
                          <span className="text-xs font-medium uppercase tracking-wide text-zinc-800">{track}</span>
                          <ChevronRight className="w-4 h-4 text-zinc-400" />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* 3. STRUCTURAL PILLARS (TRUST & CODES) */}
      <section className="w-full py-24 bg-[#FAFAFA] border-b border-zinc-100">
        <div className="w-full mx-auto px-6 md:px-12 lg:px-24 xl:px-32">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            <div className="flex flex-col p-8 bg-white border border-zinc-200/60">
              <ShieldCheck className="w-6 h-6 text-[#064e3b] mb-6" />
              <h4 className="text-sm font-bold uppercase tracking-wider text-zinc-900 mb-2">Absolute Confidentiality</h4>
              <p className="text-zinc-500 text-xs font-light leading-relaxed">Requests marked private route entirely directly to senior leadership servers. Zero public footprint.</p>
            </div>
            <div className="flex flex-col p-8 bg-white border border-zinc-200/60">
              <Users className="w-6 h-6 text-[#064e3b] mb-6" />
              <h4 className="text-sm font-bold uppercase tracking-wider text-zinc-900 mb-2">Sustained Coverage</h4>
              <p className="text-zinc-500 text-xs font-light leading-relaxed">Our physical intercessory infrastructure ensures that every submission is audibly prayed over inside 24 hours.</p>
            </div>
            <div className="flex flex-col p-8 bg-white border border-zinc-200/60">
              <HeartHandshake className="w-6 h-6 text-[#064e3b] mb-6" />
              <h4 className="text-sm font-bold uppercase tracking-wider text-zinc-900 mb-2">Holistic Response</h4>
              <p className="text-zinc-500 text-xs font-light leading-relaxed">If immediate localized material assistance is required, requests link seamlessly to pastoral relief teams.</p>
            </div>
            <div className="flex flex-col p-8 bg-white border border-zinc-200/60">
              <Sparkles className="w-6 h-6 text-[#064e3b] mb-6" />
              <h4 className="text-sm font-bold uppercase tracking-wider text-zinc-900 mb-2">The Praise Record</h4>
              <p className="text-zinc-500 text-xs font-light leading-relaxed">We record answers. When columns of structural shifts complete, we update the community matrix with praise testimonies.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. BLACK HIGH-CONTRAST CLOSING CTA */}
      <section className="w-full py-28 bg-zinc-950 text-white text-center relative overflow-hidden">
        <div className="w-full mx-auto px-6 max-w-3xl relative z-10">
          <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-emerald-400 block mb-4">Want Physical Presence?</span>
          <h2 className="text-3xl md:text-5xl font-light uppercase tracking-wide mb-8">Visit the Physical Prayer Room</h2>
          <p className="text-zinc-400 text-sm font-light leading-relaxed mb-12 max-w-lg mx-auto">
            Our centralized architectural physical sanctuary is accessible 6 days a week for quiet reflection, silent meditation, and structured team intercession.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a href="/visit" className="inline-flex items-center justify-center gap-2 text-[11px] font-bold tracking-[0.25em] uppercase bg-white text-black px-8 py-4 hover:bg-zinc-200 transition-colors group">
              View Hours & Coordinates <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>
      </section>

    </main>
  );
}