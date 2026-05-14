'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { 
  ArrowRight, 
  Building2, 
  Hammer, 
  MapPin, 
  CheckCircle2,
  ChevronRight,
  Quote,
  Leaf,
  ShieldCheck,
  Zap,
  Cpu,
  Layers,
  Microscope
} from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  return (
    <main className="relative min-h-screen">
      {/* 1. Hero Section (Vision) */}
      <section className="relative min-h-screen flex items-center pt-24 overflow-hidden industrial-grid">
        <div className="container mx-auto px-6 grid lg:grid-cols-[1.4fr,0.6fr] gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="z-20 text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-primary font-sans text-[10px] md:text-xs font-bold uppercase tracking-widest mb-8">
              <Zap size={14} /> Shaping The Future
            </div>
            <h1 className="text-4xl md:text-7xl lg:text-[8rem] xl:text-[9.5rem] font-display font-black leading-[0.8] mb-8 text-balance uppercase">
              Building <br />
              <span className="text-primary italic">Legacies</span> <br />
              Beyond Walls
            </h1>
            <p className="text-lg md:text-2xl font-sans text-muted-foreground max-w-lg mx-auto lg:mx-0 mb-12 leading-relaxed">
              We engineer spaces that breathe human emotion. Architectural precision meet artisanal craftsmanship in every structural detail.
            </p>
            <div className="flex flex-wrap justify-center lg:justify-start gap-4 md:gap-6">
              <Link href="/contact">
                <button className="group relative bg-primary text-white py-4 md:py-6 px-8 md:px-12 rounded-none font-display text-sm md:text-lg font-bold uppercase transition-all overflow-hidden w-full sm:w-auto text-center">
                  <span className="relative z-10 flex items-center justify-center gap-4">Start Your Build <ArrowRight className="group-hover:translate-x-2 transition-transform" /></span>
                  <div className="absolute inset-0 bg-foreground translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
                </button>
              </Link>
              <Link href="/projects">
                <button className="border border-foreground py-4 md:py-6 px-8 md:px-12 font-display text-sm md:text-lg font-bold uppercase hover:bg-foreground hover:text-white transition-all w-full sm:w-auto">
                  Our Portfolio
                </button>
              </Link>
            </div>
          </motion.div>

          {/* Hero Montage Visual */}
          <div className="relative h-[60vh] md:h-[90vh] w-full z-10">
            <motion.div 
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="absolute inset-0 z-10 overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] bg-white p-4 md:p-8 border border-border"
            >
              <Image src="/images/crane.png" alt="Structural Progress" fill className="object-cover opacity-90 grayscale hover:grayscale-0 transition-all duration-1000" priority />
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="absolute -bottom-12 -left-12 w-4/5 h-2/3 z-20 overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] border-[12px] md:border-[24px] border-white"
            >
              <Image src="/images/villa-dusk.png" alt="Luxury Villa" fill className="object-cover" />
              <div className="absolute inset-0 bg-primary/10 mix-blend-overlay"></div>
            </motion.div>

            <div className="absolute -top-12 -right-12 w-full h-full industrial-grid opacity-10 -z-10 rotate-12"></div>
            
            <motion.div 
               initial={{ opacity: 0, scale: 0.8 }}
               animate={{ opacity: 1, scale: 1 }}
               transition={{ duration: 0.8, delay: 0.8 }}
               className="absolute top-1/2 -right-16 glass p-8 z-30 hidden xl:block border border-white/20"
            >
              <div className="text-primary font-display font-bold text-5xl mb-1">00<span className="text-xl">fail</span></div>
              <p className="text-[10px] font-sans font-bold uppercase tracking-widest opacity-50">Structural Integrity</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. The Aura Method Section (Process) */}
      <section id="method" className="py-24 md:py-48 bg-white overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row justify-between lg:items-end mb-16 md:mb-24 gap-8">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="max-w-2xl"
            >
              <div className="text-primary font-sans font-bold uppercase tracking-[0.4em] mb-4 text-xs md:text-sm">Standard of Excellence</div>
              <h2 className="text-4xl md:text-6xl font-display font-black uppercase leading-[0.9]">THE <br />IRONWALL METHOD</h2>
            </motion.div>
            <div className="text-muted-foreground font-sans max-w-sm text-sm md:text-base border-l border-primary pl-6">
              Our 4-phase architectural lifecycle ensures structural legacy through engineering precision and artisanal execution.
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-border border border-border">
            {[
              { step: '01', title: 'Deep Vision', desc: 'Holistic site analysis and structural conceptualization.', img: '/images/blueprint-macro.png' },
              { step: '02', title: 'Dynamic Synthesis', desc: 'Material science integration and skeletal engineering.', img: '/images/hero-services.png' },
              { step: '03', title: 'Elite Execution', desc: 'Industrial-grade build with artisanal finishing.', img: '/images/crane.png' },
              { step: '04', title: 'Legacy Handover', desc: 'Continuous structural monitoring and lifecycle support.', img: '/images/villa-dusk.png' }
            ].map((phase, i) => (
              <div key={i} className="group relative bg-white p-8 md:p-12 overflow-hidden cursor-pointer">
                <div className="text-4xl md:text-6xl font-display font-black text-primary/10 mb-8 group-hover:text-primary transition-colors duration-500">{phase.step}</div>
                <h3 className="text-xl md:text-2xl font-display font-bold mb-4 uppercase relative z-10">{phase.title}</h3>
                <p className="text-xs md:text-sm text-muted-foreground font-sans leading-relaxed relative z-10 mb-8">{phase.desc}</p>
                <div className="absolute inset-x-0 bottom-0 h-0 group-hover:h-1/2 transition-all duration-700 overflow-hidden">
                  <Image src={phase.img} alt={phase.title} fill className="object-cover grayscale opacity-20" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Signature Works Slider (Portfolio) */}
      <section id="projects" className="py-24 md:py-48 bg-foreground text-background overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/3 h-full industrial-grid opacity-5 pointer-events-none"></div>
        <div className="container mx-auto px-6 mb-16 relative z-10 flex justify-between lg:items-end flex-col lg:flex-row gap-8">
          <h2 className="text-5xl md:text-8xl font-display font-black uppercase leading-none">Signature<br /><span className="text-primary italic">Museum</span></h2>
          <Link href="/projects" className="group flex items-center gap-6 text-sm md:text-base font-bold uppercase tracking-widest self-start lg:self-auto">
            View All Projects <div className="w-12 h-12 md:w-16 md:h-16 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-primary group-hover:border-primary transition-all"><ArrowRight /></div>
          </Link>
        </div>
        
        <div className="flex gap-6 md:gap-12 px-6 lg:px-24 overflow-x-auto no-scrollbar pb-12 relative z-10">
          {[
            { img: '/images/project-1.png', title: 'The Brutalist Villa', category: 'Residential' },
            { img: '/images/project-tech.png', title: 'Azure Tech Hub', category: 'Commercial' },
            { img: '/images/project-residence.png', title: 'Nexus Plaza', category: 'Urban' },
            { img: '/images/project-bamboo.png', title: 'Ethos Pavilion', category: 'Sustainable' },
          ].map((item, i) => (
            <motion.div 
              key={i} 
              whileHover={{ y: -20 }}
              className="relative min-w-[300px] md:min-w-[700px] h-[400px] md:h-[650px] group overflow-hidden border border-white/10"
            >
              <Image src={item.img} alt={item.title} fill className="object-cover transition-transform duration-1000 group-hover:scale-110 grayscale group-hover:grayscale-0" />
              <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-80"></div>
              <div className="absolute bottom-10 left-10 text-white">
                <div className="text-[10px] md:text-xs font-sans uppercase tracking-[0.3em] mb-4 text-primary font-bold">{item.category}</div>
                <h3 className="text-3xl md:text-6xl font-display font-black mb-6 uppercase leading-none">{item.title}</h3>
                <Link href="/projects">
                   <button className="flex items-center gap-2 text-xs md:text-sm font-bold uppercase tracking-widest hover:text-primary transition-colors">
                     View Case Study <ArrowRight size={16} />
                   </button>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 4. Material Integrity Section (Science) */}
      <section className="py-24 md:py-48 bg-foreground text-background relative overflow-hidden">
        <div className="industrial-grid absolute inset-0 opacity-10"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 md:gap-32 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="text-primary font-sans font-bold uppercase tracking-[0.4em] mb-6 text-xs">Technical showcase</div>
              <h2 className="text-4xl md:text-7xl font-display font-black mb-12 uppercase leading-tight">MATERIAL <br /> INTEGRITY</h2>
              <div className="space-y-12">
                {[
                  { title: 'Carbon Neutral Concrete', desc: 'Sourced from mineralized atmospheric CO2.' },
                  { title: 'Refined Steel Siderurgy', desc: 'Forged in zero-emission hydrogen furnaces.' },
                  { title: 'Graphene Glass', desc: 'Ultra-thin, structural transparency with 400% durability.' }
                ].map((mat, i) => (
                  <div key={i} className="group border-l border-white/20 pl-8 hover:border-primary transition-colors">
                    <h4 className="text-xl md:text-2xl font-display font-bold uppercase mb-2">{mat.title}</h4>
                    <p className="text-sm md:text-base text-white/40 font-sans">{mat.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>
            <div className="relative h-[500px] md:h-[700px] w-full">
              <Image src="/images/concrete-texture.png" alt="Concrete Texture" fill className="object-cover grayscale" />
              <div className="absolute inset-0 bg-primary/20 mix-blend-multiply"></div>
              <div className="absolute -bottom-8 -right-8 w-1/2 h-1/2 industrial-grid opacity-20 rotate-45"></div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. The Tech Lab Section (Innovation) */}
      <section className="py-24 md:py-48 relative overflow-hidden bg-white">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-[1.2fr,0.8fr] gap-16 md:gap-32 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="text-primary font-sans font-bold uppercase tracking-[0.4em] mb-6 text-xs">Innovation Hub</div>
              <h2 className="text-4xl md:text-6xl font-display font-black mb-8 uppercase leading-tight">THE TECH <br /><span className="italic">LAB</span></h2>
              <p className="text-lg md:text-xl text-muted-foreground font-sans mb-12 max-w-xl">
                We are building the tools that will build the future. Our Technical Lab prototypes next-generation structural systems 24 months before site deployment.
              </p>
              <div className="grid sm:grid-cols-2 gap-8">
                {[
                  { icon: <Cpu />, title: 'Generative Topology', desc: 'AI-driven weight reduction algorithms.' },
                  { icon: <Layers />, title: 'Digital Twin Site', desc: 'Real-time structural stress simulation.' },
                  { icon: <Microscope />, title: 'Nanoscale QA', desc: 'Molecular level material integrity audits.' },
                  { icon: <Building2 />, title: '3D Fabrication', desc: 'In-situ additive manufacturing for complex geometries.' }
                ].map((item, i) => (
                  <div key={i} className="group">
                    <div className="text-primary mb-4 group-hover:scale-110 transition-transform">{item.icon}</div>
                    <h4 className="text-lg font-display font-bold uppercase mb-2">0{i+1}. {item.title}</h4>
                    <p className="text-xs md:text-sm text-muted-foreground font-sans leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>
            <div className="relative h-[400px] md:h-[700px] w-full">
               <Image src="/images/tech-lab.png" alt="Robotic Printing" fill className="object-cover" />
               <div className="absolute -bottom-6 -left-6 glass p-8 z-20 hidden md:block border-l-4 border-primary">
                  <div className="text-xs font-sans font-bold uppercase tracking-widest text-primary mb-1">R&D Operation</div>
                  <div className="text-3xl font-display font-bold">ALPHA-7 PRINTING</div>
               </div>
               <div className="absolute -top-12 -right-12 w-full h-full industrial-grid opacity-10 -z-10 rotate-12"></div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Global Impact Section (Scale) */}
      <section className="py-24 md:py-48 bg-neutral-50 relative overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 md:mb-24">
            <h2 className="text-4xl md:text-8xl font-display font-black uppercase mb-6">GLOBAL IMPACT</h2>
            <div className="w-24 h-1 bg-primary mx-auto"></div>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 md:gap-24">
            {[
              { val: '20M', sub: 'Built Sq. Ft' },
              { val: '450+', sub: 'Luxury Units' },
              { val: '12', sub: 'Global Major Cities' },
              { val: '100%', sub: 'Structural Safety' }
            ].map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="text-5xl md:text-8xl font-display font-black text-primary mb-4">{stat.val}</div>
                <div className="text-[10px] md:text-xs font-sans font-bold uppercase tracking-[0.3em] text-muted-foreground">{stat.sub}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Founder's Perspective Section (Human) */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <Image src="/images/founder.png" alt="Principal Architect" fill className="object-cover" />
          <div className="absolute inset-0 bg-black/50"></div>
        </div>
        <div className="container mx-auto px-6 relative z-10 text-white">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="max-w-4xl"
          >
             <Quote size={60} className="text-primary mb-8" />
             <h2 className="text-4xl md:text-8xl font-display font-black mb-12 italic uppercase leading-[0.9]">
               "Architectural perfection is the scientific dialogue between the earth and the sky."
             </h2>
             <div className="flex items-center gap-6">
                <div className="w-16 h-px bg-primary"></div>
                <div>
                   <div className="text-2xl font-display font-bold uppercase">Eleanor Vance</div>
                   <div className="text-[10px] font-sans font-bold uppercase tracking-[0.3em] text-primary">Founding Principal Architect</div>
                </div>
             </div>
          </motion.div>
        </div>
        <div className="absolute right-0 bottom-0 p-12 hidden lg:block">
           <div className="industrial-grid w-48 h-48 opacity-20"></div>
        </div>
      </section>

      {/* 8. Technical Capabilities (Operations) */}
      <section id="services" className="py-24 md:py-48 bg-white">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row justify-between lg:items-end mb-16 md:mb-24 gap-8">
            <h2 className="text-4xl md:text-7xl font-display font-black uppercase leading-none">Technical <br />Capabilities</h2>
            <div className="bg-primary/5 p-8 md:p-12 border-l-4 border-primary max-w-sm">
              <p className="text-xs md:text-sm font-sans italic leading-relaxed text-muted-foreground">Engineering foundations that defy time through material science and artisanal precision.</p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border border border-border">
            {[
              { icon: <Building2 className="text-primary" size={40} />, title: 'Structural Hub', desc: 'Precision-engineered skeletal systems that stand the test of centuries.' },
              { icon: <Leaf className="text-primary" size={40} />, title: 'Green Genesis', desc: 'Sustainable building practices and absolute zero-carbon lifecycle planning.' },
              { icon: <MapPin className="text-primary" size={40} />, title: 'Urban Synthesis', desc: 'Holistic community layouts designed for human fluid movement.' },
              { icon: <Zap className="text-primary" size={40} />, title: 'Rapid Build', desc: 'Advanced modular construction workflows for high-speed site delivery.' },
              { icon: <Hammer className="text-primary" size={40} />, title: 'Pinnacle Craft', desc: 'Detailed finishing by world-class architectural artisans and technicians.' },
              { icon: <ShieldCheck className="text-primary" size={40} />, title: 'Safety Audit', desc: 'Rigorous geological and structural integrity audits at every lifecycle phase.' }
            ].map((service, i) => (
              <div key={i} className="bg-white p-10 md:p-16 group hover:bg-foreground hover:text-white transition-all duration-700 cursor-pointer">
                <div className="mb-8 group-hover:scale-110 transition-transform duration-700">{service.icon}</div>
                <h3 className="text-xl md:text-2xl font-display font-bold mb-6 uppercase leading-tight">{service.title}</h3>
                <p className="text-sm md:text-base text-muted-foreground group-hover:text-white/60 font-sans leading-relaxed">{service.desc}</p>
                <div className="mt-12 opacity-30 group-hover:opacity-100 transition-opacity">
                  <ChevronRight size={32} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Final CTA (Conversion) */}
      <section className="py-24 md:py-48 bg-foreground text-background text-center relative overflow-hidden">
        <div className="industrial-grid absolute inset-0 opacity-10"></div>
        <div className="container mx-auto px-6 relative z-10">
          <h2 className="text-5xl md:text-[12rem] font-display font-black uppercase mb-16 leading-none">Ready To Build <br />The Future?</h2>
          <Link 
            href="/contact"
            className="inline-block bg-primary text-white py-6 md:py-10 px-12 md:px-24 font-display text-xl md:text-4xl font-black uppercase hover:bg-white hover:text-black transition-all"
          >
            Start A Conversation
          </Link>
        </div>
      </section>
    </main>
  );
}
