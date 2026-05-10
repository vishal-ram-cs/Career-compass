import { motion } from 'framer-motion';
import { LayoutDashboard, TrendingUp, Building2, Calendar, Target, ChevronLeft, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const PlacementDashboard = () => {
    return (
        <div className="min-h-screen bg-dark pt-24 pb-12 px-6 overflow-hidden relative">
            <div className="absolute bottom-0 right-1/4 w-[60vw] h-[40vw] bg-white/5 rounded-full blur-[150px] pointer-events-none" />

            <div className="max-w-[1400px] mx-auto relative z-10">
                <div className="flex items-center justify-between mb-10">
                    <div className="flex items-center gap-4">
                        <Link to="/tools" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 transition-all">
                            <ChevronLeft size={20} />
                        </Link>
                        <div>
                            <h1 className="text-2xl font-black font-heading tracking-tight flex items-center gap-3">
                                <LayoutDashboard size={24} className="text-white/60" />
                                PLACEMENT DASHBOARD
                            </h1>
                            <p className="text-white/40 text-xs font-medium tracking-widest uppercase mt-1">Predictive Hiring Analytics</p>
                        </div>
                    </div>
                </div>

                {/* KPI Metrics */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                    <MetricCard title="Application Match Rate" value="92%" trend="+4%" icon={<Target />} />
                    <MetricCard title="Interviews Secured" value="4" trend="Active" icon={<Calendar />} />
                    <MetricCard title="Profile Views" value="128" trend="+12 this week" icon={<TrendingUp />} />
                    <MetricCard title="Saved Companies" value="15" trend="Top Tier" icon={<Building2 />} />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Activity Feed & Roadmap */}
                    <div className="lg:col-span-2 flex flex-col gap-6">
                        <div className="glass-morphism rounded-3xl p-8 border border-white/10">
                            <h3 className="font-heading font-black tracking-wider text-sm uppercase mb-8 pb-4 border-b border-white/5">Upcoming Interviews</h3>

                            <div className="space-y-4">
                                <InterviewItem company="Google" role="Swe Intern" date="Tomorrow, 10:00 AM" type="Technical" />
                                <InterviewItem company="Microsoft" role="Cloud Eng" date="Oct 24, 2:00 PM" type="Behavioral" />
                                <InterviewItem company="Stripe" role="Frontend" date="Oct 28, 11:30 AM" type="System Design" />
                            </div>
                        </div>

                        <div className="glass-morphism rounded-3xl p-8 border border-white/10">
                            <div className="flex justify-between items-end mb-8 border-b border-white/5 pb-4">
                                <h3 className="font-heading font-black tracking-wider text-sm uppercase">Preparation Track</h3>
                                <span className="text-[10px] uppercase font-bold text-white/40 tracking-widest">78% Complete</span>
                            </div>

                            {/* Progress bar and nodes */}
                            <div className="relative mb-8 px-4">
                                <div className="absolute top-1/2 left-4 right-4 h-0.5 bg-white/10 -translate-y-1/2 z-0" />
                                <div className="absolute top-1/2 left-4 w-[70%] h-0.5 bg-white shadow-[0_0_10px_rgba(255,255,255,0.5)] -translate-y-1/2 z-0" />

                                <div className="relative z-10 flex justify-between">
                                    <TrackNode label="Resume" completed />
                                    <TrackNode label="DSA" completed />
                                    <TrackNode label="System Design" current />
                                    <TrackNode label="Mock" />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Pane: Company Targeting */}
                    <div className="flex flex-col gap-6">
                        <div className="glass-morphism rounded-3xl p-8 border border-white/10 flex-1">
                            <h3 className="font-heading font-black tracking-wider text-sm uppercase mb-8 flex items-center gap-2">
                                <MapPin size={16} className="text-white/40" /> Recommended Roles
                            </h3>

                            <div className="space-y-4">
                                <CompanyCard name="Notion" role="Frontend Engineer" match="96%" />
                                <CompanyCard name="Vercel" role="Design Engineer" match="94%" />
                                <CompanyCard name="Linear" role="Product Engineer" match="89%" />
                            </div>

                            <button className="w-full mt-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-heading font-black tracking-[0.2em] rounded-xl transition-all active:scale-95 text-[10px] uppercase">
                                View Full Directory
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const MetricCard = ({ title, value, trend, icon }) => (
    <div className="glass-morphism rounded-2xl p-6 border border-white/5 hover:border-white/10 transition-colors">
        <div className="flex justify-between items-start mb-4">
            <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-white/50">
                {icon}
            </div>
            <span className="text-[10px] font-bold text-white/40 tracking-wider uppercase px-2 py-1 bg-white/5 rounded-full">{trend}</span>
        </div>
        <p className="text-[10px] font-black tracking-widest text-white/50 uppercase mb-1">{title}</p>
        <h4 className="text-3xl font-heading font-black">{value}</h4>
    </div>
);

const InterviewItem = ({ company, role, date, type }) => (
    <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/5 hover:border-white/20 transition-all cursor-pointer group">
        <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-[#0B0E13] rounded-lg border border-white/10 flex items-center justify-center font-black font-heading text-lg group-hover:bg-white group-hover:text-dark transition-colors">
                {company[0]}
            </div>
            <div>
                <h4 className="font-bold text-sm text-white">{company}</h4>
                <p className="text-xs text-white/50 font-medium">{role} • <span className="text-white/70">{type} Round</span></p>
            </div>
        </div>
        <div className="text-right">
            <p className="text-[10px] font-black tracking-widest uppercase text-white/40 mb-1">Schedule</p>
            <p className="text-xs font-bold text-white truncate max-w-[120px]">{date}</p>
        </div>
    </div>
);

const TrackNode = ({ label, completed, current }) => (
    <div className="flex flex-col items-center gap-2">
        <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center bg-dark ${completed ? 'border-white text-dark bg-white' : current ? 'border-white text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]' : 'border-white/20'}`}>
            {completed ? <Target size={14} className="text-dark" /> : <div className={`w-2 h-2 rounded-full ${current ? 'bg-white animate-pulse' : 'bg-white/20'}`} />}
        </div>
        <span className={`text-[10px] font-bold tracking-widest uppercase ${completed || current ? 'text-white' : 'text-white/40'}`}>{label}</span>
    </div>
);

const CompanyCard = ({ name, role, match }) => (
    <div className="p-4 rounded-xl border border-white/5 bg-[#0B0E13] hover:border-white/20 transition-all cursor-pointer group flex justify-between items-center">
        <div>
            <h4 className="font-bold text-sm text-white mb-0.5">{role}</h4>
            <p className="text-[10px] font-medium tracking-widest uppercase text-white/40">{name}</p>
        </div>
        <div className="text-right">
            <p className="text-[9px] font-bold tracking-wider uppercase text-green-500/70 mb-0.5">Match</p>
            <p className="text-sm font-black font-heading">{match}</p>
        </div>
    </div>
);

export default PlacementDashboard;
