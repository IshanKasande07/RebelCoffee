'use client';

import { motion } from 'framer-motion';

interface MarqueeProps {
    text: string;
    speed?: number;
}

export default function Marquee({ text, speed = 20 }: MarqueeProps) {
    return (
        <div className="relative flex overflow-hidden bg-caution-yellow text-void-black py-3 md:py-4 border-y-2 md:border-y-4 border-void-black -rotate-1">
            <div className="absolute top-0 left-0 w-12 md:w-20 h-full bg-gradient-to-r from-caution-yellow z-10"></div>
            <div className="absolute top-0 right-0 w-12 md:w-20 h-full bg-gradient-to-l from-caution-yellow z-10"></div>

            <motion.div
                className="flex whitespace-nowrap font-mono font-bold text-2xl md:text-3xl lg:text-4xl tracking-tighter"
                animate={{ x: [0, -1000] }}
                transition={{
                    repeat: Infinity,
                    ease: "linear",
                    duration: speed,
                }}
            >
                {[...Array(10)].map((_, i) => (
                    <span key={i} className="mx-8">
                        {text} <span className="text-void-black/50 ml-8">//</span>
                    </span>
                ))}
            </motion.div>
        </div>
    );
}
