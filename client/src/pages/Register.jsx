import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import {
    FaUser,
    FaEnvelope,
    FaLock,
    FaShieldAlt,
    FaTicketAlt,
    FaArrowRight,
    FaCheckCircle,
    FaBolt
} from 'react-icons/fa';

const Register = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [otp, setOtp] = useState('');
    const [showOTP, setShowOTP] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const { register, verifyOTP } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            if (!showOTP) {
                await register(name, email, password);
                setShowOTP(true);
                setError('');
            } else {
                await verifyOTP(email, otp);
                navigate('/dashboard');
            }
        } catch (err) {
            const errMsg = typeof err === 'string' ? err : err?.error || err?.message || 'Registration failed';
            setError(errMsg);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="relative min-h-[calc(100vh-7rem)] flex items-center justify-center px-4 py-10">
            <style>{`
                @keyframes driftLeft {
                    0%, 100% { transform: translate(0, 0) scale(1); }
                    50% { transform: translate(60px, -40px) scale(1.15); }
                }
                @keyframes driftRight {
                    0%, 100% { transform: translate(0, 0) scale(1.05); }
                    50% { transform: translate(-60px, 50px) scale(0.92); }
                }
                @keyframes badgeFloat {
                    0%, 100% { transform: translateY(0px) rotate(1.5deg); }
                    50% { transform: translateY(-10px) rotate(-1.5deg); }
                }
                @keyframes slideIn {
                    from { opacity: 0; transform: translateY(20px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-drift-left {
                    animation: driftLeft 18s ease-in-out infinite;
                }
                .animate-drift-right {
                    animation: driftRight 22s ease-in-out infinite;
                }
                .animate-badge-float {
                    animation: badgeFloat 6s ease-in-out infinite;
                }
                .animate-slide-in {
                    animation: slideIn 0.6s cubic-bezier(0.16, 1, 0.3, 1) both;
                }
            `}</style>

            {/* Ambient Moving Aurora Background */}
            <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#05060c]">
                <div className="absolute -top-24 right-1/4 w-130 h-130 rounded-full bg-violet-600/30 blur-[130px] animate-drift-left"></div>
                <div className="absolute -bottom-24 left-1/4 w-130 h-130 rounded-full bg-cyan-500/25 blur-[130px] animate-drift-right"></div>
                <div className="absolute top-1/2 right-12 w-90 h-90 rounded-full bg-fuchsia-600/20 blur-[120px] animate-drift-left"></div>
                <div className="absolute inset-0 bg-[radial-gradient(#ffffff12_1px,transparent_1px)] bg-size-[28px_28px]"></div>
            </div>

            {/* Split-Screen Frosted Glass Container */}
            <div className="relative z-10 w-full max-w-4xl grid grid-cols-1 lg:grid-cols-12 rounded-3xl overflow-hidden bg-white/4 backdrop-blur-2xl border border-white/15 shadow-[0_30px_90px_rgba(0,0,0,0.8)] animate-slide-in">
                
                {/* Left Visual Showcase Panel (5 cols) */}
                <div className="lg:col-span-5 relative p-8 sm:p-10 flex flex-col justify-between bg-linear-to-br from-violet-950/80 via-[#0d1024]/90 to-cyan-950/50 border-b lg:border-b-0 lg:border-r border-white/10 overflow-hidden">
                    <div className="absolute -top-16 -right-16 w-56 h-56 rounded-full bg-fuchsia-500/20 blur-3xl"></div>
                    <div className="absolute -bottom-16 -left-16 w-56 h-56 rounded-full bg-cyan-400/25 blur-3xl"></div>

                    {/* Top Brand Pill */}
                    <div className="relative z-10">
                        <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-bold tracking-wider uppercase text-violet-200 mb-6">
                            <FaTicketAlt className="text-cyan-400" />
                            <span>Join Eventhere</span>
                        </div>

                        <h3 className="text-2xl sm:text-3xl font-black text-white leading-snug mb-3">
                            Unlock Curated Events &amp; Instant Passes.
                        </h3>
                        <p className="text-slate-300/80 text-sm leading-relaxed">
                            Create your free member profile in seconds and reserve seats at top concerts, summits, and workshops.
                        </p>
                    </div>

                    {/* Floating Glass Membership Perk Card */}
                    <div className="relative z-10 my-8 animate-badge-float">
                        <div className="p-4 rounded-2xl bg-white/8 backdrop-blur-xl border border-white/20 shadow-2xl space-y-2.5">
                            <div className="flex items-center justify-between border-b border-dashed border-white/20 pb-2.5">
                                <span className="text-[11px] font-bold uppercase tracking-widest text-cyan-300">
                                    Member Perks
                                </span>
                                <FaBolt className="text-amber-300 text-xs" />
                            </div>
                            <div className="text-xs text-slate-200 flex items-center gap-2">
                                <FaCheckCircle className="text-emerald-400 shrink-0" />
                                <span>One-click seat reservation</span>
                            </div>
                            <div className="text-xs text-slate-200 flex items-center gap-2">
                                <FaCheckCircle className="text-violet-400 shrink-0" />
                                <span>Email OTP account security</span>
                            </div>
                            <div className="text-xs text-slate-200 flex items-center gap-2">
                                <FaCheckCircle className="text-cyan-400 shrink-0" />
                                <span>Live booking &amp; ticket dashboard</span>
                            </div>
                        </div>
                    </div>

                    {/* Bottom Status */}
                    <div className="relative z-10 flex items-center gap-2 text-xs text-slate-400">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                        <span>Free Registration &bull; Instant Verification</span>
                    </div>
                </div>

                {/* Right Form Panel (7 cols) */}
                <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-center bg-[#080a13]/70">
                    <div className="mb-7">
                        <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-cyan-400 mb-2">
                            {showOTP ? (
                                <>
                                    <FaShieldAlt /> <span>Step 2 of 2 &bull; Email Verification</span>
                                </>
                            ) : (
                                <span>Step 1 of 2 &bull; New Account</span>
                            )}
                        </div>
                        <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
                            {showOTP ? 'Verify Your Email' : 'Create an Account'}
                        </h2>
                        <p className="text-slate-400 text-sm mt-1.5">
                            {showOTP
                                ? `Enter the 6-digit OTP sent to ${email}`
                                : 'Join Eventhere today to discover and book live experiences.'}
                        </p>
                    </div>

                    {error && (
                        <div className="bg-rose-500/15 text-rose-200 px-4 py-3 rounded-xl mb-5 text-sm font-medium border border-rose-400/35">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        {!showOTP ? (
                            <>
                                <div>
                                    <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                                        Full Name
                                    </label>
                                    <div className="relative flex items-center group">
                                        <FaUser className="absolute left-4 text-slate-500 group-focus-within:text-violet-400 transition-colors" />
                                        <input
                                            type="text"
                                            required
                                            placeholder="Mukesh Sharma"
                                            className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-white/4 border border-white/12 text-white placeholder-slate-500 focus:outline-none focus:border-violet-400/70 focus:bg-white/8 transition-all duration-300"
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                                        Email Address
                                    </label>
                                    <div className="relative flex items-center group">
                                        <FaEnvelope className="absolute left-4 text-slate-500 group-focus-within:text-cyan-400 transition-colors" />
                                        <input
                                            type="email"
                                            required
                                            placeholder="name@domain.com"
                                            className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-white/4 border border-white/12 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400/70 focus:bg-white/8 transition-all duration-300"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                                        Password
                                    </label>
                                    <div className="relative flex items-center group">
                                        <FaLock className="absolute left-4 text-slate-500 group-focus-within:text-violet-400 transition-colors" />
                                        <input
                                            type="password"
                                            required
                                            placeholder="Create a strong password"
                                            className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-white/4 border border-white/12 text-white placeholder-slate-500 focus:outline-none focus:border-violet-400/70 focus:bg-white/8 transition-all duration-300"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                        />
                                    </div>
                                </div>
                            </>
                        ) : (
                            <div>
                                <div className="text-sm text-emerald-200 bg-emerald-500/15 px-4 py-3 mb-5 rounded-xl border border-emerald-400/35">
                                    An OTP has been sent to your email. Please verify your account.
                                </div>
                                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                                    Verification Code (OTP)
                                </label>
                                <input
                                    type="text"
                                    required
                                    placeholder="• • • • • •"
                                    className="w-full px-4 py-4 rounded-xl bg-white/6 border border-emerald-400/40 text-emerald-300 placeholder-slate-600 focus:outline-none focus:border-emerald-300 focus:bg-white/10 transition-all duration-300 font-black tracking-[0.5em] text-center text-2xl"
                                    value={otp}
                                    onChange={(e) => setOtp(e.target.value)}
                                    maxLength="6"
                                />
                            </div>
                        )}

                        <button
                            type="submit"
                            disabled={loading}
                            className="group w-full flex items-center justify-center gap-2.5 bg-white text-slate-950 hover:bg-linear-to-r hover:from-violet-400 hover:to-cyan-300 disabled:opacity-60 font-extrabold py-3.5 rounded-xl shadow-[0_10px_30px_rgba(255,255,255,0.18)] hover:shadow-[0_12px_35px_rgba(34,211,238,0.4)] transition-all duration-300 hover:-translate-y-0.5 mt-2 cursor-pointer"
                        >
                            <span>
                                {loading ? 'Processing...' : showOTP ? 'Verify & Complete' : 'Sign Up'}
                            </span>
                            {!loading && (
                                <FaArrowRight className="text-xs group-hover:translate-x-1 transition-transform duration-300" />
                            )}
                        </button>
                    </form>

                    {!showOTP && (
                        <div className="mt-7 pt-5 border-t border-white/10 flex items-center justify-between text-sm">
                            <span className="text-slate-400">Already have an account?</span>
                            <Link
                                to="/login"
                                className="font-bold text-cyan-300 hover:text-violet-300 transition-colors"
                            >
                                Sign in &rarr;
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Register;