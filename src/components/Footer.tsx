"use client";

import React from 'react';
import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="bg-brand-black pt-20 pb-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-4 gap-12 mb-20">
          <div className="lg:col-span-2">
            <Link href="/" className="text-2xl font-bold tracking-tighter text-brand-white mb-6 block">
              RM <span className="text-brand-red">CONSTRUCTIONS</span>
            </Link>
            <p className="text-brand-white/40 max-w-sm mb-8">
              Building high-end landmarks across Telangana and Andhra Pradesh with a commitment to quality, transparency, and excellence.
            </p>
            <div className="flex gap-6">
              {['Facebook', 'X', 'LinkedIn', 'Instagram'].map(social => (
                <a key={social} href="#" className="text-brand-white/60 hover:text-brand-red text-xs font-bold uppercase tracking-widest transition-colors">
                  {social}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-brand-white text-xs font-bold uppercase tracking-[0.2em] mb-8">Navigation</h4>
            <ul className="space-y-4">
              {['Home', 'Services', 'Projects', 'Blog', 'Contact'].map(item => (
                <li key={item}>
                  <Link href={item === 'Blog' ? '/blog' : `/#${item.toLowerCase()}`} className="text-brand-white/60 hover:text-brand-red text-sm transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-brand-white text-xs font-bold uppercase tracking-[0.2em] mb-8">Subscribe for Updates</h4>
            <p className="text-brand-white/40 text-sm mb-4">Stay informed about local real estate trends and RM updates.</p>
            <form className="flex">
              <input
                type="email"
                placeholder="Email Address"
                className="bg-[#111111] border border-white/10 px-4 py-3 text-brand-white text-sm focus:outline-none focus:border-brand-red w-full"
              />
              <button className="bg-brand-red text-brand-white px-6 py-3 text-xs font-bold uppercase tracking-widest hover:bg-brand-white hover:text-brand-black transition-all">
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-brand-white/20 text-[10px] font-bold uppercase tracking-[0.2em]">
            © 2024 RM CONSTRUCTIONS. ALL RIGHTS RESERVED.
          </p>
          <div className="flex gap-8">
            <a href="#" className="text-brand-white/20 hover:text-brand-white text-[10px] font-bold uppercase tracking-[0.2em]">Privacy Policy</a>
            <a href="#" className="text-brand-white/20 hover:text-brand-white text-[10px] font-bold uppercase tracking-[0.2em]">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
