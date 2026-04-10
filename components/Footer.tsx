'use client';

import React from 'react';
import Link from 'next/link';
import { Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-foreground text-background pt-32 pb-12">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-16 mb-24">
          <div className="col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-8 group">
              <div className="w-10 h-10 bg-primary rounded-sm rotate-45 flex items-center justify-center">
                <span className="text-white font-display font-bold -rotate-45 group-hover:rotate-45 transition-transform">A</span>
              </div>
              <span className="font-display text-3xl font-bold tracking-tighter text-white">AURA <span className="text-primary font-light">CONST.</span></span>
            </Link>
            <p className="text-lg text-white/50 max-w-md leading-relaxed">
              Engineering precision for the modern world. We don't just build structures; we craft environments for human flourishing.
            </p>
          </div>
          
          <div>
            <h5 className="font-display font-bold text-xl mb-8 border-b border-white/10 pb-4">Social</h5>
            <div className="space-y-4">
              <a href="#" className="block text-white/50 hover:text-primary transition-colors">LinkedIn</a>
              <a href="#" className="block text-white/50 hover:text-primary transition-colors">Instagram</a>
              <a href="#" className="block text-white/50 hover:text-primary transition-colors">Twitter</a>
            </div>
          </div>
          
          <div>
            <h5 className="font-display font-bold text-xl mb-8 border-b border-white/10 pb-4">Contact</h5>
            <div className="space-y-6">
              <div className="flex gap-4 items-center text-white/50">
                <Phone size={18} />
                <span>+1 (555) 789-0123</span>
              </div>
              <div className="flex gap-4 items-center text-white/50">
                <Mail size={18} />
                <span>build@auraconst.com</span>
              </div>
              <div className="flex gap-4 items-center text-white/50">
                <MapPin size={18} />
                <span>45 Industrial Ave, NY</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 text-sm text-white/30 uppercase tracking-[0.2em]">
          <p>© 2024 Aura Construction. All Rights Reserved.</p>
          <div className="flex gap-12">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
