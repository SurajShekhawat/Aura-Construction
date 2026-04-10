'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Users, History, Award, Heart } from 'lucide-react';

export default function AboutPage() {
  return (
    <main className="pb-32">
      <section className="pt-32 pb-16 md:pt-48 md:pb-32 industrial-grid relative overflow-hidden">
        <div className="container mx-auto px-6 grid lg:grid-cols-[1.3fr,0.7fr] gap-12 md:gap-24 items-center relative z-10">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="max-w-4xl"
          >
            <div className="text-primary font-sans font-bold uppercase tracking-[0.4em] mb-4 text-xs md:text-sm">The Firm Heritage</div>
            <h1 className="text-4xl md:text-8xl lg:text-[8rem] xl:text-[9rem] font-display font-black leading-[0.8] mb-8 md:mb-12 uppercase">
              Human <br /><span className="text-primary italic">Legacy</span>
            </h1>
            <p className="text-lg md:text-2xl font-sans text-muted-foreground leading-relaxed max-w-xl">
              We are a borderless collective of 150+ architects, structural engineers, and material scientists united by a single goal: build for the next century, not just the next day.
            </p>
          </motion.div>

          {/* Heritage Montage */}
          <div className="relative h-[60vh] md:h-[80vh] w-full">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              className="absolute inset-0 z-10 overflow-hidden shadow-2xl"
            >
              <Image src="/images/hero-about.png" alt="Team Studio" fill className="object-cover" priority />
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              className="absolute -bottom-8 -right-8 w-4/5 h-[35%] glass z-20 p-8 hidden md:block border border-white/10"
            >
              <div className="text-foreground">
                <div className="text-xs uppercase tracking-widest opacity-50 mb-2">Firm Philosophy</div>
                <div className="text-xl font-display font-bold uppercase italic">"Architecture is the most permanent form of storytelling, and we build the legends."</div>
              </div>
            </motion.div>
            <div className="absolute -top-12 -left-12 w-1/2 h-1/2 industrial-grid opacity-10 -z-10 rotate-12"></div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="container mx-auto px-6 mb-32 md:mb-48">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {[
            { icon: <Award className="text-primary" />, title: 'Excellence', desc: 'No project leaves our studio without meeting the "Platinum Standard."' },
            { icon: <History className="text-primary" />, title: 'Integrity', desc: 'Respecting the heritage of the sites we build upon.' },
            { icon: <Users className="text-primary" />, title: 'Collaboration', desc: 'Working as a seamless extension of our clients visions.' },
            { icon: <Heart className="text-primary" />, title: 'Human-First', desc: 'Spaces designed for flourishing, not just dwelling.' }
          ].map((val, i) => (
            <div key={i} className="space-y-4 md:space-y-6">
              <div className="w-10 h-10 md:w-12 md:h-12 border border-primary/20 flex items-center justify-center text-primary">{val.icon}</div>
              <h4 className="text-lg md:text-xl font-display font-bold uppercase">{val.title}</h4>
              <p className="text-[10px] md:text-sm text-muted-foreground font-sans leading-relaxed">{val.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-neutral-50 py-24 md:py-32 overflow-hidden">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl md:text-6xl font-display font-black uppercase mb-16 md:mb-24">The Path To <br /><span className="text-primary">Mastery</span></h2>
          <div className="space-y-16 md:space-y-24">
            {[
              { year: '2004', title: 'The Genesis', desc: 'Founded as a boutique structural design firm in New York City.' },
              { year: '2012', title: 'Global Expansion', desc: 'Opening our first international studios in London and Dubai.' },
              { year: '2018', title: 'The Green Pivot', desc: 'Committing to 100% LEED certified builds for all major infrastructure.' },
              { year: '2024', title: 'The Zero Milestone', desc: 'Achieving a perfect safety record with zero accidents over 5 million man-hours.' }
            ].map((milestone, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex flex-col md:flex-row gap-6 md:gap-24 items-baseline group"
              >
                <div className="text-6xl md:text-8xl font-display font-black text-primary/10 group-hover:text-primary transition-colors duration-700">{milestone.year}</div>
                <div>
                  <h4 className="text-2xl md:text-3xl font-display font-bold uppercase mb-2 md:mb-4">{milestone.title}</h4>
                  <p className="text-lg md:text-xl text-muted-foreground font-sans max-w-2xl leading-relaxed">{milestone.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Intro */}
      <section className="py-24 md:py-48 industrial-grid relative">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-display font-black mb-12 md:mb-16 uppercase">MEET THE <br />PRINCIPALS</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12 max-w-5xl mx-auto">
            {[
              { role: 'Founding Partner', name: 'Eleanor Vance' },
              { role: 'Chief Engineer', name: 'Marcus Sterling' },
              { role: 'Head of Sustainability', name: 'Dr. Sarah Chen' }
            ].map((person, i) => (
              <div key={i} className="group">
                <div className="h-72 md:h-96 bg-neutral-200 mb-6 grayscale group-hover:grayscale-0 transition-all duration-700"></div>
                <h5 className="text-lg md:text-xl font-display font-bold uppercase">{person.name}</h5>
                <p className="text-[10px] md:text-sm font-sans text-primary uppercase tracking-[0.2em]">{person.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
