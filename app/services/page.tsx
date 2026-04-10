'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { 
  Building2, 
  Leaf, 
  Map as MapIcon, 
  Drill, 
  HardHat, 
  PenTool,
  CheckCircle2,
  Cpu,
  Layers
} from 'lucide-react';

const servicePillars = [
  {
    id: 'structural',
    title: 'Structural Integrity',
    icon: <Building2 className="text-primary" size={60} />,
    desc: 'Engineering foundations that defy time. Our structural experts utilize high-performance materials and advanced load-bearing calculations.',
    features: ['High-Performance Concrete', 'Anti-Seismic Engineering', 'Adaptive Reuse', 'Steel Skeleton Design']
  },
  {
    id: 'green',
    title: 'Biophilic Engineering',
    icon: <Leaf className="text-primary" size={60} />,
    desc: 'Merging nature with infrastructure. We design carbon-neutral buildings that breathe and evolve with their environment.',
    features: ['Passive Solar Design', 'Water Harvesting Systems', 'Living Facades', 'Low-Carbon Supply Chain']
  },
  {
    id: 'urban',
    title: 'Urban Synthesis',
    icon: <MapIcon className="text-primary" size={60} />,
    desc: 'Holistic city-shaping. We develop communal layouts that prioritize human fluid motion and social connectivity.',
    features: ['Micro-mobility Integration', 'Smart Grid Infrastructure', 'Public Space Mastery', 'Transit-Oriented Design']
  }
];

export default function ServicesPage() {
  return (
    <main className="pb-32">
      <section className="pt-32 pb-16 md:pt-48 md:pb-32 industrial-grid relative overflow-hidden">
        <div className="container mx-auto px-6 grid lg:grid-cols-[1.3fr,0.7fr] gap-12 md:gap-24 items-center relative z-10">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="max-w-4xl"
          >
            <div className="text-primary font-sans font-bold uppercase tracking-[0.4em] mb-4 text-xs md:text-sm">Engineering Pillars</div>
            <h1 className="text-4xl md:text-8xl xl:text-9xl font-display font-black leading-tight uppercase mb-8 md:mb-12">
              Engineering <br /><span className="text-primary">Perfection</span>
            </h1>
            <p className="text-lg md:text-2xl font-sans text-muted-foreground leading-relaxed max-w-xl mb-12">
              From geological audits to structural synthesis, we provide the complete engineering lifecycle for high-impact human spaces.
            </p>
            <div className="flex flex-wrap gap-4">
              {['Structural', 'Biophilic', 'Urban', 'Digital Twin'].map((pill) => (
                <div key={pill} className="px-4 py-2 border border-border text-[10px] uppercase tracking-widest font-bold font-sans">{pill}</div>
              ))}
            </div>
          </motion.div>

          {/* Technical Montage */}
          <div className="relative h-[60vh] md:h-[80vh] w-full">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, rotate: -5 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 1 }}
              className="absolute inset-0 z-10 overflow-hidden shadow-2xl bg-white p-4 md:p-8 border border-border"
            >
              <Image src="/images/hero-services.png" alt="Technical Drawing" fill className="object-contain p-4 md:p-12" priority />
            </motion.div>
            <div className="absolute -top-12 -left-12 w-full h-full industrial-grid opacity-10 -z-10 rotate-12"></div>
            <div className="absolute bottom-8 right-8 glass p-6 z-20 hidden md:block border-l-4 border-primary">
              <div className="text-xs uppercase tracking-widest opacity-50 mb-1">Methodology</div>
              <div className="text-lg font-display font-bold">BIM LEVEL 3 Integration</div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Pillars */}
      <section className="container mx-auto px-6 mb-32 md:mb-48">
        <div className="space-y-32 md:space-y-48">
          {servicePillars.map((pillar, i) => (
            <div key={pillar.id} className={`grid lg:grid-cols-2 gap-12 md:gap-24 items-center ${i % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}>
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={i % 2 !== 0 ? 'lg:order-last' : ''}
              >
                <div className="mb-6 md:mb-8 scale-75 md:scale-100 origin-left">{pillar.icon}</div>
                <h2 className="text-3xl md:text-5xl font-display font-bold mb-6 md:mb-8 uppercase">{pillar.title}</h2>
                <p className="text-base md:text-xl text-muted-foreground mb-8 md:mb-12 leading-relaxed">{pillar.desc}</p>
                <ul className="grid sm:grid-cols-2 gap-4 md:gap-6">
                  {pillar.features.map(f => (
                    <li key={f} className="flex items-center gap-3 font-sans font-medium text-xs md:text-sm">
                      <CheckCircle2 className="text-primary flex-shrink-0" size={18} /> {f}
                    </li>
                  ))}
                </ul>
              </motion.div>
              <div className="relative h-[400px] md:h-[600px] w-full bg-neutral-100">
                <Image 
                  src={i === 0 ? '/images/blueprint.png' : i === 1 ? '/images/project-bamboo.png' : '/images/project-tech.png'} 
                  alt={pillar.title} 
                  fill 
                  className="object-cover"
                />
                <div className="absolute inset-0 border-[10px] md:border-[20px] border-primary/10 translate-x-4 md:translate-x-8 -translate-y-4 md:-translate-y-8"></div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Capability Matrix */}
      <section className="bg-foreground text-background py-24 md:py-32 industrial-grid relative">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 md:mb-24">
            <h2 className="text-4xl md:text-6xl font-display font-black uppercase mb-6 md:mb-8">The Technical <br /> Layer</h2>
            <p className="text-sm md:text-base text-white/50 max-w-2xl mx-auto">Our internal research & development hub constantly pushes the boundaries of what is physically possible.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {[
              { icon: <Cpu />, title: 'Digital Twin Tech', desc: 'Real-time structural simulation and stress monitoring.' },
              { icon: <Layers />, title: 'BIM 5D', desc: 'Complete lifecycle modeling from cost to construction.' },
              { icon: <PenTool />, title: 'Generative Design', desc: 'AI-assisted topology optimization for weight reduction.' },
              { icon: <HardHat />, title: 'Elite Build Teams', desc: '100% internal certification for all critical site operators.' }
            ].map((tech, i) => (
              <div key={i} className="p-8 md:p-10 border border-white/10 hover:border-primary transition-colors bg-black/20 group">
                <div className="text-primary mb-6 group-hover:scale-110 transition-transform">{tech.icon}</div>
                <h4 className="text-lg md:text-xl font-display font-bold mb-4 uppercase">{tech.title}</h4>
                <p className="text-[10px] md:text-sm text-white/40 leading-relaxed font-sans">{tech.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
