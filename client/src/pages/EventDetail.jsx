import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../utils/axios';
import { AuthContext } from '../context/AuthContext';
import {
    FaCalendarAlt,
    FaMapMarkerAlt,
    FaChair,
    FaMoneyBillWave,
    FaArrowLeft,
    FaShieldAlt,
    FaCheckCircle
} from 'react-icons/fa';

const EventDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useContext(AuthContext);
    const [event, setEvent] = useState(null);
    const [loading, setLoading] = useState(true);
    const [bookingLoading, setBookingLoading] = useState(false);
    const [otp, setOtp] = useState('');
    const [showOTP, setShowOTP] = useState(false);
    const [error, setError] = useState('');
    const [successMsg, setSuccessMsg] = useState('');

    useEffect(() => {
        const fetchEvent = async () => {
            try {
                const { data } = await api.get(`/events/${id}`);
                setEvent(data);
            } catch (err) {
                setError('Failed to load event details.');
            } finally {
                setLoading(false);
            }
        };
        fetchEvent();
    }, [id]);

    const handleBooking = async () => {
        if (!user) {
            navigate('/login');
            return;
        }
        setBookingLoading(true);
        setError('');
        setSuccessMsg('');

        try {
            if (!showOTP) {
                await api.post('/booking/send-otp');
                setShowOTP(true);
                setSuccessMsg('OTP sent to your email. Please verify to confirm booking.');
            } else {
                await api.post('/booking', { eventId: event._id, otp });
                setSuccessMsg('Booking requested! Awaiting admin confirmation.');
                setShowOTP(false);
                setEvent({ ...event, availableSeats: Math.max(0, event.availableSeats - 1) });
            }
        } catch (err) {
            setError(
                err.response?.data?.message ||
                err.response?.data?.error ||
                err.message ||
                'Booking failed'
            );
        } finally {
            setBookingLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="relative z-10 max-w-5xl mx-auto mt-8 space-y-6 animate-pulse">
                <div className="h-80 rounded-3xl bg-white/5 backdrop-blur-2xl border border-white/15"></div>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    <div className="lg:col-span-7 h-64 rounded-2xl bg-white/5 backdrop-blur-2xl border border-white/15"></div>
                    <div className="lg:col-span-5 h-80 rounded-2xl bg-white/5 backdrop-blur-2xl border border-white/15"></div>
                </div>
            </div>
        );
    }

    if (error && !event) {
        return (
            <div className="relative z-10 max-w-xl mx-auto mt-16 p-8 rounded-3xl bg-white/5 backdrop-blur-2xl border border-rose-400/30 text-center">
                <p className="text-xl font-semibold text-rose-300 mb-6">{error || 'Event not found'}</p>
                <Link
                    to="/"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-sm font-semibold border border-white/15 transition"
                >
                    <FaArrowLeft className="text-xs" /> Back to Events
                </Link>
            </div>
        );
    }

    const isSoldOut = event.availableSeats <= 0;
    const eventImage = event.imageUrl || event.image;
    const seatPercentage = event.totalSeats
        ? Math.min(100, Math.max(0, (event.availableSeats / event.totalSeats) * 100))
        : 0;

    return (
        <div className="relative flex flex-col min-h-screen pb-12">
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
                @keyframes shimmer {
                    100% { transform: translateX(100%); }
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
                .animate-reveal-up {
                    animation: revealUp 0.65s cubic-bezier(0.16, 1, 0.3, 1) both;
                }
                .shimmer-bar::after {
                    content: '';
                    position: absolute;
                    inset: 0;
                    transform: translateX(-100%);
                    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.55), transparent);
                    animation: shimmer 2.2s infinite;
                }
            `}</style>

            {/* Moving Live Background Behind Cards */}
            <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#06070e]">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-size-[48px_48px] animate-grid-scroll"></div>
                <div className="absolute top-12 left-10 w-125 h-125 rounded-full bg-linear-to-tr from-violet-600/35 via-fuchsia-500/25 to-transparent blur-[115px] animate-orbit-1"></div>
                <div className="absolute bottom-10 right-8 w-120 h-120 rounded-full bg-linear-to-bl from-cyan-400/30 via-blue-600/25 to-transparent blur-[115px] animate-orbit-2"></div>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_35%,rgba(4,5,10,0.78)_100%)]"></div>
            </div>

            {/* Foreground Content */}
            <div className="relative z-10 max-w-5xl w-full mx-auto mt-4 animate-reveal-up">
                {/* Back Link */}
                <div className="mb-6">
                    <Link
                        to="/"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/6 hover:bg-white/12 backdrop-blur-xl border border-white/15 text-sm font-semibold text-slate-200 hover:text-white transition-all duration-300"
                    >
                        <FaArrowLeft className="text-xs text-cyan-300" />
                        <span>Back to All Events</span>
                    </Link>
                </div>

                {/* Main Glassmorphic Container */}
                <div className="rounded-3xl overflow-hidden bg-white/5 backdrop-blur-2xl border border-white/15 shadow-[0_24px_80px_rgba(0,0,0,0.65)]">
                    {/* Banner Image Header */}
                    <div className="relative h-72 sm:h-96 bg-slate-900/70 overflow-hidden">
                        {eventImage ? (
                            <img
                                src={eventImage}
                                alt={event.title}
                                className="w-full h-full object-cover"
                            />
                        ) : (
                            <div className="w-full h-full bg-linear-to-br from-violet-950 via-[#0d1024] to-cyan-950 flex items-center justify-center text-white/25 text-5xl sm:text-7xl font-black uppercase tracking-widest">
                                {event.category}
                            </div>
                        )}
                        <div className="absolute inset-0 bg-linear-to-t from-[#080a14] via-[#080a14]/35 to-transparent"></div>

                        <div className="absolute bottom-5 left-6 sm:left-10 flex flex-wrap items-center gap-3">
                            <span className="px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-xl border border-white/25 text-xs font-bold uppercase tracking-widest text-cyan-200 shadow-lg">
                                {event.category}
                            </span>
                            <span className="px-4 py-1.5 rounded-full bg-black/55 backdrop-blur-xl border border-white/15 text-xs font-extrabold text-white">
                                {event.ticketPrice === 0 ? (
                                    <span className="text-emerald-400">FREE ENTRY</span>
                                ) : (
                                    <span>₹{event.ticketPrice} / ticket</span>
                                )}
                            </span>
                        </div>
                    </div>

                    {/* Content & Booking Split Grid */}
                    <div className="p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                        {/* Left: Event Info (7 cols) */}
                        <div className="lg:col-span-7 space-y-6">
                            <h1 className="text-3xl sm:text-5xl font-black text-white leading-tight tracking-tight">
                                {event.title}
                            </h1>

                            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
                                {event.description}
                            </p>

                            {/* Seat Availability Glass Bar */}
                            <div className="p-5 rounded-2xl bg-white/4 border border-white/10 space-y-2.5">
                                <div className="flex justify-between items-center text-xs font-bold uppercase tracking-wider">
                                    <span className="text-slate-300">Seat Availability</span>
                                    <span className="text-cyan-300">
                                        {event.availableSeats} / {event.totalSeats} seats left
                                    </span>
                                </div>
                                <div className="w-full bg-white/10 rounded-full h-2.5 overflow-hidden">
                                    <div
                                        className="relative overflow-hidden shimmer-bar bg-linear-to-r from-violet-500 via-fuchsia-500 to-cyan-400 h-2.5 rounded-full transition-all duration-700"
                                        style={{ width: `${seatPercentage}%` }}
                                    ></div>
                                </div>
                            </div>
                        </div>

                        {/* Right: Glassmorphic Booking Card (5 cols) */}
                        <div className="lg:col-span-5 bg-white/6 backdrop-blur-2xl p-6 sm:p-7 rounded-2xl border border-white/15 shadow-[0_12px_40px_rgba(0,0,0,0.45)]">
                            <div className="flex items-center justify-between mb-6">
                                <h3 className="text-xl font-extrabold text-white">Booking Details</h3>
                                <FaShieldAlt className="text-violet-400 text-lg" />
                            </div>

                            <div className="space-y-4 mb-7">
                                <div className="flex items-center gap-4">
                                    <div className="w-11 h-11 rounded-xl bg-violet-500/20 border border-violet-400/30 flex items-center justify-center text-violet-300 shrink-0">
                                        <FaMoneyBillWave />
                                    </div>
                                    <div>
                                        <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                                            Ticket Price
                                        </p>
                                        <p className="font-extrabold text-white text-lg">
                                            {event.ticketPrice === 0 ? (
                                                <span className="text-emerald-400">Free</span>
                                            ) : (
                                                `₹${event.ticketPrice}`
                                            )}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4">
                                    <div className="w-11 h-11 rounded-xl bg-cyan-500/20 border border-cyan-400/30 flex items-center justify-center text-cyan-300 shrink-0">
                                        <FaChair />
                                    </div>
                                    <div>
                                        <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                                            Availability
                                        </p>
                                        <p className="font-bold text-white">
                                            <span className={event.availableSeats < 10 ? 'text-amber-300' : 'text-cyan-200'}>
                                                {event.availableSeats}
                                            </span>{' '}
                                            / {event.totalSeats}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4">
                                    <div className="w-11 h-11 rounded-xl bg-fuchsia-500/20 border border-fuchsia-400/30 flex items-center justify-center text-fuchsia-300 shrink-0">
                                        <FaCalendarAlt />
                                    </div>
                                    <div>
                                        <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                                            Date
                                        </p>
                                        <p className="font-bold text-white">
                                            {new Date(event.date).toLocaleDateString()}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4">
                                    <div className="w-11 h-11 rounded-xl bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center text-emerald-300 shrink-0">
                                        <FaMapMarkerAlt />
                                    </div>
                                    <div>
                                        <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                                            Location
                                        </p>
                                        <p className="font-bold text-white">{event.location}</p>
                                    </div>
                                </div>
                            </div>

                            {showOTP && (
                                <div className="mb-5">
                                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                                        Enter OTP to Confirm
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        placeholder="• • • • • •"
                                        className="w-full px-4 py-3.5 rounded-xl bg-white/[0.07] border border-cyan-400/40 text-cyan-200 placeholder-slate-500 focus:outline-none focus:border-cyan-300 focus:bg-white/12 transition-all font-black tracking-[0.45em] text-center text-xl"
                                        value={otp}
                                        onChange={(e) => setOtp(e.target.value)}
                                        maxLength="6"
                                    />
                                </div>
                            )}

                            <button
                                onClick={handleBooking}
                                disabled={isSoldOut || bookingLoading || (showOTP && !otp)}
                                className={`w-full py-4 px-6 rounded-xl font-extrabold text-base transition-all duration-300 shadow-lg ${
                                    isSoldOut || (successMsg && !showOTP)
                                        ? 'bg-white/10 text-slate-400 border border-white/10 cursor-not-allowed'
                                        : 'bg-linear-to-r from-violet-600 to-cyan-500 hover:from-violet-500 hover:to-cyan-400 text-white border border-white/20 shadow-[0_0_25px_rgba(139,92,246,0.4)] hover:shadow-[0_0_32px_rgba(34,211,238,0.55)] hover:-translate-y-0.5 cursor-pointer'
                                }`}
                            >
                                {bookingLoading
                                    ? 'Processing...'
                                    : showOTP
                                    ? 'Verify OTP & Confirm'
                                    : successMsg && !showOTP
                                    ? 'Request Sent'
                                    : isSoldOut
                                    ? 'Sold Out'
                                    : 'Confirm Registration'}
                            </button>

                            {error && (
                                <p className="text-rose-200 mt-4 text-center text-sm font-medium bg-rose-500/15 border border-rose-400/35 p-3 rounded-xl">
                                    {error}
                                </p>
                            )}

                            {successMsg && (
                                <p className="text-emerald-200 mt-4 flex items-center justify-center gap-2 text-center text-sm font-medium bg-emerald-500/15 border border-emerald-400/35 p-3 rounded-xl">
                                    <FaCheckCircle className="text-emerald-400 shrink-0" />
                                    <span>{successMsg}</span>
                                </p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EventDetail;