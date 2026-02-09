'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import VHSOverlay from './VHSOverlay';
import SportIcon from './SportIcon';

const adventures = [
    {
        id: 1,
        sport: 'trek' as const,
        image: '/adventure-photos/mt everst.jpg',
        title: 'SUMMIT FUEL',
        altitude: '14,000FT',
        story: '5AM. Base camp. First light breaking over the peaks. Coffee that climbs with you.',
        location: 'MT. EVEREST'
    },
    {
        id: 2,
        sport: 'trek' as const,
        image: '/adventure-photos/trekking.jpg',
        title: 'TRAIL BLAZER',
        altitude: '8,500FT',
        story: 'Dawn patrol. Switchbacks. Every step fueled by liquid determination.',
        location: 'HIGH COUNTRY'
    },
    {
        id: 3,
        sport: 'surf' as const,
        image: '/adventure-photos/kayaking.jpg',
        title: 'DEEP DIVE READY',
        altitude: 'SEA LEVEL',
        story: 'Pre-dawn paddle out. Cold water. Hot coffee. The perfect send.',
        location: 'OPEN WATER'
    },
    {
        id: 4,
        sport: 'trek' as const,
        image: '/adventure-photos/trekking2.jpg',
        title: 'MIDNIGHT ASCENT',
        altitude: '12,000FT',
        story: 'Headlamp on. Stars above. Coffee in the thermos. Summit by sunrise.',
        location: 'ALPINE ZONE'
    }
];

export default function AdventureGallery() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start end', 'end start']
    });

    return (
        <section ref={containerRef} className="relative py-12 md:py-16 lg:py-20 bg-void-black overflow-hidden">
            {/* Section Header */}
            <div className="max-w-7xl mx-auto px-4 md:px-6 mb-12 md:mb-16 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="inline-block mb-4 px-4 py-1 border border-acid-green text-acid-green font-mono text-xs tracking-widest"
                >
                    ⚡ FUELED BY CHAOS ⚡
                </motion.div>
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="font-display text-3xl md:text-5xl lg:text-6xl font-black text-white mb-4 uppercase"
                >
                    THE SEND SERIES
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="font-mono text-white/60 text-xs md:text-sm lg:text-base max-w-2xl mx-auto"
                >
                    Real adventures. Real fuel. From summit to sea level.
                </motion.p>
            </div>

            {/* Adventure Grid */}
            <div className="max-w-7xl mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                    {adventures.map((adventure, index) => (
                        <AdventureCard
                            key={adventure.id}
                            adventure={adventure}
                            index={index}
                            scrollProgress={scrollYProgress}
                        />
                    ))}
                </div>
            </div>

            {/* Background Accent */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-acid-green/5 rounded-full blur-[150px] pointer-events-none" />
        </section>
    );
}

function AdventureCard({
    adventure,
    index,
    scrollProgress
}: {
    adventure: typeof adventures[0];
    index: number;
    scrollProgress: any;
}) {
    const cardRef = useRef<HTMLDivElement>(null);

    const y = useTransform(
        scrollProgress,
        [0, 1],
        [index % 2 === 0 ? 50 : -50, index % 2 === 0 ? -50 : 50]
    );

    return (
        <motion.div
            ref={cardRef}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            style={{ y }}
            className="group relative aspect-[4/5] overflow-hidden bg-black border-2 border-white/10 hover:border-acid-green transition-all duration-500"
        >
            {/* Adventure Image */}
            <div className="absolute inset-0">
                <img
                    src={adventure.image}
                    alt={adventure.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />

                {/* VHS Effect */}
                <VHSOverlay intensity="medium" scanlines glitch />
            </div>

            {/* Content */}
            <div className="absolute inset-0 p-6 flex flex-col justify-between">
                {/* Top: Sport Icon + Altitude */}
                <div className="flex items-start justify-between">
                    <div className="bg-black/60 backdrop-blur-sm px-3 py-2 border border-acid-green/50">
                        <SportIcon sport={adventure.sport} size="md" />
                    </div>
                    <div className="bg-caution-yellow/90 px-3 py-1 font-mono text-xs font-bold text-black tracking-wider">
                        {adventure.altitude}
                    </div>
                </div>

                {/* Bottom: Story */}
                <div>
                    <div className="mb-2 font-mono text-xs text-acid-green tracking-widest">
                        {adventure.location}
                    </div>
                    <h3 className="font-display text-2xl md:text-3xl font-black text-white mb-3 uppercase leading-tight">
                        {adventure.title}
                    </h3>
                    <p className="font-mono text-sm text-white/80 leading-relaxed mb-4">
                        {adventure.story}
                    </p>

                    {/* Polaroid Frame Effect */}
                    <div className="inline-block border-l-2 border-acid-green pl-3">
                        <div className="font-mono text-xs text-white/50 tracking-wider">
                            FUELED BY ADRENALINE REBEL
                        </div>
                    </div>
                </div>
            </div>

            {/* Corner Accent */}
            <div className="absolute bottom-0 right-0 w-16 h-16 border-r-2 border-b-2 border-acid-green opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        </motion.div>
    );
}
