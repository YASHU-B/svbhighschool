"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

export default function Hero() {
  const [heroBg, setHeroBg] = useState("/hero-bg.jpg");

  useEffect(() => {
    const fetchHeroBg = async () => {
      try {
        const res = await fetch("/api/settings/hero");
        const data = await res.json();
        if (data.url) {
          // Append timestamp to bust cache even for Supabase URLs
          const cacheBuster = data.url.includes('?') ? `&t=${Date.now()}` : `?t=${Date.now()}`;
          setHeroBg(data.url + cacheBuster);
        }
      } catch (e) {
        console.error("Failed to fetch hero background", e);
      }
    };
    fetchHeroBg();
  }, []);

  return (
    <section id="home" className="relative h-screen flex items-center justify-center">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src={heroBg}
          alt="Sri Viswa Bharathi School Campus"
          fill
          className="object-cover"
          priority
          unoptimized
        />
        <div className="absolute inset-0 bg-slate-900/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-6xl font-bold text-white mb-6"
        >
          Sri Viswa Bharathi School
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl md:text-2xl text-slate-200 mb-10 font-light"
        >
          "Building Bright Futures Through Quality Education"
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-col sm:flex-row justify-center gap-4"
        >
          <a
            href="#admissions"
            className="px-8 py-4 bg-primary-blue hover:bg-primary-blue-light text-white rounded-full font-semibold transition-all shadow-lg hover:shadow-xl hover:-translate-y-1"
          >
            Apply Now
          </a>
          <a
            href="#contact"
            className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/50 text-white rounded-full font-semibold transition-all shadow-lg hover:shadow-xl hover:-translate-y-1"
          >
            Contact Us
          </a>
        </motion.div>
      </div>
      
      {/* Scroll indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 animate-bounce"
      >
        <a href="#about" className="text-white/70 hover:text-white">
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
          </svg>
        </a>
      </motion.div>
    </section>
  );
}
