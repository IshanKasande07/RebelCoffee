'use client';

import { motion } from 'framer-motion';
import clsx from 'clsx';
import { useEffect, useState } from 'react';

interface GlitchHeaderProps {
    text: string;
    className?: string;
    size?: 'sm' | 'md' | 'lg' | 'xl';
}

export default function GlitchHeader({ text, className, size = 'lg' }: GlitchHeaderProps) {
    const [isGlitching, setIsGlitching] = useState(false);

    useEffect(() => {
        const triggerGlitch = () => {
            setIsGlitching(true);
            setTimeout(() => setIsGlitching(false), 400);

            const nextDelay = Math.random() * 1500 + 500;
            setTimeout(triggerGlitch, nextDelay);
        };

        const timer = setTimeout(triggerGlitch, 1000);
        return () => clearTimeout(timer);
    }, []);

    const sizeClasses = {
        sm: 'text-2xl md:text-3xl',
        md: 'text-4xl md:text-5xl',
        lg: 'text-6xl md:text-8xl',
        xl: 'text-8xl md:text-[10rem]',
    };

    return (
        <div className={clsx("relative inline-block font-display font-black uppercase text-white leading-[0.85] tracking-tighter", sizeClasses[size], className)}>
            <span className="relative z-10">{text}</span>

            {/* Glitch Layer 1 - Cyan/Green Offset */}
            <span
                className={clsx(
                    "absolute top-0 left-0 w-full h-full text-acid-green opacity-0 mix-blend-screen",
                    { "animate-glitch-1 opacity-70": isGlitching }
                )}
                aria-hidden="true"
            >
                {text}
            </span>

            {/* Glitch Layer 2 - Pink/Red Offset */}
            <span
                className={clsx(
                    "absolute top-0 left-0 w-full h-full text-hyper-pink opacity-0 mix-blend-screen",
                    { "animate-glitch-2 opacity-70": isGlitching }
                )}
                aria-hidden="true"
            >
                {text}
            </span>

            <style jsx>{`
        @keyframes glitch-1 {
          0% { transform: translate(0); }
          20% { transform: translate(-6px, 6px); }
          40% { transform: translate(-6px, -6px); }
          60% { transform: translate(6px, 6px); }
          80% { transform: translate(6px, -6px); }
          100% { transform: translate(0); }
        }
        @keyframes glitch-2 {
          0% { transform: translate(0); }
          20% { transform: translate(8px, -8px); }
          40% { transform: translate(8px, 8px); }
          60% { transform: translate(-8px, -8px); }
          80% { transform: translate(-8px, 8px); }
          100% { transform: translate(0); }
        }
        .animate-glitch-1 { animation: glitch-1 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94) both infinite; }
        .animate-glitch-2 { animation: glitch-2 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94) both infinite; }
      `}</style>
        </div>
    );
}
