'use client';

import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';
import clsx from 'clsx';

interface BeatProps {
    title: string;
    subtitle: string;
    range: [number, number]; // e.g. [0.1, 0.2]
    align?: 'left' | 'center' | 'right';
    progress: MotionValue<number>;
    direction?: 'left' | 'right';
    isPersistent?: boolean; // If true, stays on screen without fading out
    verticalPosition?: 'top' | 'middle' | 'bottom'; // Vertical placement
}

function Beat({ title, subtitle, range, align = 'center', progress, direction = 'right', isPersistent = false, verticalPosition = 'middle' }: BeatProps) {
    const [start, end] = range;

    // Slower slide in (15%), long stay, slower slide out (15%)
    const slideInEnd = start + 0.15;
    const slideOutStart = end - 0.15;

    const opacity = useTransform(progress,
        isPersistent
            ? [start, slideInEnd, 1] // Fade in and stay at 1
            : [start, slideInEnd, slideOutStart, end], // Normal fade in/out
        isPersistent
            ? [0, 1, 1] // Stay at full opacity
            : [0, 1, 1, 0] // Fade out
    );

    // Slide to edge of screen, not center
    const x = useTransform(progress,
        isPersistent
            ? [start, slideInEnd, 1] // Slide in and stay
            : [start, slideInEnd, slideOutStart, end], // Normal slide in/out
        isPersistent
            ? (direction === 'right'
                ? ['100vw', '0vw', '0vw'] // Stay at position
                : ['-100vw', '0vw', '0vw'])
            : (direction === 'right'
                ? ['100vw', '0vw', '0vw', '100vw']  // Slide back out
                : ['-100vw', '0vw', '0vw', '-100vw'])
    );

    const blur = useTransform(progress,
        isPersistent
            ? [start, slideInEnd, 1]
            : [start, slideInEnd, slideOutStart, end],
        isPersistent
            ? ['10px', '0px', '0px'] // Stay clear
            : ['10px', '0px', '0px', '10px'] // Blur out
    );

    // Vertical position classes
    const verticalClasses = {
        top: 'top-[15%]',
        middle: 'top-1/2 -translate-y-1/2',
        bottom: 'bottom-[15%]'
    };

    // Connector line paths based on position
    const getConnectorPath = () => {
        if (verticalPosition === 'top' && direction === 'right') {
            // Top right: line goes left and down toward center
            return 'M 0 0 L -120 0 L -256 80';
        } else if (verticalPosition === 'middle' && direction === 'left') {
            // Left middle: line goes right toward center
            return 'M 0 0 L 120 0 L 256 0';
        } else if (verticalPosition === 'bottom' && direction === 'right') {
            // Bottom right: line goes left and up toward center
            return 'M 0 0 L -120 0 L -256 -80';
        }
        return '';
    };

    // Connector appears only after feature is fully visible
    const connectorOpacity = useTransform(progress,
        isPersistent
            ? [start, slideInEnd, slideInEnd + 0.05, 1]
            : [start, slideInEnd, slideInEnd + 0.05, slideOutStart - 0.05, slideOutStart, end],
        isPersistent
            ? [0, 0, 1, 1]
            : [0, 0, 1, 1, 0, 0]
    );

    return (
        <motion.div
            style={{ opacity, x, filter: `blur(${blur})` }}
            className={clsx(
                "absolute w-full px-6 md:px-12 pointer-events-none z-10",
                verticalClasses[verticalPosition],
                {
                    'text-center': align === 'center',
                    'text-left': align === 'left',
                    'text-right': align === 'right',
                }
            )}
        >
            <div className={clsx(
                "flex flex-col relative",
                {
                    'items-center': align === 'center',
                    'items-start': align === 'left',
                    'items-end': align === 'right',
                }
            )}>
                <div className="relative">
                    {/* Connector Line - positioned next to title */}
                    <svg
                        className="absolute top-1/2 overflow-visible pointer-events-none"
                        width="300"
                        height="120"
                        viewBox="0 0 300 120"
                        style={{
                            left: align === 'right' ? '-300px' : 'auto',
                            right: align === 'left' ? '-300px' : 'auto',
                            transform: 'translateY(-50%)'
                        }}
                    >
                        <motion.path
                            d={align === 'right'
                                ? (verticalPosition === 'top'
                                    ? 'M 300 60 L 140 60 L 90 100'  // Ethiopian (top): SHORTENED - points to coffee center
                                    : 'M 300 60 L 200 60 L 50 20') // Arctic (bottom): UNCHANGED - keep same length
                                : 'M 0 60 L 80 60 L 180 60'  // Triple Threat (middle): SHORTENED - points to coffee center
                            }
                            stroke="#BFFF0A"
                            strokeWidth="2"
                            fill="none"
                            strokeDasharray="6 4"
                            style={{
                                opacity: connectorOpacity,
                                filter: 'drop-shadow(0 0 4px #BFFF0A)'
                            }}
                        />
                        {/* Endpoint dot */}
                        <motion.circle
                            cx={align === 'right'
                                ? (verticalPosition === 'top' ? 90 : 50)  // Ethiopian: 90, Arctic: 50
                                : 180  // Triple Threat: 180
                            }
                            cy={verticalPosition === 'top' ? 100 : verticalPosition === 'bottom' ? 20 : 60}
                            r="5"
                            fill="#BFFF0A"
                            style={{
                                opacity: connectorOpacity,
                                filter: 'drop-shadow(0 0 8px #BFFF0A)'
                            }}
                        />
                    </svg>

                    <h2 className={clsx(
                        "font-display text-3xl md:text-5xl font-black text-white tracking-tighter mb-3 uppercase drop-shadow-2xl leading-[0.85]"
                    )}>
                        {title}
                    </h2>
                </div>

                <div className="max-w-sm md:max-w-md bg-black/40 backdrop-blur-md p-4 rounded-none border-l-2 border-acid-green">
                    <p className="font-mono text-sm md:text-base text-gray-300 font-light leading-relaxed tracking-wide">
                        {subtitle}
                    </p>
                </div>
            </div>
        </motion.div>
    );
}

export default function ScrollSections({ progress }: { progress: MotionValue<number> }) {
    return (
        <>
            <Beat
                progress={progress}
                title="TRIPLE THREAT"
                subtitle="Cold-frothed milk. Intense espresso. Hand-spun caramel. The holy trinity of wake-up calls."
                range={[0.10, 0.53]}
                align="left"
                direction="left"
                verticalPosition="middle"
            />
            <Beat
                progress={progress}
                title="ETHIOPIAN PEAKS"
                subtitle="Beans so fresh they slapped the roaster. Single-origin, high-altitude, zero mercy."
                range={[0.45, 0.88]}
                align="right"
                direction="right"
                verticalPosition="top"
            />
            <Beat
                progress={progress}
                title="ARCTIC ZERO"
                subtitle="Ice colder than your ex's heart. Zero dilution, maximum voltage."
                range={[0.80, 1.0]}
                align="right"
                direction="right"
                isPersistent={true}
                verticalPosition="bottom"
            />
        </>
    );
}
