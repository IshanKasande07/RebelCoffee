'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import clsx from 'clsx';
import { useState, useEffect } from 'react';
import MobileNav from './MobileNav';

const navItems = [
    { name: 'MANIFESTO', href: '#manifesto' },
    { name: 'FEATURES', href: '#canvas-animation' },
    { name: 'ADVENTURES', href: '#adventures' },
    { name: 'SUPPORT', href: '#support' },
    { name: 'FUEL', href: '#cta' },
];

export default function PillNavbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <>
            <div className="fixed top-4 md:top-6 left-4 md:left-0 right-4 md:right-0 z-50 flex justify-between md:justify-center pointer-events-none px-2 md:px-0">
                <motion.nav
                    initial={{ y: -100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.8, ease: "circOut", delay: 1 }}
                    className={clsx(
                        "pointer-events-auto flex items-center justify-between w-full md:w-auto gap-2 px-4 md:px-2 py-3 md:py-2 rounded-full border transition-all duration-300 backdrop-blur-md",
                        {
                            "bg-void-black/80 border-white/20": !scrolled,
                            "bg-void-black/90 border-acid-green/50 shadow-[0_0_20px_rgba(204,255,0,0.3)]": scrolled
                        }
                    )}
                >
                    {/* Logo */}
                    <div className="pl-2 md:pl-4 pr-2">
                        <span className="font-display font-black text-white tracking-tighter text-base md:text-lg">REBEL</span>
                        <span className="text-acid-green text-xs align-top">®</span>
                    </div>

                    {/* Desktop Navigation - hidden on mobile */}
                    <div className="hidden lg:flex bg-rebel-grey/50 rounded-full px-1 py-1">
                        {navItems.map((item) => (
                            <Link
                                key={item.name}
                                href={item.href}
                                className="px-4 py-2 rounded-full text-xs font-mono font-bold text-gray-400 hover:text-void-black hover:bg-acid-green transition-all duration-300"
                            >
                                {item.name}
                            </Link>
                        ))}
                    </div>

                    {/* Desktop CTA Button - hidden on mobile */}
                    <Link
                        href="#cta"
                        className="hidden lg:block ml-2 px-5 py-2.5 rounded-full bg-white text-void-black font-display font-black text-sm tracking-wide hover:bg-caution-yellow transition-colors duration-300"
                    >
                        GET DOOMED
                    </Link>

                    {/* Mobile Hamburger Button - hidden on desktop */}
                    <button
                        onClick={() => setMobileMenuOpen(true)}
                        className="lg:hidden p-2 text-white hover:text-acid-green transition-colors"
                        aria-label="Open menu"
                    >
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M3 12h18M3 6h18M3 18h18" />
                        </svg>
                    </button>
                </motion.nav>
            </div>

            {/* Mobile Navigation Drawer */}
            <MobileNav isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />
        </>
    );
}
