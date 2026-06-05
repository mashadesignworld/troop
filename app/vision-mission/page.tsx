"use client";

import { motion, Variants } from "framer-motion";
import { Eye, Target, Compass, Flame, ShieldCheck, Users } from "lucide-react";

// Robust Framer Motion variants typed safely to prevent red lines
const faderUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 1, ease: [0.16, 1, 0.3, 1] }
  }
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

const coreValues = [
  {
    icon: <Flame className="w-5 h-5 text-emerald-400" />,
    title: "Uncompromising Consecration",
    description: "We guard the altar of private and corporate devotion, keeping our hands clean and hearts entirely set apart for His structural instructions."
  },
  {
    icon: <Compass className="w-5 h-5 text-emerald-400" />,
    title: "Radical Alignment",
    description: "We shift believers out of passive, cyclical infancy into highly mature, continuous, and operational intercessory authority."
  },
  {
    icon: <ShieldCheck className="w-5 h-5 text-emerald-400" />,
    title: "Absolute Obedience",
    description: "We honor God in the microscopic instructions. Obedience is our greenlight, unlocking the true weight of His voice and authentic authority."
  },
  {
    icon: <Users className="w-5 h-5 text-emerald-400" />,
    title: "Territorial Impact",
    description: "We do not gather simply to occupy seats; we build a corporate wall of prayer that actively reshapes regions and builds intrepid soul-winners."
  }
];

export default function VisionMissionPage() {
  return (
    <main className="w-full bg-[#0B0B0C] text-white overflow-hidden selection:bg-emerald-500 selection:text-black min-h-screen font-sans">
      
      {/* SECTION 1: CINEMATIC EDITORIAL HERO */}
      <section className="relative min-h-[75vh] flex items-center justify-center px-6 md:px-12 lg:px-24 xl:px-32 py-20 bg-[#0F0F11] border-b border-zinc-900">
        {/* Soft, intentional ambient backing glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-emerald-500/[0.02] rounded-full filter blur-[120px] pointer-events-none" />

        <div className="w-full max-w-4xl mx-auto text-center z-10 flex flex-col items-center gap-6">
          <motion.span 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-xs font-mono font-bold tracking-[0.4em] uppercase text-emerald-400 block"
          >
            Our Existential Mandate
          </motion.span>
          
          <motion.h1 
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-7xl font-light uppercase tracking-tight leading-[1.05] text-zinc-100"
          >
            The Blueprint & <br />
            <span className="font-serif italic font-normal text-zinc-400 capitalize">
              The Strategic Charge
            </span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-zinc-400 text-sm md:text-base font-normal max-w-xl leading-relaxed border-t border-zinc-800/80 pt-6 mt-4"
          >
            We are not built on loose human ambitions. We are anchored by a stark spiritual architecture designed to anchor the soul and enforce kingdom parameters in this generation.
          </motion.p>
        </div>
      </section>

      {/* SECTION 2: THE VISION & MISSION SYSTEM (SPLIT HORIZONTAL CONTENT) */}
      <section className="w-full py-24 md:py-32 border-b border-zinc-900 bg-[#0B0B0C]">
        <div className="w-full mx-auto px-6 md:px-12 lg:px-24 xl:px-32 max-w-7xl flex flex-col gap-24">
          
          {/* THE VISION TRACK */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={faderUp}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start border-t border-zinc-900 pt-12"
          >
            <div className="lg:col-span-4 flex items-center gap-3 lg:sticky lg:top-32">
              <div className="w-10 h-10 rounded-xl bg-zinc-900 flex items-center justify-center border border-zinc-800">
                <Eye className="w-4 h-4 text-emerald-400" />
              </div>
              <span className="text-xs font-bold tracking-[0.3em] uppercase text-zinc-500">
                01 / THE VISION
              </span>
            </div>
            
            <div className="lg:col-span-8 flex flex-col gap-6">
              <h2 className="text-2xl md:text-4xl font-light uppercase tracking-wide text-zinc-100 leading-snug">
                To raise a global wall of <span className="font-serif italic text-zinc-400 capitalize">consecrated intercessors</span> operating in mature spiritual authority.
              </h2>
              <p className="text-zinc-400 text-sm md:text-base leading-relaxed font-light max-w-2xl">
                We envision a global body of believers completely broken out of passive, casual Christianity. Our target is the erection of regional altars built on structural holiness, where the continuous, uncompromised weight of God&apos;s presence can safely rest and find an abiding home.
              </p>
            </div>
          </motion.div>

          {/* THE MISSION TRACK */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={faderUp}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start border-t border-zinc-900 pt-12"
          >
            <div className="lg:col-span-4 flex items-center gap-3 lg:sticky lg:top-32">
              <div className="w-10 h-10 rounded-xl bg-zinc-900 flex items-center justify-center border border-zinc-800">
                <Target className="w-4 h-4 text-emerald-400" />
              </div>
              <span className="text-xs font-bold tracking-[0.3em] uppercase text-zinc-500">
                02 / THE MISSION
              </span>
            </div>
            
            <div className="lg:col-span-8 flex flex-col gap-6">
              <h2 className="text-2xl md:text-4xl font-light uppercase tracking-wide text-zinc-100 leading-snug">
                Cultivating uncompromising intimacy with the Spirit through <span className="font-serif italic text-zinc-400 capitalize">radical obedience</span> and prayer.
              </h2>
              <p className="text-zinc-400 text-sm md:text-base leading-relaxed font-light max-w-2xl">
                Our mission is carried out through meticulous spiritual discipleship, striking heavily against religious entitlement. By establishing localized sanctuary hubs and global intercessory networks, we equip believers to step onto the prayer wall, master strategic spiritual warfare, and preserve the genuine moves of God across territories.
              </p>
            </div>
          </motion.div>

        </div>
      </section>

      {/* SECTION 3: THE CORE PILLARS MATRIX */}
      <section className="w-full py-24 md:py-32 lg:py-40 bg-[#0E0E10]">
        <div className="w-full mx-auto px-6 md:px-12 lg:px-24 xl:px-32 max-w-7xl">
          
          <div className="flex flex-col gap-4 mb-20 max-w-xl">
            <span className="text-[10px] font-bold tracking-[0.35em] uppercase text-emerald-400">
              03 / Governing Principles
            </span>
            <h2 className="text-3xl md:text-4xl font-light uppercase tracking-tight text-zinc-100">
              The Columns That <span className="font-serif italic text-zinc-400 capitalize">Hold Our House</span>
            </h2>
            <p className="text-zinc-400 text-sm font-normal mt-2">
              These fundamental values dictate how we operate, govern our environments, and judge spiritual growth.
            </p>
          </div>

          {/* Cards dynamic array mapping */}
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8"
          >
            {coreValues.map((value, idx) => (
              <motion.div
                key={idx}
                variants={faderUp}
                className="group relative flex flex-col justify-between p-8 bg-[#131316] border border-zinc-900 rounded-2xl hover:border-emerald-500/20 hover:bg-[#16161A] transition-all duration-500 shadow-xl"
              >
                <div className="flex flex-col gap-6">
                  {/* Icon wrapper styling */}
                  <div className="w-12 h-12 rounded-xl bg-zinc-950 flex items-center justify-center border border-zinc-800 group-hover:border-emerald-500/20 transition-colors">
                    {value.icon}
                  </div>
                  
                  <div className="flex flex-col gap-2">
                    <h3 className="text-xl font-normal uppercase tracking-wide text-zinc-100">
                      {value.title}
                    </h3>
                    <p className="text-zinc-400 text-sm font-light leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                </div>
                
                {/* Clean signature border accent */}
                <div className="w-full h-[1px] bg-zinc-900 mt-8 group-hover:bg-emerald-500/20 transition-colors duration-500" />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* SECTION 4: UNIFIED HIGH COMMITMENT FOOTER BANNER */}
      <section className="relative w-full py-24 md:py-32 overflow-hidden border-t border-zinc-900 bg-[#0F0F11]">
        <div className="absolute right-0 bottom-0 w-[500px] h-[500px] bg-emerald-500/5 rounded-full filter blur-[120px] pointer-events-none" />
        
        <div className="w-full mx-auto px-6 md:px-12 lg:px-24 xl:px-32 text-center flex flex-col items-center gap-8 max-w-4xl relative z-10">
          <span className="text-[10px] font-bold tracking-[0.4em] uppercase text-emerald-400">
            Enforcing the Strategy
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light uppercase tracking-tight leading-tight text-zinc-100">
            A layout is nothing without <br />
            <span className="font-serif italic font-normal text-zinc-500 capitalize">uncompromising execution.</span>
          </h2>
          <p className="text-zinc-400 text-sm md:text-base font-light max-w-xl leading-relaxed">
            If your heart resonates with this weight of alignment, step past the threshold of spectatorship. Find your place on the global wall or gather with us physically.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-4 mt-4 w-full sm:w-auto">
            <a 
              href="/visit" 
              className="w-full sm:w-auto px-8 py-4 bg-emerald-500 text-black text-xs font-black tracking-widest uppercase rounded-xl hover:bg-white hover:text-black transition-colors duration-300 text-center shadow-lg"
            >
              Align Locally (Ruiru)
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}