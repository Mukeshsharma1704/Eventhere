import React from 'react';
import { Link } from 'react-router-dom';
import { FaCheckCircle, FaTicketAlt, FaCompass } from 'react-icons/fa';

const PaymentSuccess = () => {
    return (
        <div className="relative min-h-[calc(100vh-7rem)] flex flex-col items-center justify-center px-4 py-12">
            <style>{`
                @keyframes orbitOne {
                    0% { transform: translate(0vw, 0vh) scale(1) rotate(0deg); }
                    33% { transform: translate(22vw, 14vh) scale(1.15) rotate(120deg); }
                    66% { transform: translate(-10vw, 24vh) scale(0.92) rotate(240deg); }
                    100% { transform: translate(0vw, 0vh) scale(1) rotate(360deg); }
                }
                @keyframes orbitTwo {
                    0% { transform: translate(0vw, 0vh) scale(1.05) rotate(0deg); }
                    33% { transform: translate(-22vw, 18vh) scale(0.9) rotate(-120deg); }
                    66% { transform: translate(12vw, -16vh) scale(1.18) rotate(-240deg); }
                    100% { transform: translate(0vw, 0vh) scale(1.05) rotate(-360deg); }
                }
                @keyframes gridScroll {
                    0% { background-position: 0px 0px; }
                    100% { background-position: 48px 48px; }
                }
                @keyframes cardPop {
                    from { opacity: 0; transform: translateY(24px) scale(0.97); }
                    to { opacity: 1; transform: translateY(0) scale(1); }
                }
                @keyframes successPulse {
                    0%, 100% { transform: scale(1); box-shadow: 0 0 28px rgba(16, 185, 129, 0.35); }
                    50% { transform: scale(1.06); box-shadow: 0 0 45px rgba(16, 185, 129, 0.65); }
                }
                @keyframes borderFlow {
                    0%, 100% { background-position: 0% 50%; }
                    50% { background-position: 100% 50%; }
                }
                .animate-orbit-1 {
                    animation: orbitOne 22s ease-in-out infinite;
                }
                .animate-orbit-2 {
                    animation: orbitTwo 26s ease-in-out infinite;
                }
                .animate-grid-scroll {
                    animation: gridScroll 14s linear infinite;
                }
                .animate-card-pop {
                    animation: cardPop 0.65s cubic-bezier(0.16, 1, 0.3, 1) both;
                }
                .animate-success-pulse {
                    animation: successPulse 3s ease-in-out infinite;
                }
                .success-glow-border {
                    background: linear-gradient(120deg, rgba(16,185,129,0.65), rgba(34,211,238,0.45), rgba(139,92,246,0.45), rgba(16,185,129,0.65));
                    background-size: 200% 200%;
                    animation: borderFlow 7s ease infinite;
                }
            `}</style>

            {/* Moving Live Background Behind Card */}
            <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#06070e]">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-size-[48px_48px] animate-grid-scroll"></div>
                <div className="absolute top-12 left-12 w-120 h-120 rounded-full bg-linear-to-tr from-emerald-500/30 via-cyan-500/20 to-transparent blur-[115px] animate-orbit-1"></div>
                <div className="absolute bottom-10 right-10 w-115 h-115 rounded-full bg-linear-to-bl from-violet-600/30 via-teal-400/20 to-transparent blur-[115px] animate-orbit-2"></div>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_35%,rgba(4,5,10,0.8)_100%)]"></div>
            </div>

            {/* Glassmorphic Status Card */}
            <div className="relative z-10 w-full max-w-md animate-card-pop">
                <div className="p-px rounded-3xl success-glow-border shadow-[0_24px_75px_rgba(16,185,129,0.22)]">
                    <div className="relative overflow-hidden bg-[#090b16]/85 backdrop-blur-2xl p-8 sm:p-10 rounded-3xl text-center">
                        {/* Top Emerald-to-Cyan Accent Bar */}
                        <div className="absolute top-0 inset-x-0 h-1.5 bg-linear-to-r from-emerald-400 via-teal-400 to-cyan-400"></div>

                        {/* Status Badge */}
                        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-[11px] font-bold uppercase tracking-widest text-emerald-300 mb-6">
                            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                            <span className="w-2 h-2 rounded-full bg-emerald-400 -ml-3.5"></span>
                            <span>Payment Verified</span>
                        </div>

                        {/* Glowing Icon Container */}
                        <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-emerald-500/15 border border-emerald-400/35 flex items-center justify-center animate-success-pulse">
                            <FaCheckCircle className="text-emerald-400 text-5xl drop-shadow-[0_0_15px_rgba(16,185,129,0.65)]" />
                        </div>

                        <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight mb-3">
                            Booking Confirmed!
                        </h1>

                        <p className="text-slate-300/85 mb-8 text-base leading-relaxed">
                            Your ticket has been booked successfully. A confirmation email has been sent to your registered email address.
                        </p>

                        <div className="space-y-3.5">
                            <Link
                                to="/dashboard"
                                className="group flex items-center justify-center gap-2.5 w-full bg-linear-to-r from-emerald-500 via-teal-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-slate-950 font-extrabold py-3.5 px-6 rounded-xl border border-white/25 shadow-[0_0_25px_rgba(16,185,129,0.4)] hover:shadow-[0_0_32px_rgba(34,211,238,0.6)] transition-all duration-300 hover:-translate-y-0.5"
                            >
                                <FaTicketAlt className="text-sm group-hover:-rotate-12 transition-transform duration-300" />
                                <span>View My Tickets</span>
                            </Link>

                            <Link
                                to="/"
                                className="flex items-center justify-center gap-2 w-full bg-white/6 hover:bg-white/12 text-slate-200 hover:text-white font-semibold py-3.5 px-6 rounded-xl border border-white/15 hover:border-white/25 backdrop-blur-xl transition-all duration-300"
                            >
                                <FaCompass className="text-xs text-cyan-300" />
                                <span>Discover More Events</span>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PaymentSuccess;