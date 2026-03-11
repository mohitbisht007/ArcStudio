"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";

const navItems = ["Home", "Services", "Portfolio", "About", "Contact"];

export default function LandingPage() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="bg-[#050505] min-h-screen font-sans text-white selection:bg-white selection:text-black overflow-x-hidden">
      
      {/* ADAPTIVE NAVBAR */}
      <header
        className={`fixed top-0 left-0 w-full z-[100] transition-all duration-500 overflow-hidden ${
          scrolled 
            ? "py-4 bg-black/80 backdrop-blur-xl border-b border-white/5" 
            : "py-6 md:py-10 bg-transparent"
        }`}
      >
        <div className="max-w-[1600px] mx-auto flex justify-between items-start px-6 md:px-12">
          
          {/* Logo */}
          <div className="relative z-[110] text-lg md:text-2xl tracking-[0.5em] font-black uppercase pt-2">
            ARC<span className="text-zinc-600">STUDIO</span>
          </div>

          {/* Navigation - Optimized for Mobile */}
          <nav className={`flex transition-all duration-700 ease-in-out ${
            scrolled 
              ? "flex-row gap-4 md:gap-8 items-center pt-2" 
              : "flex-col items-end gap-1 md:gap-4"
          }`}>
            {navItems.map((item, index) => {
              // Reduced curve for mobile to prevent cropping
              const curveX = typeof window !== 'undefined' && window.innerWidth < 768 
                ? index * 15 
                : Math.pow(index, 2) * 10;
              
              return (
                <Link
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="group relative"
                  style={{
                    transform: !scrolled ? `translateX(${-curveX}px)` : `translateX(0px)`,
                  }}
                >
                  <span className={`block uppercase transition-all duration-500 leading-none ${
                    scrolled 
                      ? "text-[9px] md:text-[10px] font-bold tracking-widest text-zinc-400 hover:text-white" 
                      : "text-2xl sm:text-4xl md:text-8xl font-black text-transparent hover:text-white"
                  }`}
                  style={!scrolled ? { WebkitTextStroke: "1px rgba(255,255,255,0.2)" } : {}}
                  >
                    {item}
                  </span>
                </Link>
              );
            })}
          </nav>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="relative w-full min-h-screen flex flex-col justify-center pt-48 md:pt-0 overflow-hidden">
        
        {/* Background Visuals */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-white/5 blur-[120px] rounded-full" />
        
        <div className="max-w-[1600px] mx-auto w-full px-6 md:px-12 grid lg:grid-cols-12 gap-8 md:gap-16 relative z-10">
          
          {/* Left Content */}
          <div className="lg:col-span-7 flex flex-col justify-center order-2 lg:order-1">
            <div className="space-y-4 md:space-y-6">
              <div className="flex items-center gap-4 text-zinc-500">
                <span className="w-8 md:w-12 h-[1px] bg-zinc-800" />
                <span className="text-[10px] uppercase tracking-[0.4em]">Design & Visualization</span>
              </div>
              
              <h1 className="text-4xl sm:text-6xl md:text-8xl font-bold leading-[0.9] tracking-tighter">
                CRAFTING <br />
                <span className="text-zinc-700 italic font-light">FUTURE</span> <br />
                SPACES.
              </h1>

              <p className="max-w-md text-zinc-400 text-base md:text-lg leading-relaxed font-light">
                We bridge the gap between imagination and reality with advanced 3D floor mapping 
                and cinematic architectural visualization.
              </p>

              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 md:gap-6 pt-4">
                <button className="w-full sm:w-auto px-8 py-4 bg-white text-black text-[10px] font-bold uppercase tracking-widest hover:bg-zinc-200 transition-all">
                  View Portfolio
                </button>
                <button className="group text-[10px] font-bold uppercase tracking-widest flex items-center gap-3 py-2">
                  Our Process 
                  <span className="w-8 h-8 rounded-full border border-zinc-800 flex items-center justify-center group-hover:bg-zinc-800 transition-colors">
                    ↓
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Content */}
          <div className="lg:col-span-5 order-1 lg:order-2 flex items-center justify-center">
            <div className="relative w-full aspect-video lg:aspect-[4/5] bg-zinc-950 border border-zinc-900 overflow-hidden group">
              <div className="absolute inset-0 bg-zinc-900 animate-pulse" />
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80')] bg-cover bg-center grayscale opacity-40 group-hover:scale-105 transition-all duration-1000" />
              
              <div className="absolute bottom-4 left-4 right-4 p-4 bg-black/40 backdrop-blur-md border border-white/5">
                <p className="text-[9px] text-white/50 uppercase tracking-widest">Featured Project</p>
                <h3 className="text-sm md:text-lg font-bold">The Glass Pavilion</h3>
              </div>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}