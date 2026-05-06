"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const projects = [
  {
    id: 1,
    title: 'Skyline Residency',
    location: 'Hyderabad, TS',
    category: 'Residential',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 2,
    title: 'Amaravati Tech Park',
    location: 'Amaravati, AP',
    category: 'Commercial',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 3,
    title: 'State Secretariat Annex',
    location: 'Hyderabad, TS',
    category: 'Government',
    image: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 4,
    title: 'Gachibowli Heights',
    location: 'Hyderabad, TS',
    category: 'Residential',
    image: 'https://images.unsplash.com/photo-1460317442991-0ec209397118?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 5,
    title: 'Vizag Port Hub',
    location: 'Visakhapatnam, AP',
    category: 'Commercial',
    image: 'https://images.unsplash.com/photo-1512403754473-278556139b42?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 6,
    title: 'Vijayawada Cultural Center',
    location: 'Vijayawada, AP',
    category: 'Government',
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=800&auto=format&fit=crop'
  },
];

const categories = ['All', 'Residential', 'Commercial', 'Government'];

const ProjectShowcase = () => {
  const [filter, setFilter] = useState('All');

  const filteredProjects = filter === 'All'
    ? projects
    : projects.filter(p => p.category === filter);

  return (
    <section id="projects" className="py-24 bg-brand-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-brand-red font-bold uppercase tracking-widest text-sm mb-2">Our Portfolio</h2>
          <h3 className="text-4xl md:text-6xl font-black text-brand-black tracking-tighter mb-10">
            LANDMARKS ACROSS <br /> THE TELUGU STATES.
          </h3>

          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-8 py-2 text-xs font-bold uppercase tracking-widest transition-all border ${
                  filter === cat
                    ? 'bg-brand-black text-brand-white border-brand-black'
                    : 'bg-transparent text-brand-black/40 border-black/10 hover:border-brand-red hover:text-brand-red'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode='popLayout'>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group relative h-[400px] overflow-hidden bg-brand-black"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-70"
                />
                <div className="absolute inset-0 bg-linear-to-t from-brand-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="absolute bottom-0 left-0 p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <span className="text-brand-red text-xs font-bold uppercase tracking-widest block mb-2">
                    {project.category} — {project.location}
                  </span>
                  <h4 className="text-2xl font-bold text-brand-white">
                    {project.title}
                  </h4>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectShowcase;
