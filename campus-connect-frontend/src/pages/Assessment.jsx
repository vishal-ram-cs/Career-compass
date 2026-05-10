import { motion } from 'framer-motion';
import { Target, Clock, Zap, Activity } from 'lucide-react';
import { Link } from 'react-router-dom';

const Assessment = () => {
    return (
        <div className="min-h-screen bg-dark flex flex-col items-center justify-center p-6 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0E13] via-[#0B0E13] to-transparent z-0" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/5 rounded-full blur-[100px] pointer-events-none" />

            <div className="max-w-[600px] w-full relative z-10 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-white/5 border border-white/10 rounded-2xl mb-8">
                    <Activity size={32} className="text-white animate-pulse" />
                </div>

                <h1 className="text-4xl md:text-5xl font-black font-heading tracking-tighter leading-none mb-4">
                    MODULE ASSESSMENT
                </h1>
                <p className="text-white/50 mb-10 text-sm">
                    Ensure your environment is quiet and you have a stable internet connection.
                </p>

                <div className="glass-morphism p-8 border border-white/5 rounded-3xl mb-10 text-left">
                    <div className="grid grid-cols-2 gap-6 mb-6">
                        <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                            <Target size={18} className="text-white mb-2" />
                            <p className="text-[10px] font-black tracking-widest text-white/40 uppercase mb-1">Difficulty</p>
                            <p className="font-heading font-bold text-white">PROFESSIONAL</p>
                        </div>
                        <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                            <Clock size={18} className="text-white mb-2" />
                            <p className="text-[10px] font-black tracking-widest text-white/40 uppercase mb-1">Time Limit</p>
                            <p className="font-heading font-bold text-white">45 MINS</p>
                        </div>
                    </div>

                    <ul className="space-y-3 text-sm text-white/60 mb-8 list-disc pl-4 marker:text-white">
                        <li>You cannot pause the assessment once started.</li>
                        <li>Proctoring software will monitor your tabs.</li>
                        <li>Calculators are permitted for this section.</li>
                    </ul>

                    <button onClick={() => alert('Starting Assessment. Good luck!')} className="w-full py-4 bg-white text-[#09090B] font-heading font-black tracking-[0.2em] rounded-full hover:bg-white/90 transition-all active:scale-95 shadow-[0_0_30px_rgba(255,255,255,0.2)] flex items-center justify-center gap-3">
                        <Zap size={16} /> INITIALIZE TEST
                    </button>
                </div>

                <Link to="/domains" className="text-xs font-bold tracking-widest text-white/40 hover:text-white transition-colors uppercase">
                    CANCEL & RETURN
                </Link>
            </div>
        </div>
    );
};

export default Assessment;
