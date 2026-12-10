import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../utils/axios';
import { Link, useNavigate } from 'react-router-dom';
import {
    FaTicketAlt,
    FaTimesCircle,
    FaCalendarAlt,
    FaMoneyBillWave,
    FaClock,
    FaCompass,
    FaArrowRight,
    FaExclamationTriangle
} from 'react-icons/fa';

const formatDate = (value) => {
    if (!value) return 'N/A';
    const parsed = new Date(value);
    return Number.isNaN(parsed.getTime()) ? 'N/A' : parsed.toLocaleDateString();
};

const UserDashboard = () => {
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [bookingToCancel, setBookingToCancel] = useState(null);
    const [cancelling, setCancelling] = useState(false);

    useEffect(() => {
        if (!user) {
            navigate('/login');
            return;
        }
        fetchBookings();
    }, [user, navigate]);

    const fetchBookings = async () => {
        try {
            const { data } = await api.get('/booking/my');
            setBookings(Array.isArray(data) ? data : []);
        } catch (error) {
            console.error('Error fetching bookings', error);
        } finally {
            setLoading(false);
        }
    };

    const confirmCancelBooking = async () => {
        if (!bookingToCancel) return;
        setCancelling(true);
        try {
            await api.delete(`/booking/${bookingToCancel}`);
            setBookingToCancel(null);
            await fetchBookings();
        } catch (error) {
            alert(error.response?.data?.message || 'Error cancelling booking');
        } finally {
            setCancelling(false);
        }
    };

    if (loading) {
        return (
            <div className="relative z-10 max-w-6xl mx-auto space-y-6 animate-pulse">
                <div className="h-36 rounded-3xl bg-white/5 sm:backdrop-blur-2xl border border-white/15"></div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[1, 2, 3].map((n) => (
                        <div
                            key={n}
                            className="h-64 rounded-2xl bg-white/5 sm:backdrop-blur-2xl border border-white/15"
                        ></div>
                    ))}
                </div>
            </div>
        );
    }

    return (
        <div className="relative flex flex-col min-h-screen pb-12 overflow-x-clip bg-[#06070e]">
            <style>{`
                @keyframes orbitOne {
                    0% { transform: translate3d(0vw, 0vh, 0) scale(1) rotate(0deg); }
                    33% { transform: translate3d(24vw, 16vh, 0) scale(1.15) rotate(120deg); }
                    66% { transform: translate3d(-12vw, 28vh, 0) scale(0.92) rotate(240deg); }
                    100% { transform: translate3d(0vw, 0vh, 0) scale(1) rotate(360deg); }
                }
                @keyframes orbitTwo {
                    0% { transform: translate3d(0vw, 0vh, 0) scale(1.05) rotate(0deg); }
                    33% { transform: translate3d(-24vw, 18vh, 0) scale(0.9) rotate(-120deg); }
                    66% { transform: translate3d(14vw, -18vh, 0) scale(1.18) rotate(-240deg); }
                    100% { transform: translate3d(0vw, 0vh, 0) scale(1.05) rotate(-360deg); }
                }
                @keyframes gridScroll {
                    0% { background-position: 0px 0px; }
                    100% { background-position: 48px 48px; }
                }
                @keyframes revealUp {
                    from { opacity: 0; transform: translate3d(0, 22px, 0); }
                    to { opacity: 1; transform: translate3d(0, 0, 0); }
                }
                @keyframes borderFlow {
                    0%, 100% { background-position: 0% 50%; }
                    50% { background-position: 100% 50%; }
                }
                .animate-orbit-1 {
                    animation: orbitOne 22s ease-in-out infinite;
                    will-change: transform;
                }
                .animate-orbit-2 {
                    animation: orbitTwo 26s ease-in-out infinite;
                    will-change: transform;
                }
                .animate-grid-scroll {
                    animation: gridScroll 14s linear infinite;
                }
                .animate-reveal-up {
                    animation: revealUp 0.65s cubic-bezier(0.16, 1, 0.3, 1) both;
                }
                .dash-glow-border {
                    background: linear-gradient(120deg, rgba(139,92,246,0.45), rgba(34,211,238,0.35), rgba(236,72,153,0.35), rgba(139,92,246,0.45));
                    background-size: 200% 200%;
                    animation: borderFlow 8s ease infinite;
                }
                @media (max-width: 767px) {
                    .animate-grid-scroll,
                    .dash-glow-border {
                        animation: none !important;
                    }
                }
            `}</style>

            {/* Moving Live Background Behind Cards */}
            <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#06070e]">
                <div className="hidden sm:block absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-size-[48px_48px] animate-grid-scroll"></div>
                <div className="hidden sm:block absolute top-12 left-10 w-125 h-125 rounded-full bg-linear-to-tr from-violet-600/35 via-fuchsia-500/25 to-transparent blur-[115px] animate-orbit-1"></div>
                <div className="hidden sm:block absolute bottom-10 right-8 w-120 h-120 rounded-full bg-linear-to-bl from-cyan-400/30 via-blue-600/25 to-transparent blur-[115px] animate-orbit-2"></div>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_35%,rgba(4,5,10,0.78)_100%)]"></div>
            </div>

            {/* Foreground Content */}
            <div className="relative z-10 max-w-6xl w-full mx-auto mt-2 animate-reveal-up">
                {/* Profile Glass Card */}
                <div className="p-px rounded-3xl dash-glow-border shadow-[0_20px_65px_rgba(0,0,0,0.65)] mb-10">
                    <div className="bg-[#090b16]/90 sm:bg-[#090b16]/80 sm:backdrop-blur-2xl rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
                        <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-5">
                            <div className="w-20 h-20 rounded-2xl bg-linear-to-br from-violet-600/35 to-cyan-500/25 border border-white/20 text-white flex items-center justify-center text-3xl font-black uppercase tracking-widest shrink-0 shadow-[0_0_25px_rgba(139,92,246,0.35)]">
                                {user?.name?.charAt(0)}
                            </div>

                            <div className="flex flex-col items-center sm:items-start">
                                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-[11px] font-bold uppercase tracking-widest text-emerald-300 mb-2">
                                    <span className="w-2 h-2 rounded-full bg-emerald-400 sm:animate-pulse"></span>
                                    User Dashboard
                                </span>
                                <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
                                    Welcome,{' '}
                                    <span className="text-transparent bg-clip-text bg-linear-to-r from-violet-300 via-fuchsia-300 to-cyan-300">
                                        {user?.name}!
                                    </span>
                                </h1>
                            </div>
                        </div>

                        <div className="px-4 py-2 rounded-2xl bg-white/5 border border-white/15 text-center shrink-0">
                            <div className="text-2xl font-black text-white">{bookings.length}</div>
                            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                                Total Requests
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bookings Section Header */}
                <div className="flex items-center justify-between mb-6 px-1 border-b border-white/15 pb-4">
                    <div className="flex items-center gap-3">
                        <span className="w-1.5 h-7 rounded-full bg-linear-to-b from-violet-400 to-cyan-400"></span>
                        <h2 className="text-xl sm:text-2xl font-extrabold text-white flex items-center gap-2.5">
                            <FaTicketAlt className="text-cyan-300" />
                            <span>My Bookings requests</span>
                        </h2>
                    </div>

                    <Link
                        to="/"
                        className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-cyan-300 hover:text-violet-300 transition-colors"
                    >
                        <span>Explore Events</span>
                        <FaArrowRight className="text-xs" />
                    </Link>
                </div>

                {bookings.length === 0 ? (
                    <div className="bg-[#0b0e1c]/90 sm:bg-white/5 sm:backdrop-blur-2xl rounded-3xl p-12 text-center border border-white/15 shadow-[0_14px_45px_rgba(0,0,0,0.45)]">
                        <div className="w-20 h-20 bg-white/6 border border-white/15 rounded-2xl flex items-center justify-center mx-auto mb-5">
                            <FaTicketAlt className="text-violet-300 text-3xl" />
                        </div>
                        <p className="text-xl text-slate-200 mb-6 font-semibold">
                            You haven&apos;t booked any events yet.
                        </p>
                        <Link
                            to="/"
                            className="inline-flex items-center gap-2.5 bg-linear-to-r from-violet-600 to-cyan-500 hover:from-violet-500 hover:to-cyan-400 text-white font-bold py-3.5 px-8 rounded-xl border border-white/20 shadow-[0_0_25px_rgba(139,92,246,0.4)] hover:shadow-[0_0_32px_rgba(34,211,238,0.55)] transition-all duration-300 hover:-translate-y-0.5"
                        >
                            <FaCompass className="text-sm" />
                            <span>Browse Events</span>
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {bookings.map((booking, index) => (
                            <div
                                key={booking._id}
                                style={{ animationDelay: `${Math.min(index * 75, 450)}ms` }}
                                className="animate-reveal-up group bg-[#0b0e1c]/90 sm:bg-white/5 hover:bg-[#111529] sm:hover:bg-white/9 sm:backdrop-blur-2xl rounded-2xl overflow-hidden shadow-[0_10px_40px_rgba(0,0,0,0.45)] hover:shadow-[0_20px_50px_rgba(139,92,246,0.25)] border border-white/15 hover:border-violet-400/50 sm:hover:-translate-y-1.5 transition-all duration-300 flex flex-col"
                            >
                                <div className="p-6 border-b border-white/10 grow">
                                    {booking.eventId ? (
                                        <>
                                            <div className="flex justify-between items-start gap-3 mb-4">
                                                <h3 className="text-lg font-bold text-white leading-snug group-hover:text-cyan-200 transition-colors">
                                                    {booking.eventId.title}
                                                </h3>
                                                <div className="flex flex-col gap-1.5 items-end shrink-0">
                                                    <span
                                                        className={`px-2.5 py-1 text-[10px] font-black rounded-full uppercase tracking-wider border ${
                                                            booking.status === 'confirmed'
                                                                ? 'bg-emerald-500/20 text-emerald-300 border-emerald-400/35'
                                                                : booking.status === 'cancelled'
                                                                ? 'bg-rose-500/20 text-rose-300 border-rose-400/35'
                                                                : 'bg-amber-500/20 text-amber-300 border-amber-400/35'
                                                        }`}
                                                    >
                                                        {booking.status}
                                                    </span>
                                                    {booking.status !== 'cancelled' && (
                                                        <span
                                                            className={`px-2.5 py-1 text-[10px] font-black rounded-full uppercase tracking-wider border ${
                                                                booking.paymentStatus === 'paid'
                                                                    ? 'bg-cyan-500/20 text-cyan-300 border-cyan-400/35'
                                                                    : 'bg-white/10 text-slate-300 border-white/15'
                                                            }`}
                                                        >
                                                            {booking.paymentStatus?.replace('_', ' ')}
                                                        </span>
                                                    )}
                                                </div>
                                            </div>

                                            <div className="text-sm text-slate-300 space-y-2.5">
                                                <div className="flex items-center gap-2.5">
                                                    <FaCalendarAlt className="text-violet-400 text-xs shrink-0" />
                                                    <span>
                                                        <strong className="text-slate-200">Date:</strong>{' '}
                                                        {formatDate(booking.eventId.date)}
                                                    </span>
                                                </div>
                                                <div className="flex items-center gap-2.5">
                                                    <FaMoneyBillWave className="text-emerald-400 text-xs shrink-0" />
                                                    <span>
                                                        <strong className="text-slate-200">Amount:</strong>{' '}
                                                        {booking.amount === 0 ? 'Free' : `₹${booking.amount}`}
                                                    </span>
                                                </div>
                                                <div className="flex items-center gap-2.5">
                                                    <FaClock className="text-cyan-400 text-xs shrink-0" />
                                                    <span>
                                                        <strong className="text-slate-200">Requested:</strong>{' '}
                                                        {formatDate(booking.bookedAt || booking.createdAt)}
                                                    </span>
                                                </div>
                                            </div>
                                        </>
                                    ) : (
                                        <p className="text-rose-300 italic text-sm">
                                            Event details unavailable (might have been deleted)
                                        </p>
                                    )}
                                </div>

                                <div className="px-6 py-4 bg-white/3 flex justify-between items-center shrink-0">
                                    {booking.eventId && booking.status !== 'cancelled' ? (
                                        <>
                                            <Link
                                                to={`/events/${booking.eventId._id}`}
                                                className="text-cyan-300 hover:text-white font-semibold text-sm transition-colors"
                                            >
                                                View Event &rarr;
                                            </Link>
                                            <button
                                                type="button"
                                                onClick={() => setBookingToCancel(booking._id)}
                                                className="text-rose-300 hover:text-rose-200 bg-rose-500/10 hover:bg-rose-500/20 border border-rose-400/25 px-3 py-1.5 rounded-lg font-semibold text-xs transition-all flex items-center gap-1.5 cursor-pointer"
                                            >
                                                <FaTimesCircle /> Cancel
                                            </button>
                                        </>
                                    ) : (
                                        <div className="w-full text-center text-xs font-medium text-slate-400 italic">
                                            Booking Cancelled
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Dark Glassmorphic Cancel Confirmation Modal */}
            {bookingToCancel && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 sm:backdrop-blur-sm">
                    <div className="w-full max-w-md rounded-3xl bg-[#0b0e1d] border border-white/15 shadow-[0_24px_70px_rgba(0,0,0,0.85)] p-6 sm:p-7 text-center animate-reveal-up">
                        <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-rose-500/15 border border-rose-400/30 text-rose-300 flex items-center justify-center text-2xl">
                            <FaExclamationTriangle />
                        </div>
                        <h3 className="text-xl font-extrabold text-white mb-2">
                            Cancel Booking Request?
                        </h3>
                        <p className="text-sm text-slate-300 mb-6 leading-relaxed">
                            Are you sure you want to cancel this booking request? This action cannot be undone.
                        </p>
                        <div className="grid grid-cols-2 gap-3">
                            <button
                                type="button"
                                disabled={cancelling}
                                onClick={() => setBookingToCancel(null)}
                                className="py-2.5 px-4 rounded-xl text-sm font-semibold text-slate-200 bg-white/8 hover:bg-white/14 border border-white/15 transition cursor-pointer disabled:opacity-50"
                            >
                                Keep Booking
                            </button>
                            <button
                                type="button"
                                disabled={cancelling}
                                onClick={confirmCancelBooking}
                                className="py-2.5 px-4 rounded-xl text-sm font-bold text-white bg-linear-to-r from-rose-600 to-pink-500 hover:from-rose-500 hover:to-pink-400 border border-rose-300/25 shadow-lg transition cursor-pointer disabled:opacity-50"
                            >
                                {cancelling ? 'Cancelling...' : 'Yes, Cancel'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default UserDashboard;