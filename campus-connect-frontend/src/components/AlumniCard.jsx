import { ExternalLink, Briefcase, GraduationCap } from 'lucide-react';
import { Link } from 'react-router-dom';

const AlumniCard = ({ alumni }) => {
    return (
        <div className="relative group w-full max-w-[400px] bg-white/[0.02] border border-white/5 rounded-3xl overflow-hidden hover:border-white/20 hover:shadow-[0_0_30px_rgba(255,255,255,0.03)] transition-all duration-500">
            <div className="aspect-[4/5] overflow-hidden relative">
                <img
                    src={alumni.photo}
                    alt={alumni.name}
                    className="w-full h-full object-cover grayscale brightness-90 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-700 scale-110 group-hover:scale-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-transparent to-transparent opacity-100" />
                <div className="absolute inset-0 bg-gradient-to-b from-[#09090B]/30 via-transparent to-transparent" />

                {/* Company Badge */}
                <div className="absolute top-5 right-5 bg-white/10 backdrop-blur-md border border-white/20 text-white px-3 py-1.5 font-heading font-black text-[10px] tracking-widest rounded-full uppercase shadow-xl group-hover:bg-accent group-hover:text-[#09090B] group-hover:border-accent transition-all duration-500 cursor-default">
                    {alumni.company}
                </div>

                {/* Info Overlay */}
                <div className="absolute bottom-6 left-6 right-6">
                    <h3 className="text-4xl font-black font-heading leading-[0.9] mb-3 tracking-tighter drop-shadow-md transition-transform duration-500 group-hover:-translate-y-1">
                        {alumni.name.split(' ')[0]}
                        {alumni.name.split(' ').length > 1 && (
                            <>
                                <br />
                                <span className="text-white/60">{alumni.name.split(' ').slice(1).join(' ')}</span>
                            </>
                        )}
                    </h3>
                    <p className="text-xs font-bold tracking-[0.15em] text-accent uppercase flex items-center gap-2 drop-shadow-sm transition-transform duration-500 group-hover:-translate-y-1">
                        <Briefcase size={14} className="text-accent" />
                        {alumni.jobTitle}
                    </p>
                </div>
            </div>

            <div className="p-6 md:p-8 bg-[#09090B]/60 backdrop-blur-md border-t border-white/5 relative z-10 transition-transform duration-500">
                {/* Decorative fade line */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                <div className="grid grid-cols-2 gap-4 mb-8">
                    <div>
                        <p className="text-[9px] text-white/30 uppercase font-bold tracking-[0.2em] mb-2">Studied</p>
                        <p className="text-xs font-sans font-medium flex items-center gap-1.5 leading-tight text-white/80">
                            <GraduationCap size={14} className="text-accent/70" />
                            {alumni.major}
                        </p>
                    </div>
                    <div>
                        <p className="text-[9px] text-white/30 uppercase font-bold tracking-[0.2em] mb-2">Company</p>
                        <p className="text-xs font-heading font-black text-white/90 tracking-widest uppercase">{alumni.company}</p>
                    </div>
                </div>

                <div className="space-y-6">
                    <p className="text-[13px] text-white/50 leading-relaxed font-light italic line-clamp-2">
                        "{alumni.summary}"
                    </p>
                    <Link to={`/alumni/${alumni.id}`} className="w-full py-4 border border-white/10 hover:border-accent group-hover:border-white/30 hover:bg-accent hover:text-[#09090B] transition-all duration-500 flex items-center justify-center gap-2 font-heading font-black tracking-[0.2em] text-[10px] rounded-full active:scale-95 uppercase text-white hover:shadow-[0_0_20px_rgba(255,255,255,0.2)] group/btn">
                        VIEW FULL PROFILE <ExternalLink size={14} className="opacity-70 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default AlumniCard;
