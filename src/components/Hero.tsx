"use client";

import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Hero = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);

  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-brand-black">
      {/* Background Image Placeholder with Parallax effect */}
      <motion.div
        className="absolute inset-0 z-0 opacity-60 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1541913057-259c47713f65?q=80&w=2048&auto=format&fit=crop")',
          y: y1
        }}
      />
      <div className="absolute inset-0 bg-linear-to-b from-brand-black/40 via-transparent to-brand-black z-10" />

      <div className="relative z-20 text-center px-4 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-8xl font-black text-brand-white tracking-tighter leading-none mb-6">
            BUILDING TOMORROW&apos;S <br />
            <span className="text-brand-red">LANDMARKS TODAY.</span>
          </h1>
          <p className="text-brand-white/70 text-lg md:text-xl uppercase tracking-widest mb-10 max-w-2xl mx-auto">
            Leading high-end construction across housing, commercial, and government sectors in Telangana & Andhra Pradesh.
          </p>
          <div className="flex flex-col md:flex-row items-center justify-center gap-4">
            <a
              href="#contact"
              className="w-full md:w-auto bg-brand-red text-brand-white px-10 py-4 text-sm font-bold uppercase tracking-widest hover:bg-brand-white hover:text-brand-black transition-all"
            >
              Start Your Project
            </a>
            <a
              href="#projects"
              className="w-full md:w-auto border border-brand-white text-brand-white px-10 py-4 text-sm font-bold uppercase tracking-widest hover:bg-brand-white hover:text-brand-black transition-all"
            >
              View Our Work
            </a>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20">
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="w-6 h-10 border-2 border-brand-white/30 rounded-full flex justify-center p-1"
        >
          <div className="w-1 h-2 bg-brand-red rounded-full" />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
