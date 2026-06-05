"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

const pillars = [
  {
    num: "01",
    title: "Global Prayer Altars",
    description: "Raising a continuous incense of intercession across cities, breaking spiritual atmospheres, and establishing places of persistent encounter.",
  },
  {
    num: "02",
    title: "Spiritual Authority",
    description: "Moving past passive prayers to voice His decreed authority—contending boldly for the awakening of nations and the restoration of truth.",
  },
  {
    num: "03",
    title: "Consecrated Devotion",
    description: "Cultivating a lifestyle entirely consumed by His presence. We are a collective set apart, refusing to offer that which costs us nothing.",
  },
];

export default function AboutCore() {
  return (
    <section className="relative w-full bg-white text-zinc-950 py-24 md:py-32 lg:py-40 overflow-hidden">
      <div className="w-full mx-auto px-6 md:px-12 lg:px-24 xl:px-32">
        
        {/* ASYMMETRIC GRID LAYER */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-start">
          
          {/* LEFT COLUMN: FIXED EDITORIAL ARCHETYPE (Spans 5 Columns) */}
          <div className="lg:col-span-5 flex flex-col gap-6 lg:sticky lg:top-32">
            <span className="text-[11px] font-bold tracking-[0.35em] uppercase text-emerald-600">
              Our Identity
            </span>
            
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-light uppercase tracking-tight leading-[1.1] max-w-md text-zinc-900">
              A collective <br />
              <span className="font-serif italic font-normal text-zinc-500 capitalize">
                set apart to contend
              </span> <br />
              for awakening.
            </h2>
            
            {/* PARAPHRASED TEXT INTEGRATION */}
            <p className="text-zinc-600 text-sm md:text-base font-normal leading-relaxed max-w-md mt-2">
              The Troop is not a weekly venue—it is a global network of radical intercessors, intrepid worshippers, and fiery soul-winners. We are an alignment-driven community entirely consumed by the urge to establish continuous, unbroken prayer frameworks across the earth.
            </p>

            <Link href="/our-story" className="group flex items-center gap-2 mt-4 text-[11px] font-black tracking-[0.25em] uppercase text-zinc-500 hover:text-zinc-900 transition-colors duration-300">
              Read The Manifesto
              <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400 group-hover:text-zinc-900 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            
            <div className="relative w-full max-w-[85%] aspect-[3/4] bg-zinc-100 mt-8 overflow-hidden group select-none hidden md:block">
              <Image
                src="/pastorlorna1.jpg" // Swap with an atmospheric texture, empty room, or wide prayer landscape
                alt="Atmospheric prayer environment"
                fill
                sizes="(max-width: 1024px) 40vw, 25vw"
                className="object-cover opacity-85 grayscale filter contrast-[1.05] transition-transform duration-1000 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white/10" />
            </div>
          </div>

          {/* RIGHT COLUMN: STACKED VALUES & IMMERSIVE MEDIA (Spans 7 Columns) */}
          <div className="lg:col-span-7 flex flex-col gap-16 md:gap-24">
            
            {/* HERO STATEMENT IMAGE DROPAWAY */}
            <div className="relative w-full aspect-[16/10] bg-zinc-100 overflow-hidden select-none group">
              <Image
                src="/church1.jpg" // Swap with a powerful close-up prayer shot or altar setup
                alt="Altar Devotion"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover opacity-90 grayscale group-hover:grayscale-0 group-hover:scale-[1.01] transition-all duration-1000 ease-out"
              />
              {/* Soft vignette matching the new bright page flow */}
              <div className="absolute inset-0 bg-gradient-to-t from-white/20 via-transparent to-transparent" />
            </div>

            {/* THE PILLARS STACK */}
            <div className="flex flex-col border-t border-zinc-200">
              {pillars.map((pillar, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-8 md:py-12 border-b border-zinc-200 group cursor-pointer"
                >
                  {/* Index Counter */}
                  <div className="md:col-span-2 text-xs font-mono tracking-widest text-emerald-600 font-semibold pt-1">
                    {pillar.num}
                  </div>
                  
                  {/* Pillar Content */}
                  <div className="md:col-span-10 flex flex-col gap-2">
                    <h3 className="text-xl md:text-2xl font-light uppercase tracking-wide text-zinc-900 group-hover:text-emerald-600 transition-colors duration-400">
                      {pillar.title}
                    </h3>
                    <p className="text-zinc-600 text-sm md:text-base font-normal leading-relaxed max-w-xl">
                      {pillar.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

          </div>

        </div>
        
      </div>
    </section>
  );
}