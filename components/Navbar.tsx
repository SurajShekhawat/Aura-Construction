'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, LogIn } from 'lucide-react';

/* ─── IronWall SVG Logo ─────────────────────────────────────────── */
function IronWallLogo({ className = '' }: { className?: string }) {
  return (
    <svg
      width="36"
      height="36"
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Outer shield shape */}
      <path
        d="M18 2L4 8v10c0 8.5 6 15.5 14 17.5C26 33.5 32 26.5 32 18V8L18 2Z"
        fill="currentColor"
        className="text-primary"
      />
      {/* Inner wall / brick pattern - horizontal lines */}
      <rect x="9" y="13" width="18" height="2" rx="0.5" fill="white" opacity="0.9"/>
      <rect x="9" y="19" width="18" height="2" rx="0.5" fill="white" opacity="0.9"/>
      {/* Brick vertical dividers — top row */}
      <rect x="14" y="10" width="1.5" height="3" rx="0.3" fill="white" opacity="0.7"/>
      <rect x="22" y="10" width="1.5" height="3" rx="0.3" fill="white" opacity="0.7"/>
      {/* Brick vertical dividers — middle row */}
      <rect x="18" y="15" width="1.5" height="4" rx="0.3" fill="white" opacity="0.7"/>
      {/* Brick vertical dividers — bottom row */}
      <rect x="14" y="21" width="1.5" height="4" rx="0.3" fill="white" opacity="0.7"/>
      <rect x="22" y="21" width="1.5" height="4" rx="0.3" fill="white" opacity="0.7"/>
    </svg>
  );
}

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

            {/* ── Logo ── */}
            <Link href="/" onClick={() => setIsOpen(false)} className="flex items-center gap-3 group">
              <IronWallLogo className="transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6" />
              <span className="font-display text-lg md:text-xl font-bold tracking-tighter">
                IRONWALL <span className="text-primary font-light">CONSTRUCTION</span>
              </span>
            </Link>

            {/* ── Desktop Nav Links ── */}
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

            {/* ── Desktop CTA Buttons ── */}
            <div className="flex items-center gap-3">
              {/* Login Button */}
              <a
                href="https://app.ironwallconstruction.ca/user/login"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden md:flex items-center gap-2 border border-primary text-primary font-sans text-xs font-bold py-3 px-6 rounded-full uppercase tracking-widest hover:bg-primary hover:text-white transition-all"
              >
                <LogIn size={14} />
                Login
              </a>

              {/* Request Quote */}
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

      {/* ── Mobile Menu Overlay ── */}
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

            <div className="mt-auto mb-12 relative z-50 flex flex-col gap-4">
              {/* Mobile Login */}
              <a
                href="https://app.ironwallconstruction.ca/user/login"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center gap-3 w-full p-5 border border-primary text-primary font-sans font-bold uppercase tracking-[0.3em] text-sm hover:bg-primary hover:text-white transition-all"
              >
                <LogIn size={18} />
                Login to Portal
              </a>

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
