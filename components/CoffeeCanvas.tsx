'use client';

import { useScroll, useMotionValueEvent, MotionValue } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import clsx from 'clsx';

const FRAME_COUNT = 192;

interface CoffeeCanvasProps {
    progress?: MotionValue<number>;
}

export default function CoffeeCanvas({ progress }: CoffeeCanvasProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);
    const [loadingProgress, setLoadingProgress] = useState(0);
    const { scrollYProgress: globalScroll } = useScroll();
    const activeProgress = progress || globalScroll;

    // 1. Preload Images
    useEffect(() => {
        let loadedCount = 0;
        const imgArray: HTMLImageElement[] = [];

        const loadImages = async () => {
            for (let i = 0; i < FRAME_COUNT; i++) {
                const img = new Image();
                const src = `/sequence/${String(i).padStart(3, '0')}.jpg`;
                img.src = src;
                img.onload = () => {
                    loadedCount++;
                    setLoadingProgress(Math.round((loadedCount / FRAME_COUNT) * 100));
                    if (loadedCount === FRAME_COUNT) {
                        setIsLoaded(true);
                    }
                };
                imgArray.push(img);
            }
            setImages(imgArray);
        };

        loadImages();
    }, []);

    // 2. Draw Frame on Canvas with High-DPI support
    const renderFrame = (index: number) => {
        const canvas = canvasRef.current;
        if (!canvas || !images[index]) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        // Handle high-DPI scaling
        const dpr = window.devicePixelRatio || 1;
        const rect = canvas.getBoundingClientRect();

        // Only resize if dimensions differ to avoid flicker
        if (canvas.width !== rect.width * dpr || canvas.height !== rect.height * dpr) {
            canvas.width = rect.width * dpr;
            canvas.height = rect.height * dpr;
        }

        // Clear canvas completely
        ctx.save();
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.restore();

        // Calculate "cover" fit logic based on actual physical pixels
        const img = images[index];
        const canvasRatio = canvas.width / canvas.height;
        const imgRatio = img.width / img.height;

        let drawWidth, drawHeight, offsetX, offsetY;

        if (canvasRatio > imgRatio) {
            drawWidth = canvas.width;
            drawHeight = canvas.width / imgRatio;
            offsetX = 0;
            offsetY = (canvas.height - drawHeight) / 2;
        } else {
            drawWidth = canvas.height * imgRatio;
            drawHeight = canvas.height;
            offsetX = (canvas.width - drawWidth) / 2;
            offsetY = 0;
        }

        // Advanced image quality settings
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';

        ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    };

    // 3. Handle Scroll & Resize
    useEffect(() => {
        if (!isLoaded || !canvasRef.current) return;

        const handleResize = () => {
            if (canvasRef.current) {
                // Trigger a re-render of the current frame on resize
                const currentProgress = activeProgress.get();
                const frameIndex = Math.min(
                    FRAME_COUNT - 1,
                    Math.floor(currentProgress * FRAME_COUNT)
                );
                requestAnimationFrame(() => renderFrame(frameIndex));
            }
        };

        window.addEventListener('resize', handleResize);
        handleResize(); // Initial size

        return () => window.removeEventListener('resize', handleResize);
    }, [isLoaded, activeProgress]);

    // 4. Sync Scroll to Frame
    useMotionValueEvent(activeProgress, "change", (latest) => {
        if (!isLoaded || !images.length) return;

        const frameIndex = Math.min(
            FRAME_COUNT - 1,
            Math.floor(latest * FRAME_COUNT)
        );

        requestAnimationFrame(() => renderFrame(frameIndex));
    });

    return (
        <div className="w-full h-full bg-[#050505] flex items-center justify-center">
            {/* Preloader Overlay */}
            <div
                className={clsx(
                    "absolute inset-0 z-50 flex flex-col items-center justify-center bg-[#050505] transition-opacity duration-1000 pointer-events-none",
                    { 'opacity-0': isLoaded, 'opacity-100': !isLoaded }
                )}
            >
                <div className="text-[#D4A373] font-sans text-xl font-light tracking-widest mb-4">
                    BREWING EXPERIENCE
                </div>
                <div className="w-48 h-0.5 bg-white/10 rounded-full overflow-hidden">
                    <div
                        className="h-full bg-[#D4A373] transition-all duration-300 ease-out"
                        style={{ width: `${loadingProgress}%` }}
                    />
                </div>
            </div>

            <canvas
                ref={canvasRef}
                className={clsx("w-full h-full object-cover transition-opacity duration-700", {
                    'opacity-0': !isLoaded,
                    'opacity-100': isLoaded
                })}
                style={{ width: '100%', height: '100%' }}
            />
        </div>
    );
}
