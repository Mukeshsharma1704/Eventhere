import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import {
    FaEnvelope,
    FaLock,
    FaShieldAlt,
    FaTicketAlt,
    FaArrowRight,
    FaCheckCircle,
    FaCalendarCheck
} from 'react-icons/fa';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [otp, setOtp] = useState('');
    const [showOTP, setShowOTP] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const { login, verifyOTP } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            if (!showOTP) {
                const data = await login(email, password);
                if (data.role === 'admin') navigate('/admin');
                else navigate('/dashboard');
            } else {
                const data = await verifyOTP(email, otp);
                if (data.role === 'admin') navigate('/admin');
                else navigate('/dashboard');
            }
        } catch (err) {
            const errMsg = typeof err === 'string' ? err : err?.error || err?.message || 'Login failed';
            if (err?.needsVerification || errMsg.toLowerCase().includes('not verified')) {
                setShowOTP(true);
                setError('Account not verified. A new OTP has been sent to your email.');
            } else {
                setError(errMsg);
            }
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
                @keyframes ticketFloat {
                    0%, 100% { transform: translateY(0px) rotate(-2deg); }
                    50% { transform: translateY(-10px) rotate(1deg); }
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
                .animate-ticket-float {
                    animation: ticketFloat 6s ease-in-out infinite;
                }
                .animate-slide-in {
                    animation: slideIn 0.6s cubic-bezier(0.16, 1, 0.3, 1) both;
                }
            `}</style>

            {/* Ambient Moving Aurora Background */}
            <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#05060c]">
                <div className="absolute -top-24 left-1/4 w-130 h-130 rounded-full bg-indigo-600/30 blur-[130px] animate-drift-left"></div>
                <div className="absolute -bottom-24 right-1/4 w-130 h-130 rounded-full bg-emerald-500/20 blur-[130px] animate-drift-right"></div>
                <div className="absolute top-1/2 left-10 w-90 h-90 rounded-full bg-fuchsia-600/20 blur-[120px] animate-drift-right"></div>
                <div className="absolute inset-0 bg-[radial-gradient(#ffffff12_1px,transparent_1px)] bg-size-[28px_28px]"></div>
            </div>

            {/* Split-Screen Frosted Glass Container */}
            <div className="relative z-10 w-full max-w-4xl grid grid-cols-1 lg:grid-cols-12 rounded-3xl overflow-hidden bg-white/4 backdrop-blur-2xl border border-white/15 shadow-[0_30px_90px_rgba(0,0,0,0.8)] animate-slide-in">
                
                {/* Left Visual Showcase Panel (5 cols) */}
                <div className="lg:col-span-5 relative p-8 sm:p-10 flex flex-col justify-between bg-linear-to-br from-indigo-950/80 via-[#0d1024]/90 to-emerald-950/50 border-b lg:border-b-0 lg:border-r border-white/10 overflow-hidden">
                    <div className="absolute -top-16 -left-16 w-56 h-56 rounded-full bg-cyan-400/20 blur-3xl"></div>
                    <div className="absolute -bottom-16 -right-16 w-56 h-56 rounded-full bg-violet-500/25 blur-3xl"></div>

                    {/* Top Brand Pill */}
                    <div className="relative z-10">
                        <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-bold tracking-wider uppercase text-cyan-200 mb-6">
                            <FaTicketAlt className="text-violet-400" />
                            <span>Eventhere Pass</span>
                        </div>

                        <h3 className="text-2xl sm:text-3xl font-black text-white leading-snug mb-3">
                            Your All-Access Portal to Live Experiences.
                        </h3>
                        <p className="text-slate-300/80 text-sm leading-relaxed">
                            Manage bookings, unlock instant digital passes, and never miss a sold-out show.
                        </p>
                    </div>

                    {/* Floating Glass VIP Ticket Card */}
                    <div className="relative z-10 my-8 animate-ticket-float">
                        <div className="p-4 rounded-2xl bg-white/8 backdrop-blur-xl border border-white/20 shadow-2xl">
                            <div className="flex items-center justify-between border-b border-dashed border-white/20 pb-3 mb-3">
                                <div className="flex items-center gap-2">
                                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
                                    <span className="text-[11px] font-bold uppercase tracking-widest text-emerald-300">
                                        Verified Access
                                    </span>
                                </div>
                                <FaCalendarCheck className="text-cyan-300 text-sm" />
                            </div>
                            <div className="text-sm font-bold text-white mb-1">Instant Digital Entry</div>
                            <div className="text-xs text-slate-300/80 flex items-center gap-1.5">
                                <FaCheckCircle className="text-violet-400 shrink-0" />
                                <span>2FA OTP Protected Account</span>
                            </div>
                        </div>
                    </div>

                    {/* Bottom Status */}
                    <div className="relative z-10 flex items-center gap-2 text-xs text-slate-400">
                        <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
                        <span>Encrypted Session &bull; Instant Dashboard Sync</span>
                    </div>
                </div>

                {/* Right Form Panel (7 cols) */}
                <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-center bg-[#080a13]/70">
                    <div className="mb-8">
                        <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-violet-400 mb-2">
                            {showOTP ? (
                                <>
                                    <FaShieldAlt /> <span>Two-Step Security</span>
                                </>
                            ) : (
                                <span>Member Sign In</span>
                            )}
                        </div>
                        <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
                            {showOTP ? 'Enter OTP Code' : 'Welcome Back'}
                        </h2>
                        <p className="text-slate-400 text-sm mt-1.5">
                            {showOTP
                                ? `We sent a 6-digit verification code to ${email}`
                                : 'Enter your credentials to continue to your dashboard.'}
                        </p>
                    </div>

                    {error && (
                        <div className="bg-rose-500/15 text-rose-200 px-4 py-3 rounded-xl mb-6 text-sm font-medium border border-rose-400/35">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-5">
                        {!showOTP ? (
                            <>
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
                                    <div className="flex items-center justify-between mb-2">
                                        <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider">
                                            Password
                                        </label>
                                        <Link
                                            to="/forgot-password"
                                            className="text-xs font-semibold text-cyan-300 hover:text-violet-300 transition-colors"
                                        >
                                            Forgot password?
                                        </Link>
                                    </div>
                                    <div className="relative flex items-center group">
                                        <FaLock className="absolute left-4 text-slate-500 group-focus-within:text-violet-400 transition-colors" />
                                        <input
                                            type="password"
                                            required
                                            placeholder="Enter your password"
                                            className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-white/4 border border-white/12 text-white placeholder-slate-500 focus:outline-none focus:border-violet-400/70 focus:bg-white/8 transition-all duration-300"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                        />
                                    </div>
                                </div>
                            </>
                        ) : (
                            <div>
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
                            className="group w-full flex items-center justify-center gap-2.5 bg-white text-slate-950 hover:bg-linear-to-r hover:from-violet-400 hover:to-cyan-300 disabled:opacity-60 font-extrabold py-3.5 rounded-xl shadow-[0_10px_30px_rgba(255,255,255,0.18)] hover:shadow-[0_12px_35px_rgba(34,211,238,0.4)] transition-all duration-300 hover:-translate-y-0.5 cursor-pointer"
                        >
                            <span>
                                {loading ? 'Processing...' : showOTP ? 'Verify OTP & Log In' : 'Sign In'}
                            </span>
                            {!loading && (
                                <FaArrowRight className="text-xs group-hover:translate-x-1 transition-transform duration-300" />
                            )}
                        </button>
                    </form>

                    <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between text-sm">
                        <span className="text-slate-400">New to Eventhere?</span>
                        <Link
                            to="/register"
                            className="font-bold text-cyan-300 hover:text-violet-300 transition-colors"
                        >
                            Create an account &rarr;
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;