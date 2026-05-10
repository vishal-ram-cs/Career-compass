import { Link } from 'react-router-dom';
import { Trophy, LogOut, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
    const { user, logout } = useAuth();

    return (
        <nav className="fixed top-0 left-0 w-full z-50 glass-morphism border-b border-white/10 backdrop-blur-xl">
            <div className="max-w-[1400px] mx-auto px-6 h-20 flex items-center justify-between">
                <Link to="/" className="flex items-center gap-2 group">
                    <div className="w-10 h-10 bg-accent flex items-center justify-center rounded-lg group-hover:scale-110 transition-transform shadow-[0_0_15px_rgba(255,255,255,0.3)]">
                        <Trophy className="text-black w-6 h-6" />
                    </div>
                    <span className="text-2xl font-black italic tracking-tighter font-heading text-white drop-shadow-md">
                        CAMPUS<span className="text-accent drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]">CONNECT</span>
                    </span>
                </Link>

                <div className="hidden md:flex items-center gap-10 font-heading font-semibold text-sm tracking-widest">
                    <Link to="/" className="text-white/80 hover:text-accent transition-colors">HOME</Link>

                    {user ? (
                        <>
                            <Link to="/alumni" className="text-white/80 hover:text-accent transition-colors">ALUMNI</Link>
                            <Link to="/domains" className="text-white/80 hover:text-accent transition-colors">DOMAINS</Link>
                            <Link to="/tools" className="text-white/80 hover:text-accent transition-colors">TOOLS</Link>
                            <div className="flex items-center gap-4 ml-4 pl-4 border-l border-white/10">
                                <span className="text-[10px] text-accent font-black tracking-widest uppercase">{user.name}</span>
                                <button
                                    onClick={logout}
                                    className="p-2 hover:bg-white/5 rounded-full text-white/40 hover:text-white transition-all"
                                    title="Logout"
                                >
                                    <LogOut size={18} />
                                </button>
                            </div>
                        </>
                    ) : (
                        <Link to="/login" className="px-6 py-2 bg-gradient-to-r from-[#FFFFFF] to-[#A1A1A1] text-black font-bold rounded-lg hover:scale-105 transition-all uppercase shadow-[0_0_15px_rgba(255,255,255,0.3)] hover:shadow-[0_0_25px_rgba(255,255,255,0.5)]">
                            LOGIN
                        </Link>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
