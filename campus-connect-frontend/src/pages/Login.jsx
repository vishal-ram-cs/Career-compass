import { Mail, Lock, ArrowRight, Eye, EyeOff } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';

import { useState } from 'react';

const Login = () => {
    const navigate = useNavigate();
    const { login } = useAuth();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        const result = await login(email, password);

        if (result.success) {
            navigate('/');
        } else {
            setError(result.error || 'Login failed. Please check your credentials.');
        }
        setIsLoading(false);
    };

    return (
        <div className="min-h-screen flex bg-dark pt-20">
            {/* Left Column: Visual/Motivational */}
            <div className="hidden lg:flex w-1/2 relative overflow-hidden flex-col justify-end p-20">
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071&auto=format&fit=crop"
                        className="w-full h-full object-cover grayscale brightness-[0.3]"
                        alt="Students collaborating"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/40 to-transparent" />
                    <div className="absolute inset-0 bg-accent/10 mix-blend-multiply" />
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="relative z-10"
                >
                    <div className="w-16 h-1 bg-accent mb-6" />
                    <h2 className="text-6xl font-black font-heading leading-none mb-8">
                        JOIN THE<br /><span className="text-accent underline">ELITE SQUAD.</span>
                    </h2>
                    <p className="text-xl text-white/60 font-medium max-w-md italic mb-12">
                        "The distance between where you are and where you want to be is called action. Take the lead today."
                    </p>
                    <div className="flex gap-10">
                        <div>
                            <p className="text-4xl font-black font-heading text-white">50+</p>
                            <p className="text-xs text-white/40 font-bold tracking-widest uppercase">Companies</p>
                        </div>
                        <div>
                            <p className="text-4xl font-black font-heading text-white">2.5K</p>
                            <p className="text-xs text-white/40 font-bold tracking-widest uppercase">Active Students</p>
                        </div>
                        <div>
                            <p className="text-4xl font-black font-heading text-white">120+</p>
                            <p className="text-xs text-white/40 font-bold tracking-widest uppercase">Total Hires</p>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Right Column: Login Card */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-6 md:p-12 relative">
                <div className="absolute top-0 right-0 w-full h-[300px] bg-accent/5 pointer-events-none" />

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    className="w-full max-w-[500px] glass-morphism p-10 relative overflow-hidden"
                >
                    <div className="absolute top-0 right-0 w-20 h-20 bg-accent/20 translate-x-10 -translate-y-10 rotate-45" />

                    <div className="mb-10">
                        <h1 className="text-5xl font-black font-heading tracking-tighter mb-2">LOGIN</h1>
                        <p className="text-white/40 text-sm font-semibold tracking-widest">ACCESS YOUR PERFORMANCE DASHBOARD</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-2 group">
                            <label className="text-[10px] text-white/40 uppercase font-black tracking-widest ml-1">Email ID</label>
                            <div className="relative">
                                <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40 group-focus-within:text-accent transition-colors" />
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="name@college.edu"
                                    className="w-full h-12 bg-white/5 border border-white/10 rounded-lg pl-12 pr-4 focus:border-accent focus:bg-accent/5 outline-none transition-all placeholder:text-white/20 text-sm font-medium"
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-2 group">
                            <label className="text-[10px] text-white/40 uppercase font-black tracking-widest ml-1">Password</label>
                            <div className="relative">
                                <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40 group-focus-within:text-accent transition-colors" />
                                <input
                                    type={showPassword ? "text" : "password"}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    className="w-full h-12 bg-white/5 border border-white/10 rounded-lg pl-12 pr-12 focus:border-accent focus:bg-accent/5 outline-none transition-all placeholder:text-white/20 text-sm font-medium"
                                    required
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 hover:text-accent transition-colors"
                                >
                                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                                </button>
                            </div>
                        </div>



                        {error && (
                            <div className="bg-red-500/10 border border-red-500/20 text-red-500 text-sm p-3 rounded-lg font-medium text-center">
                                {error}
                            </div>
                        )}

                        <button disabled={isLoading} className="w-full py-4 bg-accent text-[#09090B] font-heading font-black tracking-widest text-lg rounded-xl hover:bg-[#A1A1A1] transition-all flex items-center justify-center gap-3 mt-8 group active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed">
                            <span className="inline-block uppercase">{isLoading ? "AUTHENTICATING..." : "AUTHENTICATE & ENTER"}</span>
                            {!isLoading && <ArrowRight size={20} className="inline-block group-hover:translate-x-2 transition-transform" />}
                        </button>
                    </form>

                    <div className="mt-8 text-center">
                        <p className="text-white/40 text-xs font-bold tracking-[0.2em] uppercase">
                            Don't have an account? <Link to="/register" className="text-accent underline hover:text-[#A1A1A1] transition-colors ml-1">REQUEST ACCESS</Link>
                        </p>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default Login;
