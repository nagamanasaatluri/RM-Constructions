"use client";

import React from 'react';
import { Download } from 'lucide-react';
import { motion } from 'framer-motion';

const BrochureHub = () => {
  return (
    <section className="py-24 bg-brand-black relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-brand-red opacity-5 -skew-x-12 translate-x-20" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="bg-[#111111] p-12 md:p-20 border border-white/5 flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="max-w-2xl text-center md:text-left">
            <h2 className="text-brand-red font-bold uppercase tracking-widest text-sm mb-4">Resources</h2>
            <h3 className="text-4xl md:text-5xl font-black text-brand-white tracking-tighter mb-6">
              READY TO BUILD? <br />
              GET OUR FULL PROFILE.
            </h3>
            <p className="text-brand-white/60 text-lg mb-0">
              Download our comprehensive company brochure to explore our methodologies, full project portfolio, and technical capabilities in detail.
            </p>
          </div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <button className="bg-brand-red text-brand-white px-10 py-6 flex items-center gap-4 text-sm font-bold uppercase tracking-widest hover:bg-brand-white hover:text-brand-black transition-all group">
              <Download size={24} className="group-hover:animate-bounce" />
              Download Company Profile
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default BrochureHub;
