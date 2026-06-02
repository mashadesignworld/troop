"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

const footerLinks = {
  connect: [
    { label: "I'm New Here", href: "/new-here" },
    { label: "Find a Cluster", href: "/prayer-hub" },
    { label: "Submit a Request", href: "/prayer-hub" },
    { label: "Upcoming Gatherings", href: "/gatherings" },
  ],
  media: [
    { label: "Latest Sermons", href: "/media/sermons" },
    { label: "Articles & Theology", href: "/media/articles" },
    { label: "Worship Music", href: "/media/music" },
    { label: "Podcasts", href: "/media/podcasts" },
  ],
  movement: [
    { label: "Our Story & Manifesto", href: "/our-story" },
    { label: "Leadership Track", href: "/training" },
    { label: "Partner / Give", href: "/give" },
    { label: "Contact Global Hub", href: "/contact" },
  ],
};

export default function Footer() {
  return (
    <footer className="w-full bg-white text-zinc-900 pt-24 pb-12 border-t border-zinc-100 overflow-hidden">
      <div className="w-full mx-auto px-6 md:px-12 lg:px-24 xl:px-32">
        
        {/* UPPER BLOCK: ASYMMETRIC BRAND MATRIX */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 pb-20 border-b border-zinc-200/60">
          
          {/* BRAND ANCHOR COLUMN (Spans 4 Columns) */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <Link href="/" className="inline-block cursor-pointer">
              {/* FIXED: Using Next.js Image component with fixed height and auto width to prevent lint errors and protect logo aspect ratio */}
              <div className="relative h-12 w-auto flex items-center">
                <Image
                  src="/troopgreen.png"
                  alt="The Troop Prayer Movement"
                  width={180}
                  height={48}
                  priority
                  className="h-full w-auto object-contain"
                />
              </div>
            </Link>
            <p className="text-zinc-500 text-sm font-normal leading-relaxed max-w-sm mt-2">
              A collective network of intercessors set apart to build global prayer altars, contend for awakening in our cities, and live lives completely consumed by His presence.
            </p>
            
            {/* INLINE INLINE RAW SVG VECTOR SYSTEM */}
            <div className="flex items-center gap-4 mt-2">
              {/* Instagram */}
              <a href="#" className="w-8 h-8 rounded-full border border-zinc-200 flex items-center justify-center text-zinc-500 hover:text-emerald-600 hover:border-emerald-500 transition-colors duration-300" aria-label="Instagram">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
                </svg>
              </a>
              {/* YouTube */}
              <a href="#" className="w-8 h-8 rounded-full border border-zinc-200 flex items-center justify-center text-zinc-500 hover:text-emerald-600 hover:border-emerald-500 transition-colors duration-300" aria-label="YouTube">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17z"/>
                  <polygon points="10 15 15 12 10 9"/>
                </svg>
              </a>
              {/* Facebook */}
              <a href="#" className="w-8 h-8 rounded-full border border-zinc-200 flex items-center justify-center text-zinc-500 hover:text-emerald-600 hover:border-emerald-500 transition-colors duration-300" aria-label="Facebook">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* DIRECTORY LINKS COLUMNS (Spans 8 Columns) */}
          <div className="lg:col-span-8 grid grid-cols-2 md:grid-cols-3 gap-10 md:gap-8">
            {/* Column 1: Connect */}
            <div className="flex flex-col gap-5">
              <span className="text-[10px] font-black tracking-[0.25em] uppercase text-zinc-400">
                Connect
              </span>
              <ul className="flex flex-col gap-3.5">
                {footerLinks.connect.map((link, idx) => (
                  <li key={idx}>
                    <Link href={link.href} className="text-sm font-normal text-zinc-600 hover:text-emerald-600 transition-colors duration-200 block">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 2: Resources */}
            <div className="flex flex-col gap-5">
              <span className="text-[10px] font-black tracking-[0.25em] uppercase text-zinc-400">
                Resources
              </span>
              <ul className="flex flex-col gap-3.5">
                {footerLinks.media.map((link, idx) => (
                  <li key={idx}>
                    <Link href={link.href} className="text-sm font-normal text-zinc-600 hover:text-emerald-600 transition-colors duration-200 block">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Movement */}
            <div className="flex flex-col gap-5 col-span-2 md:col-span-1">
              <span className="text-[10px] font-black tracking-[0.25em] uppercase text-zinc-400">
                Movement
              </span>
              <ul className="flex flex-col gap-3.5">
                {footerLinks.movement.map((link, idx) => (
                  <li key={idx}>
                    <Link href={link.href} className="text-sm font-normal text-zinc-600 hover:text-emerald-600 transition-colors duration-200 block">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>

        {/* LOWER BLOCK: MASSIVE TYPOGRAPHIC STATEMENTS & LEGALITIES */}
        <div className="mt-16 flex flex-col gap-12">
          
          <div className="w-full select-none overflow-hidden pointer-events-none">
            <h1 className="text-[12vw] font-light text-zinc-100 uppercase tracking-tighter leading-none block whitespace-nowrap translate-x-[-2%]">
              The Troop prayer  Movement
            </h1>
          </div>

          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pt-4 text-xs font-medium text-zinc-400 border-t border-zinc-100">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <span>&copy; {new Date().getFullYear()} The TroopPrayer Movement. All Rights Reserved.</span>
              <Link href="/privacy" className="hover:text-zinc-900 transition-colors">Privacy Policy</Link>
              <Link href="/terms" className="hover:text-zinc-900 transition-colors">Terms of Service</Link>
            </div>
            
            <div className="flex items-center gap-1 group cursor-pointer text-zinc-400 hover:text-zinc-900 transition-colors duration-300">
              <span className="font-mono text-[10px] tracking-wider uppercase">Built with Excellence</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-zinc-300 group-hover:text-emerald-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>
          </div>

        </div>

      </div>
    </footer>
  );
}