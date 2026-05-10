import { motion } from 'framer-motion';
import { Calendar, Clock, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const Booking = () => {
    return (
        <div className="min-h-screen bg-dark pt-32 pb-20 px-6">
            <div className="max-w-[800px] mx-auto">
                <Link to="/" className="inline-flex items-center gap-2 text-white/40 hover:text-white transition-colors mb-12 font-bold tracking-widest text-xs uppercase">
                    BACK
                </Link>

                <h1 className="text-4xl md:text-6xl font-black font-heading tracking-tighter leading-none mb-6">
                    SCHEDULE SESSION
                </h1>
                <p className="text-white/50 text-lg mb-12">
                    Select an available time slot to connect with your mentor.
                </p>

                <div className="glass-morphism p-8 md:p-12 border border-white/5 rounded-3xl">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                        <div>
                            <h3 className="text-xs font-black tracking-widest uppercase text-white/40 mb-4">Date</h3>
                            <div className="p-4 bg-white/5 border border-white/10 rounded-xl flex items-center justify-between text-white hover:border-white/20 transition-colors cursor-pointer">
                                <span className="font-heading font-bold">Tomorrow</span>
                                <Calendar size={18} className="text-accent" />
                            </div>
                        </div>
                        <div>
                            <h3 className="text-xs font-black tracking-widest uppercase text-white/40 mb-4">Time</h3>
                            <div className="p-4 bg-white/5 border border-white/10 rounded-xl flex items-center justify-between text-white hover:border-white/20 transition-colors cursor-pointer">
                                <span className="font-heading font-bold">10:00 AM PST</span>
                                <Clock size={18} className="text-accent" />
                            </div>
                        </div>
                    </div>

                    <h3 className="text-xs font-black tracking-widest uppercase text-white/40 mb-4">Session Type</h3>
                    <div className="space-y-4 mb-12">
                        <label className="flex items-start gap-4 p-4 border border-accent/30 bg-accent/5 rounded-xl cursor-pointer">
                            <div className="mt-1">
                                <CheckCircle2 size={20} className="text-accent" />
                            </div>
                            <div>
                                <h4 className="font-heading font-bold text-white mb-1">Career Guidance & Mock Interview</h4>
                                <p className="text-xs text-white/50">45 minute comprehensive session.</p>
                            </div>
                        </label>
                        <label className="flex items-start gap-4 p-4 border border-white/10 bg-white/5 rounded-xl cursor-pointer hover:border-white/20 transition-colors">
                            <div className="mt-1 w-5 h-5 rounded-full border border-white/20" />
                            <div>
                                <h4 className="font-heading font-bold text-white mb-1">Referral Request Review</h4>
                                <p className="text-xs text-white/50">15 minute portfolio review for referral.</p>
                            </div>
                        </label>
                    </div>

                    <button onClick={() => alert('Session booked successfully!')} className="w-full py-4 bg-white text-[#09090B] font-heading font-black tracking-[0.2em] rounded-full hover:bg-white/90 transition-all active:scale-95 shadow-[0_0_30px_rgba(255,255,255,0.2)]">
                        CONFIRM BOOKING
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Booking;
