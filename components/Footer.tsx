'use client';

import React from 'react';
import Link from 'next/link';
import { Mail } from 'lucide-react';

function IronWallLogo() {
  return (
    <svg width="40" height="40" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M18 2L4 8v10c0 8.5 6 15.5 14 17.5C26 33.5 32 26.5 32 18V8L18 2Z" fill="currentColor" className="text-primary"/>
      <rect x="9" y="13" width="18" height="2" rx="0.5" fill="white" opacity="0.9"/>
      <rect x="9" y="19" width="18" height="2" rx="0.5" fill="white" opacity="0.9"/>
      <rect x="14" y="10" width="1.5" height="3" rx="0.3" fill="white" opacity="0.7"/>
      <rect x="22" y="10" width="1.5" height="3" rx="0.3" fill="white" opacity="0.7"/>
      <rect x="18" y="15" width="1.5" height="4" rx="0.3" fill="white" opacity="0.7"/>
      <rect x="14" y="21" width="1.5" height="4" rx="0.3" fill="white" opacity="0.7"/>
      <rect x="22" y="21" width="1.5" height="4" rx="0.3" fill="white" opacity="0.7"/>
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="bg-foreground text-background pt-32 pb-12">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-16 mb-24">
          <div className="col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-8 group">
              <IronWallLogo />
              <span className="font-display text-3xl font-bold tracking-tighter text-white">IRONWALL <span className="text-primary font-light">CONST.</span></span>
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
