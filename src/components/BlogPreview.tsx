"use client";

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const posts = [
  {
    title: 'Hyderabad Real Estate Trends 2024',
    excerpt: 'An in-depth look at how infrastructure projects are shaping property values in West Hyderabad.',
    date: 'May 10, 2024',
    category: 'Market Trends',
    image: 'https://images.unsplash.com/photo-1582407947304-fd86f028f716?q=80&w=800&auto=format&fit=crop'
  },
  {
    title: 'New Infrastructure Policies in AP',
    excerpt: 'Understanding the impact of recent government mandates on commercial construction in Amaravati.',
    date: 'May 5, 2024',
    category: 'Policy Updates',
    image: 'https://images.unsplash.com/photo-1449156001533-cb39c77142c3?q=80&w=800&auto=format&fit=crop'
  },
  {
    title: 'Behind the Scenes: Skyline Residency',
    excerpt: 'A look at the advanced engineering techniques used in our latest premium residential project.',
    date: 'April 28, 2024',
    category: 'Inside RM',
    image: 'https://images.unsplash.com/photo-1504307651254-35682f94a1d8?q=80&w=800&auto=format&fit=crop'
  },
];

const BlogPreview = () => {
  return (
    <section className="py-24 bg-brand-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <h2 className="text-brand-red font-bold uppercase tracking-widest text-sm mb-2">Latest Insights</h2>
            <h3 className="text-4xl md:text-6xl font-black text-brand-black tracking-tighter">
              BEYOND THE <br /> BRICKS & MORTAR.
            </h3>
          </div>
          <Link
            href="/blog"
            className="group flex items-center gap-3 text-brand-black font-bold uppercase tracking-widest text-sm hover:text-brand-red transition-colors"
          >
            Visit Our Blog <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          {posts.map((post, index) => (
            <motion.article
              key={post.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="relative h-64 overflow-hidden bg-gray-200 mb-6">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4 bg-brand-red text-brand-white px-3 py-1 text-[10px] font-bold uppercase tracking-widest">
                  {post.category}
                </div>
              </div>
              <span className="text-brand-black/40 text-xs font-bold uppercase tracking-widest block mb-2">
                {post.date}
              </span>
              <h4 className="text-2xl font-bold text-brand-black mb-4 group-hover:text-brand-red transition-colors leading-tight">
                {post.title}
              </h4>
              <p className="text-brand-black/60 mb-6 line-clamp-2">
                {post.excerpt}
              </p>
              <div className="w-full h-px bg-black/5 group-hover:bg-brand-red transition-colors" />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogPreview;
