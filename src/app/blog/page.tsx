"use client";

import React from 'react';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from 'framer-motion';
import { Calendar, User, ArrowRight, Search } from 'lucide-react';

const blogPosts = [
  {
    id: 1,
    title: 'The Rise of Smart Luxury Homes in Hyderabad',
    excerpt: 'Exploring the growing demand for automated, sustainable luxury living in areas like Jubilee Hills and Gachibowli.',
    category: 'Market Trends',
    author: 'Admin',
    date: 'May 12, 2024',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 2,
    title: 'Understanding the New Amaravati Master Plan',
    excerpt: 'What the revised infrastructure policies mean for commercial developers and investors in the AP capital region.',
    category: 'Policy Updates',
    author: 'Policy Expert',
    date: 'May 08, 2024',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 3,
    title: 'Engineering Excellence: Building for Earthquakes',
    excerpt: 'How RM Constructions implements advanced seismic-resistant technology in high-rise structures across the Telugu states.',
    category: 'Inside RM',
    author: 'Chief Engineer',
    date: 'May 03, 2024',
    image: 'https://images.unsplash.com/photo-1541913057-259c47713f65?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 4,
    title: 'Sustainable Construction Materials: The Future',
    excerpt: 'Adopting eco-friendly alternatives in large-scale government projects to reduce carbon footprints.',
    category: 'Sustainability',
    author: 'Admin',
    date: 'April 28, 2024',
    image: 'https://images.unsplash.com/photo-1518005020251-582c78276e5f?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 5,
    title: 'The Impact of IT Expansion on Vizag Real Estate',
    excerpt: 'Analyzing how the growing tech hub in Visakhapatnam is driving the demand for premium commercial spaces.',
    category: 'Market Trends',
    author: 'Market Analyst',
    date: 'April 20, 2024',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 6,
    title: 'Behind the Scenes: Vijayawada Cultural Center',
    excerpt: 'A deep dive into the architectural challenges and victories during the construction of this iconic landmark.',
    category: 'Inside RM',
    author: 'Admin',
    date: 'April 15, 2024',
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=800&auto=format&fit=crop'
  },
];

const BlogPage = () => {
  return (
    <main className="min-h-screen bg-brand-white">
      <Navbar />

      {/* Blog Header */}
      <section className="bg-brand-black pt-40 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-brand-red font-bold uppercase tracking-widest text-sm mb-4">Insights & Updates</h2>
          <h1 className="text-5xl md:text-7xl font-black text-brand-white tracking-tighter mb-8">
            CONSTRUCTION <br /> <span className="text-brand-red">CHRONICLES.</span>
          </h1>
          <p className="text-brand-white/60 max-w-2xl text-lg">
            Expert analysis on real estate trends, government policies, and architectural innovations shaping Telangana and Andhra Pradesh.
          </p>
        </div>
      </section>

      {/* Blog Content */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-12 gap-16">

            {/* Blog Feed */}
            <div className="lg:col-span-8">
              <div className="grid md:grid-cols-2 gap-10">
                {blogPosts.map((post) => (
                  <motion.article
                    key={post.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="group"
                  >
                    <div className="relative h-60 overflow-hidden mb-6">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute top-4 left-4 bg-brand-red text-brand-white px-3 py-1 text-[10px] font-bold uppercase tracking-widest">
                        {post.category}
                      </div>
                    </div>

                    <div className="flex items-center gap-4 text-[10px] font-bold uppercase tracking-widest text-brand-black/40 mb-3">
                      <div className="flex items-center gap-1"><Calendar size={12} /> {post.date}</div>
                      <div className="flex items-center gap-1"><User size={12} /> {post.author}</div>
                    </div>

                    <h2 className="text-2xl font-bold text-brand-black mb-4 group-hover:text-brand-red transition-colors leading-tight">
                      {post.title}
                    </h2>
                    <p className="text-brand-black/60 mb-6 line-clamp-3">
                      {post.excerpt}
                    </p>
                    <button className="flex items-center gap-2 text-brand-black font-bold uppercase tracking-widest text-[10px] hover:text-brand-red transition-colors">
                      Read Full Article <ArrowRight size={14} />
                    </button>
                  </motion.article>
                ))}
              </div>

              {/* Pagination Placeholder */}
              <div className="mt-16 flex justify-center gap-4">
                <button className="w-12 h-12 flex items-center justify-center border border-brand-black bg-brand-black text-brand-white font-bold">1</button>
                <button className="w-12 h-12 flex items-center justify-center border border-black/10 text-brand-black hover:border-brand-red hover:text-brand-red font-bold transition-colors">2</button>
                <button className="w-12 h-12 flex items-center justify-center border border-black/10 text-brand-black hover:border-brand-red hover:text-brand-red font-bold transition-colors">3</button>
              </div>
            </div>

            {/* Sidebar */}
            <aside className="lg:col-span-4 space-y-12">
              {/* Search */}
              <div className="bg-[#f9f9f9] p-8 border-l-4 border-brand-red">
                <h4 className="text-brand-black text-xs font-bold uppercase tracking-widest mb-6">Search Blog</h4>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Keywords..."
                    className="w-full bg-white border border-black/5 px-4 py-3 pr-12 text-sm focus:outline-none focus:border-brand-red"
                  />
                  <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-brand-black/20" size={18} />
                </div>
              </div>

              {/* Categories */}
              <div>
                <h4 className="text-brand-black text-xs font-bold uppercase tracking-widest mb-6 pb-2 border-b border-black/5">Categories</h4>
                <ul className="space-y-4">
                  {['Market Trends', 'Policy Updates', 'Inside RM', 'Sustainability', 'Construction Tech'].map(cat => (
                    <li key={cat}>
                      <a href="#" className="flex justify-between items-center text-brand-black/60 hover:text-brand-red transition-colors">
                        <span className="text-sm font-medium">{cat}</span>
                        <span className="text-[10px] font-bold bg-black/5 px-2 py-1 rounded-full text-brand-black/40">12</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Subscribe Box */}
              <div className="bg-brand-black p-8 text-center">
                <h4 className="text-brand-white text-lg font-black tracking-tight mb-4 leading-tight">STAY AHEAD OF THE CURVE.</h4>
                <p className="text-brand-white/60 text-sm mb-6">Get the latest local real estate insights delivered to your inbox.</p>
                <form className="space-y-3">
                  <input
                    type="email"
                    placeholder="Your Email"
                    className="w-full bg-[#111111] border border-white/10 px-4 py-3 text-brand-white text-sm focus:outline-none focus:border-brand-red"
                  />
                  <button className="w-full bg-brand-red text-brand-white py-3 text-xs font-bold uppercase tracking-widest hover:bg-brand-white hover:text-brand-black transition-all">
                    Subscribe Now
                  </button>
                </form>
              </div>
            </aside>

          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default BlogPage;
