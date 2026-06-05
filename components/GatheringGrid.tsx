"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const engagements = [
  {
    title: "Friday Night Altar",
    subtitle: "Night Altar",
    actionText: "Get Directions & Times",
    href: "/visit",
    img: "/nightprayers.jpg", // Verbatim asset name maintained
  },
  {
    title: "Bible Study",
    subtitle: "Study",
    actionText: "Connect To Live Stream",
    href: "https://www.facebook.com/profile.php?id=61551064273891",
    img: "/biblestudy.jpg", 
  },
  {
    title: "The Visionary Oversight",
    subtitle: "Leadership & Oversight",
    actionText: "Meet Pastor Lorna",
    href: "/about",
    img: "/pastorlorna2.jpg", 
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
              Alignment Blocks
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-light uppercase tracking-tight leading-none">
              Where We <br />
              <span className="font-serif italic font-normal text-zinc-400 capitalize">Contend Together</span>
            </h2>
          </div>
          <p className="text-zinc-400 text-sm md:text-base max-w-sm font-normal leading-relaxed">
            Transition from isolated prayers into a unified, high-authority intercession framework. Plug into our weekly rhythms locally or globally.
          </p>
        </div>

        {/* TRIPLE CINEMATIC GRID SYSTEM */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-4 lg:gap-8">
          {engagements.map((item, idx) => (
            <Link 
              href={item.href} 
              key={idx}
              className="group relative block w-full aspect-[4/5] bg-zinc-950 overflow-hidden cursor-pointer"
              target={item.href.startsWith("http") ? "_blank" : undefined}
              rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
            >
              {/* IMAGE HOVER ZOOM FRAME */}
              <div className="absolute inset-0 w-full h-full z-0 pointer-events-none">
                <Image
                  src={item.img}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  // Removed grayscale, increased opacity to 95% on load so they are bright instantly
                  className="object-cover opacity-95 group-hover:scale-105 group-hover:opacity-100 transition-all duration-[800px] ease-[0.16, 1, 0.3, 1]"
                />
                {/* 
                  Lightened the gradient dramatically. 
                  It's transparent at the top so the flyer is clean, and scales up to black only at the very bottom 
                  to ensure your white text card action remains readable.
                */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent group-hover:from-emerald-950/90 transition-colors duration-700" />
              </div>

              {/* TEXT LAYOUT HOVER MATRICES */}
                       
              <div className="absolute inset-0 z-10 p-8 flex flex-col justify-between h-full">
                
                {/* Top Corner Subtitles (Original Minimal Style) */}
                <div className="flex justify-between items-start">
                  <span className="text-[10px] font-bold tracking-[0.25em] uppercase text-zinc-200 drop-shadow-md group-hover:text-white transition-colors duration-300">
                    {item.subtitle}
                  </span>
                </div>

                {/* Bottom Main Content Matrix */}
                <div className="flex flex-col gap-4 items-start">
                  
                  {/* Title Only: Wrapped in a clean, readable dark capsule background */}
                  <div className="bg-zinc-950/80 text-white px-5 py-3 rounded-xl backdrop-blur-sm border border-white/10 shadow-lg max-w-[95%]">
                    <h3 className="text-sm lg:text-1xl font-normal lowercase tracking-wide leading-tight text-emerald-400 group-hover:text-white transition-colors duration-300">
                      {item.title}
                    </h3>
                  </div>
                  
                  {/* Action Text (Original Minimal Style) */}
                  <div className="flex items-center gap-2 text-[10px] font-black tracking-[0.25em] uppercase text-emerald-400 group-hover:text-white transition-colors duration-300 pt-2 border-t border-white/20 group-hover:border-white/40 w-full">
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