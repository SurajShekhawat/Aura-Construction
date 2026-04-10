'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.body.style.overflow = 'unset';
    };
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen]);

  const navLinks = [
    { name: 'Projects', href: '/projects' },
    { name: 'Services', href: '/services' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled || isOpen ? 'py-4' : 'py-8'}`}>
        <div className="container mx-auto px-6">
          <div className={`flex items-center justify-between rounded-full px-8 py-3 transition-all duration-500 ${isScrolled || isOpen ? 'glass shadow-lg scale-95 md:scale-100' : 'bg-transparent'}`}>
            <Link href="/" onClick={() => setIsOpen(false)} className="flex items-center gap-2 group">
              <div className="w-8 h-8 bg-primary rounded-sm rotate-45 flex items-center justify-center transition-transform group-hover:rotate-[225deg]">
                <span className="text-white font-display font-bold -rotate-45 group-hover:rotate-45 transition-transform">A</span>
              </div>
              <span className="font-display text-lg md:text-xl font-bold tracking-tighter">AURA <span className="text-primary font-light">CONSTRUCTION</span></span>
            </Link>
            
            <div className="hidden md:flex items-center gap-12 font-sans text-sm font-medium">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link 
                    key={link.name} 
                    href={link.href} 
                    className={`relative transition-colors uppercase tracking-widest hover:text-primary ${isActive ? 'text-primary' : ''}`}
                  >
                    {link.name}
                    {isActive && (
                      <motion.div 
                        layoutId="nav-underline"
                        className="absolute -bottom-1 left-0 right-0 h-px bg-primary"
                      />
                    )}
                  </Link>
                );
              })}
            </div>

            <div className="flex items-center gap-4">
              <Link 
                href="/contact"
                className="hidden md:block bg-foreground text-background font-sans text-xs font-bold py-3 px-8 rounded-full uppercase tracking-widest hover:bg-primary hover:text-white transition-all"
              >
                Request Quote
              </Link>

              {/* Mobile Menu Toggle */}
              <button 
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 text-foreground h-10 w-10 flex items-center justify-center border border-foreground/10 rounded-full md:hidden"
                aria-label="Toggle menu"
              >
                {isOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-40 bg-background pt-32 px-6 flex flex-col md:hidden"
          >
            <div className="industrial-grid absolute inset-0 opacity-10 pointer-events-none"></div>
            <div className="flex flex-col gap-12 relative z-50">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="text-4xl sm:text-6xl font-display font-black uppercase tracking-tighter hover:text-primary transition-colors break-words"
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
            </div>

            <div className="mt-auto mb-12 relative z-50">
              <Link 
                href="/contact"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-between w-full p-8 border border-border group hover:bg-primary hover:text-white transition-all"
              >
                <div className="text-sm font-sans font-bold uppercase tracking-[0.3em]">Start a Project</div>
                <div className="w-12 h-12 rounded-full border border-border flex items-center justify-center group-hover:scale-110 transition-transform">
                  <X className="rotate-45" size={20} />
                </div>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
