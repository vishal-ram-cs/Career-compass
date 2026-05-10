import { motion } from 'framer-motion';
import { Send, FileText, Link as LinkIcon, Building2 } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const ReferralRequest = () => {
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        navigate('/success');
    };

    return (
        <div className="min-h-screen bg-dark pt-32 pb-20 px-6">
            <div className="max-w-[800px] mx-auto">
                <Link to="/" className="inline-flex items-center gap-2 text-white/40 hover:text-white transition-colors mb-12 font-bold tracking-widest text-xs uppercase">
                    BACK
                </Link>

                <h1 className="text-4xl md:text-6xl font-black font-heading tracking-tighter leading-none mb-6">
                    REFERRAL APPLICATION
                </h1>
                <p className="text-white/50 text-lg mb-12">
                    Applying for a referral at <span className="text-accent font-bold">MICROSOFT</span>
                </p>

                <form onSubmit={handleSubmit} className="glass-morphism p-8 md:p-12 border border-white/5 rounded-3xl space-y-10">
                    <div>
                        <h3 className="text-xs font-black tracking-widest uppercase text-white/40 mb-4 flex items-center gap-2">
                            <Building2 size={14} /> Target Position
                        </h3>
                        <input
                            type="text"
                            defaultValue="Fullstack Developer Intern"
                            readOnly
                            className="w-full p-4 bg-white/5 border border-white/10 rounded-xl text-white outline-none focus:border-accent transition-all font-heading font-bold"
                        />
                    </div>

                    <div>
                        <h3 className="text-xs font-black tracking-widest uppercase text-white/40 mb-4 flex items-center gap-2">
                            <FileText size={14} /> Resume Link (G-Drive / Dropbox)
                        </h3>
                        <div className="relative">
                            <LinkIcon size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
                            <input
                                type="url"
                                required
                                placeholder="https://drive.google.com/..."
                                className="w-full p-4 pl-12 bg-white/5 border border-white/10 rounded-xl text-white outline-none focus:border-accent transition-all font-sans"
                            />
                        </div>
                    </div>

                    <div>
                        <h3 className="text-xs font-black tracking-widest uppercase text-white/40 mb-4">Why should we refer you?</h3>
                        <textarea
                            required
                            rows={4}
                            placeholder="Describe your relevant experience and impact..."
                            className="w-full p-4 bg-white/5 border border-white/10 rounded-xl text-white outline-none focus:border-accent transition-all font-sans resize-none"
                        ></textarea>
                    </div>

                    <button type="submit" className="w-full py-4 bg-white text-[#09090B] font-heading font-black tracking-[0.2em] rounded-full hover:bg-white/90 transition-all active:scale-95 shadow-[0_0_30px_rgba(255,255,255,0.2)] flex items-center justify-center gap-3">
                        <Send size={18} /> SUBMIT APPLICATION
                    </button>
                </form>
            </div>
        </div>
    );
};

export default ReferralRequest;
