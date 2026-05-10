import { User, Mail, Lock, BookOpen, ArrowRight, ShieldCheck, Eye, EyeOff } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';

const Register = () => {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        registerNumber: '',
        password: '',
        major: '',
        role: 'STUDENT',
        otp: ''
    });

    const [step, setStep] = useState(1);
    const [showPassword, setShowPassword] = useState(false);

    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSendOtp = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');
        setIsLoading(true);

        try {
            const res = await fetch('http://localhost:8080/api/auth/send-otp', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: formData.email })
            });

            if (res.ok) {
                setSuccess('OTP sent to your email.');
                setStep(2);
            } else {
                const errorText = await res.text();
                setError(errorText || 'Failed to send OTP.');
            }
        } catch (error) {
            console.error(error);
            setError('Network error or backend is not running.');
        }
        setIsLoading(false);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');
        setIsLoading(true);

        try {
            const res = await fetch('http://localhost:8080/api/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            if (res.ok) {
                setSuccess('Registration successful! You can now login.');
                setTimeout(() => navigate('/login'), 2000);
            } else {
                const errorText = await res.text();
                setError(errorText || 'Failed to complete registration. Check your OTP.');
            }
        } catch (error) {
            console.error(error);
            setError('Network error or backend is not running.');
        }
        setIsLoading(false);
    };

    return (
        <div className="min-h-screen flex bg-dark pt-20">
            {/* Left Column: Visual */}
            <div className="hidden lg:flex w-1/2 relative overflow-hidden flex-col justify-end p-20">
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=2084&auto=format&fit=crop"
                        className="w-full h-full object-cover grayscale brightness-[0.3]"
                        alt="Mentorship and growth"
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
                        IGNITE YOUR<br /><span className="text-accent underline">FUTURE.</span>
                    </h2>
                    <p className="text-xl text-white/60 font-medium max-w-md italic mb-12">
                        "Secure your access to exclusive alumni networks, referral pathways, and top-tier opportunities."
                    </p>
                </motion.div>
            </div>

            {/* Right Column: Registration Form */}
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
                        <h1 className="text-5xl font-black font-heading tracking-tighter mb-2">REGISTER</h1>
                        <p className="text-white/40 text-sm font-semibold tracking-widest">CREATE YOUR SECURE PROFILE</p>
                    </div>

                    <form onSubmit={step === 1 ? handleSendOtp : handleSubmit} className="space-y-6">
                        {step === 1 && (
                            <>
                                {/* Full Name */}
                                <div className="space-y-2 group">
                                    <label className="text-[10px] text-white/40 uppercase font-black tracking-widest ml-1">Full Name</label>
                                    <div className="relative">
                                        <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40 group-focus-within:text-accent transition-colors" />
                                        <input
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            placeholder="Jane Doe"
                                            className="w-full h-12 bg-white/5 border border-white/10 rounded-lg pl-12 pr-4 focus:border-accent focus:bg-accent/5 outline-none transition-all placeholder:text-white/20 text-sm font-medium"
                                            required
                                        />
                                    </div>
                                </div>

                                {/* College Register Number */}
                                <div className="space-y-2 group">
                                    <label className="text-[10px] text-white/40 uppercase font-black tracking-widest ml-1">College Register Number</label>
                                    <div className="relative">
                                        <BookOpen size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40 group-focus-within:text-accent transition-colors" />
                                        <input
                                            type="text"
                                            name="registerNumber"
                                            value={formData.registerNumber}
                                            onChange={handleChange}
                                            placeholder="e.g. 21BCE0000"
                                            className="w-full h-12 bg-white/5 border border-white/10 rounded-lg pl-12 pr-4 focus:border-accent focus:bg-accent/5 outline-none transition-all placeholder:text-white/20 text-sm font-medium"
                                            required
                                        />
                                    </div>
                                </div>

                                {/* Email Address */}
                                <div className="space-y-2 group">
                                    <label className="text-[10px] text-white/40 uppercase font-black tracking-widest ml-1">Email ID</label>
                                    <div className="relative">
                                        <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40 group-focus-within:text-accent transition-colors" />
                                        <input
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            placeholder="name@college.edu"
                                            className="w-full h-12 bg-white/5 border border-white/10 rounded-lg pl-12 pr-4 focus:border-accent focus:bg-accent/5 outline-none transition-all placeholder:text-white/20 text-sm font-medium"
                                            required
                                        />
                                    </div>
                                </div>

                                {/* Password */}
                                <div className="space-y-2 group">
                                    <label className="text-[10px] text-white/40 uppercase font-black tracking-widest ml-1">Password</label>
                                    <div className="relative">
                                        <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40 group-focus-within:text-accent transition-colors" />
                                        <input
                                            type={showPassword ? "text" : "password"}
                                            name="password"
                                            value={formData.password}
                                            onChange={handleChange}
                                            placeholder="••••••••"
                                            className="w-full h-12 bg-white/5 border border-white/10 rounded-lg pl-12 pr-12 focus:border-accent focus:bg-accent/5 outline-none transition-all placeholder:text-white/20 text-sm font-medium"
                                            required
                                            minLength="6"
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



                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {/* Department */}
                                    <div className="space-y-2 group">
                                        <label className="text-[10px] text-white/40 uppercase font-black tracking-widest ml-1">Department</label>
                                        <div className="relative">
                                            <BookOpen size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40 pointer-events-none" />
                                            <select
                                                name="major"
                                                value={formData.major}
                                                onChange={handleChange}
                                                className="w-full h-12 bg-white/5 border border-white/10 rounded-lg pl-12 pr-4 focus:border-accent focus:bg-accent/5 outline-none transition-all text-sm font-medium appearance-none"
                                                required
                                            >
                                                <option value="" className="bg-dark text-white/40">Select Major</option>
                                                <option value="Computer Science" className="bg-dark">Computer Science</option>
                                                <option value="Information Technology" className="bg-dark">Information Technology</option>
                                                <option value="Mechanical Engineering" className="bg-dark">Mechanical Engineering</option>
                                            </select>
                                        </div>
                                    </div>

                                    {/* Role */}
                                    <div className="space-y-2 group">
                                        <label className="text-[10px] text-white/40 uppercase font-black tracking-widest ml-1">Account Type</label>
                                        <div className="relative">
                                            <ShieldCheck size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40 pointer-events-none" />
                                            <select
                                                name="role"
                                                value={formData.role}
                                                onChange={handleChange}
                                                className="w-full h-12 bg-white/5 border border-white/10 rounded-lg pl-12 pr-4 focus:border-accent focus:bg-accent/5 outline-none transition-all text-sm font-medium appearance-none"
                                            >
                                                <option value="STUDENT" className="bg-dark">Student / Junior</option>
                                                <option value="ALUMNI" className="bg-dark">Alumni / Mentor</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>
                            </>
                        )}

                        {step === 2 && (
                            <div className="space-y-2 group animate-in fade-in zoom-in duration-300">
                                <label className="text-[10px] text-white/40 uppercase font-black tracking-widest ml-1">Email Verification Code</label>
                                <div className="relative">
                                    <ShieldCheck size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-accent transition-colors" />
                                    <input
                                        type="text"
                                        name="otp"
                                        value={formData.otp}
                                        onChange={handleChange}
                                        placeholder="Enter the 6-digit code sent to your email"
                                        className="w-full h-12 bg-accent/5 border border-accent/30 rounded-lg pl-12 pr-4 focus:border-accent focus:bg-accent/10 outline-none transition-all placeholder:text-accent/30 text-sm font-bold text-accent tracking-widest"
                                        required
                                        maxLength="6"
                                    />
                                </div>
                                <p className="text-xs text-white/40 mt-2">Code sent to: {formData.email}</p>
                            </div>
                        )}

                        {error && (
                            <div className="bg-red-500/10 border border-red-500/20 text-red-500 text-sm p-3 rounded-lg font-medium text-center">
                                {error}
                            </div>
                        )}

                        {success && (
                            <div className="bg-green-500/10 border border-green-500/20 text-green-500 text-sm p-3 rounded-lg font-medium text-center">
                                {success}
                            </div>
                        )}

                        <button disabled={isLoading} className="w-full py-4 bg-accent text-[#09090B] font-heading font-black tracking-widest text-lg rounded-xl hover:bg-[#A1A1A1] transition-all flex items-center justify-center gap-3 mt-8 group active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed">
                            <span className="inline-block uppercase">
                                {isLoading ? "PROCESSING..." : (step === 1 ? "SEND OTP CODE" : "VERIFY & REGISTER")}
                            </span>
                            {!isLoading && <ArrowRight size={20} className="inline-block group-hover:translate-x-2 transition-transform" />}
                        </button>
                    </form>

                    <div className="mt-8 text-center">
                        <p className="text-white/40 text-xs font-bold tracking-[0.2em] uppercase">
                            Already have an account? <Link to="/login" className="text-accent underline hover:text-[#A1A1A1] transition-colors ml-1">LOGIN HERE</Link>
                        </p>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default Register;
