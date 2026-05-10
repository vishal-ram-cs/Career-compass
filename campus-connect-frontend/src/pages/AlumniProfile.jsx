import { motion } from 'framer-motion';
import { useParams, Link } from 'react-router-dom';
import { Briefcase, MapPin, GraduationCap, Link2, MessageSquare, ArrowLeft, Trophy, Calendar, CheckCircle2 } from 'lucide-react';
import alumni1 from '../assets/alumni-1.png';

const MOCK_ALUMNI_DETAILS = {
    1: {
        name: "PRIYAN K",
        jobTitle: "Senior Software Engineer",
        company: "GOOGLE",
        major: "Computer Science",
        location: "Mountain View, CA",
        gradYear: "2021",
        photo: alumni1,
        bio: "Passionate about building scalable distributed systems and mentoring the next generation of engineers. Specializing in Go, Kubernetes, and Cloud Infrastructure.",
        journey: [
            { year: "2017", event: "Started Computer Science journey" },
            { year: "2019", event: "Internship at local tech startup" },
            { year: "2020", event: "Won national level Hackathon" },
            { year: "2021", event: "Graduated with Honors, Joined Google" }
        ],
        expertise: ["System Design", "Backend Engineering", "Cloud Computing", "Technical Interviews"]
    },
    2: {
        name: "LEWIS HAMILTON",
        jobTitle: "Product Designer",
        company: "APPLE",
        major: "Design & Arts",
        location: "Cupertino, CA",
        gradYear: "2020",
        photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1974&auto=format&fit=crop",
        bio: "Focused on creating accessible, inclusive, and high-performance user experiences. Design systems enthusiast.",
        journey: [
            { year: "2016", event: "First Design Portfolio launched" },
            { year: "2018", event: "Lead UI/UX at University Design Lab" },
            { year: "2020", event: "Joined Apple Design Team" }
        ],
        expertise: ["UI/UX Design", "Design Systems", "Accessibility", "Figma"]
    },
    3: {
        name: "CHARLES LECLERC",
        jobTitle: "Data Scientist",
        company: "TESLA",
        major: "Mathematical Engineering",
        location: "Austin, TX",
        gradYear: "2022",
        photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2070&auto=format&fit=crop",
        bio: "Using data to drive sustainable energy solutions. Expertise in predictive modeling and machine learning.",
        expertise: ["Machine Learning", "Python", "Predictive Analytics", "Deep Learning"],
        journey: [
            { year: "2018", event: "Mathematics Research Fellow" },
            { year: "2021", event: "Data Science Intern at DeepMind" },
            { year: "2022", event: "Joined Tesla AI Team" }
        ]
    }
};

const AlumniProfile = () => {
    const { id } = useParams();
    const profile = MOCK_ALUMNI_DETAILS[id] || MOCK_ALUMNI_DETAILS[1];

    return (
        <div className="min-h-screen bg-dark pt-32 pb-20 px-6">
            <div className="max-w-[1200px] mx-auto">
                <Link to="/" className="inline-flex items-center gap-2 text-white/40 hover:text-accent transition-colors mb-12 font-bold tracking-widest text-xs uppercase">
                    <ArrowLeft size={16} /> BACK TO HOME
                </Link>

                {/* Profile Header */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-20">
                    <div className="lg:col-span-4">
                        <div className="aspect-[4/5] rounded-[2rem] overflow-hidden bg-white/[0.02] border border-white/5 relative group hover:border-white/20 hover:shadow-[0_0_40px_rgba(255,255,255,0.03)] transition-all duration-500">
                            <img src={profile.photo} className="w-full h-full object-cover grayscale brightness-90 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-700 scale-105 group-hover:scale-100" alt={profile.name} />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-transparent to-transparent opacity-80" />
                            <div className="absolute top-6 right-6">
                                <div className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-4 py-1.5 rounded-full text-[10px] font-black tracking-widest uppercase shadow-xl group-hover:bg-accent group-hover:text-[#09090B] group-hover:border-accent transition-all duration-500 cursor-default">
                                    {profile.company}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="lg:col-span-8">
                        <div className="flex flex-wrap items-center gap-4 mb-6">
                            <div className="px-4 py-1.5 bg-white/5 border border-white/10 rounded-full text-[10px] font-black tracking-widest text-white/60 uppercase">
                                ALUMNI MENTOR
                            </div>
                            <div className="flex items-center gap-2 px-4 py-1.5 bg-green-500/10 border border-green-500/20 rounded-full text-[10px] font-black tracking-widest text-green-400 uppercase">
                                <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse shadow-[0_0_10px_rgba(74,222,128,0.5)]" />
                                Open for Referrals
                            </div>
                        </div>

                        <h1 className="text-5xl md:text-7xl font-black font-heading tracking-tighter leading-none mb-8 text-transparent bg-clip-text bg-gradient-to-r from-white via-white/80 to-white/40">
                            {profile.name}
                        </h1>

                        <div className="flex flex-wrap gap-x-8 gap-y-4 mb-10">
                            <div className="flex items-center gap-2 text-white/60 font-semibold tracking-tight">
                                <Briefcase size={18} className="text-accent" /> {profile.jobTitle}
                            </div>
                            <div className="flex items-center gap-2 text-white/60 font-semibold tracking-tight">
                                <MapPin size={18} className="text-accent" /> {profile.location}
                            </div>
                            <div className="flex items-center gap-2 text-white/60 font-semibold tracking-tight">
                                <GraduationCap size={18} className="text-accent" /> {profile.major}, Class of {profile.gradYear}
                            </div>
                        </div>

                        <p className="text-xl text-white/50 leading-relaxed max-w-2xl mb-12">
                            {profile.bio}
                        </p>

                        <div className="flex flex-wrap gap-4">
                            <Link to="/booking" className="px-8 py-4 bg-accent text-[#09090B] font-heading font-black tracking-[0.15em] text-xs rounded-full hover:bg-white/90 transition-all flex items-center gap-3 active:scale-95 shadow-[0_0_20px_rgba(255,255,255,0.15)] hover:shadow-[0_0_30px_rgba(255,255,255,0.3)]">
                                <MessageSquare size={16} /> BOOK A MENTOR SESSION
                            </Link>
                            <Link to="/referral-request" className="px-8 py-4 bg-transparent border border-white/20 text-white font-heading font-black tracking-[0.15em] text-xs rounded-full hover:bg-white/5 hover:border-white/40 transition-all flex items-center gap-3 active:scale-95">
                                <Link2 size={16} /> REQUEST REFERRAL
                            </Link>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                    {/* Main Content */}
                    <div className="lg:col-span-8 space-y-16">
                        <section>
                            <h2 className="text-3xl font-black font-heading tracking-widest mb-10 flex items-center gap-4">
                                <span className="w-8 h-[2px] bg-accent" /> THE JOURNEY
                            </h2>
                            <div className="space-y-8 relative ml-4">
                                <div className="absolute left-[-16px] top-4 bottom-4 w-[1px] bg-white/10" />
                                {profile.journey.map((item, i) => (
                                    <div key={i} className="relative pl-8">
                                        <div className="absolute left-[-21px] top-1.5 w-2.5 h-2.5 rounded-full bg-accent shadow-[0_0_10px_rgba(255,255,255,0.5)]" />
                                        <span className="text-[10px] font-black text-white/40 tracking-[0.2em] mb-1.5 block uppercase">{item.year}</span>
                                        <h3 className="text-lg font-bold text-white/90 tracking-tight leading-snug">{item.event}</h3>
                                    </div>
                                ))}
                            </div>
                        </section>
                    </div>

                    {/* Sidebar */}
                    <div className="lg:col-span-4 space-y-12">
                        <section className="glass-morphism p-10 rounded-3xl border border-white/5 relative overflow-hidden group hover:border-white/20 transition-colors duration-500">
                            <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                            <h2 className="text-lg font-black font-heading tracking-[0.2em] mb-8 uppercase text-white/80 relative z-10">EXPERT IN</h2>
                            <div className="flex flex-wrap gap-2 relative z-10">
                                {profile.expertise.map((skill, i) => (
                                    <span key={i} className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-xs font-bold text-white/70 hover:bg-white/10 hover:text-white transition-colors cursor-default">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </section>

                        <section className="glass-morphism p-10 rounded-3xl border border-white/5 relative overflow-hidden group hover:border-white/20 transition-colors duration-500">
                            <div className="absolute inset-0 bg-gradient-to-br from-white/[0.04] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                            <h2 className="text-lg font-black font-heading tracking-[0.2em] mb-6 flex items-center gap-3 uppercase text-white/80 relative z-10">
                                <Trophy size={18} className="text-accent" /> SUCCESS RATE
                            </h2>
                            <div className="flex items-end gap-3 mb-6 relative z-10">
                                <span className="text-6xl font-black font-heading text-transparent bg-clip-text bg-gradient-to-b from-white to-white/40">92%</span>
                                <span className="text-[10px] text-white/30 font-black mb-2.5 uppercase tracking-widest">Accuracy</span>
                            </div>
                            <p className="text-sm text-white/40 font-medium leading-relaxed relative z-10">
                                Mentored over 50+ students with an 80% placement success rate in top-tier companies.
                            </p>
                        </section>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AlumniProfile;
