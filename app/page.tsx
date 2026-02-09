'use client';

import { useRef } from 'react';
import { useScroll, useTransform } from 'framer-motion';

import CoffeeCanvas from "@/components/CoffeeCanvas";
import ScrollSections from "@/components/ScrollSections";
import FinalCTA from "@/components/FinalCTA";
import PillNavbar from "@/components/PillNavbar";
import GlitchHeader from "@/components/GlitchHeader";
import HorizontalManifesto from "@/components/HorizontalManifesto";
import Marquee from "@/components/Marquee";
import AdventureGallery from "@/components/AdventureGallery";
import SupportSection from "@/components/SupportSection";

export default function Home() {
    // Ref for the canvas animation section
    const canvasContainerRef = useRef<HTMLDivElement>(null);

    // Track scroll progress for canvas animation (0 to 1 maps to frames 0-192)
    const { scrollYProgress: canvasProgress } = useScroll({
        target: canvasContainerRef,
        offset: ["start start", "end end"]
    });

    return (
        <main className="relative bg-void-black min-h-screen">
            <PillNavbar />

            {/* Canvas + Content Wrapper - ensures canvas scrolls away after animation */}
            <div className="relative">
                {/* Canvas Background - sticky within this wrapper */}
                <div className="absolute top-0 left-0 w-full h-full">
                    <div className="sticky top-0 h-screen w-full pointer-events-none z-0">
                        <CoffeeCanvas progress={canvasProgress} />
                    </div>
                </div>

                {/* 1. Hero Section */}
                <section className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden z-1 px-4 md:px-6">
                    {/* Hero Content */}
                    <div className="relative z-10 text-center mix-blend-difference">
                        <GlitchHeader text="FUEL FOR" size="xl" className="block mb-2 md:mb-[-1rem] lg:mb-[-2rem]" />
                        <GlitchHeader text="THE CHAOS" size="xl" className="block text-outline-white text-transparent" />
                        <p className="font-mono text-white text-xs md:text-sm lg:text-lg mt-6 md:mt-8 max-w-xs md:max-w-md mx-auto leading-relaxed px-4">
                            INITIATE LAUNCH SEQUENCE. <br />
                            WARNING: HIGH POTENCY CONTENTS.
                        </p>
                    </div>

                    {/* Scroll Indicator */}
                    <div className="absolute bottom-8 md:bottom-10 left-1/2 -translate-x-1/2 text-acid-green animate-bounce font-mono text-xs tracking-widest z-10">
                        SCROLL TO DECRYPT ↓
                    </div>
                </section>

                {/* 2. Marquee */}
                <div className="relative z-1">
                    <Marquee text="LEGALLY WE CAN CALL IT JET FUEL" />
                </div>

                {/* 3. Canvas Animation Section - dedicated scroll space for animation to complete */}
                <section ref={canvasContainerRef} id="canvas-animation" className="relative h-[800vh] z-1">
                    <div className="sticky top-0 h-screen w-full overflow-hidden">
                        {/* Features Text Overlays - appear during canvas animation */}
                        <div className="relative z-10 h-full">
                            <ScrollSections progress={canvasProgress} />
                        </div>
                    </div>
                </section>
            </div>

            {/* 4. Horizontal Manifesto (GSAP) - scrolls in after canvas completes */}
            <div id="manifesto" className="relative z-10 bg-void-black">
                <HorizontalManifesto />
            </div>

            {/* 5. Adventure Gallery - The Send Series */}
            <div id="adventures" className="relative z-10 bg-void-black">
                <AdventureGallery />
            </div>

            {/* 6. Final CTA - Not For The Weak Willed */}
            <div id="cta" className="relative z-1">
                <FinalCTA />
            </div>

            {/* 7. Support Section */}
            <div id="support" className="relative z-10 bg-void-black">
                <SupportSection />
            </div>

            {/* Footer */}
            <footer className="relative z-1 py-8 text-center text-white/20 text-xs font-mono border-t border-white/5 bg-void-black">
                &copy; {new Date().getFullYear()} ADRENALINE REBEL. CONSTRUCTED IN THE VOID.
            </footer>

            {/* Noise Overlay */}
            <div className="fixed inset-0 pointer-events-none z-[100] opacity-[0.05] mix-blend-overlay bg-repeat" style={{ backgroundImage: 'url("https://grainy-gradients.vercel.app/noise.svg")' }}></div>
        </main>
    );
}
