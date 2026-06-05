"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDown, ShieldAlert, Compass, Zap } from "lucide-react";

const fader = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 1, ease: [0.16, 1, 0.3, 1] }
  }
};

// Defined foundations array to resolve mapping crash
const insights = [
  {
    icon: <ShieldAlert className="w-5 h-5 text-emerald-400" />,
    title: "Radical Accountability",
    subtitle: "Beyond Intentions",
    description: "Good intentions must be accompanied by good actions. We reject spiritual entitlement and passive excuses, choosing instead to prioritize visible, urgent kingdom transformation."
  },
  {
    icon: <Zap className="w-5 h-5 text-emerald-400" />,
    title: "The Law of Obedience",
    subtitle: "God's Love Language",
    description: "Obedience is the greenlight that triggers deeper alignment. Honoring God in small matters unlocks the weight of His voice and structural authority for greater assignments."
  },
  {
    icon: <Compass className="w-5 h-5 text-emerald-400" />,
    title: "Protecting The Altar",
    subtitle: "Discerning the Presence",
    description: "The Holy Spirit may arrive with a thundering voice, but He departs silently. We guard against confusing structural noise and raw gifting with His actual, abiding presence."
  }
];

export default function AboutPastorLorna() {
  return (
    <main className="w-full bg-[#0B0B0C] text-white overflow-hidden selection:bg-emerald-500 selection:text-black">
      
      {/* SECTION 1: EDITORIAL HERO (Side-by-Side Profile Layout) */}
      <section className="relative min-h-[85vh] flex items-center px-6 md:px-12 lg:px-24 xl:px-32 py-20 lg:py-32 w-full border-b border-zinc-900 bg-[#0F0F11]">
        
        {/* Soft, clean ambient backing (No dark masking needed) */}
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-emerald-500/[0.02] rounded-full filter blur-[100px] pointer-events-none" />

        <div className="w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center relative z-10">
          
          {/* LEFT SIDE: HEADER TYPOGRAPHY (Spans 7 Columns) */}
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={fader}
            className="lg:col-span-7 flex flex-col gap-6"
          >
            <div className="flex flex-col gap-3">
              <span className="text-xs font-mono font-bold tracking-[0.4em] uppercase text-emerald-400">
                The Visionary Oversight
              </span>
              <h1 className="text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-light uppercase tracking-tight leading-[1.05] text-zinc-100">
                Lady Pastor <br />
                <span className="font-serif italic font-normal text-zinc-400 capitalize">
                  Lorna Muteti
                </span>
              </h1>
            </div>
            
            <p className="text-zinc-400 text-sm md:text-base font-normal leading-relaxed max-w-md border-l border-zinc-800 pl-4 mt-2">
              Carrying a distinct spiritual mandate focused on radical alignment, strategic intercession, and guarding the active presence of God across nations.
            </p>

            <div className="flex items-center gap-3 text-[10px] font-bold tracking-widest uppercase text-zinc-500 mt-4">
              <span>Scroll to Explore</span>
              <motion.div 
                animate={{ y: [0, 4, 0] }} 
                transition={{ repeat: Infinity, duration: 2 }}
              >
                <ArrowDown className="w-3.5 h-3.5 text-emerald-400" />
              </motion.div>
            </div>
          </motion.div>

          {/* RIGHT SIDE: PREMIUM PORTRAIT ARCHETYPE WITH SHADOW FRAME (Spans 5 Columns) */}
          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="lg:col-span-5 flex justify-center lg:justify-end w-full"
          >
            {/* The Floating Drop Shadow Frame Container */}
            <div className="relative w-full max-w-[360px] aspect-[4/5] group">
              
              {/* 1. Behind-The-Image Shadow Box Overlay  */}
              <div className="absolute inset-0 bg-gradient-to-tr from-emerald-950/40 to-zinc-900/50 rounded-2xl translate-x-3 translate-y-3 border border-zinc-800/40 group-hover:translate-x-1.5 group-hover:translate-y-1.5 transition-transform duration-700 ease-out z-0" />
              
              {/* 2. Primary Image Frame */}
              <div className="relative w-full h-full rounded-2xl overflow-hidden border border-zinc-800 bg-zinc-900 shadow-2xl z-10 transition-transform duration-700 ease-out group-hover:scale-[1.005]">
                <Image
                  src="/pastorlorna2.jpg" 
                  alt="Lady Pastor Lorna Muteti Portrait"
                  fill
                  priority
                  className="object-cover opacity-95 transition-transform duration-[1.5s] ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent pointer-events-none" />
              </div>

            </div>
          </motion.div>

        </div>
      </section>

      {/* SECTION 2: THE MANDATE MANIFESTO (Split Content Framework) */}
      <section className="w-full py-24 md:py-32 lg:py-40 border-b border-zinc-900">
        <div className="w-full mx-auto px-6 md:px-12 lg:px-24 xl:px-32 grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-start">
          
          {/* Left Sticky Header + Secondary Embedded Image */}
          <div className="lg:col-span-4 flex flex-col gap-10 lg:sticky lg:top-32">
            <div className="flex flex-col gap-4">
              <span className="text-[10px] font-bold tracking-[0.35em] uppercase text-emerald-400">
                01 / Core Burden
              </span>
              <h2 className="text-2xl md:text-3xl font-light uppercase tracking-wide text-zinc-100">
                A Voice Set Apart For <span className="font-serif italic text-zinc-400 capitalize">True Transformation</span>
              </h2>
            </div>

            {/* Embedded Secondary Image Layout Block (Brenda Keya Dropshadow Archetype Style) */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full aspect-[4/3] group mt-2"
            >
              {/* Behind Image Shadow Box Overlay */}
              <div className="absolute inset-0 bg-gradient-to-tr from-[#131316] to-zinc-900/60 rounded-xl translate-x-2.5 translate-y-2.5 border border-zinc-800/40 group-hover:translate-x-1 group-hover:translate-y-1 transition-transform duration-500 z-0" />
              
              {/* Image Frame Wrapper */}
              <div className="relative w-full h-full rounded-xl overflow-hidden border border-zinc-800/80 bg-zinc-900 shadow-xl z-10">
                <Image
                  src="/pastorlorna6.jpg" 
                  alt="Lady Pastor Lorna Muteti Teaching View"
                  fill
                  className="object-cover opacity-90 transition-transform duration-[1.2s] group-hover:scale-102"
                />
              </div>
            </motion.div>
          </div>

          {/* Right Heavy Narrative Column */}
          <div className="lg:col-span-8 flex flex-col gap-8 text-zinc-400 text-base md:text-lg font-normal leading-relaxed max-w-3xl lg:pt-14">
            <p className="text-white text-xl md:text-2xl font-light font-serif italic border-l-2 border-emerald-500 pl-6 my-4">
              &quot;Every grace that people show you has an expiry date... You cannot always hide behind &apos;the spirit is willing but the flesh is weak&apos; to make foolish decisions. There must come a time when the scale tips.&quot;
            </p>
            <p>
              Lady Pastor Lorna Muteti stands as a distinct voice of correction, alignment, and spiritual strategic execution in modern ministry. She is driven by a stark blueprint: shifting the global body of Christ out of passive, cyclical infancy into highly mature, continuous, and operational intercessory authority.
            </p>
            <p>
              Her teachings strike heavily against structural entitlement and casual Christianity. Having recognized that the true metrics of walking with God are anchored entirely upon uncompromising obedience, she builds frameworks that cultivate intentional intercessors, intrepid worshippers, and fierce soul-winners across nations.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 3: THE PROPHETIC INSIGHT CARDS (The Pillars Matrix) */}
      <section className="w-full py-24 md:py-32 lg:py-40 bg-[#0E0E10]">
        <div className="w-full mx-auto px-6 md:px-12 lg:px-24 xl:px-32">
          
          {/* Header */}
          <div className="flex flex-col gap-4 mb-16 max-w-xl">
            <span className="text-[10px] font-bold tracking-[0.35em] uppercase text-emerald-400">
              02 / Teaching Foundations
            </span>
            <h2 className="text-3xl md:text-4xl font-light uppercase tracking-tight">
              A Blueprint of <span className="font-serif italic text-zinc-400 capitalize">Erected Boundaries</span>
            </h2>
            <p className="text-zinc-400 text-sm md:text-base font-normal mt-2">
              Extracted directly from years of keeping watch, these parameters serve as the structural guidelines for anyone aligning with the movement.
            </p>
          </div>

          {/* Triple Luxury Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {insights.map((card, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="group relative flex flex-col justify-between p-8 bg-[#131316] border border-zinc-900 rounded-2xl hover:border-emerald-500/30 hover:bg-[#16161A] transition-all duration-500 shadow-xl"
              >
                <div className="flex flex-col gap-6">
                  {/* Icon Wrapper */}
                  <div className="w-12 h-12 rounded-xl bg-zinc-950 flex items-center justify-center border border-zinc-800 group-hover:border-emerald-500/20 transition-colors">
                    {card.icon}
                  </div>
                  
                  {/* Titles */}
                  <div className="flex flex-col gap-1">
                    <span className="text-[10px] font-bold tracking-widest uppercase text-zinc-500 group-hover:text-emerald-400 transition-colors">
                      {card.subtitle}
                    </span>
                    <h3 className="text-xl font-normal uppercase tracking-wide text-zinc-100">
                      {card.title}
                    </h3>
                  </div>

                  {/* Body Description */}
                  <p className="text-zinc-400 text-sm font-normal leading-relaxed">
                    {card.description}
                  </p>
                </div>
                
                {/* Decorative Accent Anchor Line */}
                <div className="w-full h-[2px] bg-zinc-900 mt-8 group-hover:bg-emerald-500/40 transition-colors duration-500" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: THE CALL TO ALTAR (High Commitment Layout) */}
      <section className="relative w-full py-24 md:py-32 lg:py-40 overflow-hidden border-t border-zinc-900">
        {/* Soft atmospheric gradient glow panel */}
        <div className="absolute right-0 bottom-0 w-[500px] h-[500px] bg-emerald-500/5 rounded-full filter blur-[120px] pointer-events-none" />
        
        <div className="w-full mx-auto px-6 md:px-12 lg:px-24 xl:px-32 text-center flex flex-col items-center gap-8 max-w-4xl relative z-10">
          <span className="text-[10px] font-bold tracking-[0.4em] uppercase text-emerald-400">
            03 / Direct Alignment
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light uppercase tracking-tight leading-tight text-zinc-100">
            Frustrating heaven’s investment <br />
            <span className="font-serif italic font-normal text-zinc-500 capitalize">is no longer an option.</span>
          </h2>
          <p className="text-zinc-400 text-sm md:text-base font-normal max-w-xl leading-relaxed">
            If you ever reach a position where there is no check in your spirit, pause, walk backward, and revisit the last instructions given by God. Take your watch on the prayer wall today.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-4 mt-4 w-full sm:w-auto">
            <a 
              href="/visit" 
              className="w-full sm:w-auto px-8 py-4 bg-emerald-500 text-black text-xs font-black tracking-widest uppercase rounded-xl hover:bg-white hover:text-black transition-colors duration-300 text-center shadow-lg"
            >
              Align Locally (Ruiru)
            </a>
            <a 
              href="https://www.facebook.com/profile.php?id=61551064273891"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 bg-transparent text-white border border-zinc-800 text-xs font-black tracking-widest uppercase rounded-xl hover:bg-zinc-900 hover:border-zinc-700 transition-colors duration-300 text-center"
            >
              Connect to the Global Grid
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}