'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const MOCK_CASE_STUDIES = [
    {
        id: 1,
        name: "Alex Rivera",
        role: "Senior UX Designer",
        company: "Apple",
        description: "Mentored 15+ students on portfolio structure and interactive prototyping.",
    },
    {
        id: 2,
        name: "Samantha Wu",
        role: "Staff Engineer",
        company: "Stripe",
        description: "Guided technical interview prep and distributed systems architecture.",
    },
    {
        id: 3,
        name: "Marcus Chen",
        role: "Product Manager",
        company: "Linear",
        description: "Helped transition 5 engineers into product roles through structured sprints.",
    }
];

export default function AlumniGrid() {
    return (
        <section className="relative w-full min-h-screen bg-[#0B0E13] py-32 px-6 lg:px-24">
            {/* Background Lighting Detail */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[800px] h-[300px] bg-[#C6A15B]/5 blur-[120px] rounded-[100%] pointer-events-none" />

            <div className="max-w-[1440px] mx-auto relative z-10">

                <div className="mb-20">
                    <h3 className="text-[#F5F1E8] font-bold text-4xl sm:text-6xl uppercase tracking-tighter mb-4">
                        Recent Mentorships.
                    </h3>
                    <p className="text-[#A8B0BE] max-w-2xl text-lg font-light">
                        Real connections driving real career velocity. Discover how our alumni ecosystem empowers the next generation of builders.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {MOCK_CASE_STUDIES.map((alumni, i) => (
                        <motion.div
                            key={alumni.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ delay: i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                            className="group relative flex flex-col justify-between p-8 min-h-[340px] rounded-2xl bg-[#11151C]/60 backdrop-blur-xl border border-white/5 transition-all duration-500 hover:border-[#C6A15B]/30 hover:bg-[#11151C] overflow-hidden cursor-pointer"
                        >
                            {/* Subtle Ambient Hover Glow embedded in card */}
                            <div className="absolute -bottom-20 -right-20 w-[200px] h-[200px] bg-[#C6A15B]/0 rounded-full blur-[60px] group-hover:bg-[#C6A15B]/10 transition-colors duration-700" />

                            <div>
                                <div className="flex justify-between items-start mb-12">
                                    <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#C6A15B]">
                                        {alumni.company}
                                    </span>
                                    <ArrowUpRight className="text-[#A8B0BE] group-hover:text-[#F5F1E8] group-hover:-translate-y-1 group-hover:translate-x-1 transition-all duration-300 w-5 h-5" />
                                </div>

                                <p className="text-[#A8B0BE] font-light text-sm leading-relaxed mb-6 line-clamp-3">
                                    "{alumni.description}"
                                </p>
                            </div>

                            <div className="relative z-10 border-t border-white/5 pt-6 group-hover:border-[#C6A15B]/10 transition-colors duration-500">
                                <h4 className="text-[#F5F1E8] font-bold text-xl uppercase tracking-tight">
                                    {alumni.name}
                                </h4>
                                <p className="text-[#A8B0BE] text-xs font-medium uppercase mt-1">
                                    {alumni.role}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
