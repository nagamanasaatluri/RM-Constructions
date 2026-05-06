"use client";

import React from 'react';
import { ShieldCheck, FileText, Users } from 'lucide-react';

const ComplianceBar = () => {
  const certifications = [
    { name: 'GST VERIFIED', icon: <ShieldCheck size={20} className="text-brand-red" /> },
    { name: 'UDAYAM REGISTERED', icon: <FileText size={20} className="text-brand-red" /> },
    { name: 'LABOUR LICENSED', icon: <Users size={20} className="text-brand-red" /> },
    { name: 'ISO 9001:2015', icon: <ShieldCheck size={20} className="text-brand-red" /> },
  ];

  return (
    <div className="bg-[#111111] py-6 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-wrap justify-center md:justify-between items-center gap-8 md:gap-4">
          <span className="text-brand-white/40 text-xs font-bold uppercase tracking-[0.3em]">
            Compliance & Standards
          </span>
          <div className="flex flex-wrap justify-center gap-8 md:gap-12">
            {certifications.map((cert) => (
              <div key={cert.name} className="flex items-center gap-3">
                {cert.icon}
                <span className="text-brand-white/70 text-xs font-bold uppercase tracking-widest">
                  {cert.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComplianceBar;
