import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../utils/axios';
import {
    FaEnvelope,
    FaLock,
    FaKey,
    FaArrowLeft,
    FaCheckCircle,
    FaShieldAlt
} from 'react-icons/fa';

const ForgotPassword = () => {
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    const [email, setEmail] = useState('');
    const [otp, setOtp] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [successMsg, setSuccessMsg] = useState('');

    const handleSendOTP = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setSuccessMsg('');

        try {
            const { data } = await api.post('/auth/forgot-password', { email });
            setSuccessMsg(data.message || 'OTP sent to your email.');
            setStep(2);
        } catch (err) {
            setError(err.response?.data?.error || err.response?.data?.message || 'Failed to send OTP');
        } finally {
            setLoading(false);
        }
    };

    const handleResetPassword = async (e) => {
        e.preventDefault();
        setError('');
        setSuccessMsg('');

        if (newPassword !== confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        setLoading(true);
        try {
            const { data } = await api.post('/auth/reset-password', {
                email,
                otp,
                newPassword
            });
            setSuccessMsg(data.message || 'Password reset successful!');
            setTimeout(() => navigate('/login'), 1800);
        } catch (err) {
            setError(err.response?.data?.error || err.response?.data?.message || 'Failed to reset password');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="relative flex items-center justify-center min-h-[82vh] px-4 py-10">
            <style>{`
                @keyframes orbitOne {
                    0% { transform: translate(0vw, 0vh) scale(1) rotate(0deg); }
                    33% { transform: translate(24vw, 16vh) scale(1.15) rotate(120deg); }
                    66% { transform: translate(-12vw, 28vh) scale(0.92) rotate(240deg); }
                    100% { transform: translate(0vw, 0vh) scale(1) rotate(360deg); }
                }
                @keyframes orbitTwo {
                    0% { transform: translate(0vw, 0vh) scale(1.05) rotate(0deg); }
                    33% { transform: translate(-24vw, 18vh) scale(0.9) rotate(-120deg); }
                    66% { transform: translate(14vw, -18vh) scale(1.18) rotate(-240deg); }
                    100% { transform: translate(0vw, 0vh) scale(1.05) rotate(-360deg); }
                }
                @keyframes gridScroll {
                    0% { background-position: 0px 0px; }
                    100% { background-position: 48px 48px; }
                }
                @keyframes revealUp {
                    from { opacity: 0; transform: translateY(22px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-orbit-1 { animation: orbitOne 22s ease-in-out infinite; }
                .animate-orbit-2 { animation: orbitTwo 26s ease-in-out infinite; }
                .animate-grid-scroll { animation: gridScroll 14s linear infinite; }
                .animate-reveal-up { animation: revealUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) both; }
            `}</style>

            <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#06070e]">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-size-[48px_48px] animate-grid-scroll"></div>
                <div className="absolute top-12 left-10 w-125 h-125 rounded-full bg-linear-to-tr from-violet-600/35 via-fuchsia-500/25 to-transparent blur-[115px] animate-orbit-1"></div>
                <div className="absolute bottom-10 right-8 w-120 h-120 rounded-full bg-linear-to-bl from-cyan-400/30 via-blue-600/25 to-transparent blur-[115px] animate-orbit-2"></div>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_35%,rgba(4,5,10,0.78)_100%)]"></div>
            </div>

            <div className="relative z-10 w-full max-w-md bg-white/5 backdrop-blur-2xl rounded-3xl border border-white/15 p-8 sm:p-10 shadow-[0_24px_80px_rgba(0,0,0,0.65)] animate-reveal-up">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-violet-500/15 border border-violet-400/30 text-[11px] font-bold uppercase tracking-widest text-cyan-300 mb-4">
                    <FaShieldAlt className="text-xs text-violet-300" />
                    <span>Step {step} of 2 • Account Recovery</span>
                </div>

                <h1 className="text-3xl font-black text-white tracking-tight mb-2">
                    {step === 1 ? 'Forgot Password?' : 'Reset Password'}
                </h1>
                <p className="text-slate-300/80 text-sm mb-6">
                    {step === 1
                        ? 'Enter your registered email and we will send you a 6-digit recovery OTP.'
                        : `Enter the OTP sent to ${email} and choose a new password.`}
                </p>

                {error && (
                    <div className="mb-5 p-3.5 rounded-xl bg-rose-500/15 border border-rose-400/35 text-rose-200 text-sm font-medium text-center">
                        {error}
                    </div>
                )}

                {successMsg && (
                    <div className="mb-5 p-3.5 rounded-xl bg-emerald-500/15 border border-emerald-400/35 text-emerald-200 text-sm font-medium flex items-center justify-center gap-2">
                        <FaCheckCircle className="text-emerald-400 shrink-0" />
                        <span>{successMsg}</span>
                    </div>
                )}

                {step === 1 ? (
                    <form onSubmit={handleSendOTP} className="space-y-5">
                        <div>
                            <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                                Email Address
                            </label>
                            <div className="relative">
                                <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm" />
                                <input
                                    type="email"
                                    required
                                    placeholder="you@example.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-white/6 border border-white/15 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400/70 focus:bg-white/10 transition"
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-3.5 px-6 rounded-xl bg-linear-to-r from-violet-600 to-cyan-500 hover:from-violet-500 hover:to-cyan-400 text-white font-extrabold border border-white/20 shadow-[0_0_25px_rgba(139,92,246,0.4)] hover:shadow-[0_0_32px_rgba(34,211,238,0.55)] transition-all duration-300 cursor-pointer disabled:opacity-50"
                        >
                            {loading ? 'Sending OTP...' : 'Send Reset OTP →'}
                        </button>
                    </form>
                ) : (
                    <form onSubmit={handleResetPassword} className="space-y-4">
                        <div>
                            <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                                6-Digit OTP
                            </label>
                            <div className="relative">
                                <FaKey className="absolute left-4 top-1/2 -translate-y-1/2 text-cyan-400 text-sm" />
                                <input
                                    type="text"
                                    required
                                    maxLength="6"
                                    placeholder="• • • • • •"
                                    value={otp}
                                    onChange={(e) => setOtp(e.target.value)}
                                    className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-white/[0.07] border border-cyan-400/40 text-cyan-200 placeholder-slate-500 focus:outline-none focus:border-cyan-300 transition font-black tracking-[0.4em] text-center text-lg"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                                New Password
                            </label>
                            <div className="relative">
                                <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm" />
                                <input
                                    type="password"
                                    required
                                    minLength="6"
                                    placeholder="Minimum 6 characters"
                                    value={newPassword}
                                    onChange={(e) => setNewPassword(e.target.value)}
                                    className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-white/6 border border-white/15 text-white placeholder-slate-500 focus:outline-none focus:border-violet-400/70 transition"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                                Confirm New Password
                            </label>
                            <div className="relative">
                                <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm" />
                                <input
                                    type="password"
                                    required
                                    minLength="6"
                                    placeholder="Re-enter new password"
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-white/6 border border-white/15 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400/70 transition"
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-3.5 px-6 rounded-xl bg-linear-to-r from-violet-600 to-cyan-500 hover:from-violet-500 hover:to-cyan-400 text-white font-extrabold border border-white/20 shadow-[0_0_25px_rgba(139,92,246,0.4)] transition-all duration-300 cursor-pointer disabled:opacity-50"
                        >
                            {loading ? 'Updating Password...' : 'Update Password →'}
                        </button>

                        <button
                            type="button"
                            onClick={() => {
                                setStep(1);
                                setOtp('');
                                setError('');
                                setSuccessMsg('');
                            }}
                            className="w-full text-xs font-semibold text-slate-400 hover:text-cyan-300 transition pt-1 cursor-pointer"
                        >
                            Use a different email or resend OTP
                        </button>
                    </form>
                )}

                <div className="mt-7 pt-5 border-t border-white/10 text-center">
                    <Link
                        to="/login"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-slate-300 hover:text-cyan-300 transition"
                    >
                        <FaArrowLeft className="text-xs" />
                        <span>Back to Sign In</span>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default ForgotPassword;