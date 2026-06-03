'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-foreground text-background pt-32 pb-12">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-16 mb-24">
          <div className="col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-8 group">
              <Image 
                src="/ironwall-construction-new.png" 
                alt="Ironwall Construction Logo" 
                width={200} 
                height={80} 
                className="h-auto w-auto max-h-16 transition-transform duration-500 group-hover:scale-105"
              />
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
                <Mail size={18} />
                <span>build@ironwallconst.com</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 text-sm text-white/30 uppercase tracking-[0.2em]">
          <p>© 2024 IronWall Construction. All Rights Reserved.</p>
          <div className="flex gap-12">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
