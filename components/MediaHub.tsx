"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Play, FileText, Headphones, BookOpen, Video } from "lucide-react";

const categories = [
  { id: "articles", label: "Articles", icon: FileText },
  { id: "music", label: "Music", icon: Headphones },
  { id: "podcasts", label: "Podcasts", icon: Headphones },
  { id: "resources", label: "Resources", icon: BookOpen },
  { id: "sermons", label: "Sermons", icon: Play },
  { id: "videos", label: "Videos", icon: Video },
];

const mediaData = {
  articles: [
    { title: "Cultivating intimacy with the Holy Spirit", meta: " • Theology", desc: "Intimacy is not found in the noise, but in the deliberate positioning of a yielded heart. This space is carved out exclusively to help you slow down, tune out the external chaos, and cultivate a raw, unhurried communion with the person of the Holy Spirit.", img: "/book2.jpg" },
    { title: "Navigating Seasons of Transition", meta: " • Theology Leadership", desc: "Transition is not a disruption of your purpose; it is the strategic recalibration of your path. We look past the fog of uncertainty to help you recognize the subtle invitations of God hidden within every ending and new beginning. ", img: "/book1.jpg" },
    { title: "The Power of a Consecrated Gathering", meta: "8 Min Read • Community", desc: "When a community moves past casual attendance and steps into collective consecration, the atmosphere shifts from a routine service to a dwelling place for God. This is where individual devotion converges into corporate power, setting a catalyst for genuine spiritual breakthrough.", img: "/pastorlorna7.jpg" },
  ],
  music: [
    { title: "Unbroken Incense (Live Album)", meta: "12 Tracks • Live Worship", desc: "Captured live at our global gathering. Raw, continuous corporate intercession suites.", img: "/hero1.jpg" },
    { title: "Altars of the City (Spontaneous Single)", meta: "9:14 Mins • Prophetic", desc: "Spontaneous prayer song recorded in the heart of Nairobi during midnight watch.", img: "/hero1.jpg" },
    { title: "Deep Contentment Devotional", meta: "5 Tracks • Instrumental", desc: "Soaking atmospheres structured explicitly to back extended periods of private devotion.", img: "/hero1.jpg" },
  ],
  podcasts: [
    { title: "EP 44: Voice His Decreed Authority", meta: "48 Mins • The Troop Podcast", desc: "This week we breakdown what it means to move past passive prayer requests into kingly decrees.", img: "/hero1.jpg" },
    { title: "EP 43: Building The Midnight Watch", meta: "52 Mins • The Troop Podcast", desc: "A tactical analysis of maintaining structural prayer cycles during dark cultural environments.", img: "/hero1.jpg" },
    { title: "EP 42: Defining Global Alignment", meta: "39 Mins • The Troop Podcast", desc: "Understanding how disparate intercessor cells lock into a singular divine operational pulse.", img: "/hero1.jpg" },
  ],
  resources: [
    { title: "8-Week Cluster Discipleship Guide", meta: "PDF Blueprint", desc: "The complete tactical manual for starting and multiplying localized prayer cells.", img: "/hero1.jpg" },
    { title: "The Fasting Framework Matrix", meta: "Digital Guide", desc: "A balanced structural manual for corporate physical consecration guidelines.", img: "/hero1.jpg" },
    { title: "Altar Building Liturgies", meta: "Print Resource", desc: "A collection of historic responsorial prayers written for multi-generational networks.", img: "/hero1.jpg" },
  ],
  sermons: [
    { title: "The Architecture of the Flame", meta: "Part 3 • Pastor Kevin Njuguna", desc: "Delving deep into Leviticus 6:13 to discover why God demands structural continuity on the altar.", img: "/hero1.jpg" },
    { title: "Consecrated and Commissioned", meta: "Part 2 • Pastor Kevin Njuguna", desc: "Breaking down the heavy spiritual implications of being fully set apart for city-wide breakthrough.", img: "/hero1.jpg" },
    { title: "The Cost of Corporate Inaction", meta: "Part 1 • Global Guest Speaker", desc: "An urgent prophetic mandate targeting the re-establishment of local prayer frameworks.", img: "/hero1.jpg" },
  ],
  videos: [
    { title: "The Troop Global Movement Docuseries", meta: "Short Cinematic Film", desc: "A raw look inside the lives of intercessors breaking spiritual ground across East Africa.", img: "/hero1.jpg" },
    { title: "Nairobi Altar Gathering Recap", meta: "Mini Documentary", desc: "Highlighting three consecutive nights of unbroken prayer, weeping, and heavy corporate intercession.", img: "/hero1.jpg" },
    { title: "The Heart of an Intercessor", meta: "Short Vignette Story", desc: "A personal spotlight profile tracing a community leader's journey through radical prayer.", img: "/hero1.jpg" },
  ],
};

type CatId = keyof typeof mediaData;

export default function MediaHub() {
  const [activeTab, setActiveTab] = useState<CatId>("articles");

  return (
    <section className="w-full bg-[#0B0B0C] text-white py-24 md:py-32 border-t border-zinc-900">
      <div className="w-full mx-auto px-6 md:px-12 lg:px-24 xl:px-32">
        
        {/* TEXT FRAMING INTRO SYSTEM */}
        <div className="max-w-3xl mb-16">
          <span className="text-[11px] font-bold tracking-[0.35em] uppercase text-emerald-400 block mb-4">
            Resource Collective
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light uppercase tracking-tight mb-4">
            Latest From Media
          </h2>
          <p className="text-zinc-400 text-sm md:text-base font-normal leading-relaxed max-w-xl">
            Content exploring Christian living, theology, and biblical encouragement for your walk with Jesus.
          </p>
        </div>

        {/* HIGH-END HORIZONTAL TAB FILTER BAR */}
        <div className="w-full border-b border-zinc-800/80 overflow-x-auto no-scrollbar mb-16 flex gap-2 md:gap-4">
          {categories.map((cat) => {
            const isActive = activeTab === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id as CatId)}
                className={`relative pb-6 text-xs font-bold tracking-[0.2em] uppercase transition-colors whitespace-nowrap focus:outline-none px-4 ${
                  isActive ? "text-emerald-400" : "text-zinc-500 hover:text-zinc-300"
                }`}
              >
                {cat.label}
                {isActive && (
                  <motion.div 
                    layoutId="activeMediaLine" 
                    className="absolute bottom-0 left-0 w-full h-[2px] bg-emerald-500" 
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* DYNAMIC SYMMETRIC MEDIA ENGINE */}
        <div className="w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 md:grid-cols-3 gap-y-12 gap-x-6 lg:gap-x-8"
            >
              {mediaData[activeTab]?.map((item, idx) => (
                <Link 
                  href={`/media/${activeTab}`} 
                  key={idx} 
                  className="group flex flex-col w-full cursor-pointer"
                >
                  {/* CARD IMAGE CONTAINER */}
                  <div className="relative w-full aspect-[16/10] bg-zinc-900 overflow-hidden mb-5 rounded-lg border border-zinc-900">
                    <Image
                      src={item.img}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover opacity-95 transition-all duration-700 ease-out group-hover:scale-[1.02] group-hover:opacity-100"
                    />
                  </div>

                  {/* CARD CONTENT LAYER */}
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-mono tracking-widest text-emerald-400 font-semibold uppercase">
                        {item.meta}
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-zinc-600 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                    </div>

                    <h3 className="text-xl font-light uppercase tracking-wide group-hover:text-emerald-400 transition-colors leading-snug">
                      {item.title}
                    </h3>
                    
                    <p className="text-zinc-400 text-xs md:text-sm leading-relaxed font-normal mt-1">
                      {item.desc}
                    </p>
                  </div>
                </Link>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* GLOBAL COLLECTIVE ARCHIVE BUTTON */}
          <div className="mt-20 pt-8 border-t border-zinc-900 flex justify-center sm:justify-start">
            <Link href={`/media/${activeTab}`} className="w-full sm:w-auto">
              <button className="w-full sm:w-auto text-[10px] font-black tracking-[0.25em] uppercase bg-emerald-500 text-white px-9 py-4.5 hover:bg-white hover:text-black transition-all duration-400 rounded-none shadow-md border border-emerald-500 hover:border-white whitespace-nowrap">
                View All {activeTab}
              </button>
            </Link>
          </div>

        </div>
        
      </div>
    </section>
  );
}