"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, Variants } from "framer-motion";
import { Handshake, Heart, Globe, Wallet, CheckCircle2, ArrowRight, Copy, Check } from "lucide-react";

const faderUp: Variants = {
  hidden: { opacity: 0, y: 30 },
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
    transition: { staggerChildren: 0.12 }
  }
};

export default function PartnerPage() {
  const [activeTab, setActiveTab] = useState<"mobile" | "card" | "wire">("mobile");
  const [copiedText, setCopiedText] = useState<string | null>(null);

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(label);
    setTimeout(() => setCopiedText(null), 2000);
  };

  return (
    <main className="w-full bg-[#0B0B0C] text-white overflow-hidden selection:bg-emerald-500 selection:text-black min-h-screen font-sans">
      
      {/* SECTION 1: EDITORIAL HERO */}
      <section className="relative min-h-[70vh] flex items-center px-6 md:px-12 lg:px-24 xl:px-32 py-20 bg-[#0F0F11] border-b border-zinc-900">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-500/[0.015] rounded-full filter blur-[130px] pointer-events-none" />
        
        <div className="w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 flex flex-col gap-6"
          >
            <span className="text-xs font-mono font-bold tracking-[0.4em] uppercase text-emerald-400">
              Co-Laboring In The Grace
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-light uppercase tracking-tight leading-[1.05] text-zinc-100">
              Fuel The Mandate. <br />
              <span className="font-serif italic font-normal text-zinc-400 capitalize">
                Anchor The Altar.
              </span>
            </h1>
            <p className="text-zinc-400 text-sm md:text-base font-light leading-relaxed max-w-xl border-l border-zinc-800 pl-4 mt-2">
              Partnership is not a commercial transaction; it is a strategic spiritual alignment. When you partner with this altar, you anchor your resources into a collective systemic engine dedicated to radical kingdom advancement and territorial transformation.
            </p>
          </motion.div>

          {/* ASYMMETRIC IMAGE FRAME (pastorlorna5.jpg) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-end w-full"
          >
            <div className="relative w-full max-w-[380px] aspect-[4/5] group">
              <div className="absolute inset-0 bg-gradient-to-tr from-emerald-950/30 to-transparent rounded-2xl translate-x-3 translate-y-3 border border-zinc-900/60 transition-transform duration-500 group-hover:translate-x-2 group-hover:translate-y-2" />
              <div className="relative w-full h-full rounded-2xl overflow-hidden border border-zinc-800 bg-zinc-900 shadow-2xl">
                <Image
                  src="/pastorlorna5.jpg" 
                  alt="Lady Pastor Lorna Muteti Ministry Alignment"
                  fill
                  priority
                  className="object-cover opacity-90 transition-transform duration-[1.5s] group-hover:scale-105"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 2: VISUAL NARRATIVE GRID */}
      <section className="w-full py-20 md:py-28 border-b border-zinc-900 bg-[#0B0B0C]">
        <div className="w-full mx-auto px-6 md:px-12 lg:px-24 xl:px-32 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
            
            {/* TWO-COLUMN PREMIUM IMAGES DISPLAY (pastorlorna6.jpg & pastorlorna7.jpg) */}
            <div className="lg:col-span-6 grid grid-cols-2 gap-4 md:gap-6">
              <div className="relative w-full aspect-[3/4] rounded-xl overflow-hidden border border-zinc-900 bg-zinc-900/50 mt-8">
                <Image 
                  src="/pastorlorna6.jpg" 
                  alt="Prophetic Execution" 
                  fill 
                  className="object-cover opacity-80 filter grayscale hover:grayscale-0 transition-all duration-700"
                />
              </div>
              <div className="relative w-full aspect-[3/4] rounded-xl overflow-hidden border border-zinc-900 bg-zinc-900/50">
                <Image 
                  src="/pastorlorna7.jpg" 
                  alt="Global Gathering Wall" 
                  fill 
                  className="object-cover opacity-80 filter grayscale hover:grayscale-0 transition-all duration-700"
                />
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col gap-6">
              <span className="text-[10px] font-bold tracking-[0.35em] uppercase text-emerald-400">
                Why Covenant Partnership?
              </span>
              <h2 className="text-2xl md:text-4xl font-light uppercase tracking-tight text-zinc-100">
                Deploying Resources to <br />
                <span className="font-serif italic text-zinc-400 capitalize">Enforce Spiritual Blueprints</span>
              </h2>
              <p className="text-zinc-400 text-sm md:text-base leading-relaxed font-light">
                Every tier of financial deployment goes directly into operationalizing strategic intercessory missions, establishing localized sanctuary spaces, broadcasting pure uncompromised truth globally, and executing high-impact regional soul-winning drives. 
              </p>
              <p className="text-zinc-400 text-sm md:text-base leading-relaxed font-light">
                By taking a stand on the wall with us, you join a company of mature believers ensuring that heaven's investment over our territories faces no limits due to structural constraints.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 3: THE COMPREHENSIVE HUB FOR GIVING ARCHITECTURE */}
      <section className="w-full py-24 md:py-32 bg-[#0E0E10] border-b border-zinc-900">
        <div className="w-full mx-auto px-6 md:px-12 lg:px-24 xl:px-32 max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* LEFT COLUMN: CALLOUT DETAILS */}
          <div className="lg:col-span-5 lg:sticky lg:top-32 flex flex-col gap-6">
            <span className="text-[10px] font-bold tracking-[0.35em] uppercase text-emerald-400">
              Secure Portals
            </span>
            <h2 className="text-3xl md:text-4xl font-light uppercase tracking-tight text-zinc-100">
              Giving <br />
              <span className="font-serif italic text-zinc-400 capitalize">Mechanisms</span>
            </h2>
            <p className="text-zinc-400 text-sm font-light leading-relaxed">
              Select your preferred systematic channel below. All operational portals are highly encrypted, verified, and completely secure.
            </p>

            <div className="flex flex-col gap-3 mt-4">
              <div className="flex items-center gap-3 text-xs text-zinc-400 bg-[#131316] p-3.5 rounded-xl border border-zinc-900">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>Instant transaction notifications sent automatically</span>
              </div>
              <div className="flex items-center gap-3 text-xs text-zinc-400 bg-[#131316] p-3.5 rounded-xl border border-zinc-900">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>Transparent annual structural stewardship audits</span>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: INTERACTIVE TABS & TRANSACTION GATEWAY */}
          <div className="lg:col-span-7 w-full bg-[#131316] border border-zinc-900 rounded-2xl p-6 md:p-8 shadow-2xl relative">
            
            {/* TAB SELECTOR CONTROL ENGINE */}
            <div className="grid grid-cols-3 gap-2 p-1.5 bg-zinc-950 rounded-xl border border-zinc-900/60 mb-8">
              <button
                onClick={() => setActiveTab("mobile")}
                className={`py-3 text-xs font-bold tracking-wider uppercase rounded-lg transition-all duration-300 flex items-center justify-center gap-2 ${
                  activeTab === "mobile" 
                    ? "bg-emerald-500 text-black shadow-md" 
                    : "text-zinc-400 hover:text-white hover:bg-zinc-900/40"
                }`}
              >
                <Wallet className="w-3.5 h-3.5" />
                <span>Mobile Money</span>
              </button>
              <button
                onClick={() => setActiveTab("card")}
                className={`py-3 text-xs font-bold tracking-wider uppercase rounded-lg transition-all duration-300 flex items-center justify-center gap-2 ${
                  activeTab === "card" 
                    ? "bg-emerald-500 text-black shadow-md" 
                    : "text-zinc-400 hover:text-white hover:bg-zinc-900/40"
                }`}
              >
                <Heart className="w-3.5 h-3.5" />
                <span>Card / Online</span>
              </button>
              <button
                onClick={() => setActiveTab("wire")}
                className={`py-3 text-xs font-bold tracking-wider uppercase rounded-lg transition-all duration-300 flex items-center justify-center gap-2 ${
                  activeTab === "wire" 
                    ? "bg-emerald-500 text-black shadow-md" 
                    : "text-zinc-400 hover:text-white hover:bg-zinc-900/40"
                }`}
              >
                <Globe className="w-3.5 h-3.5" />
                <span>Bank Wire</span>
              </button>
            </div>

            {/* TAB PANEL CONTENT: MOBILE MONEY */}
            {activeTab === "mobile" && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }} 
                animate={{ opacity: 1, y: 0 }} 
                className="flex flex-col gap-6"
              >
                <div className="border border-zinc-900 bg-zinc-950 p-5 rounded-xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:border-emerald-500/20 transition-all duration-300">
                  <div className="flex flex-col gap-1">
                    <span className="text-[10px] font-mono tracking-widest text-emerald-400 font-bold uppercase">M-PESA PAYBILL</span>
                    <h3 className="text-xl font-medium tracking-wide text-zinc-200">Business No: <span className="font-mono text-white font-bold">247247</span></h3>
                    <p className="text-xs text-zinc-500">Account Name: <span className="text-zinc-400 font-medium">914914#PARTNER</span></p>
                  </div>
                  <button 
                    onClick={() => handleCopy("247247", "mpesa")}
                    className="px-4 py-2 border border-zinc-800 rounded-lg text-xs font-medium text-zinc-400 hover:text-white hover:bg-zinc-900 flex items-center gap-2 transition-all"
                  >
                    {copiedText === "mpesa" ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedText === "mpesa" ? "Copied" : "Copy Paybill"}</span>
                  </button>
                </div>

                <div className="border border-zinc-900 bg-zinc-950 p-5 rounded-xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:border-emerald-500/20 transition-all duration-300">
                  <div className="flex flex-col gap-1">
                    <span className="text-[10px] font-mono tracking-widest text-red-400 font-bold uppercase">AIRTEL MONEY</span>
                    <h3 className="text-xl font-medium tracking-wide text-zinc-200">Business Name: <span className="font-mono text-white font-bold">EQUITYPAY</span></h3>
                    <p className="text-xs text-zinc-500">Till / Till Number: <span className="text-zinc-400 font-mono font-bold">0763914914</span></p>
                  </div>
                  <button 
                    onClick={() => handleCopy("0763914914", "airtel")}
                    className="px-4 py-2 border border-zinc-800 rounded-lg text-xs font-medium text-zinc-400 hover:text-white hover:bg-zinc-900 flex items-center gap-2 transition-all"
                  >
                    {copiedText === "airtel" ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedText === "airtel" ? "Copied" : "Copy Till"}</span>
                  </button>
                </div>
                
                <p className="text-[11px] text-zinc-500 font-light mt-2 leading-relaxed text-center">
                  *Please use your phone number or full name as reference if requested by the automated ledger system.
                </p>
              </motion.div>
            )}

            {/* TAB PANEL CONTENT: ONLINE CARD PORTAL */}
            {activeTab === "card" && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }} 
                animate={{ opacity: 1, y: 0 }} 
                className="flex flex-col gap-6 text-center py-4"
              >
                <div className="p-8 border border-dashed border-zinc-800 bg-zinc-950/40 rounded-xl flex flex-col items-center gap-4">
                  <p className="text-zinc-400 text-sm max-w-sm font-light leading-relaxed">
                    Processes international Visa, Mastercard, American Express, and optimized mobile payments dynamically across continents.
                  </p>
                  <a 
                    href="https://checkout.pesapal.com/" // Placeholder link or your custom stripe/pesapal link
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 px-8 py-4 bg-emerald-500 text-black text-xs font-black tracking-widest uppercase rounded-xl hover:bg-white transition-colors duration-300 flex items-center gap-2 shadow-lg"
                  >
                    <span>Launch Secure Checkout</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </motion.div>
            )}

            {/* TAB PANEL CONTENT: BANK WIRE SYSTEM */}
            {activeTab === "wire" && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }} 
                animate={{ opacity: 1, y: 0 }} 
                className="flex flex-col gap-4"
              >
                <div className="bg-zinc-950 p-6 rounded-xl border border-zinc-900 text-sm font-light text-zinc-400 flex flex-col gap-3">
                  <div className="flex justify-between border-b border-zinc-900 pb-2">
                    <span>Bank Name:</span>
                    <strong className="text-white font-normal">Equity Bank Kenya</strong>
                  </div>
                  <div className="flex justify-between border-b border-zinc-900 pb-2">
                    <span>Branch Name:</span>
                    <strong className="text-white font-normal">Supreme Branch, Nairobi</strong>
                  </div>
                  <div className="flex justify-between border-b border-zinc-900 pb-2">
                    <span>Account Name:</span>
                    <strong className="text-white font-normal">The Aligned Voice Africa</strong>
                  </div>
                  <div className="flex justify-between border-b border-zinc-900 pb-2">
                    <span>Account Number:</span>
                    <strong className="text-mono text-emerald-400 font-bold">1430281914914</strong>
                  </div>
                  <div className="flex justify-between pt-1">
                    <span>Swift Code:</span>
                    <strong className="text-mono text-white font-bold">EQBLKENX</strong>
                  </div>
                </div>
                <button 
                  onClick={() => handleCopy("1430281914914", "wireNo")}
                  className="w-full py-3 bg-zinc-900 border border-zinc-800 text-xs font-bold tracking-widest uppercase text-zinc-300 rounded-xl hover:text-white hover:bg-zinc-800 transition-all flex items-center justify-center gap-2"
                >
                  {copiedText === "wireNo" ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  <span>{copiedText === "wireNo" ? "Account Number Copied" : "Copy Account Number"}</span>
                </button>
              </motion.div>
            )}

          </div>
        </div>
      </section>

      {/* SECTION 4: ASSURANCE FOOTER COVENANT */}
      <section className="relative w-full py-20 bg-[#0B0B0C] text-center overflow-hidden">
        <div className="w-full mx-auto px-6 max-w-3xl flex flex-col items-center gap-6 relative z-10">
          <Handshake className="w-8 h-8 text-emerald-500/60" />
          <h2 className="text-2xl md:text-3xl font-light uppercase tracking-tight text-zinc-300">
            We Hold the Altar. <span className="font-serif italic text-zinc-500 capitalize">You Supply the Trench.</span>
          </h2>
          <p className="text-zinc-500 text-xs md:text-sm font-light max-w-lg leading-relaxed">
            Thank you for refusing a baseline of loose spectatorship. For physical partner coordination or physical cheque deliveries, contact our executive administrator directly at <span className="text-zinc-400 font-medium">align@thealignedvoice.org</span>.
          </p>
        </div>
      </section>
    </main>
  );
}