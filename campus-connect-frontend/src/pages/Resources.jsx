import { motion } from 'framer-motion';
import { FileText, Download, Lock, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const Resources = () => {
    return (
        <div className="min-h-screen bg-dark pt-32 pb-20 px-6">
            <div className="max-w-[1000px] mx-auto">
                <Link to="/domains" className="inline-flex items-center gap-2 text-white/40 hover:text-white transition-colors mb-12 font-bold tracking-widest text-xs uppercase">
                    <ArrowLeft size={14} /> BACK TO DOMAINS
                </Link>

                <h1 className="text-4xl md:text-6xl font-black font-heading tracking-tighter leading-none mb-12">
                    LOCKED <span className="text-accent underline">RESOURCES.</span>
                </h1>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="glass-morphism p-8 border border-white/5 rounded-3xl relative overflow-hidden group">
                            <div className="absolute inset-0 bg-white/[0.02] translate-y-full group-hover:translate-y-0 transition-transform duration-500" />

                            <div className="relative z-10">
                                <div className="flex justify-between items-start mb-6">
                                    <div className="w-12 h-12 bg-accent/10 border border-accent/20 rounded-xl flex items-center justify-center text-accent">
                                        <FileText size={20} />
                                    </div>
                                    <Lock size={16} className="text-white/20" />
                                </div>
                                <h3 className="text-xl font-heading font-black mb-2 uppercase tracking-tight">System Design Guide v{i}.0</h3>
                                <p className="text-white/40 text-sm mb-6 font-medium">Complete breakdown of scalable architectures for senior engineers.</p>

                                <button className="w-full py-3 border border-white/10 rounded-full text-[10px] font-black tracking-widest uppercase hover:bg-white hover:text-[#09090B] transition-all flex items-center justify-center gap-2">
                                    <Download size={14} /> DOWNLOAD PDF
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-20 p-12 glass-morphism rounded-3xl text-center border-accent/20 border">
                    <h2 className="text-2xl font-black font-heading mb-4 italic tracking-widest">WANT UNLIMITED ACCESS?</h2>
                    <p className="text-white/50 mb-8 max-w-md mx-auto">Premium notes and assessment mocks are reserved for mentored students.</p>
                    <Link to="/alumni" className="px-10 py-4 bg-accent text-[#09090B] font-heading font-black tracking-widest rounded-full uppercase hover:scale-105 transition-all inline-flex items-center gap-3">
                        Find a Mentor <ArrowLeft size={18} className="rotate-180" />
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Resources;
