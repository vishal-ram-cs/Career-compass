import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { motion, useScroll, useMotionValueEvent, useTransform } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import alumni1 from '../assets/alumni-1.png';

const MOCK_ALUMNI = [
    {
        id: 1,
        name: "PRIYAN K",
        role: "Software Engineer",
        company: "GOOGLE",
        photo: alumni1,
    },
    {
        id: 2,
        name: "LEWIS HAMILTON",
        role: "Product Designer",
        company: "APPLE",
        photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1974&auto=format&fit=crop",
    },
    {
        id: 3,
        name: "CHARLES LECLERC",
        role: "Data Scientist",
        company: "TESLA",
        photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2070&auto=format&fit=crop",
    },
    {
        id: 4,
        name: "MAX VERSTAPPEN",
        role: "Frontend Architect",
        company: "META",
        photo: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=1974&auto=format&fit=crop",
    },
    {
        id: 5,
        name: "LANDO NORRIS",
        role: "UX Researcher",
        company: "AMAZON",
        photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1974&auto=format&fit=crop",
    }
];

const Home = () => {
    // ============================================
    // 1. SCROLLY CANVAS ENGINE (HERO)
    // ============================================
    const TOTAL_FRAMES = 40; // Mapped to the ezgif frames you provided
    const [images, setImages] = useState([]);
    const [imagesLoaded, setImagesLoaded] = useState(false);

    const canvasRef = useRef(null);
    const scrollyContainerRef = useRef(null);
    const currentFrameRef = useRef(0);
    const reqRef = useRef(0);

    const { scrollYProgress: scrollyProgress } = useScroll({
        target: scrollyContainerRef,
        offset: ["start start", "end end"]
    });

    // Parallax Typography Hook-ins
    const opacity1 = useTransform(scrollyProgress, [0, 0.15, 0.25], [1, 1, 0]);
    const y1 = useTransform(scrollyProgress, [0, 0.25], ["0%", "-50%"]);

    const opacity2 = useTransform(scrollyProgress, [0.25, 0.35, 0.45, 0.55], [0, 1, 1, 0]);
    const y2 = useTransform(scrollyProgress, [0.25, 0.55], ["20%", "-20%"]);

    const opacity3 = useTransform(scrollyProgress, [0.55, 0.65, 0.75, 0.85], [0, 1, 1, 0]);
    const y3 = useTransform(scrollyProgress, [0.55, 0.85], ["20%", "-20%"]);

    const opacity4 = useTransform(scrollyProgress, [0.82, 0.88, 1], [0, 1, 1]);
    const y4 = useTransform(scrollyProgress, [0.82, 1], ["20%", "-20%"]);

    // Preloader
    useEffect(() => {
        let loadedCount = 0;
        const loadedImages = new Array(TOTAL_FRAMES);

        for (let i = 1; i <= TOTAL_FRAMES; i++) {
            const img = new Image();
            const frameNum = i.toString().padStart(3, '0');
            img.src = `/sequence/ezgif-frame-${frameNum}.png`;

            img.onload = () => {
                loadedCount++;
                loadedImages[i - 1] = img;
                if (loadedCount === TOTAL_FRAMES) {
                    setImages(loadedImages);
                    setImagesLoaded(true);
                }
            };
            img.onerror = () => {
                loadedCount++;
                console.warn(`Failed to frame: /sequence/ezgif-frame-${frameNum}.png`);
                if (loadedCount === TOTAL_FRAMES) {
                    setImages(loadedImages);
                    setImagesLoaded(true);
                }
            }
        }
    }, []);

    // Canvas Mathematical Draw function (Object-Fit: Cover equivalent)
    const drawFrame = (index) => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const img = images[index] || images.find(img => img !== undefined);
        if (!img) return;

        const dpr = window.devicePixelRatio || 1;
        const cw = window.innerWidth;
        const ch = window.innerHeight;

        if (canvas.width !== cw * dpr || canvas.height !== ch * dpr) {
            canvas.width = cw * dpr;
            canvas.height = ch * dpr;
            ctx.scale(dpr, dpr);
        }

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
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    };

    // First paint
    useEffect(() => {
        if (imagesLoaded && images.length > 0) {
            drawFrame(currentFrameRef.current);
        }
    }, [imagesLoaded]);

    // Tied to Scroll events explicitly
    useMotionValueEvent(scrollyProgress, "change", (latest) => {
        if (!imagesLoaded || images.length === 0) return;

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

    useEffect(() => {
        const handleResize = () => {
            if (imagesLoaded) drawFrame(currentFrameRef.current);
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, [imagesLoaded]);

    // ============================================
    // 2. MOUSE-DRIVEN SLIDER ENGINE (FOOTER)
    // ============================================
    const sliderContainerRef = useRef(null);
    const sliderTrackRef = useRef(null);
    const mouseProgress = useRef(0.5);
    const currentTranslateX = useRef(0);
    const targetTranslateX = useRef(0);

    useEffect(() => {
        let animationFrameId;
        // Simple linear interpolation for silky smoothness
        const lerp = (start, end, factor) => start + (end - start) * factor;

        const animate = () => {
            // Only perform mouse-driven transform on desktop
            if (window.innerWidth >= 768 && sliderTrackRef.current && sliderContainerRef.current) {
                const trackWidth = sliderTrackRef.current.scrollWidth;
                const containerWidth = sliderContainerRef.current.clientWidth;

                // Maximum amount we can scroll horizontally
                const maxScrollX = Math.max(0, trackWidth - containerWidth);

                // Target X based on mouse percentage (0 to 1) applied to maxScrollX
                targetTranslateX.current = mouseProgress.current * maxScrollX;

                // Interpolate current position towards target securely (easing factor = 0.05)
                currentTranslateX.current = lerp(currentTranslateX.current, targetTranslateX.current, 0.05);

                // Hardware-accelerated transform
                sliderTrackRef.current.style.transform = `translateX(-${currentTranslateX.current}px)`;
            } else if (sliderTrackRef.current && window.innerWidth < 768) {
                // Free touch scroll fallback for mobile
                sliderTrackRef.current.style.transform = `translateX(0px)`;
            }
            animationFrameId = requestAnimationFrame(animate);
        };

        animate();
        return () => cancelAnimationFrame(animationFrameId);
    }, []);

    const handleMouseMove = (e) => {
        if (sliderContainerRef.current) {
            const rect = sliderContainerRef.current.getBoundingClientRect();
            // Calculate mouse horizontal position as a normalized percentage (0.0 to 1.0)
            let percentage = (e.clientX - rect.left) / rect.width;

            // Clamp between 0 and 1 securely
            percentage = Math.max(0, Math.min(1, percentage));
            mouseProgress.current = percentage;
        }
    };

    const { user } = useAuth();

    return (
        <div className="w-full bg-[#09090B] selection:bg-[#FFFFFF] selection:text-[#09090B]">

            {/* ======================================= */}
            {/* 500VH SCROLLYTELLING HERO SECTION       */}
            {/* ======================================= */}
            <section ref={scrollyContainerRef} className="relative w-full h-[500vh] bg-[#09090B]">
                {/* STICKY RENDER TARGET */}
                <div className="sticky top-0 w-full h-screen overflow-hidden bg-[#09090B]">

                    {/* Frame Target Engine */}
                    <motion.canvas
                        ref={canvasRef}
                        className="absolute top-0 left-0 w-full h-full object-cover transition-opacity duration-1000"
                        style={{ opacity: imagesLoaded ? 1 : 0, width: '100vw', height: '100vh', mixBlendMode: 'lighten', filter: 'brightness(0.5) contrast(1.1)' }}
                    />

                    {/* Premium Vignette & Dark Overlay for Text Contrast */}
                    <div className="absolute inset-0 bg-gradient-to-b from-[#09090B]/80 via-transparent to-[#09090B] pointer-events-none" />
                    <div className="absolute inset-0 bg-black/30 pointer-events-none" />

                    {/* Ambient Radial Blend over the Canvas */}
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.08)_0%,transparent_70%)] pointer-events-none mix-blend-screen" />

                    {/* PARALLAX OVERLAYS */}
                    <div className="absolute inset-0 z-10 w-full max-w-[1440px] mx-auto px-6 lg:px-24 pointer-events-none">

                        {/* Section 1 - 0% */}
                        <motion.div
                            style={{ opacity: opacity1, y: y1 }}
                            className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-auto"
                        >
                            <span className="text-[#A8B0BE] text-[11px] sm:text-xs uppercase tracking-[0.4em] font-medium mb-6 border border-white/10 px-5 py-2 rounded-full bg-white/5 backdrop-blur-md">Campus Connect</span>
                            <h1 className="text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.85] font-black uppercase text-transparent bg-clip-text bg-gradient-to-b from-[#F5F1E8] to-[#8A8F98] tracking-tighter drop-shadow-2xl">
                                Level Up <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFFFFF] to-[#A1A1A1]">Your Career.</span>
                            </h1>
                            <p className="mt-8 text-lg sm:text-2xl text-[#A8B0BE] font-light max-w-md tracking-wide">
                                Guidance from industry leaders.
                            </p>
                            <Link
                                to="/alumni"
                                className="group relative flex items-center justify-center gap-3 px-10 py-4 mt-12 w-auto font-sans font-bold text-[15px] text-[#09090B] bg-gradient-to-r from-[#A1A1A1] to-[#FFFFFF] tracking-wider rounded-full overflow-hidden hover:-translate-y-1 transition-all duration-400 shadow-[0_10px_30px_rgba(255,255,255,0.2)] hover:shadow-[0_15px_40px_rgba(255,255,255,0.4)] pointer-events-auto"
                            >
                                <span className="relative z-10 flex items-center gap-2">Explore Alumni <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform duration-500" /></span>
                                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
                            </Link>
                        </motion.div>

                        {/* Section 2 - 30% */}
                        <motion.div
                            style={{ opacity: opacity2, y: y2 }}
                            className="absolute inset-0 flex flex-col items-start justify-center"
                        >
                            <h2 className="text-[clamp(2.5rem,4vw,4rem)] leading-[0.85] font-black uppercase text-transparent bg-clip-text bg-gradient-to-br from-[#F5F1E8] to-[#8A8F98] max-w-3xl text-left tracking-tighter drop-shadow-2xl">
                                Connect with <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFFFFF] to-[#A1A1A1]">500+ Alumni.</span>
                            </h2>
                            <div className="flex items-center gap-6 mt-8">
                                <div className="w-12 sm:w-20 h-[2px] bg-gradient-to-r from-[#FFFFFF] to-transparent shrink-0"></div>
                                <p className="text-lg sm:text-2xl text-[#A8B0BE] font-light tracking-wide max-w-xl">
                                    Engineers. Designers. Founders.
                                </p>
                            </div>
                        </motion.div>

                        {/* Section 3 - 60% */}
                        <motion.div
                            style={{ opacity: opacity3, y: y3 }}
                            className="absolute inset-0 flex flex-col items-end justify-center text-right"
                        >
                            <h2 className="text-[clamp(2.5rem,4vw,4rem)] leading-[0.85] font-black uppercase text-transparent bg-clip-text bg-gradient-to-bl from-[#F5F1E8] to-[#8A8F98] max-w-3xl right-0 tracking-tighter drop-shadow-2xl">
                                Turn ambition into <br /> <span className="text-transparent bg-clip-text bg-gradient-to-l from-[#FFFFFF] to-[#A1A1A1]">acceleration.</span>
                            </h2>
                            <div className="flex items-center justify-end gap-6 mt-8 w-full">
                                <p className="text-lg sm:text-2xl text-[#A8B0BE] font-light tracking-wide">
                                    Mentorship that moves you forward.
                                </p>
                                <div className="w-12 sm:w-20 h-[2px] bg-gradient-to-l from-[#FFFFFF] to-transparent shrink-0"></div>
                            </div>
                            <Link
                                to="/alumni"
                                className="group relative flex items-center justify-center gap-3 px-8 py-4 mt-12 w-auto font-sans font-bold text-[14px] uppercase tracking-[0.15em] border border-white/20 text-[#A8B0BE] hover:text-white hover:border-white/50 hover:bg-white/5 rounded-full overflow-hidden transition-all duration-400 hover:-translate-y-1 pointer-events-auto backdrop-blur-md"
                            >
                                <span className="relative z-10">Explore the Network</span>
                                <ArrowRight size={16} className="relative z-10 group-hover:translate-x-1 transition-transform duration-300" />
                            </Link>
                        </motion.div>

                        {/* Section 4 - 90% */}
                        <motion.div
                            style={{ opacity: opacity4, y: y4 }}
                            className="absolute inset-0 flex flex-col items-start justify-center text-left"
                        >
                            {/* Premium Ambient Glow */}
                            <div className="absolute left-[-10%] top-1/2 -translate-y-1/2 w-[40vw] h-[40vh] bg-[#FFFFFF]/10 blur-[120px] pointer-events-none rounded-full" />

                            <h2 className="text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.85] font-black uppercase text-transparent bg-clip-text bg-gradient-to-r from-[#F5F1E8] via-[#E8E4DB] to-[#8A8F98] max-w-4xl tracking-tighter drop-shadow-[0_10px_40px_rgba(0,0,0,0.8)] relative z-10">
                                Discover <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFFFFF] via-[#A1A1A1] to-[#FFFFFF] bg-[length:200%_auto] animate-gradient">Your Domain.</span>
                            </h2>

                            <div className="flex flex-col sm:flex-row sm:items-center gap-6 mt-10 relative z-10">
                                <div className="w-20 h-[3px] bg-gradient-to-r from-[#FFFFFF] to-transparent rounded-full shadow-[0_0_15px_rgba(255,255,255,0.5)]"></div>
                                <p className="text-xl sm:text-2xl text-[#A8B0BE] font-light tracking-wide max-w-lg drop-shadow-md">
                                    Find the perfect path to elevate your career.
                                </p>
                            </div>

                            <Link
                                to="/domains"
                                className="group relative flex items-center justify-center gap-4 px-10 py-5 mt-14 w-max font-sans font-bold text-[16px] text-[#09090B] bg-gradient-to-r from-[#FFFFFF] to-[#A1A1A1] tracking-wider rounded-full overflow-hidden hover:scale-[1.03] transition-all duration-500 shadow-[0_0_40px_rgba(255,255,255,0.25)] hover:shadow-[0_0_80px_rgba(255,255,255,0.6)] pointer-events-auto border border-[#A1A1A1]/50 relative z-10"
                            >
                                <span className="relative z-10 flex items-center gap-3">
                                    Explore Domains
                                    <ArrowRight size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-500" />
                                </span>
                                {/* Premium Shimmer Sweep on Hover */}
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-[1500ms] ease-in-out" />
                            </Link>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* ALUMNI INTERACTIVE MOUSE-SLIDER SECTION (Only visible when logged in) */}
            {user && (
                <section className="relative w-full py-32 lg:py-48 overflow-hidden z-20 bg-[#030305]">
                    {/* Radial accent behind slider */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] max-w-[800px] max-h-[800px] bg-accent/5 rounded-full blur-[150px] pointer-events-none" />

                    {/* Section Header */}
                    <div className="max-w-[1440px] mx-auto px-6 lg:px-24 mb-20 relative z-10 flex flex-col items-center text-center">
                        <motion.div
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                            className="max-w-2xl"
                        >
                            <h2 className="text-[2.5rem] sm:text-[3.5rem] font-black font-heading leading-none uppercase text-white tracking-tighter mb-4">
                                Mentorship from <br /> <span className="text-accent/90">Industry Leaders</span>
                            </h2>
                            <p className="text-white/50 text-[17px] font-sans font-light leading-relaxed">
                                A curated network of professionals actively shaping the future at top-tier companies. Explore their profiles and fast-track your career.
                            </p>
                        </motion.div>
                    </div>

                    {/* Custom Mouse Scroll Layout */}
                    <div
                        ref={sliderContainerRef}
                        onMouseMove={handleMouseMove}
                        className="relative w-full z-10 overflow-x-auto md:overflow-hidden cursor-ew-resize select-none border-y border-white/[0.02] bg-black/20"
                    >
                        <div
                            ref={sliderTrackRef}
                            className="flex items-center gap-12 md:gap-20 px-8 lg:px-[20vw] py-16 w-max will-change-transform"
                        >
                            {MOCK_ALUMNI.map((alumni) => (
                                <Link
                                    to={`/alumni/${alumni.id}`}
                                    key={alumni.id}
                                    className="flex flex-col items-center justify-center gap-6 group flex-shrink-0 w-[200px] sm:w-[240px] md:w-[280px]"
                                >
                                    <div className="relative w-[180px] sm:w-[220px] md:w-[260px] aspect-square rounded-full flex items-center justify-center p-2 isolate">
                                        <div className="absolute inset-0 rounded-full bg-[#FFFFFF]/0 group-hover:bg-[#FFFFFF]/15 blur-2xl transition-all duration-700 ease-out -z-10" />
                                        <div className="relative w-full h-full rounded-[50%] overflow-hidden border border-white/5 bg-white/[0.02] backdrop-blur-md transition-all duration-500 will-change-transform group-hover:scale-[1.03] group-hover:border-[#FFFFFF]/30 group-hover:shadow-[0_0_40px_rgba(255,255,255,0.15)] shadow-xl flex items-center justify-center p-1.5 bg-gradient-to-b from-white/10 to-transparent">
                                            <div className="w-full h-full rounded-[50%] overflow-hidden relative bg-[#09090B]">
                                                <img src={alumni.photo} alt={alumni.name} className="w-full h-full object-cover filter grayscale opacity-70 transition-all duration-700 ease-out group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-110 pointer-events-none" />
                                                <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-transparent to-transparent opacity-90 pointer-events-none" />
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex flex-col items-center text-center mt-3">
                                        <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#F5F1E8] uppercase mb-1 drop-shadow-sm">{alumni.name}</h3>
                                        <span className="text-[#A8B0BE] text-[10px] sm:text-xs font-semibold tracking-[0.2em] uppercase px-3 py-1 rounded-full border border-white/10 bg-white/5 mb-3 backdrop-blur-sm">{alumni.company}</span>
                                        <p className="text-sm sm:text-[15px] text-[#8A8F98] font-sans font-medium">{alumni.role}</p>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>

                    <div className="mt-8 flex justify-center text-white/30 text-xs font-semibold uppercase tracking-widest md:hidden">
                        Swipe to explore
                    </div>
                </section>
            )}
        </div>
    );
};

export default Home;
