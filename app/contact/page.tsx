'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, ArrowRight, MessageSquare, Landmark, Globe } from 'lucide-react';

export default function ContactPage() {
  return (
    <main className="pb-32">
      <section className="pt-32 pb-16 md:pt-48 md:pb-32 industrial-grid relative overflow-hidden">
        <div className="container mx-auto px-6 grid lg:grid-cols-[1.4fr,0.6fr] gap-12 md:gap-24 items-center relative z-10">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="max-w-4xl"
          >
            <div className="text-primary font-sans font-bold uppercase tracking-[0.4em] mb-4 text-xs md:text-sm">Connect With Us</div>
            <h1 className="text-4xl md:text-8xl lg:text-[8rem] xl:text-[9rem] font-display font-black leading-[0.8] mb-8 md:mb-12 uppercase">
              Start the <br /><span className="text-primary italic">Dialogue</span>
            </h1>
            <p className="text-lg md:text-2xl font-sans text-muted-foreground leading-relaxed max-w-xl mb-12">
              Every landmark starts with a conversation. Visit our studios or reach out online to begin your structural legacy.
            </p>
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-3 px-6 py-3 bg-primary/5 border border-primary/20 rounded-full font-sans text-xs font-bold uppercase tracking-widest">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div> Online Now
              </div>
              <div className="flex items-center gap-3 px-6 py-3 bg-secondary/5 border border-border rounded-full font-sans text-xs font-bold uppercase tracking-widest">
                Typical Response: 2hr
              </div>
            </div>
          </motion.div>

          {/* Facade Montage */}
          <div className="relative h-[60vh] md:h-[80vh] w-full">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="absolute inset-0 z-10 overflow-hidden shadow-2xl"
            >
              <Image src="/images/hero-contact.png" alt="Office Facade" fill className="object-cover" priority />
            </motion.div>
            <div className="absolute -top-12 -right-12 w-full h-full industrial-grid opacity-10 -z-10 rotate-12"></div>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-6 grid lg:grid-cols-2 gap-16 md:gap-24 items-start">
        {/* Form Column */}
        <div className="bg-neutral-50 p-8 md:p-24 border border-border">
          <h2 className="text-3xl md:text-4xl font-display font-bold uppercase mb-8 md:mb-12">Project Inquiry</h2>
          <form className="space-y-6 md:space-y-8">
            <div className="grid sm:grid-cols-2 gap-6 md:gap-8">
              <div className="space-y-2">
                <label className="text-[10px] font-sans font-bold uppercase tracking-widest text-muted-foreground">Full Name</label>
                <input type="text" className="w-full bg-transparent border-b border-border py-4 focus:border-primary outline-none transition-colors font-sans text-sm md:text-base" placeholder="John Doe" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-sans font-bold uppercase tracking-widest text-muted-foreground">Company</label>
                <input type="text" className="w-full bg-transparent border-b border-border py-4 focus:border-primary outline-none transition-colors font-sans text-sm md:text-base" placeholder="Architects Inc." />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-sans font-bold uppercase tracking-widest text-muted-foreground">Email Address</label>
              <input type="email" className="w-full bg-transparent border-b border-border py-4 focus:border-primary outline-none transition-colors font-sans text-sm md:text-base" placeholder="john@example.com" />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-sans font-bold uppercase tracking-widest text-muted-foreground">Project Type</label>
              <select className="w-full bg-transparent border-b border-border py-4 focus:border-primary outline-none transition-colors font-sans cursor-pointer text-sm md:text-base">
                <option>Luxury Residential</option>
                <option>Commercial Development</option>
                <option>Industrial Infrastructure</option>
                <option>Sustainable Green Build</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-sans font-bold uppercase tracking-widest text-muted-foreground">Message</label>
              <textarea className="w-full bg-transparent border-b border-border py-4 h-32 focus:border-primary outline-none transition-colors font-sans resize-none text-sm md:text-base" placeholder="Tell us about your vision..."></textarea>
            </div>

            <button className="w-full bg-primary text-white py-4 md:py-6 font-display text-lg md:text-xl font-bold uppercase hover:bg-foreground transition-all flex items-center justify-center gap-4">
              Send Inquiry <ArrowRight size={20} />
            </button>
          </form>
        </div>

        {/* Info Column */}
        <div className="space-y-16 md:space-y-24 pt-6 md:pt-12">
          <div>
            <h3 className="text-xs md:text-sm font-sans font-bold uppercase tracking-[0.3em] md:tracking-[0.4em] text-primary mb-6 md:mb-8">Direct Contact</h3>
            <div className="space-y-6 md:space-y-8">
              <div className="flex gap-4 md:gap-6 group">
                <div className="w-10 h-10 md:w-12 md:h-12 border border-border flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all flex-shrink-0">
                  <Mail size={18} />
                </div>
                <div>
                  <div className="text-[10px] font-sans font-bold uppercase tracking-widest text-muted-foreground">General Inquiries</div>
                  <div className="text-xl md:text-2xl font-display font-medium">hello@auraconst.com</div>
                </div>
              </div>
              <div className="flex gap-4 md:gap-6 group">
                <div className="w-10 h-10 md:w-12 md:h-12 border border-border flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all flex-shrink-0">
                  <Phone size={18} />
                </div>
                <div>
                  <div className="text-[10px] font-sans font-bold uppercase tracking-widest text-muted-foreground">Phone</div>
                  <div className="text-xl md:text-2xl font-display font-medium">+1 (555) 789-0123</div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-xs md:text-sm font-sans font-bold uppercase tracking-[0.3em] md:tracking-[0.4em] text-primary mb-6 md:mb-8">Our Studios</h3>
            <div className="grid sm:grid-cols-2 gap-8 md:gap-12">
              {[
                { city: 'New York', address: '45 Industrial Ave, NY 10013', tel: '+1 (212) 555-0198' },
                { city: 'London', address: '12 Bruton St, Mayfair, London', tel: '+44 20 7946 0123' },
                { city: 'Dubai', address: 'Business Bay, Tower A, Level 45', tel: '+971 4 555 0123' },
                { city: 'Singapore', address: 'Marina Bay Financial Centre', tel: '+65 6555 0123' }
              ].map((loc, i) => (
                <div key={i} className="space-y-2">
                  <div className="text-lg md:text-xl font-display font-bold uppercase">{loc.city}</div>
                  <div className="text-xs md:text-sm font-sans text-muted-foreground">{loc.address}</div>
                  <div className="text-[10px] md:text-xs font-sans text-primary">{loc.tel}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-8 md:p-12 border border-primary/20 bg-primary/5">
            <Globe className="text-primary mb-4 md:mb-6 w-8 h-8 md:w-10 md:h-10" />
            <h4 className="text-lg md:text-xl font-display font-bold uppercase mb-4 text-balance leading-tight">We operate globally, delivering anywhere your vision takes us.</h4>
            <p className="text-xs md:text-sm text-muted-foreground font-sans leading-relaxed">Our logistics and engineering teams are experienced in complex site delivery across six continents.</p>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="mt-24 md:mt-48 h-[400px] md:h-[600px] w-full industrial-grid relative flex items-center justify-center border-y border-border">
        <div className="glass p-8 md:p-12 text-center max-w-lg z-10 mx-6">
          <MapPin className="text-primary mx-auto mb-4 md:mb-6 w-10 h-10" />
          <h3 className="text-xl md:text-2xl font-display font-bold uppercase mb-4">Interactive Site Viewer</h3>
          <p className="text-xs md:text-sm text-muted-foreground font-sans">
            Connect with an representative for a private AR walkthrough of our upcoming project locations.
          </p>
        </div>
        <div className="absolute inset-0 grayscale opacity-20 pointer-events-none"></div>
      </section>
    </main>
  );
}
