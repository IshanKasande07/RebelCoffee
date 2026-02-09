'use client';

import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

export default function HorizontalManifesto() {
    const container = useRef(null);
    const track = useRef(null);

    useGSAP(() => {
        const panels = gsap.utils.toArray('.manifesto-panel');

        gsap.to(panels, {
            xPercent: -100 * (panels.length - 1),
            ease: "none",
            scrollTrigger: {
                trigger: container.current,
                start: "top top", // Pin when manifesto reaches top of viewport
                pin: true,
                scrub: 1,
                snap: 1 / (panels.length - 1),
                end: () => "+=" + (container.current as any).offsetWidth * 2 // Scroll distance
            }
        });
    }, { scope: container });

    return (
        <section ref={container} className="relative h-screen overflow-hidden bg-acid-green text-void-black">
            <div ref={track} className="flex h-full w-[400vw]"> {/* 4 panels = 400vw */}

                {/* Panel 1 */}
                <div className="manifesto-panel w-screen h-full flex flex-col justify-center items-center border-r-4 border-void-black">
                    <h2 className="font-display font-black text-[10vw] leading-none uppercase tracking-tighter">
                        THE ANTI-SNOOZE
                    </h2>
                    <p className="font-mono text-2xl mt-8 max-w-2xl text-center font-bold">
            // ARCHE_TYPE: DAREDEVIL<br />
                        Running on pure chaos and double-shots.
                    </p>
                </div>

                {/* Panel 2 */}
                <div className="manifesto-panel w-screen h-full flex flex-col justify-center items-center border-r-4 border-void-black bg-white">
                    <h2 className="font-display font-black text-[10vw] leading-none uppercase tracking-tighter text-void-black">
                        NO SIPPING
                    </h2>
                    <p className="font-mono text-2xl mt-8 max-w-2xl text-center font-bold text-void-black">
                        &gt; INITIATE LAUNCH SEQUENCE<br />
                        This is chugging before the drop.
                    </p>
                </div>

                {/* Panel 3 */}
                <div className="manifesto-panel w-screen h-full flex flex-col justify-center items-center border-r-4 border-void-black bg-hyper-pink">
                    <h2 className="font-display font-black text-[10vw] leading-none uppercase tracking-tighter text-white">
                        GLITCH MODE
                    </h2>
                    <p className="font-mono text-2xl mt-8 max-w-2xl text-center font-bold text-white">
            // SYSTEM_OVERRIDE<br />
                        Legally we can't call it jet fuel.
                    </p>
                </div>

                {/* Panel 4 */}
                <div className="manifesto-panel w-screen h-full flex flex-col justify-center items-center bg-void-black">
                    <h2 className="font-display font-black text-[10vw] leading-none uppercase tracking-tighter text-acid-green">
                        WAKE UP
                    </h2>
                    <button className="mt-12 px-12 py-6 bg-white text-void-black font-display font-black text-4xl hover:bg-caution-yellow transition-colors duration-300 transform hover:-translate-y-2 border-4 border-transparent hover:border-white">
                        GET DOOMED →
                    </button>
                </div>

            </div>
        </section>
    );
}
