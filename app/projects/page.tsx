'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Search, Filter } from 'lucide-react';

const projects = [
  { id: 1, title: 'The Brutalist Villa', category: 'Residential', img: '/images/project-1.png', year: '2023', loc: 'California, US' },
  { id: 2, title: 'Azure Tech Hub', category: 'Commercial', img: '/images/project-tech.png', year: '2024', loc: 'Dubai, UAE' },
  { id: 3, title: 'Ethos Pavilion', category: 'Sustainable', img: '/images/project-bamboo.png', year: '2024', loc: 'Bali, Indonesia' },
  { id: 4, title: 'Nexus Plaza', category: 'Urban', img: '/images/project-residence.png', year: '2023', loc: 'London, UK' },
  { id: 5, title: 'Solar Matrix Site', category: 'Sustainable', img: '/images/blueprint.png', year: '2025', loc: 'Nevada, US' },
  { id: 6, title: 'Prism Office', category: 'Commercial', img: '/images/hero.png', year: '2022', loc: 'New York, US' },
];

export default function ProjectsPage() {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Residential', 'Commercial', 'Sustainable', 'Urban'];

  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <main className="pb-32 min-h-screen">
      <section className="pt-32 pb-16 md:pt-48 md:pb-32 industrial-grid relative overflow-hidden">
        <div className="container mx-auto px-6 grid lg:grid-cols-[1.4fr,0.6fr] gap-12 md:gap-24 items-center relative z-10">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="max-w-4xl"
          >
            <div className="text-primary font-sans font-bold uppercase tracking-[0.4em] mb-4 text-xs md:text-sm">Global Portfolio</div>
            <h1 className="text-4xl md:text-8xl lg:text-[8rem] xl:text-[9rem] font-display font-black leading-[0.8] mb-8 md:mb-12 uppercase">
              Signature <br /><span className="text-primary italic">Works</span>
            </h1>
            <p className="text-lg md:text-2xl font-sans text-muted-foreground leading-relaxed max-w-xl">
              From brutalist residences to glass tech hubs, we build the architectural landmarks that define modern city skylines.
            </p>
          </motion.div>

          <div className="relative h-[60vh] md:h-[80vh] w-full">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              className="absolute inset-0 z-10 overflow-hidden shadow-2xl"
            >
              <Image src="/images/hero-projects.png" alt="Skyscraper" fill className="object-cover" priority />
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="absolute -bottom-8 -left-8 w-4/5 h-[30%] bg-primary z-20 p-8 hidden md:block"
            >
              <div className="text-white">
                <div className="text-xs uppercase tracking-widest opacity-50 mb-2">Current Landmark</div>
                <div className="text-2xl font-display font-bold uppercase underline underline-offset-8">The Azure Hub, Dubai</div>
              </div>
            </motion.div>
            <div className="absolute -top-12 -right-12 w-1/2 h-1/2 industrial-grid opacity-10 -z-10 rotate-12"></div>
          </div>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="container mx-auto px-6 mb-12 md:mb-16">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 border-b border-border pb-8">
          <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2 md:pb-0 -mx-6 px-6 md:mx-0 md:px-0">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`whitespace-nowrap px-6 md:px-8 py-3 rounded-none font-display text-xs md:text-sm font-bold uppercase tracking-widest transition-all ${filter === cat ? 'bg-primary text-white' : 'hover:bg-primary/10'}`}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-4 text-muted-foreground">
            <Filter size={18} />
            <span className="text-[10px] md:text-sm font-sans font-bold uppercase tracking-widest">Showing {filteredProjects.length} Projects</span>
          </div>
        </div>
      </section>

      {/* Project Grid */}
      <section className="container mx-auto px-6">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="group cursor-pointer"
              >
                <div className="relative h-[300px] md:h-[400px] mb-6 overflow-hidden bg-neutral-100">
                  <Image 
                    src={project.img} 
                    alt={project.title} 
                    fill 
                    className="object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105"
                  />
                  <div className="absolute top-4 md:top-6 left-4 md:left-6 glass px-3 py-1.5 md:px-4 md:py-2 text-[10px] font-sans font-bold uppercase tracking-widest">
                    {project.category}
                  </div>
                </div>
                <div className="flex justify-between items-end">
                  <div>
                    <h3 className="text-xl md:text-2xl font-display font-bold mb-1">{project.title}</h3>
                    <div className="text-[10px] md:text-xs text-muted-foreground uppercase tracking-widest font-sans">
                      {project.loc} • {project.year}
                    </div>
                  </div>
                  <div className="w-10 h-10 md:w-12 md:h-12 border border-border flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all group-hover:rotate-45">
                    <ArrowRight size={18} className="-rotate-45 group-hover:rotate-0 transition-transform" />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-6 mt-32 md:mt-48">
        <div className="bg-foreground text-background p-12 md:p-24 relative overflow-hidden flex flex-col items-center text-center">
          <div className="industrial-grid absolute inset-0 opacity-10"></div>
          <h2 className="text-4xl md:text-7xl font-display font-black mb-8 md:mb-12 relative z-10">READY TO BUILD <br /> YOUR NEXT LEGACY?</h2>
          <button className="relative z-10 bg-primary text-white py-4 md:py-6 px-10 md:px-16 font-display text-lg md:text-xl font-bold uppercase hover:bg-white hover:text-black transition-all w-full sm:w-auto">
            Start A Conversation
          </button>
        </div>
      </section>
    </main>
  );
}
