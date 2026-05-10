import { motion } from 'framer-motion';
import { SearchCode, Upload, FileText, CheckCircle2, AlertCircle, ChevronLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState } from 'react';

const ResumeAnalyzer = () => {
    const [isScanning, setIsScanning] = useState(false);
    const [scanComplete, setScanComplete] = useState(false);

    const handleUpload = () => {
        setIsScanning(true);
        setTimeout(() => {
            setIsScanning(false);
            setScanComplete(true);
        }, 3000);
    };

    return (
        <div className="min-h-screen bg-dark pt-24 pb-12 px-6 overflow-hidden relative">
            <div className="absolute top-0 right-0 w-[50vw] h-[50vw] bg-white/5 rounded-full blur-[150px] pointer-events-none" />

            <div className="max-w-[1400px] mx-auto relative z-10">
                <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-4">
                        <Link to="/tools" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 transition-all">
                            <ChevronLeft size={20} />
                        </Link>
                        <div>
                            <h1 className="text-2xl font-black font-heading tracking-tight">AI RESUME ANALYZER</h1>
                            <p className="text-white/40 text-xs font-medium tracking-widest uppercase">ATS Compatibility Scanner</p>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    {/* Left/Main Upload Area */}
                    <div className="lg:col-span-8 flex flex-col gap-6">
                        <div className="glass-morphism rounded-3xl p-12 border border-white/10 min-h-[500px] flex flex-col items-center justify-center text-center relative overflow-hidden group">
                            {/* Decorative Grid Background */}
                            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.02]" />
                            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

                            {!isScanning && !scanComplete ? (
                                <>
                                    <div className="w-24 h-24 bg-white/5 rounded-full border border-white/10 flex items-center justify-center mb-6 text-white group-hover:scale-110 group-hover:bg-white/10 transition-all duration-500 cursor-pointer">
                                        <Upload size={32} />
                                    </div>
                                    <h2 className="text-3xl font-heading font-black mb-4">DRAG & DROP RESUME</h2>
                                    <p className="text-white/50 mb-8 max-w-sm">Upload your PDF or DOCX file to run a deep scan against over 500+ top tech company job descriptions.</p>
                                    <button onClick={handleUpload} className="px-8 py-4 bg-white text-dark font-heading font-black tracking-[0.2em] rounded-full hover:bg-white/90 transition-all active:scale-95 text-xs">
                                        SELECT FILE
                                    </button>
                                </>
                            ) : isScanning ? (
                                <div className="flex flex-col items-center z-10">
                                    <motion.div
                                        animate={{ rotate: 360 }}
                                        transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                                        className="w-24 h-24 border-t-2 border-l-2 border-white rounded-full mb-6"
                                    />
                                    <h2 className="text-2xl font-heading font-black mb-2 animate-pulse">SCANNING DOCUMENT</h2>
                                    <p className="text-white/50 uppercase tracking-widest text-xs font-bold">Analyzing keywords and formatting...</p>

                                    {/* Scanning Line overlay */}
                                    <motion.div
                                        initial={{ top: 0 }}
                                        animate={{ top: '100%' }}
                                        transition={{ repeat: Infinity, duration: 1.5, ease: 'linear' }}
                                        className="absolute w-full h-1 bg-white shadow-[0_0_20px_rgba(255,255,255,0.8)] z-20 left-0 opacity-50"
                                    />
                                </div>
                            ) : (
                                <div className="flex flex-col items-center z-10 w-full max-w-lg">
                                    <div className="w-20 h-20 bg-green-500/20 text-green-500 rounded-full border border-green-500/30 flex items-center justify-center mb-6">
                                        <CheckCircle2 size={40} />
                                    </div>
                                    <h2 className="text-3xl font-heading font-black mb-2">SCAN COMPLETE</h2>
                                    <p className="text-white/50 uppercase tracking-widest text-xs font-bold mb-8">document.pdf</p>

                                    <div className="w-full bg-[#0B0E13] border border-white/5 rounded-2xl p-6 flex items-center justify-between">
                                        <div className="flex items-center gap-4">
                                            <FileText size={24} className="text-white/40" />
                                            <div className="text-left">
                                                <h4 className="font-bold text-white">Software_Engineer_Resume.pdf</h4>
                                                <p className="text-xs text-white/40">1.2 MB</p>
                                            </div>
                                        </div>
                                        <button onClick={() => setScanComplete(false)} className="text-xs font-bold uppercase tracking-wider text-white/40 hover:text-white transition-colors">
                                            Re-upload
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Right Results Panel */}
                    <div className="lg:col-span-4 flex flex-col gap-6">
                        <div className={`glass-morphism rounded-3xl p-8 border border-white/10 transition-opacity duration-500 ${scanComplete ? 'opacity-100' : 'opacity-30 pointer-events-none'}`}>
                            <div className="flex justify-between items-center mb-8">
                                <h3 className="font-heading font-black tracking-wider text-sm uppercase">Overall ATS Score</h3>
                                <SearchCode size={18} className="text-white/40" />
                            </div>

                            <div className="flex justify-center mb-8">
                                <div className="relative w-48 h-48 flex items-center justify-center">
                                    <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
                                        <circle cx="50" cy="50" r="45" className="stroke-white/10 stroke-[4] fill-none" />
                                        <motion.circle
                                            cx="50"
                                            cy="50"
                                            r="45"
                                            className="stroke-white stroke-[4] fill-none"
                                            strokeDasharray="283"
                                            initial={{ strokeDashoffset: 283 }}
                                            animate={{ strokeDashoffset: scanComplete ? 283 - (283 * 0.88) : 283 }}
                                            transition={{ duration: 1.5, delay: 0.5 }}
                                            strokeLinecap="round"
                                        />
                                    </svg>
                                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                                        <span className="text-5xl font-heading font-black">88</span>
                                        <span className="text-[10px] uppercase tracking-widest font-black text-white/40">/ 100</span>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <ScoreItem label="Format & Layout" score={95} icon={<CheckCircle2 className="text-green-500" size={16} />} />
                                <ScoreItem label="Keyword Match" score={82} icon={<AlertCircle className="text-orange-500" size={16} />} />
                                <ScoreItem label="Action Verbs" score={90} icon={<CheckCircle2 className="text-green-500" size={16} />} />
                            </div>
                        </div>

                        <div className={`glass-morphism rounded-3xl p-8 border border-white/10 flex-1 transition-opacity duration-500 delay-200 ${scanComplete ? 'opacity-100' : 'opacity-30 pointer-events-none'}`}>
                            <h3 className="font-heading font-black tracking-wider text-sm uppercase mb-6">Actionable Fixes</h3>
                            <div className="space-y-4">
                                <FixItem text="Add 3 more instances of 'React.js' to match target role." isUrgent />
                                <FixItem text="Quantify experience point 2 under past role with a metric." />
                                <FixItem text="Remove graphic elements, they may confuse older ATS." isUrgent />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const ScoreItem = ({ label, score, icon }) => (
    <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/5">
        <div className="flex items-center gap-3">
            {icon}
            <span className="text-sm font-medium text-white/80">{label}</span>
        </div>
        <span className="font-heading font-bold">{score}%</span>
    </div>
);

const FixItem = ({ text, isUrgent }) => (
    <div className="flex items-start gap-3 p-4 bg-[#0B0E13] rounded-xl border border-white/5">
        <div className={`mt-0.5 rounded-full w-2 h-2 shrink-0 ${isUrgent ? 'bg-red-500' : 'bg-orange-500'}`} />
        <p className="text-xs text-white/70 leading-relaxed font-medium">{text}</p>
    </div>
);

export default ResumeAnalyzer;
