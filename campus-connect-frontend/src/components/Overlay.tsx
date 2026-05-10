'use client';

import { motion, useScroll, useTransform } from 'framer-motion';

export default function Overlay() {
    const { scrollYProgress } = useScroll();

    // STAGE 1 (0% to 25%) - Center alignment
    const opacity1 = useTransform(scrollYProgress, [0, 0.15, 0.25], [1, 1, 0]);
    const y1 = useTransform(scrollYProgress, [0, 0.25], ["0%", "-50%"]);

    // STAGE 2 (30% to 55%) - Left alignment
    const opacity2 = useTransform(scrollYProgress, [0.25, 0.35, 0.45, 0.55], [0, 1, 1, 0]);
    const y2 = useTransform(scrollYProgress, [0.25, 0.55], ["20%", "-20%"]);

    // STAGE 3 (60% to 85%) - Right alignment
    const opacity3 = useTransform(scrollYProgress, [0.55, 0.65, 0.75, 0.85], [0, 1, 1, 0]);
    const y3 = useTransform(scrollYProgress, [0.55, 0.85], ["20%", "-20%"]);

    return (
        <div className="relative w-full h-full max-w-[1440px] mx-auto px-6 lg:px-24">

            {/* GLOBAL AMBIENT LIGHTING OVERLAY (Subtle Gold/Warmth) */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(198,161,91,0.05)_0%,transparent_60%)] mix-blend-screen" />

            {/* SECTION 1 */}
            <motion.div
                style={{ opacity: opacity1, y: y1 }}
                className="absolute inset-0 flex flex-col items-center justify-center text-center"
            >
                <span className="text-[#C6A15B] text-xs uppercase tracking-[0.2em] font-bold mb-4">Campus Connect</span>
                <h1 className="text-[clamp(3.5rem,8vw,6rem)] leading-[0.9] font-black uppercase text-[#F5F1E8] tracking-tight">
                    Level Up Your Career.
                </h1>
                <p className="mt-6 text-lg text-[#A8B0BE] font-light max-w-md">
                    Guidance from industry leaders.
                </p>
            </motion.div>

            {/* SECTION 2 */}
            <motion.div
                style={{ opacity: opacity2, y: y2 }}
                className="absolute inset-0 flex flex-col items-start justify-center"
            >
                <h2 className="text-[clamp(3rem,6vw,5rem)] leading-none font-bold uppercase text-[#F5F1E8] max-w-2xl text-left">
                    Connect with 500+ Alumni.
                </h2>
                <p className="mt-6 text-lg text-[#A8B0BE] font-light max-w-lg">
                    Engineers. Designers. Founders.
                </p>
            </motion.div>

            {/* SECTION 3 */}
            <motion.div
                style={{ opacity: opacity3, y: y3 }}
                className="absolute inset-0 flex flex-col items-end justify-center text-right"
            >
                <h2 className="text-[clamp(3rem,6vw,5rem)] leading-none font-bold uppercase text-[#F5F1E8] max-w-2xl">
                    Turn ambition into acceleration.
                </h2>
                <p className="mt-6 text-lg text-[#C6A15B] font-medium max-w-lg tracking-wide border-t border-[#C6A15B]/30 pt-4">
                    Mentorship that moves you forward.
                </p>
            </motion.div>

        </div>
    );
}
