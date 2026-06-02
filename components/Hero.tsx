"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative w-full min-h-screen bg-[#0B0B0C] flex items-center overflow-hidden">
      
      {/* CINEMATIC BACKGROUND MEDIA LAYER */}
     {/* CINEMATIC BACKGROUND MEDIA LAYER */}
<div className="absolute inset-0 w-full h-full z-0 select-none pointer-events-none">
  <Image
    src="/hero1.jpg"
    alt="The Troop Prayer Gathering"
    fill
    priority
    sizes="100vw"
    className="object-cover object-center opacity-65 scale-100 transition-transform duration-1000"
  />
  {/* Premium AustinStone-style Matte Vignette Gradients — Lowered top mask opacity to allow glass blur */}
  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0C] via-[#0B0B0C]/30 to-[#0B0B0C]/20" />
  <div className="absolute inset-0 bg-gradient-to-r from-[#0B0B0C] via-[#0B0B0C]/40 to-transparent" />
</div>

      {/* CORE FRAME CONTENT CONTROLLER */}
      <div className="w-full mx-auto px-6 md:px-12 lg:px-24 xl:px-32 relative z-10">
        
        {/* TEXT CONTENT CONTAINER */}
        {/* Shifted over via lg:pl-16 to perfectly align with the massive logo drop zone */}
        <div className="max-w-4xl mt-24 md:mt-32 lg:mt-12 lg:pl-16 flex flex-col gap-6 md:gap-8">
          
          {/* TRACKED SUBHEADER */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-4"
          >
            <span className="text-[11px] font-bold tracking-[0.35em] uppercase text-emerald-400">
              The Troop Prayer Movement
            </span>
          </motion.div>

          {/* EDITORIAL MAIN HEADLINE */}
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light uppercase tracking-tight text-white leading-[1.05]"
          >
            To Know Him Deeply. <br />
            <span className="font-serif italic font-normal tracking-normal text-zinc-300 capitalize">
              To voice His authority.
            </span>
          </motion.h1>

          {/* COMPACT CLEAN DESCRIPTION */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-sm md:text-base text-zinc-400 max-w-xl font-normal leading-relaxed tracking-wide"
          >
            We are a collective network of intercessors set apart to build global prayer altars, contend for awakening in our cities, and live lives completely consumed by His presence.
          </motion.p>

          {/* MATTE REFINED BUTTON MATRIX */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mt-4"
          >
            {/* Primary Action Button */}
            <Link href="/prayer-hub" className="group">
              <button className="w-full sm:w-auto text-[11px] font-black tracking-[0.25em] uppercase bg-emerald-500 text-[#0B0B0C] px-8 py-5 rounded-none hover:bg-white hover:text-emerald-500 transition-all duration-400 flex items-center justify-center gap-3 shadow-2xl">
                Find A Cluster
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </Link>

            {/* Secondary Action Button */}
            <Link href="/watch-live" className="group">
              <button className="w-full sm:w-auto text-[11px] font-black tracking-[0.25em] uppercase bg-white/[0.02] hover:bg-white/[0.08] text-white border border-white/[0.08] hover:border-white/[0.2] px-8 py-5 rounded-none transition-all duration-400 flex items-center justify-center gap-3">
                <Play className="w-3 h-3 fill-white text-white translate-y-[-0.5px]" />
                Watch Broadcasts
              </button>
            </Link>
          </motion.div>

        </div>
      </div>

      {/* SOFT BOTTOM GRAPHIC FADE */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[#0B0B0C] to-transparent pointer-events-none z-10" />
    </section>
  );
}