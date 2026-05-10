import { motion } from 'framer-motion';
import { Mic, SearchCode, FileEdit, LayoutDashboard, ArrowUpRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

const TOOLS = [
    {
        title: "COMMUNICATION SKILLS TRAINING",
        description: "AI-powered mock interviews and real-time speech analytics to master your pitch.",
        icon: <Mic />,
        stats: "12 Mock Sessions",
        path: "/tools/communication"
    },
    {
        title: "AI RESUME ANALYZER",
        description: "Deep scan your resume against 500+ job descriptions for industry alignment.",
        icon: <SearchCode />,
        stats: "88% Avg. Score",
        path: "/tools/resume-analyzer"
    },
    {
        title: "AI RESUME BUILDER",
        description: "Generate ATS-optimized resumes with cinematic templates designed for tech roles.",
        icon: <FileEdit />,
        stats: "4 Active Drafts",
        path: "/tools/resume-builder"
    },
    {
        title: "AI PLACEMENT DASHBOARD",
        description: "Predictive hiring analytics and company-specific preparation tracks.",
        icon: <LayoutDashboard />,
        stats: "92% Accuracy",
        path: "/tools/dashboard"
    }
];

const Tools = () => {
    return (
        <div className="min-h-screen bg-dark pt-32 pb-20 px-6 relative overflow-hidden">
            {/* Ambient Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] bg-white/5 rounded-full blur-[150px] pointer-events-none" />

            <div className="max-w-[1400px] mx-auto relative z-10">
                <div className="mb-20 text-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 glass-morphism border border-accent/30 mb-8 rounded-full shadow-[0_0_30px_rgba(255,255,255,0.05)]">
                            <Sparkles size={16} className="text-accent" />
                            <span className="text-xs font-black tracking-[0.4em] uppercase">The Career Engine</span>
                        </div>
                        <h1 className="text-5xl md:text-7xl font-black font-heading tracking-[ -0.05em] leading-[0.8] mb-6">
                            BUILD YOUR<br /><span className="text-accent underline underline-offset-[10px] decoration-white/20">CAREER MACHINE.</span>
                        </h1>
                        <p className="text-white/40 max-w-xl mx-auto font-medium text-lg leading-relaxed">
                            Deploy high-performance AI models designed to systematically increase your hireability and interview conversion rate.
                        </p>
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
                    {TOOLS.map((tool, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="group relative cursor-pointer"
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-white/[0.04] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none rounded-3xl" />

                            <div className="relative bg-[#0B0E13]/80 backdrop-blur-2xl p-10 md:p-12 border border-white/5 group-hover:border-white/20 hover:shadow-[0_0_60px_rgba(255,255,255,0.04)] transition-all duration-500 flex flex-col h-full rounded-3xl overflow-hidden before:absolute before:inset-0 before:bg-[url('https://grainy-gradients.vercel.app/noise.svg')] before:opacity-[0.015] before:mix-blend-overlay">
                                <div className="flex justify-between items-start mb-12 relative z-10">
                                    <div className="w-14 h-14 md:w-16 md:h-16 bg-white/5 border border-white/10 flex items-center justify-center text-white/50 group-hover:bg-white group-hover:text-dark transition-all duration-500 transform group-hover:scale-110 rounded-xl shadow-xl group-hover:shadow-[0_0_30px_rgba(255,255,255,0.2)]">
                                        {tool.icon}
                                    </div>
                                    <div className="text-right flex flex-col items-end">
                                        <p className="text-[9px] md:text-[10px] font-black text-white/30 tracking-[0.2em] mb-2 uppercase">Machine Status</p>
                                        <div className="flex items-center gap-2 bg-white/5 border border-white/10 px-3 py-1.5 rounded-full">
                                            <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(34,197,94,0.5)]" />
                                            <p className="text-[10px] md:text-xs font-heading font-black tracking-widest text-white uppercase transform translate-y-px">Prepared</p>
                                        </div>
                                    </div>
                                </div>

                                <h3 className="text-3xl md:text-4xl font-black font-heading mb-6 tracking-tight leading-none text-white/90 group-hover:text-white transition-colors relative z-10">
                                    {tool.title}
                                </h3>

                                <p className="text-white/40 text-lg font-medium leading-relaxed mb-12 max-w-md relative z-10 group-hover:text-white/60 transition-colors">
                                    {tool.description}
                                </p>

                                <div className="mt-auto flex items-center justify-between pt-8 border-t border-white/5 relative z-10">
                                    <span className="text-[10px] font-black tracking-widest text-white/30 uppercase">{tool.stats}</span>
                                    <Link to={tool.path} className="flex items-center gap-2 font-heading font-black tracking-[0.15em] text-[10px] md:text-xs text-white/60 group-hover:text-dark group-hover:bg-white border border-white/10 group-hover:border-white px-5 py-2.5 rounded-full transition-all duration-300">
                                        LAUNCH SEC <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                                    </Link>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Tools;
