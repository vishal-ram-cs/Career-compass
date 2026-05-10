import { motion } from 'framer-motion';
import { Users, LayoutGrid, Zap, Code, Shield, Cloud, Terminal, Cpu } from 'lucide-react';
import { Link } from 'react-router-dom';

const DOMAINS = [
    { id: 'web-dev', name: 'Web Development', icon: <Code />, students: 840, description: 'Master modern frontend and backend architectures.', trending: true },
    { id: 'cyber', name: 'Cybersecurity', icon: <Shield />, students: 420, description: 'Learn ethical hacking, defense, and security audits.', trending: true },
    { id: 'cloud', name: 'Cloud Computing', icon: <Cloud />, students: 310, description: 'Architect scalable solutions on AWS, GCP, and Azure.', trending: false },
    { id: 'data-science', name: 'Data Science', icon: <Terminal />, students: 650, description: 'Analyze patterns and build predictive machine learning models.', trending: false },
    { id: 'devops', name: 'DevOps', icon: <Cpu />, students: 280, description: 'Automate delivery pipelines and scale infrastructure.', trending: false },
    { id: 'ui-ux', name: 'UI/UX Design', icon: <LayoutGrid />, students: 540, description: 'Create high-performance user interfaces and experiences.', trending: false },
];

const Domains = () => {
    return (
        <div className="min-h-screen bg-dark pt-32 pb-20 px-6">
            <div className="max-w-[1400px] mx-auto">
                {/* Header */}
                <div className="mb-20">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <div className="flex items-center gap-4 mb-4">
                            <div className="w-12 h-[2px] bg-accent" />
                            <span className="text-accent font-heading font-black tracking-[0.3em] uppercase text-sm">SELECT YOUR TRACK</span>
                        </div>
                        <h1 className="text-5xl md:text-6xl font-black font-heading tracking-tighter leading-none">
                            CHOOSE<br /><span className="text-transparent text-stroke">YOUR DOMAIN.</span>
                        </h1>
                    </motion.div>
                </div>

                {/* Trending Section */}
                <div className="mb-20">
                    <div className="flex items-center justify-between mb-8">
                        <h2 className="text-2xl font-black font-heading tracking-widest flex items-center gap-3">
                            <Zap className="text-accent fill-accent" size={20} />
                            TRENDING NOW
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {DOMAINS.filter(d => d.trending).map((domain, index) => (
                            <DomainCard key={domain.id} domain={domain} index={index} isTrending />
                        ))}
                    </div>
                </div>

                {/* All Domains */}
                <div>
                    <h2 className="text-2xl font-black font-heading tracking-widest mb-8 text-white/40">
                        ALL DOMAINS
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {DOMAINS.filter(d => !d.trending).map((domain, index) => (
                            <DomainCard key={domain.id} domain={domain} index={index} />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

const DomainCard = ({ domain, index, isTrending }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
        >
            <Link
                to={`/domains/${domain.id}`}
                className={`group relative flex flex-col h-full glass-morphism p-8 transition-all hover:border-accent rounded-xl ${isTrending ? 'border-accent/40 ring-1 ring-accent/20 shadow-[0_0_30px_rgba(255,255,255,0.05)]' : ''}`}
            >
                <div className="mb-6 flex items-start justify-between">
                    <div className="w-14 h-14 bg-white/5 border border-white/10 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-[#09090B] transition-all transform group-hover:scale-110 rounded-lg">
                        {domain.icon}
                    </div>
                    {isTrending && (
                        <span className="text-[10px] font-black tracking-widest bg-accent text-[#09090B] px-3 py-1 rounded-sm uppercase">
                            HOT
                        </span>
                    )}
                </div>

                <h3 className="text-3xl font-black font-heading mb-4 tracking-tighter group-hover:text-accent transition-colors">
                    {domain.name.toUpperCase()}
                </h3>

                <p className="text-white/50 text-sm font-medium leading-relaxed mb-8 flex-grow">
                    {domain.description}
                </p>

                <div className="flex items-center justify-between mt-auto">
                    <div className="flex items-center gap-2">
                        <Users size={14} className="text-white/30" />
                        <span className="text-xs font-bold text-white/40 tracking-widest">{domain.students} STUDENTS</span>
                    </div>
                    <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0 transition-all duration-300">
                        <Zap size={14} className="text-accent" />
                    </div>
                </div>

                {/* Hover Highlight */}
                <div className="absolute bottom-0 left-0 w-0 h-1 bg-accent group-hover:w-full transition-all duration-500" />
            </Link>
        </motion.div>
    );
};

export default Domains;
