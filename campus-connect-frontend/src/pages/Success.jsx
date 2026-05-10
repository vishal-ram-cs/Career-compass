import { motion } from 'framer-motion';
import { CheckCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Success = () => {
    return (
        <div className="min-h-screen bg-dark flex flex-col items-center justify-center p-6">
            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="max-w-md w-full text-center"
            >
                <div className="w-24 h-24 bg-accent/20 border border-accent/40 rounded-full flex items-center justify-center mx-auto mb-8 shadow-[0_0_50px_rgba(255,255,255,0.1)]">
                    <CheckCircle size={48} className="text-accent" />
                </div>

                <h1 className="text-4xl font-black font-heading tracking-tighter mb-4 uppercase">
                    REQUEST RECEIVED
                </h1>

                <p className="text-white/50 text-lg mb-12 font-medium">
                    Your transmission has been successfully processed by the network. An alumni mentor will review your profile shortly.
                </p>

                <div className="space-y-4">
                    <Link to="/" className="w-full py-4 bg-white text-[#09090B] font-heading font-black tracking-[0.2em] rounded-full flex items-center justify-center gap-3 hover:bg-white/90 transition-all active:scale-95 shadow-[0_0_30px_rgba(255,255,255,0.2)]">
                        RETURN HOME <ArrowRight size={18} />
                    </Link>

                    <Link to="/alumni" className="w-full py-4 border border-white/10 text-white font-heading font-black tracking-[0.2em] rounded-full flex items-center justify-center gap-3 hover:bg-white/5 transition-all active:scale-95">
                        EXPLORE MORE MENTORS
                    </Link>
                </div>
            </motion.div>
        </div>
    );
};

export default Success;
