'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { useState } from 'react';

const navItems = [
    { name: 'MANIFESTO', href: '#manifesto' },
    { name: 'FEATURES', href: '#canvas-animation' },
    { name: 'ADVENTURES', href: '#adventures' },
    { name: 'SUPPORT', href: '#support' },
    { name: 'FUEL', href: '#cta' },
];

interface MobileNavProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function MobileNav({ isOpen, onClose }: MobileNavProps) {
    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[60]"
                    />

                    {/* Drawer */}
                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'tween', duration: 0.3 }}
                        className="fixed top-0 right-0 bottom-0 w-[280px] bg-void-black border-l border-acid-green/30 z-[70] overflow-y-auto"
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between p-6 border-b border-white/10">
                            <div>
                                <span className="font-display font-black text-white tracking-tighter text-2xl">REBEL</span>
                                <span className="text-acid-green text-sm align-top">®</span>
                            </div>
                            <button
                                onClick={onClose}
                                className="text-white hover:text-acid-green transition-colors p-2"
                                aria-label="Close menu"
                            >
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M18 6L6 18M6 6l12 12" />
                                </svg>
                            </button>
                        </div>

                        {/* Navigation Items */}
                        <nav className="p-6">
                            <ul className="space-y-4">
                                {navItems.map((item, index) => (
                                    <motion.li
                                        key={item.name}
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: index * 0.1 }}
                                    >
                                        <Link
                                            href={item.href}
                                            onClick={onClose}
                                            className="block py-3 px-4 font-mono text-sm font-bold text-gray-400 hover:text-void-black hover:bg-acid-green transition-all duration-300 border border-transparent hover:border-acid-green"
                                        >
                                            {item.name}
                                        </Link>
                                    </motion.li>
                                ))}
                            </ul>

                            {/* CTA Button */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.5 }}
                                className="mt-8"
                            >
                                <Link
                                    href="#cta"
                                    onClick={onClose}
                                    className="block w-full py-4 px-6 text-center rounded-none bg-white text-void-black font-display font-black text-sm tracking-wide hover:bg-caution-yellow transition-colors duration-300"
                                >
                                    GET DOOMED
                                </Link>
                            </motion.div>
                        </nav>

                        {/* Footer */}
                        <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-white/10">
                            <p className="font-mono text-white/40 text-xs text-center">
                                FUEL FOR THE CHAOS
                            </p>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
