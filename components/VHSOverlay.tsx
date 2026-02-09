'use client';

import { motion } from 'framer-motion';

interface VHSOverlayProps {
    intensity?: 'light' | 'medium' | 'heavy';
    scanlines?: boolean;
    glitch?: boolean;
    className?: string;
}

export default function VHSOverlay({
    intensity = 'medium',
    scanlines = true,
    glitch = false,
    className = ''
}: VHSOverlayProps) {
    const opacityMap = {
        light: 0.15,
        medium: 0.25,
        heavy: 0.4
    };

    return (
        <div className={`absolute inset-0 pointer-events-none overflow-hidden ${className}`}>
            {/* Scanlines */}
            {scanlines && (
                <div
                    className="absolute inset-0 opacity-20"
                    style={{
                        backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0, 0, 0, 0.3) 2px, rgba(0, 0, 0, 0.3) 4px)',
                        animation: 'scanlines 8s linear infinite'
                    }}
                />
            )}

            {/* VHS Noise */}
            <div
                className="absolute inset-0 mix-blend-overlay"
                style={{
                    opacity: opacityMap[intensity],
                    backgroundImage: 'url("https://grainy-gradients.vercel.app/noise.svg")',
                    backgroundRepeat: 'repeat',
                    animation: 'vhsNoise 0.2s infinite'
                }}
            />

            {/* RGB Split Effect (Chromatic Aberration) */}
            {glitch && (
                <motion.div
                    className="absolute inset-0"
                    animate={{
                        x: [0, 2, -2, 0],
                        opacity: [0, 0.3, 0.3, 0]
                    }}
                    transition={{
                        duration: 0.3,
                        repeat: Infinity,
                        repeatDelay: 3
                    }}
                    style={{
                        background: 'linear-gradient(90deg, rgba(255,0,0,0.1) 0%, rgba(0,255,0,0.1) 50%, rgba(0,0,255,0.1) 100%)',
                        mixBlendMode: 'screen'
                    }}
                />
            )}

            {/* VHS Tracking Lines */}
            <motion.div
                className="absolute left-0 right-0 h-1 bg-white/10"
                animate={{
                    top: ['0%', '100%']
                }}
                transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: 'linear'
                }}
            />

            <style jsx>{`
                @keyframes scanlines {
                    0% { transform: translateY(0); }
                    100% { transform: translateY(4px); }
                }
                @keyframes vhsNoise {
                    0%, 100% { transform: translate(0, 0); }
                    10% { transform: translate(-2%, -2%); }
                    20% { transform: translate(2%, 2%); }
                    30% { transform: translate(-2%, 2%); }
                    40% { transform: translate(2%, -2%); }
                    50% { transform: translate(-2%, -2%); }
                    60% { transform: translate(2%, 2%); }
                    70% { transform: translate(-2%, 2%); }
                    80% { transform: translate(2%, -2%); }
                    90% { transform: translate(-2%, -2%); }
                }
            `}</style>
        </div>
    );
}
