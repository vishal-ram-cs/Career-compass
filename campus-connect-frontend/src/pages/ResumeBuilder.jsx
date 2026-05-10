import { motion } from 'framer-motion';
import { FileEdit, Download, Plus, Settings2, Code, Briefcase, GraduationCap, ChevronLeft, Save } from 'lucide-react';
import { Link } from 'react-router-dom';

const ResumeBuilder = () => {
    return (
        <div className="min-h-screen bg-dark pt-24 pb-12 px-6 overflow-hidden relative">
            <div className="absolute top-1/2 left-0 w-[40vw] h-[40vw] bg-white/5 rounded-full blur-[120px] pointer-events-none" />

            <div className="max-w-[1600px] mx-auto relative z-10 h-[calc(100vh-140px)] flex flex-col">
                <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-4">
                        <Link to="/tools" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 transition-all">
                            <ChevronLeft size={20} />
                        </Link>
                        <div>
                            <h1 className="text-2xl font-black font-heading tracking-tight text-white flex items-center gap-3">
                                <FileEdit size={24} className="text-accent" />
                                AI RESUME BUILDER
                            </h1>
                            <p className="text-white/40 text-xs font-medium tracking-widest uppercase mt-1">Cinematic ATS Templates</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <button className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/50 hover:text-white transition-colors">
                            <Save size={14} /> Auto-Saved Just Now
                        </button>
                        <button className="px-6 py-2.5 bg-white text-dark font-heading font-black tracking-[0.1em] rounded-full hover:bg-white/90 transition-all active:scale-95 text-xs flex items-center gap-2">
                            <Download size={14} /> EXPORT PDF
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 flex-1 min-h-0">
                    {/* Left Pane: Editor */}
                    <div className="lg:col-span-5 flex flex-col gap-6 overflow-y-auto pr-2 custom-scrollbar pb-10">
                        <EditorSection icon={<Settings2 size={16} />} title="Personal Details" active />

                        <EditorSection icon={<Briefcase size={16} />} title="Experience">
                            <div className="p-4 bg-white/5 border border-white/5 rounded-xl space-y-4 mb-4 relative group">
                                <div className="absolute top-4 right-4 text-[10px] uppercase font-bold tracking-widest text-white/30 group-hover:text-white/60 cursor-pointer">Edit</div>
                                <h4 className="font-bold text-sm text-white">Software Engineer Intern</h4>
                                <p className="text-xs text-white/50 font-medium">Google • Summer 2025</p>
                                <ul className="list-disc pl-4 text-xs text-white/70 space-y-1">
                                    <li>Architected microservices in Go.</li>
                                    <li>Improved latency by 45%.</li>
                                </ul>
                            </div>
                            <button className="w-full py-3 border border-white/10 rounded-xl text-xs font-bold uppercase tracking-widest text-white/40 hover:text-white hover:bg-white/5 transition-colors flex items-center justify-center gap-2 border-dashed">
                                <Plus size={14} /> Add Role
                            </button>
                        </EditorSection>

                        <EditorSection icon={<Code size={16} />} title="Projects">
                            <button className="w-full py-3 border border-white/10 rounded-xl text-xs font-bold uppercase tracking-widest text-white/40 hover:text-white hover:bg-white/5 transition-colors flex items-center justify-center gap-2 border-dashed mt-4">
                                <Plus size={14} /> Add Project
                            </button>
                        </EditorSection>

                        <EditorSection icon={<GraduationCap size={16} />} title="Education" />
                    </div>

                    {/* Right Pane: Live Preview */}
                    <div className="lg:col-span-7 rounded-3xl p-6 bg-[#0B0E13] border border-white/5 flex flex-col relative h-full">
                        <div className="flex justify-between items-center mb-6 px-4">
                            <p className="text-[10px] font-black tracking-widest text-white/40 uppercase">Live Preview</p>
                            <div className="flex gap-2">
                                <span className="w-2 h-2 rounded-full bg-white/20"></span>
                                <span className="w-2 h-2 rounded-full bg-white/40"></span>
                                <span className="w-2 h-2 rounded-full bg-white/80"></span>
                            </div>
                        </div>

                        {/* Document Render Area (A4 aspect ratio approximate) */}
                        <div className="flex-1 overflow-auto custom-scrollbar flex justify-center pb-8">
                            <div className="w-[600px] min-h-[850px] bg-white/[0.02] border border-white/10 shadow-[0_0_50px_rgba(255,255,255,0.02)] p-12 relative font-sans">
                                {/* Simulate resume look */}
                                <div className="text-center mb-10 border-b border-white/20 pb-8">
                                    <h2 className="text-3xl font-heading font-bold text-white mb-2 uppercase tracking-wide">ALEXANDER CHEN</h2>
                                    <p className="text-[10px] font-medium tracking-[0.2em] text-white/60 uppercase">Software Engineer | Full Stack</p>
                                    <div className="flex justify-center gap-4 mt-4 text-[10px] text-white/40 font-medium">
                                        <span>alex@example.com</span>
                                        <span>•</span>
                                        <span>+1 (555) 123-4567</span>
                                        <span>•</span>
                                        <span>github.com/alex</span>
                                    </div>
                                </div>

                                <div className="mb-8">
                                    <h3 className="text-xs font-heading font-bold text-white mb-4 tracking-[0.2em] uppercase border-b border-white/10 pb-2">Experience</h3>
                                    <div className="mb-4">
                                        <div className="flex justify-between text-xs font-bold text-white/80 mb-1">
                                            <span>Software Engineer Intern</span>
                                            <span className="text-white/40 font-medium">Summer 2025</span>
                                        </div>
                                        <div className="text-[11px] font-bold text-white/50 mb-2 uppercase tracking-wider">Google</div>
                                        <ul className="list-square pl-4 text-[11px] leading-relaxed text-white/60 space-y-1 marker:text-white/20">
                                            <li>Architected microservices in Go, orchestrating data flow for 1M+ daily ops.</li>
                                            <li>Improved latency by 45% through aggressive caching and db optimization.</li>
                                        </ul>
                                    </div>
                                </div>

                                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0E13]/80 via-transparent to-transparent pointer-events-none flex items-end justify-center pb-12">
                                    <div className="px-6 py-3 bg-dark/80 backdrop-blur-md border border-white/10 rounded-full text-[10px] font-bold tracking-widest text-white uppercase shadow-2xl flex items-center gap-2">
                                        <div className="w-1.5 h-1.5 bg-accent rounded-full animate-pulse" />
                                        Syncing Content...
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

const EditorSection = ({ icon, title, children, active }) => (
    <div className={`glass-morphism rounded-2xl border transition-colors duration-300 ${active ? 'border-white/20 shadow-[0_0_20px_rgba(255,255,255,0.03)]' : 'border-white/5 hover:border-white/10'}`}>
        <div className="p-5 flex items-center gap-3 border-b border-white/5 bg-white/[0.01]">
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${active ? 'bg-white/10 text-white' : 'bg-white/5 text-white/40'}`}>
                {icon}
            </div>
            <h3 className="font-heading font-black text-sm tracking-wider uppercase">{title}</h3>
        </div>
        {(children || active) && (
            <div className="p-5">
                {children || <p className="text-xs text-white/40 font-medium italic">Configure section details...</p>}
            </div>
        )}
    </div>
);

export default ResumeBuilder;
