"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Radio, Clock, MapPin, ShieldAlert, ArrowRight, ExternalLink } from "lucide-react";

export default function FridayNightAltarPage() {
  return (
    <main className="w-full min-h-screen bg-[#0B0B0C] text-white pt-32 pb-24 md:pb-32 overflow-hidden">
      <div className="w-full mx-auto px-6 md:px-12 lg:px-16 xl:px-24">
        
        {/* TOP INTRO NARRATIVE */}
        <div className="max-w-4xl mb-16 md:mb-24">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-2.5 mb-5"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-[11px] font-bold tracking-[0.35em] uppercase text-emerald-400 block">
              Weekly Corporate Watch
            </span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl font-light uppercase tracking-tight mb-6 leading-[1.1]"
          >
            The Friday Night <span className="font-normal text-emerald-400">Altar</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-zinc-400 text-base md:text-lg font-normal leading-relaxed max-w-2xl"
          >
            Every single Friday, global intercessors build a singular divine operational pulse. We lock arms in raw, continuous corporate intercession suites to transform regional atmospheres.
          </motion.p>
        </div>

        {/* HERO SPLIT SYMMETRIC SECTION */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start mb-24">
          
          {/* LEFT COLUMN: VISUAL ARTWORK & TEXT ALIGNMENT */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="lg:col-span-5 flex flex-col gap-8"
          >
            <div className="relative w-full aspect-[4/5] bg-zinc-950 overflow-hidden border border-white/[0.05]">
              <Image
                src="/hero1.jpg" // Replace with a striking dark portrait/altar imagery
                alt="The Friday Night Altar Prayer Gathering"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover opacity-90 transition-transform duration-700 hover:scale-[1.02]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0C] via-transparent to-transparent opacity-60" />
            </div>

            {/* QUICK GRID METRICS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 bg-white/[0.02] border border-white/[0.04]">
                <Clock className="w-4 h-4 text-emerald-400 mb-3" />
                <h4 className="text-xs font-bold tracking-widest uppercase text-zinc-300 mb-1">Time & Rhythm</h4>
                <p className="text-xs text-zinc-500 leading-normal">Every Friday from 10:00 PM (EAT) / Midnight Watch cycles.</p>
              </div>
              <div className="p-5 bg-white/[0.02] border border-white/[0.04]">
                <MapPin className="w-4 h-4 text-emerald-400 mb-3" />
                <h4 className="text-xs font-bold tracking-widest uppercase text-zinc-300 mb-1">The Gateway</h4>
                <p className="text-xs text-zinc-500 leading-normal">Streaming live to global cells via Facebook Live.</p>
              </div>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: HIGH-END FACEBOOK EMBEDDED PLAYER CONTAINER */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="lg:col-span-7 w-full lg:sticky lg:top-28"
          >
            <div className="flex flex-col w-full bg-white/[0.02] border border-white/[0.06] p-4 sm:p-6 md:p-8">
              
              {/* PLAYER CONTROLS/HEADER */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-6 border-b border-white/[0.04]">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-emerald-500/10 text-emerald-400 rounded-none border border-emerald-500/20">
                    <Radio className="w-4 h-4 animate-pulse" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold tracking-wider uppercase text-white">Broadcast Engine</h3>
                    <p className="text-xs text-zinc-500">Live feed updates automatically upon broadcast transmission</p>
                  </div>
                </div>
                
                <a 
                  href="https://www.facebook.com/profile.php?id=61551064273891"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 text-[10px] font-bold tracking-widest uppercase border border-white/10 hover:border-emerald-500 px-4 py-2.5 hover:text-emerald-400 transition-all group whitespace-nowrap"
                >
                  Open in Facebook <ExternalLink className="w-3 h-3 text-zinc-500 group-hover:text-emerald-400 transition-colors" />
                </a>
              </div>

              {/* RESPONSIVE VIDEO CONTROLLER WRAPPER */}
              <div className="relative w-full aspect-video bg-black/50 border border-white/[0.04] shadow-2xl overflow-hidden group">
                <iframe 
                  src="https://www.facebook.com/plugins/video.php?href=https%3A%2F%2Fwww.facebook.com%2Fprofile.php%3Fid%3D61551064273891&show_text=false&width=560&t=0" 
                  className="absolute top-0 left-0 w-full h-full border-none overflow-hidden"
                  allowFullScreen={true} 
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                />
              </div>

              {/* BROADCAST DISCLAIMER AND RECOVERY CAPABILITY */}
              <div className="mt-6 flex items-start gap-3 bg-zinc-950/40 p-4 border border-white/[0.02]">
                <ShieldAlert className="w-4 h-4 text-zinc-500 mt-0.5 flex-shrink-0" />
                <p className="text-[11px] text-zinc-500 leading-relaxed">
                  Can&apos;t see the player interface? Facebook stream paths are secure. If your browser blocks tracking frames or you aren&apos;t signed in, hit the button above to align into the broadcast pipeline directly via your native apps.
                </p>
              </div>

            </div>
          </motion.div>

        </div>

        {/* BOTTOM SECTION: RADICAL CALL TO INTERCESSION */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="w-full border-t border-zinc-900 pt-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-8"
        >
          <div className="max-w-xl">
            <h3 className="text-xl font-light uppercase tracking-wide mb-2">Need personal prayer alignment?</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Our localized intercession cells remain open for processing petitions, burdens, and corporate prophetic declarations. Don&apos;t watch isolated.
            </p>
          </div>
          <a href="/prayer-hub" className="w-full md:w-auto">
            <button className="w-full md:w-auto text-[10px] font-black tracking-[0.25em] uppercase bg-emerald-500 text-white px-9 py-4.5 hover:bg-white hover:text-black transition-all duration-400 rounded-none shadow-md flex items-center justify-center gap-2 group whitespace-nowrap">
              Connect With A Cluster <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </button>
          </a>
        </motion.div>

      </div>
    </main>
  );
}