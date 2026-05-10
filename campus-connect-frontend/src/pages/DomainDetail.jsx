import { motion } from 'framer-motion';
import { useParams, Link } from 'react-router-dom';
import { CheckCircle2, Circle, Link2, FileText, Trophy, ArrowRight, Zap, Target } from 'lucide-react';

const DomainDetail = () => {
    const { id } = useParams();

    // Fake domain data
    const domain = {
        name: id.replace('-', ' ').toUpperCase(),
        progress: 45,
        roadmap: [
            { step: "PHASE 01: THE GRID", title: "Fundamentals & Logic", status: "completed" },
            { step: "PHASE 02: ACCELERATION", title: "Advanced Architecture", status: "current" },
            { step: "PHASE 03: THE APEX", title: "System Optimization", status: "pending" },
            { step: "PHASE 04: FINISH LINE", title: "Production Deployment", status: "pending" },
        ],
        referrals: [
            { company: "MICROSOFT", position: "Fullstack Intern", location: "Remote" },
            { company: "AMAZON", position: "Backend Lead", location: "Bangalore" },
        ],
        tests: [
            { title: "ALGORITHMIC EFFICIENCY", duration: "45 mins", difficulty: "HARD", score: "88/100" },
            { title: "SYSTEM ARCHITECTURE", duration: "60 mins", difficulty: "PRO", score: "--" },
        ]
    };

    return (
        <div className="min-h-screen bg-dark pt-32 pb-20 px-6">
            <div className="max-w-[1400px] mx-auto">

                {/* Header with Progress */}
                <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-10 mb-20 mt-10">
                    <div className="flex-1">
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/5 border border-white/10 rounded-full mb-6 hover:bg-white/10 transition-colors cursor-default">
                            <Zap size={12} className="text-accent" />
                            <span className="text-[10px] font-black tracking-[0.2em] text-white/80 uppercase">ACTIVE TRACK</span>
                        </div>
                        <h1 className="text-5xl md:text-7xl font-black font-heading tracking-tighter leading-none text-transparent bg-clip-text bg-gradient-to-r from-white via-white/80 to-white/40">
                            {domain.name}
                        </h1>
                    </div>

                    <div className="w-full lg:w-96 glass-morphism p-8 border border-white/5 hover:border-white/20 hover:shadow-[0_0_30px_rgba(255,255,255,0.02)] transition-all duration-500 rounded-3xl relative overflow-hidden group">
                        <div className="absolute inset-0 bg-gradient-to-br from-white/[0.04] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                        <div className="flex justify-between items-end mb-6 relative z-10">
                            <div className="flex flex-col">
                                <span className="text-[9px] font-black tracking-[0.2em] text-white/40 uppercase mb-2">Performance Index</span>
                            </div>
                            <span className="text-3xl font-heading font-black text-white leading-none">{domain.progress}%</span>
                        </div>
                        <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden relative z-10 mb-6 drop-shadow-[0_0_5px_rgba(255,255,255,0.2)]">
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${domain.progress}%` }}
                                className="h-full bg-gradient-to-r from-white/40 to-white relative rounded-full"
                            >
                                <div className="absolute top-0 right-0 w-8 h-full bg-white blur-[2px] animate-pulse" />
                            </motion.div>
                        </div>
                        <p className="text-[9px] text-white/40 flex items-center gap-2 font-bold tracking-[0.2em] uppercase relative z-10">
                            <Target size={12} className="text-white/80" /> <span className="text-white/60">TOP 5% OF YOUR PEER GROUP</span>
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

                    {/* Roadmap (Timeline) */}
                    <div className="lg:col-span-4 max-lg:mb-10">
                        <h2 className="text-xl font-black font-heading tracking-[0.2em] mb-12 flex items-center gap-3 uppercase text-white/80">
                            <Target size={20} className="text-accent" /> THE ROADMAP
                        </h2>

                        <div className="relative ml-2">
                            <div className="absolute left-[7px] top-2 bottom-6 w-[1px] bg-gradient-to-b from-white/20 via-white/10 to-transparent" />

                            <div className="space-y-12">
                                {domain.roadmap.map((item, i) => (
                                    <div key={i} className="relative pl-10 group">
                                        <div className={`absolute left-0 top-1 w-4 h-4 rounded-full border-[3px] shadow-xl ${item.status === 'completed' ? 'bg-accent border-accent shadow-[0_0_15px_rgba(255,255,255,0.5)]' : item.status === 'current' ? 'bg-[#09090B] border-accent animate-pulse shadow-[0_0_10px_rgba(255,255,255,0.3)]' : 'bg-[#09090B] border-white/20 group-hover:border-white/40 transition-colors'}`} />
                                        <div>
                                            <p className={`text-[9px] font-black tracking-[0.25em] mb-2 uppercase ${item.status === 'completed' ? 'text-accent' : 'text-white/40'}`}>{item.step}</p>
                                            <h3 className={`text-lg font-heading font-bold leading-tight ${item.status === 'pending' ? 'text-white/40' : 'text-white/90'}`}>{item.title}</h3>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Center Column: Tests & Content */}
                    <div className="lg:col-span-5 space-y-12">
                        <section>
                            <h2 className="text-xl font-black font-heading tracking-[0.2em] mb-8 uppercase text-white/80">WEEKLY ASSESSMENTS</h2>
                            <div className="space-y-4">
                                {domain.tests.map((test, i) => (
                                    <div key={i} className="glass-morphism p-6 md:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between border border-white/5 rounded-3xl hover:border-white/20 hover:shadow-[0_0_30px_rgba(255,255,255,0.03)] transition-all duration-500 group gap-6 sm:gap-4 relative overflow-hidden">
                                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.02] to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 pointer-events-none" />
                                        <div>
                                            <h4 className="font-heading font-bold text-lg mb-2 text-white/90">{test.title}</h4>
                                            <p className="text-[10px] text-white/40 font-bold tracking-[0.15em] flex items-center gap-4">
                                                <span>{test.duration}</span>
                                                <span className="text-white/60">DIFFICULTY: <span className="text-accent">{test.difficulty}</span></span>
                                            </p>
                                        </div>
                                        {test.score !== '--' ? (
                                            <div className="text-right shrink-0">
                                                <p className="text-[9px] font-bold text-white/40 tracking-[0.2em] uppercase mb-1">Last Score</p>
                                                <p className="text-2xl font-heading font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-white/50">{test.score}</p>
                                            </div>
                                        ) : (
                                            <Link to="/assessment" className="shrink-0 px-6 py-3 bg-transparent border border-white/20 text-white font-heading font-black text-[10px] tracking-[0.2em] rounded-full hover:bg-accent hover:border-accent hover:text-[#09090B] hover:shadow-[0_0_20px_rgba(255,255,255,0.2)] transition-all duration-300 active:scale-95 text-center">
                                                START TEST
                                            </Link>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </section>

                        <section className="glass-morphism p-8 md:p-10 border border-white/5 rounded-3xl relative overflow-hidden group hover:border-white/20 transition-all duration-500">
                            <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                            <h2 className="text-xl font-black font-heading tracking-[0.2em] mb-8 uppercase text-white/80 relative z-10">STUDY RESOURCES</h2>
                            <div className="grid grid-cols-2 gap-4 relative z-10">
                                <Link to="/resources" className="flex flex-col items-center justify-center p-8 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 hover:border-white/20 transition-all duration-300 gap-4 group/btn active:scale-95">
                                    <FileText size={24} className="text-white/40 group-hover/btn:text-accent transition-colors" />
                                    <span className="text-[10px] font-black tracking-[0.2em] text-center uppercase text-white/60 group-hover/btn:text-white transition-colors">CURATED NOTES</span>
                                </Link>
                                <Link to="/resources" className="flex flex-col items-center justify-center p-8 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 hover:border-white/20 transition-all duration-300 gap-4 group/btn active:scale-95">
                                    <Trophy size={24} className="text-white/40 group-hover/btn:text-accent transition-colors" />
                                    <span className="text-[10px] font-black tracking-[0.2em] text-center uppercase text-white/60 group-hover/btn:text-white transition-colors">BEST PRACTICES</span>
                                </Link>
                            </div>
                        </section>
                    </div>

                    {/* Right Column: Referrals */}
                    <div className="lg:col-span-3">
                        <h2 className="text-xl font-black font-heading tracking-[0.2em] mb-8 uppercase text-white/80">OPEN REFERRALS</h2>
                        <div className="space-y-4">
                            {domain.referrals.map((ref, i) => (
                                <div key={i} className="glass-morphism p-6 hover:bg-white/5 transition-all duration-500 rounded-3xl group border border-white/5 hover:border-white/20 flex flex-col relative overflow-hidden text-center hover:shadow-[0_0_30px_rgba(255,255,255,0.02)]">
                                    <div className="absolute inset-0 bg-gradient-to-b from-white/[0.05] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                                    <div className="flex justify-between items-start mb-6 relative z-10 w-full">
                                        <span className="text-[10px] font-black text-accent tracking-[0.2em] uppercase">{ref.company}</span>
                                        <Link2 size={14} className="text-white/20 group-hover:text-white transition-colors" />
                                    </div>
                                    <h4 className="font-heading font-bold text-lg mb-2 relative z-10 text-white/90">{ref.position}</h4>
                                    <p className="text-[9px] text-white/40 font-bold uppercase tracking-[0.2em] mb-8 relative z-10">{ref.location}</p>
                                    <Link to="/referral-request" className="w-full mt-auto py-3 bg-white/5 border border-white/10 text-[9px] font-black tracking-[0.2em] rounded-full hover:bg-accent hover:border-accent hover:text-[#09090B] transition-all duration-300 uppercase relative z-10 flex items-center justify-center gap-2 group-hover:shadow-[0_0_15px_rgba(255,255,255,0.1)] active:scale-95">
                                        REQUEST REFERRAL <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                                    </Link>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default DomainDetail;
