'use client';

import { useEffect, useRef, useState } from 'react';
import { useScroll, useMotionValueEvent, motion } from 'framer-motion';

export default function ScrollyCanvas({ children }: { children: React.ReactNode }) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);
    const reqRef = useRef<number>(0);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    const TOTAL_FRAMES = 90; // Ex: frame_00 to frame_89
    const currentFrameRef = useRef(0);

    // PRELOAD SEQUENCE
    useEffect(() => {
        let loadedCount = 0;
        const loadedImages: HTMLImageElement[] = new Array(TOTAL_FRAMES);

        for (let i = 0; i < TOTAL_FRAMES; i++) {
            const img = new Image();
            const frameNum = i.toString().padStart(2, '0');
            // MATCH user's exact path formulation
            img.src = `/sequence/frame_${frameNum}_delay-0.067s.webp`;

            img.onload = () => {
                loadedCount++;
                loadedImages[i] = img;
                if (loadedCount === TOTAL_FRAMES) {
                    setImages(loadedImages);
                    setIsLoaded(true);
                }
            };

            img.onerror = () => {
                console.warn(`Frame failed to load: ${img.src}`);
                loadedCount++; // prevent infinite loading freeze on missing frame
                if (loadedCount === TOTAL_FRAMES) {
                    setImages(loadedImages);
                    setIsLoaded(true);
                }
            }
        }
    }, []);

    // CANVAS RENDER LOGIC
    const drawFrame = (index: number) => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        // Fallback if image at index failed to load
        const img = images[index] || images.find(img => img !== undefined);
        if (!img) return;

        // Device Pixel Ratio scaling for crisp HD
        const dpr = window.devicePixelRatio || 1;
        const cw = window.innerWidth;
        const ch = window.innerHeight;

        if (canvas.width !== cw * dpr || canvas.height !== ch * dpr) {
            canvas.width = cw * dpr;
            canvas.height = ch * dpr;
            ctx.scale(dpr, dpr);
        }

        // Object-fit: cover mathematics
        const imgRatio = img.width / img.height;
        const screenRatio = cw / ch;

        let drawWidth, drawHeight, offsetX, offsetY;

        if (screenRatio > imgRatio) {
            drawWidth = cw;
            drawHeight = cw / imgRatio;
            offsetX = 0;
            offsetY = (ch - drawHeight) / 2;
        } else {
            drawWidth = ch * imgRatio;
            drawHeight = ch;
            offsetX = (cw - drawWidth) / 2;
            offsetY = 0;
        }

        ctx.clearRect(0, 0, cw, ch);
        // Prevents smoothing artifacts
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    };

    // INITIAL RENDER
    useEffect(() => {
        if (isLoaded && images.length > 0) {
            drawFrame(currentFrameRef.current);
        }
    }, [isLoaded]);

    // SCROLL SYNC
    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        if (!isLoaded || images.length === 0) return;

        const frameIndex = Math.min(
            TOTAL_FRAMES - 1,
            Math.max(0, Math.floor(latest * TOTAL_FRAMES))
        );

        if (frameIndex !== currentFrameRef.current) {
            currentFrameRef.current = frameIndex;
            if (reqRef.current) cancelAnimationFrame(reqRef.current);
            reqRef.current = requestAnimationFrame(() => drawFrame(frameIndex));
        }
    });

    // RESIZE SYNC
    useEffect(() => {
        const handleResize = () => {
            if (isLoaded) drawFrame(currentFrameRef.current);
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, [isLoaded]);

    return (
        <div ref={containerRef} className="relative w-full h-[500vh] bg-[#0B0E13]">
            <div className="sticky top-0 w-full h-screen overflow-hidden bg-[#0B0E13]">
                <motion.canvas
                    ref={canvasRef}
                    className="absolute top-0 left-0 w-full h-full object-cover"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: isLoaded ? 1 : 0 }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                    style={{ width: '100vw', height: '100vh' }}
                />
                {/* Absolute Parallax Overlay */}
                <div className="absolute inset-0 z-10 pointer-events-none">
                    {children}
                </div>
            </div>
        </div>
    );
}
