'use client';

import { motion } from 'framer-motion';
import GlitchHeader from './GlitchHeader';

export default function FinalCTA() {
    return (
        <section className="relative min-h-screen flex items-center justify-center bg-void-black overflow-hidden">
            {/* Matterhorn Background Image */}
            <div className="absolute inset-0">
                <img
                    src="/adventure-photos/matterhorn.jpg"
                    alt="Matterhorn Mountain"
                    className="w-full h-full object-cover"
                />
                {/* Dark overlay for text readability - reduced opacity */}
                <div className="absolute inset-0 bg-black/40" />
                {/* Gradient overlay from bottom */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
            </div>

            {/* Animated Grid Background */}
            <div className="absolute inset-0 opacity-20">
                <div className="absolute inset-0" style={{
                    backgroundImage: `linear-gradient(#BFFF0A 1px, transparent 1px), linear-gradient(90deg, #BFFF0A 1px, transparent 1px)`,
                    backgroundSize: '50px 50px',
                    animation: 'gridScroll 20s linear infinite'
                }} />
            </div>

            {/* Content */}
            <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
                {/* Warning Label */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="inline-block mb-8 px-6 py-2 border-2 border-caution-yellow bg-caution-yellow/10 font-mono text-xs tracking-widest text-caution-yellow"
                >
                    ⚠ FINAL WARNING ⚠
                </motion.div>

                {/* Main Headline */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="mb-8"
                >
                    <GlitchHeader text="NOT FOR THE" size="lg" className="block mb-2" />
                    <GlitchHeader text="WEAK-WILLED" size="lg" className="block text-acid-green" />
                </motion.div>

                {/* Subtext */}
                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 }}
                    className="font-mono text-white/70 text-sm md:text-base lg:text-lg max-w-2xl mx-auto mb-8 md:mb-12 leading-relaxed px-4"
                >
                    From first tracks to midnight sessions. Dawn patrol to deep dives.
                    <br className="hidden md:block" />
                    Engineered for adventure. Built for the send. Zero compromises.
                </motion.p>

                {/* CTA Buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6 }}
                    className="flex flex-col sm:flex-row gap-4 justify-center items-center"
                >
                    {/* Primary CTA */}
                    <button className="w-full sm:w-auto group relative px-8 py-4 md:py-5 bg-acid-green text-void-black font-display font-black text-base md:text-lg uppercase tracking-wider overflow-hidden transition-all hover:scale-105 hover:shadow-[0_0_30px_rgba(191,255,10,0.5)]">
                        <span className="relative z-10">GET DOOMED</span>
                        <div className="absolute inset-0 bg-white transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
                    </button>

                    {/* Secondary CTA */}
                    <button className="w-full sm:w-auto px-8 py-4 md:py-5 border-2 border-white text-white font-display font-bold text-base md:text-lg uppercase tracking-wider hover:bg-white hover:text-void-black transition-all">
                        VIEW ARSENAL
                    </button>
                </motion.div>

                {/* Stats Grid */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.8 }}
                    className="mt-12 md:mt-16 lg:mt-20 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8 max-w-3xl mx-auto"
                >
                    {[
                        { value: '300MG', label: 'CAFFEINE PAYLOAD', sublabel: '(SUMMIT-GRADE)' },
                        { value: '0%', label: 'SUGAR', sublabel: '(PURE SEND FUEL)' },
                        { value: '100%', label: 'ADVENTURE READY', sublabel: '' }
                    ].map((stat, i) => (
                        <div key={i} className="text-center border-l-2 border-acid-green pl-4">
                            <div className="font-display text-3xl md:text-5xl font-black text-acid-green mb-2">
                                {stat.value}
                            </div>
                            <div className="font-mono text-xs text-white/70 tracking-widest mb-1">
                                {stat.label}
                            </div>
                            {stat.sublabel && (
                                <div className="font-mono text-xs text-white/40 tracking-wider">
                                    {stat.sublabel}
                                </div>
                            )}
                        </div>
                    ))}
                </motion.div>

                {/* Bottom Tagline */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 1 }}
                    className="mt-16 font-mono text-sm text-white/30 tracking-widest"
                >
                    ADRENALINE REBEL™ — ENGINEERED IN THE VOID
                </motion.div>
            </div>

            {/* Animated Corner Accents */}
            <div className="absolute top-0 left-0 w-32 h-32 border-l-2 border-t-2 border-acid-green opacity-30" />
            <div className="absolute bottom-0 right-0 w-32 h-32 border-r-2 border-b-2 border-acid-green opacity-30" />

            <style jsx>{`
                @keyframes gridScroll {
                    0% { transform: translateY(0); }
                    100% { transform: translateY(50px); }
                }
            `}</style>
        </section>
    );
}
