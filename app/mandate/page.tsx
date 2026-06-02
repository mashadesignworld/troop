"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDown, Plus, Minus } from "lucide-react";

const coreValues = [
  {
    id: "v1",
    num: "01",
    title: "Uncompromising Truth",
    description: "We are unconditionally anchored in the historical, expository, and theological framework of scripture. Culture shifts, but the foundational text remains unalterable.",
  },
  {
    id: "v2",
    num: "02",
    title: "Radical Community",
    description: "We do not view church as a Sunday event to attend, but a daily identity to live out. True transformation happens inside transparent, localized spaces.",
  },
  {
    id: "v3",
    num: "03",
    title: "Sacrificial Mission",
    description: "We are not a club to be coddled; we are a base to be deployed. We route our metrics, resources, and people to reach the broken spaces of our cities.",
  },
];

const beliefsData = [
  { 
    title: "The Scriptures", 
    detail: "We believe the Holy Bible is the fully inspired word of God, infallible in its original manuscripts, and serves as the absolute, final authority for all matters of faith, life, and governance." 
  },
  { 
    title: "The Triune God", 
    detail: "We believe in one eternal God existing infinitely in three distinct personas: God the Father, God the Son, and God the Holy Spirit—equal in power, essence, and glory." 
  },
  { 
    title: "The Human Condition", 
    detail: "We believe humanity was created in perfection but fell via historical rebellion. Apart from the restorative, unearned grace of Jesus Christ, all people are spiritually separated from God." 
  },
  { 
    title: "The Restoration & Salvation", 
    detail: "Salvation is entirely a work of God's free grace, received through personal faith alone in the structural substitutionary death and physical resurrection of Jesus." 
  }
];

export default function MandatePage() {
  const [openBelief, setOpenBelief] = useState<number | null>(null);

  return (
    <main className="w-full bg-[#FAFAFA] text-[#18181B] min-h-screen font-sans selection:bg-[#16241D] selection:text-white">
      
      {/* 1. EDITORIAL FOREST GREEN HERO — Provides structural contrast for the navbar */}
      <section className="w-full pt-44 pb-28 bg-[#16241D] text-white border-b border-zinc-900">
        <div className="w-full mx-auto px-6 md:px-12 lg:px-24 xl:px-32">
          <span className="text-[10px] font-bold tracking-[0.4em] uppercase text-emerald-200/50 block mb-6">
            Our DNA & Identity
          </span>
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8">
              <h1 className="text-4xl sm:text-5xl md:text-7xl font-light uppercase tracking-tight leading-[1.05] text-white">
                To build a culture <br />
                <span className="font-normal border-b-2 border-white/20 pb-2">that honors Jesus</span> <br />
                in everything we do.
              </h1>
            </div>
            <div className="lg:col-span-4 lg:pt-4">
              <p className="text-zinc-300 text-sm md:text-base leading-relaxed font-light">
                The Mandate represents our active blueprint. We are an intentionally structured community committed to contextual cultural engagement and firm theological alignment.
              </p>
              <a href="#narrative" className="inline-flex items-center gap-2 text-[10px] font-bold tracking-widest uppercase text-white mt-8 group">
                Read Our Story <ArrowDown className="w-3 h-3 group-hover:translate-y-1 transition-transform" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ARCHITECTURAL WIDE GRAPHIC ROW */}
      <section id="narrative" className="relative w-full h-[60vh] md:h-[75vh] bg-[#09090B]">
        <Image
          src="/hero1.jpg"
          alt="Our Collective Vision"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-60 grayscale contrast-125"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#FAFAFA] via-transparent to-transparent" />
      </section>

      {/* 3. HISTORICAL NARRATIVE & THE SPLIT */}
      <section className="w-full py-24 md:py-32 bg-[#FAFAFA]">
        <div className="w-full mx-auto px-6 md:px-12 lg:px-24 xl:px-32">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24">
            
            {/* Left side sticky-ready label */}
            <div className="lg:col-span-4">
              <span className="text-[10px] font-mono text-zinc-400 tracking-widest block mb-3">01 / HISTORICAL CONTEXT</span>
              <h2 className="text-2xl md:text-3xl font-light uppercase tracking-tight text-zinc-900">Where We Began</h2>
            </div>
            
            {/* Right side narrative block */}
            <div className="lg:col-span-8 flex flex-col gap-8 text-zinc-600 text-base md:text-lg font-light leading-relaxed max-w-3xl">
              <p>
                Founded on clean structural principles, our community emerged out of a desire to build a highly transparent space that bridges rigorous theological thinking with raw, everyday communal action. We rejected the performance metrics of modern consumer gatherings.
              </p>
              <blockquote className="border-l-2 border-[#16241D] pl-6 my-4 text-zinc-900 font-normal uppercase text-lg md:text-xl tracking-wide">
                &apos;We are built not for comfort, but to act as a deployment base for individuals seeking to change their communities.&quot;
              </blockquote>
              <p>
                Today, operating across dynamic urban footprints, our framework empowers thousands to serve across community lines. Whether organizing organic infrastructure locally or establishing training outposts globally, our mandate remains completely fixed.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 4. STRUCTURAL VALUES MATRIX */}
      <section className="w-full py-24 bg-white border-t border-b border-zinc-100">
        <div className="w-full mx-auto px-6 md:px-12 lg:px-24 xl:px-32">
          <div className="max-w-3xl mb-20">
            <span className="text-[10px] font-mono text-zinc-400 tracking-widest block mb-3">02 / INTERACTION POINTS</span>
            <h2 className="text-3xl md:text-5xl font-light uppercase tracking-tight text-zinc-900">Our Pillars</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 border-t border-zinc-100 pt-12">
            {coreValues.map((val) => (
              <div key={val.id} className="flex flex-col group">
                <span className="text-xs font-mono text-zinc-300 group-hover:text-[#16241D] transition-colors mb-4 block">
                  {val.num}
                </span>
                <h3 className="text-xl font-bold uppercase tracking-wider text-zinc-900 mb-4">
                  {val.title}
                </h3>
                <p className="text-zinc-500 text-sm leading-relaxed font-light">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. HIGH-CONTRAST THEOLOGICAL DECLARATIONS ACCORDION */}
      <section className="w-full py-24 md:py-32 bg-[#FAFAFA]">
        <div className="w-full mx-auto px-6 md:px-12 lg:px-24 xl:px-32 max-w-4xl">
          <div className="text-center mb-20">
            <span className="text-[10px] font-bold text-zinc-400 tracking-widest block mb-3">03 / DOCTRINAL CODES</span>
            <h2 className="text-3xl md:text-4xl font-light uppercase tracking-tight text-zinc-900">What We Affirm</h2>
          </div>

          <div className="border-t border-zinc-200">
            {beliefsData.map((belief, idx) => {
              const isOpen = openBelief === idx;
              return (
                <div key={idx} className="border-b border-zinc-200 w-full">
                  <button
                    onClick={() => setOpenBelief(isOpen ? null : idx)}
                    className="w-full py-6 md:py-8 flex justify-between items-center text-left focus:outline-none group"
                  >
                    <span className="text-base md:text-lg font-light tracking-wide uppercase text-zinc-900 group-hover:text-[#16241D] transition-colors">
                      {belief.title}
                    </span>
                    <div className="p-2 border border-zinc-200 rounded-none bg-white text-zinc-600 group-hover:border-zinc-400 transition-colors">
                      {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                    </div>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.04, 0.62, 0.23, 0.98] }}
                        className="overflow-hidden"
                      >
                        <p className="pb-8 text-zinc-500 text-sm md:text-base leading-relaxed font-light max-w-3xl">
                          {belief.detail}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. CALL TO ACTION */}
      <section className="w-full py-24 bg-zinc-950 text-white border-t border-zinc-900 text-center">
        <div className="w-full mx-auto px-6 max-w-2xl">
          <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-zinc-500 block mb-4">Ready for Next Steps?</span>
          <h2 className="text-2xl md:text-4xl font-light uppercase tracking-wide mb-8">See the Mandate in Real Time</h2>
          <p className="text-zinc-400 text-sm font-light leading-relaxed mb-10 max-w-lg mx-auto">
            The easiest way to understand what drives us is to jump straight into our upcoming weekend gatherings.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a href="/visit" className="text-[11px] font-bold tracking-[0.25em] uppercase bg-white text-black px-8 py-4 hover:bg-zinc-200 transition-colors">
              Plan A Sunday Visit
            </a>
          </div>
        </div>
      </section>

    </main>
  );
}