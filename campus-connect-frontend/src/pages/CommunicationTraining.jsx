import { motion } from 'framer-motion';
import { Mic, Video, Settings, Activity, Play, Square, ChevronLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState } from 'react';

const CommunicationTraining = () => {
    const [isRecording, setIsRecording] = useState(false);

    return (
        <div className="min-h-screen bg-dark pt-24 pb-12 px-6 overflow-hidden relative">
            {/* Background elements */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] bg-white/5 rounded-full blur-[120px] pointer-events-none" />

            <div className="max-w-[1400px] mx-auto relative z-10">
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-4">
                        <Link to="/tools" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 transition-all">
                            <ChevronLeft size={20} />
                        </Link>
                        <div>
                            <h1 className="text-2xl font-black font-heading tracking-tight">COMMUNICATION TRAINING</h1>
                            <p className="text-white/40 text-xs font-medium tracking-widest uppercase">Session 12: Behavioral Round</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <div className="flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full">
                            <Activity size={16} className="text-green-500" />
                            <span className="text-xs font-bold tracking-widest uppercase">AI Active</span>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Main Video Area */}
                    <div className="lg:col-span-2 glass-morphism rounded-3xl p-6 border border-white/10 flex flex-col relative overflow-hidden min-h-[60vh]">
                        {/* Status Overlay */}
                        <div className="absolute top-8 left-8 z-20 flex items-center gap-3">
                            {isRecording && (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="flex items-center gap-2 bg-red-500/20 text-red-500 border border-red-500/30 px-3 py-1.5 rounded-full"
                                >
                                    <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                                    <span className="text-[10px] font-black tracking-widest uppercase">Recording</span>
                                </motion.div>
                            )}
                        </div>

                        {/* Video Feed Placeholder */}
                        <div className="flex-1 rounded-2xl bg-[#0B0E13] border border-white/5 relative overflow-hidden flex items-center justify-center mb-6">
                            {!isRecording ? (
                                <div className="text-center">
                                    <div className="w-20 h-20 bg-white/5 rounded-full border border-white/10 flex items-center justify-center mx-auto mb-4 relative">
                                        <Video size={32} className="text-white/40" />
                                    </div>
                                    <h3 className="text-white font-heading font-bold mb-2">Camera Disabled</h3>
                                    <p className="text-white/40 text-sm">Click start to initialize training simulation.</p>
                                </div>
                            ) : (
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 2 }} className="w-32 h-32 border border-white/10 rounded-full" />
                                    <motion.div animate={{ scale: [1, 1.5, 1] }} transition={{ repeat: Infinity, duration: 2, delay: 0.2 }} className="w-48 h-48 border border-white/5 rounded-full absolute" />
                                    <UserAvatarPlaceholder />
                                </div>
                            )}
                        </div>

                        {/* Controls */}
                        <div className="flex items-center justify-between mt-auto">
                            <div className="flex items-center gap-4">
                                <button className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-white/10 transition-colors">
                                    <Mic size={20} />
                                </button>
                                <button className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-white/10 transition-colors">
                                    <Settings size={20} />
                                </button>
                            </div>

                            <button
                                onClick={() => setIsRecording(!isRecording)}
                                className={`px-8 py-3 rounded-full font-heading font-black tracking-[0.2em] flex items-center gap-2 text-xs transition-all ${isRecording ? 'bg-white/10 text-white hover:bg-white/20' : 'bg-white text-dark hover:bg-white/90'
                                    }`}
                            >
                                {isRecording ? (
                                    <><Square size={14} fill="currentColor" /> STOP SESSION</>
                                ) : (
                                    <><Play size={14} fill="currentColor" /> START SESSION</>
                                )}
                            </button>
                        </div>
                    </div>

                    {/* Analytics Panel */}
                    <div className="flex flex-col gap-6">
                        {/* Current Question */}
                        <div className="glass-morphism rounded-3xl p-8 border border-white/10">
                            <p className="text-[10px] font-black tracking-widest text-white/40 uppercase mb-4">Current Prompt</p>
                            <h3 className="text-xl font-medium leading-relaxed mb-6 block">
                                "Tell me about a time you had to overcome a significant technical challenge."
                            </h3>
                            <div className="flex items-center justify-between text-xs text-white/40 font-medium">
                                <span>Suggested Time: 2:00</span>
                                <span>Question 3 of 5</span>
                            </div>
                        </div>

                        {/* Real-time Metrics */}
                        <div className="glass-morphism rounded-3xl p-8 border border-white/10 flex-1">
                            <div className="flex items-center justify-between mb-8">
                                <p className="text-[10px] font-black tracking-widest text-white/40 uppercase">Real-Time Analysis</p>
                                <Activity size={14} className="text-white/40" />
                            </div>

                            <div className="space-y-6">
                                <MetricBar label="Speaking Pace" value={85} optimal="120-150 wpm" color="bg-white" />
                                <MetricBar label="Clarity Score" value={92} optimal=">90%" color="bg-green-500" />
                                <MetricBar label="Filler Words" value={20} optimal="<5/min" color="bg-orange-500" />
                            </div>

                            <div className="mt-8 pt-8 border-t border-white/5">
                                <p className="text-[10px] font-black tracking-widest text-white/40 uppercase mb-4">Live Feedback</p>
                                <div className="space-y-3">
                                    <div className="bg-white/5 p-3 rounded-lg border border-white/5 text-sm text-white/70">
                                        <span className="text-green-500 mr-2">↑</span> Maintaining good eye contact.
                                    </div>
                                    <div className="bg-white/5 p-3 rounded-lg border border-white/5 text-sm text-white/70">
                                        <span className="text-orange-500 mr-2">↓</span> Pitch variation is slightly low.
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const MetricBar = ({ label, value, optimal, color }) => (
    <div>
        <div className="flex justify-between items-end mb-2">
            <span className="text-sm font-medium text-white/80">{label}</span>
            <span className="text-[10px] text-white/40 uppercase font-black tracking-wider">{optimal}</span>
        </div>
        <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
            <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${value}%` }}
                transition={{ duration: 1, ease: 'easeOut' }}
                className={`h-full ${color}`}
            />
        </div>
    </div>
);

const UserAvatarPlaceholder = () => (
    <div className="w-24 h-24 bg-dark border-2 border-white/20 rounded-full flex items-center justify-center relative z-10">
        <Video size={32} className="text-white/60" />
    </div>
);

export default CommunicationTraining;
