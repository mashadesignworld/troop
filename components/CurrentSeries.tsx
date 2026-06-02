"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Play, BookOpen, Library } from "lucide-react";

export default function CurrentSeries() {
  return (
    <section className="w-full bg-white text-zinc-900 py-20 md:py-28 lg:py-36 border-t border-zinc-100">
      <div className="w-full mx-auto px-6 md:px-12 lg:px-24 xl:px-32">
        
        {/* LAYOUT GRID CONTAINER */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* LEFT: THE ARTWORK BLOCK (Spans 6 Columns) */}
          <div className="grid grid-cols-1 lg:col-span-6">
            <div className="relative w-full aspect-[16/10] sm:aspect-[4/3] md:aspect-[16/10] lg:aspect-[1/1] bg-zinc-950 overflow-hidden shadow-sm group">
              <Image
                src="/troopwhite.jpg" // Replace with your high-concept typographic or moody textless artwork
                alt="Current Sermon Series Artwork"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.03]"
              />
              {/* Subtle architectural framing lines inside the image box */}
              <div className="absolute inset-0 border border-black/5 pointer-events-none" />
            </div>
          </div>

          {/* RIGHT: TEXT SYSTEM & RESOURCE ACTION LIST (Spans 6 Columns) */}
          <div className="flex flex-col lg:col-span-6 lg:pl-4 xl:pl-12">
            
            {/* Header Meta Tags */}
            <div className="flex items-center gap-3 mb-6">
              <span className="text-[10px] font-bold tracking-[0.35em] uppercase px-2.5 py-1 bg-zinc-900 text-white rounded-sm">
                Current Series
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              <span className="text-[11px] font-medium tracking-wider text-zinc-400 uppercase">
                Part 4 of 8
              </span>
            </div>

            {/* Typography Stack */}
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-light uppercase tracking-tight text-zinc-900 leading-[1.05] mb-6">
              The Blueprint <br />
              <span className="font-serif italic font-normal text-zinc-500 capitalize">
                of the Altar
              </span>
            </h2>

            <p className="text-zinc-600 text-sm md:text-base font-normal leading-relaxed max-w-xl mb-8">
              An exhaustive analysis of Old Testament frameworks of continuous devotion, translating physical structural models into a modern, uncompromised global framework for intercession.
            </p>

            {/* Scriptural Anchor Box */}
            <div className="flex gap-4 border-l-2 border-emerald-500 pl-4 py-1 mb-10 bg-zinc-50/60 max-w-lg">
              <BookOpen className="w-4 h-4 text-zinc-400 mt-0.5 shrink-0" />
              <div>
                <span className="block text-[11px] font-bold tracking-wider uppercase text-zinc-400">
                  Scriptural Anchor
                </span>
                <p className="text-zinc-800 text-xs md:text-sm font-medium mt-0.5">
                  Leviticus 6:13 — &quot;The fire must be kept burning on the altar continuously; it must not go out.&quot;
                </p>
              </div>
            </div>

            {/* QUICK LINK DIRECTORY LIST */}
            <div className="flex flex-col border-t border-zinc-100 max-w-xl">
              
              <Link href="/watch/latest" className="group flex items-center justify-between py-4 border-b border-zinc-100 hover:bg-zinc-50/50 px-2 transition-all duration-200">
                <div className="flex items-center gap-4">
                  <Play className="w-4 h-4 text-zinc-400 group-hover:text-emerald-600 transition-colors" />
                  <span className="text-xs md:text-sm font-semibold tracking-wide text-zinc-800 uppercase group-hover:text-black">
                    Stream Latest Message
                  </span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-zinc-300 group-hover:text-zinc-900 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>

              <Link href="/resources/guides" className="group flex items-center justify-between py-4 border-b border-zinc-100 hover:bg-zinc-50/50 px-2 transition-all duration-200">
                <div className="flex items-center gap-4">
                  <BookOpen className="w-4 h-4 text-zinc-400 group-hover:text-emerald-600 transition-colors" />
                  <span className="text-xs md:text-sm font-semibold tracking-wide text-zinc-800 uppercase group-hover:text-black">
                    Download Cluster Guides
                  </span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-zinc-300 group-hover:text-zinc-900 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>

              <Link href="/series-archive" className="group flex items-center justify-between py-4 border-b border-zinc-100 hover:bg-zinc-50/50 px-2 transition-all duration-200">
                <div className="flex items-center gap-4">
                  <Library className="w-4 h-4 text-zinc-400 group-hover:text-emerald-600 transition-colors" />
                  <span className="text-xs md:text-sm font-semibold tracking-wide text-zinc-800 uppercase group-hover:text-black">
                    Browse All Past Series
                  </span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-zinc-300 group-hover:text-zinc-900 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}