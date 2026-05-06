"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Home, Building2, Landmark } from 'lucide-react';

const services = [
  {
    title: 'Residential',
    description: 'Bespoke luxury homes and high-rise apartments tailored for modern living in Hyderabad and Amaravati.',
    icon: <Home className="w-12 h-12 text-brand-red" />,
    image: 'https://images.unsplash.com/photo-1600585154340-be6199f7a009?q=80&w=800&auto=format&fit=crop'
  },
  {
    title: 'Commercial',
    description: 'State-of-the-art office spaces, shopping complexes, and industrial hubs driving the economy of the Telugu states.',
    icon: <Building2 className="w-12 h-12 text-brand-red" />,
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800&auto=format&fit=crop'
  },
  {
    title: 'Government',
    description: 'Critical infrastructure projects, including public buildings and urban development, built with integrity and precision.',
    icon: <Landmark className="w-12 h-12 text-brand-red" />,
    image: 'https://images.unsplash.com/photo-1577086664693-894d8405334a?q=80&w=800&auto=format&fit=crop'
  },
];

const ServiceOverview = () => {
  return (
    <section id="services" className="py-24 bg-brand-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <h2 className="text-brand-red font-bold uppercase tracking-widest text-sm mb-2">Our Expertise</h2>
            <h3 className="text-4xl md:text-6xl font-black text-brand-black tracking-tighter">
              PRECISION IN <br /> EVERY SECTOR.
            </h3>
          </div>
          <p className="text-brand-black/60 max-w-md text-lg">
            We deliver uncompromising quality across the most demanding construction sectors in Telangana and Andhra Pradesh.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="group relative overflow-hidden bg-brand-black h-[500px] flex flex-col justify-end p-8"
            >
              <div
                className="absolute inset-0 z-0 transition-transform duration-700 group-hover:scale-110 opacity-50"
                style={{ backgroundImage: `url(${service.image})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
              />
              <div className="absolute inset-0 bg-linear-to-t from-brand-black via-brand-black/40 to-transparent z-10" />

              <div className="relative z-20">
                <div className="mb-4">{service.icon}</div>
                <h4 className="text-2xl font-bold text-brand-white mb-2">{service.title}</h4>
                <p className="text-brand-white/70 mb-6 group-hover:text-brand-white transition-colors">
                  {service.description}
                </p>
                <div className="h-1 w-12 bg-brand-red group-hover:w-full transition-all duration-500" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceOverview;
