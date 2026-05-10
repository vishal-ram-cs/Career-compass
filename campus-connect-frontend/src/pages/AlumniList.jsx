import { motion } from 'framer-motion';
import { Search, Filter, AppWindow, Users } from 'lucide-react';
import AlumniCard from '../components/AlumniCard';
import alumni1 from '../assets/alumni-1.png';

const MOCK_ALUMNI = [
    {
        id: 1,
        name: "PRIYAN K",
        jobTitle: "Senior Software Engineer",
        company: "GOOGLE",
        major: "Computer Science",
        summary: "Leveraged open-source contributions to land a role at Google within 3 months of graduation.",
        photo: alumni1
    },
    {
        id: 2,
        name: "LEWIS HAMILTON",
        jobTitle: "Product Designer",
        company: "APPLE",
        major: "Design & Arts",
        summary: "Built a portfolio that focused on accessibility and high-performance UI systems.",
        photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1974&auto=format&fit=crop"
    },
    {
        id: 3,
        name: "CHARLES LECLERC",
        jobTitle: "Data Scientist",
        company: "TESLA",
        major: "Mathematical Engineering",
        summary: "Mastered predictive modeling and optimization techniques through university research projects.",
        photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2070&auto=format&fit=crop"
    }
];

const AlumniList = () => {
    return (
        <div className="min-h-screen bg-dark pt-32 pb-20 px-6">
            <div className="max-w-[1400px] mx-auto">
                {/* Header */}
                <div className="mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <div className="flex items-center gap-4 mb-4">
                            <div className="w-12 h-[2px] bg-accent" />
                            <span className="text-accent font-heading font-black tracking-[0.3em] uppercase text-sm">DIRECTORY</span>
                        </div>
                        <h1 className="text-5xl md:text-6xl font-black font-heading tracking-tighter leading-none mb-8">
                            EXPLORE<br /><span className="text-transparent text-stroke">OUR ALUMNI.</span>
                        </h1>
                        <p className="text-xl text-white/40 max-w-2xl font-medium italic">
                            Connect with the pioneers who have successfully navigated the transition from campus to the corporate arena.
                        </p>
                    </motion.div>
                </div>

                {/* Filter Bar */}
                <div className="flex flex-wrap items-center justify-between gap-6 mb-12 glass-morphism p-6 rounded-2xl border border-white/5">
                    <div className="relative flex-1 max-w-md">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={18} />
                        <input
                            type="text"
                            placeholder="Search by name, company, or role..."
                            className="w-full h-12 bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 focus:border-accent outline-none transition-all text-sm font-medium"
                        />
                    </div>
                    <div className="flex items-center gap-4">
                        <button onClick={() => alert('Filter dropdown coming soon!')} className="flex items-center gap-2 px-6 py-3 bg-white/5 border border-white/10 rounded-xl hover:border-accent transition-colors text-xs font-bold tracking-widest uppercase">
                            <Filter size={16} className="text-accent" /> Filter By Year
                        </button>
                        <div className="h-8 w-[1px] bg-white/10 hidden md:block" />
                        <div className="flex items-center gap-3 px-4 py-2 bg-accent/10 border border-accent/20 rounded-full">
                            <Users size={16} className="text-accent" />
                            <span className="text-xs font-black tracking-widest text-accent uppercase">500+ Mentors</span>
                        </div>
                    </div>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {MOCK_ALUMNI.map((alumni, index) => (
                        <motion.div
                            key={alumni.id}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <AlumniCard alumni={alumni} />
                        </motion.div>
                    ))}
                    {/* Repeat mock for layout */}
                    {[1, 2, 3].map((i) => (
                        <motion.div
                            key={`extra-${i}`}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: (i + 3) * 0.1 }}
                        >
                            <AlumniCard alumni={MOCK_ALUMNI[i - 1]} />
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default AlumniList;
