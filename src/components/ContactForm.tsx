"use client";

import React from 'react';
import { Send } from 'lucide-react';

const ContactForm = () => {
  return (
    <section id="contact" className="py-24 bg-brand-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20">
          <div>
            <h2 className="text-brand-red font-bold uppercase tracking-widest text-sm mb-2">Get In Touch</h2>
            <h3 className="text-4xl md:text-6xl font-black text-brand-white tracking-tighter mb-8">
              LET&apos;S BUILD <br /> YOUR VISION.
            </h3>
            <p className="text-brand-white/60 text-lg mb-12 max-w-md">
              Whether it&apos;s a luxury residence, a commercial hub, or a government project, we have the expertise to deliver excellence.
            </p>

            <div className="space-y-8">
              <div>
                <span className="text-brand-red text-xs font-bold uppercase tracking-widest block mb-1">Office Address</span>
                <p className="text-brand-white text-xl font-bold">Banjara Hills, Road No. 12,<br />Hyderabad, Telangana 500034</p>
              </div>
              <div>
                <span className="text-brand-red text-xs font-bold uppercase tracking-widest block mb-1">Project Inquiries</span>
                <p className="text-brand-white text-xl font-bold">projects@rmconstructions.com<br />+91 98765 43210</p>
              </div>
            </div>
          </div>

          <div className="bg-[#111111] p-10 md:p-12 border border-white/5">
            <form className="grid gap-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-brand-white/40">Full Name</label>
                  <input
                    type="text"
                    className="w-full bg-transparent border-b border-white/20 py-3 text-brand-white focus:outline-none focus:border-brand-red transition-colors"
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-brand-white/40">Email Address</label>
                  <input
                    type="email"
                    className="w-full bg-transparent border-b border-white/20 py-3 text-brand-white focus:outline-none focus:border-brand-red transition-colors"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-brand-white/40">Project Location</label>
                  <input
                    type="text"
                    className="w-full bg-transparent border-b border-white/20 py-3 text-brand-white focus:outline-none focus:border-brand-red transition-colors"
                    placeholder="e.g. Gachibowli, Hyderabad"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-brand-white/40">Estimated Budget</label>
                  <select className="w-full bg-transparent border-b border-white/20 py-3 text-brand-white focus:outline-none focus:border-brand-red transition-colors appearance-none">
                    <option className="bg-brand-black">Select Budget Range</option>
                    <option className="bg-brand-black">50L - 1Cr</option>
                    <option className="bg-brand-black">1Cr - 5Cr</option>
                    <option className="bg-brand-black">5Cr - 20Cr</option>
                    <option className="bg-brand-black">20Cr+</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-brand-white/40">Message</label>
                <textarea
                  rows={4}
                  className="w-full bg-transparent border-b border-white/20 py-3 text-brand-white focus:outline-none focus:border-brand-red transition-colors resize-none"
                  placeholder="Tell us about your project requirements..."
                />
              </div>

              <button className="mt-4 bg-brand-red text-brand-white py-5 px-8 text-sm font-bold uppercase tracking-widest hover:bg-brand-white hover:text-brand-black transition-all flex items-center justify-center gap-3">
                Send Message <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
