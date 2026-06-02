"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Clock, MapPin, Compass, ShieldCheck, ArrowRight, CheckCircle2, ChevronDown } from "lucide-react";

const experienceTabs = [
  {
    id: "adults",
    label: "Worship Services",
    title: "WHAT TO EXPECT IN THE SANCTUARY",
    description: "Our gatherings last about 75 minutes. We focus heavily on corporate worship, biblical exposition, and response through prayer and communion.",
    points: [
      "Expository, text-driven biblical preaching.",
      "A mix of modern corporate worship and deep historical hymns.",
      "Casual dress culture—come exactly as you are.",
      "Communion elements offered weekly for all believers."
    ]
  },
  {
    id: "kids",
    label: "Kids & Family",
    title: "A SAFE, GOSPEL-CENTERED SPACE FOR CHILDREN",
    description: "We provide clean, fully secure, and age-appropriate environments for newborns through 5th grade, running concurrently with our main services.",
    points: [
      "Electronic secure check-in and check-out tracking systems.",
      "Background-checked, trained, and highly loving volunteers.",
      "Gospel-centered lesson material taught at an understandable level.",
      "Cry rooms available with live video feeds of the sermon."
    ]
  }
];

const faqData = [
  { q: "What should I wear?", a: "Most people dress casually in everything from jeans and t-shirts to business casual. We care far more about your presence than your attire." },
  { q: "Where exactly should I park?", a: "We have dedicated first-time visitor parking spots clearly signed near the main entrance. Our parking team will guide you the second you drive in." },
  { q: "How early should I arrive?", a: "Plan to arrive 15–20 minutes before service starts. This gives you plenty of time to park, drop off kids if you have them, and grab a free coffee." },
  { q: "Do I need to bring anything?", a: "Just yourself. If you have a Bible, bring it along! If not, we project all Scripture passages directly onto the screens." }
];

export default function VisitPage() {
  const [activeTab, setActiveTab] = useState("adults");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const currentTab = experienceTabs.find((t) => t.id === activeTab)!;

  return (
    <main className="w-full bg-[#FAFAFA] text-[#18181B] min-h-screen font-sans selection:bg-[#18181B] selection:text-white">
      
      {/* 1. CINEMATIC DARK HERO SECTION — Left dark on purpose for maximum focal contrast */}
      <section className="relative w-full min-h-[80vh] flex items-center justify-center overflow-hidden bg-[#09090B]">
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/60 to-[#09090B] z-10" />
        <Image
          src="/hero1.jpg" 
          alt="Church Gathering Atmosphere"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-50 grayscale"
        />
        
        <div className="relative z-20 w-full mx-auto px-6 md:px-12 lg:px-24 xl:px-32 text-center max-w-4xl">
          <motion.span 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[11px] font-bold tracking-[0.4em] uppercase text-zinc-400 block mb-6"
          >
            Join Us This Sunday
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-7xl font-extralight uppercase tracking-tight leading-[1.05] mb-8 text-white"
          >
            We Can&apos;t Wait <br /><span className="font-normal text-zinc-300">To Welcome You</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-zinc-400 text-base md:text-lg font-light max-w-2xl mx-auto leading-relaxed mb-12"
          >
            Walking into a new building can be intimidating. We design our gatherings to make it simple for you to focus entirely on experiencing community.
          </motion.p>
          
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
            <a href="#times-locations" className="inline-block text-[11px] font-bold tracking-[0.25em] uppercase bg-white text-black px-10 py-5 hover:bg-zinc-200 transition-all duration-300">
              Find Times & Directions
            </a>
          </motion.div>
        </div>
      </section>

      {/* 2. THE CHRONOLOGICAL PLAN SYSTEM (STARK LIGHT) */}
      <section className="w-full py-24 bg-white border-b border-zinc-100">
        <div className="w-full mx-auto px-6 md:px-12 lg:px-24 xl:px-32">
          <div className="max-w-3xl mb-16">
            <span className="text-[10px] font-bold text-zinc-400 tracking-widest block mb-3">01 / OVERVIEW</span>
            <h2 className="text-2xl md:text-4xl font-light uppercase tracking-wide text-zinc-900">Three Simple Steps For Sunday</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
            <div className="flex flex-col border-t border-zinc-200 pt-8 group">
              <span className="text-4xl font-extralight text-zinc-200 mb-4 group-hover:text-zinc-400 transition-colors">01</span>
              <h3 className="text-sm font-bold uppercase tracking-wider mb-3 flex items-center gap-2 text-zinc-900">
                <MapPin className="w-4 h-4 text-zinc-400" /> Choose a Location
              </h3>
              <p className="text-zinc-500 text-sm leading-relaxed font-light">
                Pick the campus closest to you. We maintain identical structural community and teaching frameworks across all locations.
              </p>
            </div>

            <div className="flex flex-col border-t border-zinc-200 pt-8 group">
              <span className="text-4xl font-extralight text-zinc-200 mb-4 group-hover:text-zinc-400 transition-colors">02</span>
              <h3 className="text-sm font-bold uppercase tracking-wider mb-3 flex items-center gap-2 text-zinc-900">
                <Compass className="w-4 h-4 text-zinc-400" /> Let Us Know You&apos;re Coming
              </h3>
              <p className="text-zinc-500 text-sm leading-relaxed font-light">
                Fill out the brief digital card below. We&apos;ll have a host waiting at the front doors to hand you a fresh coffee and guide you inside.
              </p>
            </div>

            <div className="flex flex-col border-t border-zinc-200 pt-8 group">
              <span className="text-4xl font-extralight text-zinc-200 mb-4 group-hover:text-zinc-400 transition-colors">03</span>
              <h3 className="text-sm font-bold uppercase tracking-wider mb-3 flex items-center gap-2 text-zinc-900">
                <ShieldCheck className="w-4 h-4 text-zinc-400" /> Check In Your Kids
              </h3>
              <p className="text-zinc-500 text-sm leading-relaxed font-light">
                If you have kids, skip the lines by using our expedited pre-registration system to secure their safe digital room assignment tags instantly.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. DYNAMIC CAMPUS TIMES & LOCATION CODES (STUDIO MINIMALIST) */}
      <section id="times-locations" className="w-full py-24 md:py-32 bg-[#FAFAFA]">
        <div className="w-full mx-auto px-6 md:px-12 lg:px-24 xl:px-32">
          <div className="max-w-3xl mb-20">
            <span className="text-[10px] font-bold text-zinc-400 tracking-widest block mb-3">02 / MAPS & HOURS</span>
            <h2 className="text-3xl md:text-5xl font-light uppercase tracking-tight text-zinc-900">Campuses & Service Times</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Campus Card 1 */}
            <div className="bg-white border border-zinc-200/80 group transition-all duration-300 hover:border-zinc-400 p-8 md:p-12 flex flex-col justify-between shadow-sm">
              <div>
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3 className="text-2xl font-light uppercase tracking-wide text-zinc-900 group-hover:text-zinc-600 transition-colors">Downtown Campus</h3>
                    <p className="text-zinc-400 text-xs mt-1">Main Sanctuary & Offices</p>
                  </div>
                  <span className="px-3 py-1 bg-zinc-100 text-zinc-800 text-[9px] font-bold tracking-widest uppercase">Primary</span>
                </div>
                <hr className="border-zinc-100 my-6" />
                <div className="flex flex-col gap-4 text-sm text-zinc-600 mb-8 font-light">
                  <p className="flex items-center gap-3"><MapPin className="w-4 h-4 text-zinc-400 flex-shrink-0" /> 123 Gathering Lane, Nairobi, Kenya</p>
                  <p className="flex items-center gap-3"><Clock className="w-4 h-4 text-zinc-400 flex-shrink-0" /> Sundays at 9:00 AM & 11:00 AM</p>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 mt-4">
                <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="flex-1 text-center text-[10px] font-bold tracking-widest uppercase border border-zinc-200 py-4 hover:bg-black hover:text-white transition-colors">Get Directions</a>
                <Link href="/visit" className="flex-1 text-center text-[10px] font-bold tracking-widest uppercase bg-zinc-900 text-white py-4 hover:bg-zinc-800 transition-colors flex items-center justify-center gap-2">Campus Details <ArrowRight className="w-3 h-3" /></Link>
              </div>
            </div>

            {/* Campus Card 2 */}
            <div className="bg-white border border-zinc-200/80 group transition-all duration-300 hover:border-zinc-400 p-8 md:p-12 flex flex-col justify-between shadow-sm">
              <div>
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3 className="text-2xl font-light uppercase tracking-wide text-zinc-900 group-hover:text-zinc-600 transition-colors">South Campus</h3>
                    <p className="text-zinc-400 text-xs mt-1">Community Worship Center</p>
                  </div>
                  <span className="px-3 py-1 bg-zinc-100 text-zinc-500 text-[9px] font-bold tracking-widest uppercase">Extension</span>
                </div>
                <hr className="border-zinc-100 my-6" />
                <div className="flex flex-col gap-4 text-sm text-zinc-600 mb-8 font-light">
                  <p className="flex items-center gap-3"><MapPin className="w-4 h-4 text-zinc-400 flex-shrink-0" /> Mile 4, Namanga Highway, Kitengela, Kenya</p>
                  <p className="flex items-center gap-3"><Clock className="w-4 h-4 text-zinc-400 flex-shrink-0" /> Sundays at 10:00 AM</p>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 mt-4">
                <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="flex-1 text-center text-[10px] font-bold tracking-widest uppercase border border-zinc-200 py-4 hover:bg-black hover:text-white transition-colors">Get Directions</a>
                <Link href="/visit" className="flex-1 text-center text-[10px] font-bold tracking-widest uppercase bg-zinc-900 text-white py-4 hover:bg-zinc-800 transition-colors flex items-center justify-center gap-2">Campus Details <ArrowRight className="w-3 h-3" /></Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. CHOOSE YOUR EXPERIENCE TAB CONFIG (PURE WHITE TO SOFT GREY) */}
      <section className="w-full py-24 bg-white border-t border-b border-zinc-100">
        <div className="w-full mx-auto px-6 md:px-12 lg:px-24 xl:px-32">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end border-b border-zinc-100 pb-8 mb-16 gap-6">
            <div>
              <span className="text-[10px] font-bold text-zinc-400 tracking-widest block mb-3">03 / EXPERIENCE</span>
              <h2 className="text-3xl md:text-4xl font-light uppercase tracking-tight text-zinc-900">What About My Family?</h2>
            </div>
            
            <div className="flex gap-2 p-1 bg-[#FAFAFA] border border-zinc-200">
              {experienceTabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-6 py-2.5 text-[10px] font-bold tracking-wider uppercase transition-all duration-200 ${
                    activeTab === tab.id ? "bg-zinc-900 text-white" : "text-zinc-500 hover:text-zinc-900"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="min-h-[280px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-12"
              >
                <div className="lg:col-span-5 flex flex-col justify-center">
                  <span className="text-[10px] font-bold text-zinc-400 tracking-widest block mb-3">STRUCTURE FRAMEWORK</span>
                  <h3 className="text-xl md:text-2xl font-light uppercase tracking-wide mb-4 text-zinc-900">{currentTab.title}</h3>
                  <p className="text-zinc-500 text-sm md:text-base leading-relaxed font-light">{currentTab.description}</p>
                </div>
                <div className="lg:col-span-7 bg-[#FAFAFA] border border-zinc-200/60 p-8 md:p-12 flex flex-col justify-center">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {currentTab.points.map((point, index) => (
                      <div key={index} className="flex gap-3 items-start">
                        <CheckCircle2 className="w-4 h-4 text-zinc-800 mt-0.5 flex-shrink-0" />
                        <span className="text-zinc-600 text-sm leading-relaxed font-light">{point}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* 5. EDITORIAL ACCORDION ENGINE */}
      <section className="w-full py-24 md:py-32 bg-[#FAFAFA]">
        <div className="w-full mx-auto px-6 md:px-12 lg:px-24 xl:px-32 max-w-4xl">
          <div className="text-center mb-20">
            <span className="text-[10px] font-bold text-zinc-400 tracking-widest block mb-3">04 / QUESTIONS</span>
            <h2 className="text-3xl md:text-4xl font-light uppercase tracking-tight text-zinc-900">Common Inquiries</h2>
          </div>

          <div className="border-t border-zinc-200">
            {faqData.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div key={index} className="border-b border-zinc-200 w-full">
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className="w-full py-6 md:py-8 flex justify-between items-center text-left focus:outline-none group"
                  >
                    <span className="text-base md:text-lg font-light tracking-wide uppercase text-zinc-900 group-hover:text-zinc-600 transition-colors">
                      {faq.q}
                    </span>
                    <ChevronDown className={`w-4 h-4 text-zinc-400 transition-transform duration-300 ${isOpen ? "rotate-180 text-zinc-900" : ""}`} />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <p className="pb-8 text-zinc-500 text-sm md:text-base leading-relaxed font-light max-w-3xl">
                          {faq.a}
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

      {/* 6. INTEGRATED REGISTRATION DIGITAL FORM */}
      <section className="w-full py-24 bg-white border-t border-zinc-100">
        <div className="w-full mx-auto px-6 md:px-12 lg:px-24 xl:px-32 max-w-4xl bg-[#FAFAFA] border border-zinc-200 p-8 md:p-16">
          <div className="text-center max-w-xl mx-auto mb-12">
            <h2 className="text-2xl md:text-3xl font-light uppercase tracking-wide mb-4 text-zinc-900">Let Us Plan Your Visit</h2>
            <p className="text-zinc-500 text-xs md:text-sm font-light leading-relaxed">
              Drop your basic information below. We will assign a host staff member to keep an eye out for your arrival this coming Sunday.
            </p>
          </div>

          <form onSubmit={(e) => e.preventDefault()} className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-bold tracking-widest text-zinc-500 uppercase">First Name</label>
              <input type="text" className="w-full bg-white border border-zinc-200 p-4 text-sm focus:outline-none focus:border-zinc-900 text-zinc-900 transition-colors" placeholder="Enter first name" />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-bold tracking-widest text-zinc-500 uppercase">Last Name</label>
              <input type="text" className="w-full bg-white border border-zinc-200 p-4 text-sm focus:outline-none focus:border-zinc-900 text-zinc-900 transition-colors" placeholder="Enter last name" />
            </div>
            <div className="flex flex-col gap-2 sm:col-span-2">
              <label className="text-[10px] font-bold tracking-widest text-zinc-500 uppercase">Email Address</label>
              <input type="email" className="w-full bg-white border border-zinc-200 p-4 text-sm focus:outline-none focus:border-zinc-900 text-zinc-900 transition-colors" placeholder="name@domain.com" />
            </div>
            <div className="flex flex-col gap-2 sm:col-span-2">
              <label className="text-[10px] font-bold tracking-widest text-zinc-500 uppercase">Which campus are you joining?</label>
              <select className="w-full bg-white border border-zinc-200 p-4 text-sm focus:outline-none focus:border-zinc-900 text-zinc-600 transition-colors appearance-none">
                <option>Downtown Campus — Nairobi</option>
                <option>South Campus — Kitengela</option>
              </select>
            </div>
            <div className="sm:col-span-2 mt-4">
              <button type="submit" className="w-full text-center text-[11px] font-bold tracking-[0.25em] uppercase bg-zinc-900 text-white py-5 hover:bg-black transition-all duration-300">
                Submit Plan Notification
              </button>
            </div>
          </form>
        </div>
      </section>

    </main>
  );
}