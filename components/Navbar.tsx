"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Sparkles, Flame, Radio, Heart, ArrowRight } from "lucide-react";
import Image from "next/image";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isExploreOpen, setIsExploreOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const primaryLinks = [
    { name: "The Mandate", href: "/mandate" },
    { name: "Friday Night Altar", href: "/livestream", isExternal: true },
    { name: "Prayer Hub", href: "/prayer-hub" },
  ];

  const exploreCategories = [
    {
      title: "About Us",
      links: [
        { name: "Our Vision & Mission", href: "/vision-mission", desc: "The call of a radical intercessor network.", icon: Sparkles },
        { name: "The Leadership Team", href: "/about", desc: "Servants leading global prayer armies.", icon: Flame },
      ],
    },
    {
      title: "Get Involved",
      links: [
        { name: "Prayer Clusters", href: "/prayer-hub", desc: "Join an active local or digital intercession troop.", icon: Flame },
        { name: "Friday Night Altar", href: "/livestream", desc: "Join our core weekly corporate watch live on Facebook.", icon: Radio, isExternal: true },
        { name: "Partner & Give", href: "/partner", desc: "Fuel the movement via strategic partnership.", icon: Heart },
      ],
    },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-[#0B0B0C]/40 backdrop-blur-xl border-b border-white/10 py-3 shadow-[0_4px_30px_rgba(0,0,0,0.2)]"
            : "bg-transparent py-5"
        }`}
      >
        <div className="w-full mx-auto px-6 md:px-12 lg:px-16 flex items-center justify-between">
          
          {/* LOGO */}
          <Link href="/" className="flex items-center group cursor-pointer">
            <Image
              src="/troopwhite.png"
              alt="The Troop Prayer Movement"
              width={300}
              height={100}
              className="w-full max-w-[140px] sm:max-w-[180px] md:max-w-[210px] lg:max-w-[240px] h-auto object-contain block transition-transform duration-500 group-hover:scale-[1.01]"
            />
          </Link>

          {/* CONTROL BLOCK LINKS */}
          <div className="flex items-center gap-6 md:gap-8">
            
            <div className="hidden lg:flex items-center gap-1">
              {primaryLinks.map((item) => {
                const isActive = pathname === item.href;
                const isLiveLink = item.name === "Friday Night Altar";
                
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    target={item.isExternal ? "_blank" : undefined}
                    rel={item.isExternal ? "noopener noreferrer" : undefined}
                    className={`text-[11px] font-semibold tracking-[0.2em] uppercase px-4 py-2 transition-all duration-300 flex items-center gap-2 ${
                      isActive
                        ? "text-emerald-400 font-bold"
                        : isLiveLink 
                        ? "text-white hover:text-emerald-400" 
                        : "text-white/80 hover:text-white"
                    }`}
                  >
                    {/* Glowing Live Dot Only For the Altar Link */}
                    {isLiveLink && (
                      <span className="relative flex h-1.5 w-1.5">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
                      </span>
                    )}
                    {item.name}
                  </Link>
                );
              })}
            </div>

            <Link href="/visit" className="hidden sm:block">
              <button className="text-[10px] font-bold tracking-[0.25em] uppercase bg-white text-black px-7 py-3.5 hover:bg-emerald-500 hover:text-white transition-all duration-400 rounded-none shadow-sm">
                I&apos;m New Here
              </button>
            </Link>

            {/* BASE TRIGGER BUTTON */}
            <button
              onClick={() => setIsExploreOpen(!isExploreOpen)}
              className="flex items-center gap-2.5 bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] px-4 py-2.5 rounded-none transition-all text-white focus:outline-none"
              aria-label="Toggle Full Explore Directory"
            >
              <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-white hidden md:inline">
                Explore
              </span>
              <Menu className="w-3.5 h-3.5 text-emerald-400" />
            </button>

          </div>
        </div>
      </motion.nav>

      {/* EXPLORE DRAWER OVERLAY */}
      <AnimatePresence>
        {isExploreOpen && (
          <>
            {/* BACKDROP SHIELD */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsExploreOpen(false)}
              className="fixed inset-0 bg-black/70 backdrop-blur-md z-50"
            />

            {/* DRAWER LAYER */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 400, damping: 38 }}
              className="fixed top-0 right-0 h-full w-full sm:w-[460px] md:w-[500px] bg-[#0C0C0E] border-l border-white/[0.06] z-50 pt-32 pb-12 px-8 md:px-12 overflow-y-auto flex flex-col justify-between"
            >
              {/* FIXED INTERNAL CLOSE TRIGGER FOR ACCESSIBILITY */}
              <button 
                onClick={() => setIsExploreOpen(false)}
                className="absolute top-6 right-6 md:right-12 flex items-center gap-2 bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] px-4 py-2.5 transition-colors group text-white"
              >
                <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-zinc-400 group-hover:text-white transition-colors">
                  Close
                </span>
                <X className="w-3.5 h-3.5 text-emerald-400" />
              </button>

              <div className="flex flex-col gap-10">
                {exploreCategories.map((category) => (
                  <div key={category.title} className="flex flex-col">
                    <span className="text-[9px] font-bold tracking-[0.3em] uppercase text-emerald-400 mb-4 pb-2 border-b border-white/[0.04]">
                      {category.title}
                    </span>
                    <div className="flex flex-col gap-3">
                      {category.links.map((link) => (
                        <Link
                          key={link.name}
                          href={link.href}
                          target={link.isExternal ? "_blank" : undefined}
                          rel={link.isExternal ? "noopener noreferrer" : undefined}
                          onClick={() => setIsExploreOpen(false)}
                          className="group flex items-start gap-4 p-2.5 rounded-none hover:bg-white/[0.02] transition-all"
                        >
                          <div className="mt-0.5 p-2 bg-white/[0.02] border border-white/[0.05] text-zinc-400 group-hover:bg-emerald-500 group-hover:text-white transition-colors flex-shrink-0">
                            <link.icon className="w-3.5 h-3.5" />
                          </div>
                          <div className="flex flex-col">
                            <span className="text-sm font-medium text-white group-hover:text-emerald-400 transition-colors flex items-center gap-1.5">
                              {link.name}
                              <ArrowRight className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                            </span>
                            <span className="text-xs text-zinc-500 mt-0.5 leading-relaxed">
                              {link.desc}
                            </span>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}