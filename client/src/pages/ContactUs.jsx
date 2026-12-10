import React, { useState } from 'react';
import api from '../utils/axios';
import {
    FaEnvelope,
    FaUser,
    FaTag,
    FaPaperPlane,
    FaMapMarkerAlt,
    FaPhoneAlt,
    FaClock,
    FaCheckCircle,
    FaHeadset
} from 'react-icons/fa';

const ContactUs = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setSuccess('');

        try {
            const { data } = await api.post('/contact', formData);
            setSuccess(data.message || 'Your message has been sent!');
            setFormData({ name: '', email: '', subject: '', message: '' });
        } catch (err) {
            setError(err.response?.data?.error || 'Something went wrong. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="relative min-h-[calc(100vh-7rem)] flex items-center justify-center px-4 py-12">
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
                    from { opacity: 0; transform: translateY(20px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-orbit-1 { animation: orbitOne 22s ease-in-out infinite; }
                .animate-orbit-2 { animation: orbitTwo 26s ease-in-out infinite; }
                .animate-grid-scroll { animation: gridScroll 14s linear infinite; }
                .animate-reveal-up { animation: revealUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) both; }
            `}</style>

            {/* Ambient Moving Aurora Background */}
            <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#06070e]">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:48px_48px] animate-grid-scroll"></div>
                <div className="absolute top-12 left-10 w-[500px] h-[500px] rounded-full bg-linear-to-tr from-violet-600/35 via-fuchsia-500/25 to-transparent blur-[115px] animate-orbit-1"></div>
                <div className="absolute bottom-10 right-8 w-[480px] h-[480px] rounded-full bg-linear-to-bl from-cyan-400/30 via-blue-600/25 to-transparent blur-[115px] animate-orbit-2"></div>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_35%,rgba(4,5,10,0.78)_100%)]"></div>
            </div>

            {/* Split-Screen Glass Container */}
            <div className="relative z-10 w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 rounded-3xl overflow-hidden bg-white/[0.04] backdrop-blur-2xl border border-white/15 shadow-[0_30px_90px_rgba(0,0,0,0.8)] animate-reveal-up">
                {/* Left Info Panel (5 cols) */}
                <div className="lg:col-span-5 relative p-8 sm:p-10 flex flex-col justify-between bg-linear-to-br from-indigo-950/80 via-[#0d1024]/90 to-cyan-950/50 border-b lg:border-b-0 lg:border-r border-white/10 overflow-hidden">
                    <div className="absolute -top-16 -left-16 w-56 h-56 rounded-full bg-cyan-400/20 blur-3xl"></div>
                    <div className="absolute -bottom-16 -right-16 w-56 h-56 rounded-full bg-violet-500/25 blur-3xl"></div>

                    <div className="relative z-10">
                        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-bold tracking-wider uppercase text-cyan-200 mb-6">
                            <FaHeadset className="text-violet-400" />
                            <span>Eventhere Support</span>
                        </div>

                        <h1 className="text-3xl sm:text-4xl font-black text-white leading-tight mb-3">
                            Get in Touch With Us.
                        </h1>
                        <p className="text-slate-300/80 text-sm leading-relaxed mb-8">
                            Have a question about an upcoming event, ticket verification, or hosting on Eventhere? Send us a message and our team will respond shortly.
                        </p>

                        <div className="space-y-4">
                            <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-white/[0.06] border border-white/10">
                                <div className="w-10 h-10 rounded-xl bg-cyan-500/15 border border-cyan-400/30 text-cyan-300 flex items-center justify-center shrink-0">
                                    <FaEnvelope />
                                </div>
                                <div>
                                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Email</p>
                                    <p className="text-sm font-semibold text-white">Mukeshsharmajee20031117@gmail.com</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-white/[0.06] border border-white/10">
                                <div className="w-10 h-10 rounded-xl bg-violet-500/15 border border-violet-400/30 text-violet-300 flex items-center justify-center shrink-0">
                                    <FaPhoneAlt />
                                </div>
                                <div>
                                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Phone</p>
                                    <p className="text-sm font-semibold text-white">+91 97175 29325</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-white/[0.06] border border-white/10">
                                <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 flex items-center justify-center shrink-0">
                                    <FaMapMarkerAlt />
                                </div>
                                <div>
                                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Location</p>
                                    <p className="text-sm font-semibold text-white">Gurugram, Haryana, India</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="relative z-10 mt-8 pt-5 border-t border-white/10 flex items-center gap-2 text-xs text-slate-400">
                        <FaClock className="text-cyan-400" />
                        <span>Mon – Sat &bull; 9:00 AM – 7:00 PM IST</span>
                    </div>
                </div>

                {/* Right Contact Form Panel (7 cols) */}
                <div className="lg:col-span-7 p-8 sm:p-12 bg-[#080a13]/75 flex flex-col justify-center">
                    <div className="mb-6">
                        <span className="text-xs font-bold uppercase tracking-widest text-violet-400">
                            Direct Message
                        </span>
                        <h2 className="text-2xl sm:text-3xl font-black text-white mt-1">
                            Send Us a Note
                        </h2>
                    </div>

                    {error && (
                        <div className="mb-5 p-3.5 rounded-xl bg-rose-500/15 border border-rose-400/35 text-rose-200 text-sm font-medium">
                            {error}
                        </div>
                    )}

                    {success && (
                        <div className="mb-5 p-3.5 rounded-xl bg-emerald-500/15 border border-emerald-400/35 text-emerald-200 text-sm font-medium flex items-center gap-2">
                            <FaCheckCircle className="text-emerald-400 shrink-0" />
                            <span>{success}</span>
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                                    Your Name
                                </label>
                                <div className="relative flex items-center">
                                    <FaUser className="absolute left-4 text-slate-500 text-sm" />
                                    <input
                                        type="text"
                                        required
                                        placeholder="Mukesh Sharma"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-white/[0.05] border border-white/15 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400/70 focus:bg-white/[0.09] transition"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                                    Email Address
                                </label>
                                <div className="relative flex items-center">
                                    <FaEnvelope className="absolute left-4 text-slate-500 text-sm" />
                                    <input
                                        type="email"
                                        required
                                        placeholder="you@example.com"
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-white/[0.05] border border-white/15 text-white placeholder-slate-500 focus:outline-none focus:border-violet-400/70 focus:bg-white/[0.09] transition"
                                    />
                                </div>
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                                Subject
                            </label>
                            <div className="relative flex items-center">
                                <FaTag className="absolute left-4 text-slate-500 text-sm" />
                                <input
                                    type="text"
                                    required
                                    placeholder="Booking inquiry, event partnership, or support"
                                    value={formData.subject}
                                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                                    className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-white/[0.05] border border-white/15 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400/70 focus:bg-white/[0.09] transition"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                                Message
                            </label>
                            <textarea
                                required
                                rows="4"
                                placeholder="Write your message here..."
                                value={formData.message}
                                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                className="w-full p-4 rounded-xl bg-white/[0.05] border border-white/15 text-white placeholder-slate-500 focus:outline-none focus:border-violet-400/70 focus:bg-white/[0.09] transition resize-none"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full inline-flex items-center justify-center gap-2.5 py-3.5 px-6 rounded-xl bg-linear-to-r from-violet-600 to-cyan-500 hover:from-violet-500 hover:to-cyan-400 text-white font-extrabold border border-white/20 shadow-[0_0_25px_rgba(139,92,246,0.4)] hover:shadow-[0_0_32px_rgba(34,211,238,0.55)] transition-all duration-300 cursor-pointer disabled:opacity-50"
                        >
                            <FaPaperPlane className="text-xs" />
                            <span>{loading ? 'Sending Message...' : 'Send Message'}</span>
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default ContactUs;