"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const locations = [
  {
    title: "Watch Broadcasts",
    subtitle: "Global Livestreams",
    actionText: "Join the stream",
    href: "/watch-live",
    img: "/hero1.jpg", // Replace with high-energy crowd/altar asset
  },
  {
    title: "Prayer Clusters",
    subtitle: "Local Intercession Units",
    actionText: "Locate a troop",
    href: "/prayer-hub",
    img: "/hero1.jpg", // Replace with intimate community prayer asset
  },
  {
    title: "The School of Altar",
    subtitle: "Leadership Formation",
    actionText: "View curriculum",
    href: "/training",
    img: "/hero1.jpg", // Replace with focused training/bible environment asset
  },
];

export default function GatheringGrid() {
  return (
    <section className="w-full bg-[#0B0B0C] text-white py-24 md:py-32 lg:py-40 overflow-hidden border-t border-zinc-900">
      <div className="w-full mx-auto px-6 md:px-12 lg:px-24 xl:px-32">
        
        {/* UPPER HEADER BAR */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-zinc-800 pb-10 mb-16 gap-6">
          <div className="flex flex-col gap-4">
            <span className="text-[11px] font-bold tracking-[0.35em] uppercase text-emerald-400">
              Gathering Spaces
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-light uppercase tracking-tight leading-none">
              Where We <br />
              <span className="font-serif italic font-normal text-zinc-400 capitalize">Contend Together</span>
            </h2>
          </div>
          <p className="text-zinc-400 text-sm md:text-base max-w-sm font-normal leading-relaxed">
            Move from isolated prayers into structured, high-authority intercession grids. Find your alignment block below.
          </p>
        </div>

        {/* TRIPLE CINEMATIC GRID SYSTEM */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-4 lg:gap-8">
          {locations.map((item, idx) => (
            <Link 
              href={item.href} 
              key={idx}
              className="group relative block w-full aspect-[4/5] bg-zinc-950 overflow-hidden cursor-pointer"
            >
              {/* IMAGE HOVER ZOOM FRAME */}
              <div className="absolute inset-0 w-full h-full z-0 pointer-events-none">
                <Image
                  src={item.img}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover opacity-50 grayscale contrast-115 group-hover:scale-105 group-hover:opacity-75 group-hover:grayscale-0 transition-all duration-[800px] ease-[0.16, 1, 0.3, 1]"
                />
                {/* Complex Vignette Gradient to anchor the dynamic layout typography */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-black/20 group-hover:from-emerald-950/80 transition-colors duration-700" />
              </div>

              {/* TEXT LAYOUT HOVER MATRICES */}
              <div className="absolute inset-0 z-10 p-8 flex flex-col justify-between h-full">
                
                {/* Top Corner Subtitles */}
                <div className="flex justify-between items-start">
                  <span className="text-[10px] font-bold tracking-[0.25em] uppercase text-zinc-400 group-hover:text-white transition-colors duration-300">
                    {item.subtitle}
                  </span>
                </div>

                {/* Bottom Main Content Matrix */}
                <div className="flex flex-col gap-4">
                  <h3 className="text-2xl lg:text-3xl font-light uppercase tracking-wide leading-tight text-white">
                    {item.title}
                  </h3>
                  
                  <div className="flex items-center gap-2 text-[10px] font-black tracking-[0.25em] uppercase text-emerald-400 group-hover:text-white transition-colors duration-300 pt-2 border-t border-white/10 group-hover:border-white/30">
                    <span>{item.actionText}</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </div>
                </div>

              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}