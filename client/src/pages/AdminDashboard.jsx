import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../utils/axios';
import { useNavigate } from 'react-router-dom';
import {
    FaPlus,
    FaTimes,
    FaTrash,
    FaCheck,
    FaCalendarAlt,
    FaChair,
    FaUserShield
} from 'react-icons/fa';

const AdminDashboard = () => {
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();
    const [events, setEvents] = useState([]);
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    const [showEventForm, setShowEventForm] = useState(false);
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        date: '',
        location: '',
        category: '',
        totalSeats: '',
        ticketPrice: '',
        image: ''
    });

    useEffect(() => {
        if (!user || user.role !== 'admin') {
            navigate('/login');
            return;
        }
        fetchData();
    }, [user, navigate]);

    const fetchData = async () => {
        try {
            const [eventsRes, bookingsRes] = await Promise.all([
                api.get('/events'),
                api.get('/booking/my') // Admin gets all bookings
            ]);
            setEvents(Array.isArray(eventsRes.data) ? eventsRes.data : []);
            setBookings(Array.isArray(bookingsRes.data) ? bookingsRes.data : []);
        } catch (error) {
            console.error('Error fetching admin data', error);
        } finally {
            setLoading(false);
        }
    };

    const handleCreateEvent = async (e) => {
        e.preventDefault();
        try {
            await api.post('/events', {
                ...formData,
                imageUrl: formData.image
            });
            setShowEventForm(false);
            setFormData({
                title: '',
                description: '',
                date: '',
                location: '',
                category: '',
                totalSeats: '',
                ticketPrice: '',
                image: ''
            });
            fetchData();
        } catch (error) {
            alert(error.response?.data?.message || error.response?.data?.error || 'Error creating event');
        }
    };

    const handleDeleteEvent = async (id) => {
        if (window.confirm('Are you sure you want to delete this event?')) {
            try {
                await api.delete(`/events/${id}`);
                fetchData();
            } catch (error) {
                alert('Error deleting event');
            }
        }
    };

    const handleConfirmBooking = async (id, paymentStatus) => {
        try {
            await api.put(`/booking/${id}/confirm`, { paymentStatus });
            fetchData();
        } catch (error) {
            alert(error.response?.data?.message || 'Error confirming booking');
        }
    };

    const handleCancelBooking = async (id) => {
        if (window.confirm("Cancel this user's booking request?")) {
            try {
                await api.delete(`/booking/${id}`);
                fetchData();
            } catch (error) {
                alert(error.response?.data?.message || 'Error cancelling booking');
            }
        }
    };

    if (loading) {
        return (
            <div className="relative z-10 max-w-7xl mx-auto space-y-6 animate-pulse">
                <div className="h-32 rounded-3xl bg-white/5 backdrop-blur-2xl border border-white/15"></div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[1, 2, 3].map((n) => (
                        <div
                            key={n}
                            className="h-28 rounded-2xlbg-white/5 backdrop-blur-2xl border border-white/15"
                        ></div>
                    ))}
                </div>
            </div>
        );
    }

    const totalRevenue = bookings.reduce(
        (sum, b) => (b.paymentStatus === 'paid' && b.status === 'confirmed' ? sum + b.amount : sum),
        0
    );
    const paidClientsCount = new Set(
        bookings
            .filter((b) => b.paymentStatus === 'paid' && b.status === 'confirmed')
            .map((b) => b.userId?._id)
    ).size;
    const pendingRequestsCount = bookings.filter((b) => b.status === 'pending').length;

    return (
        <div className="relative flex flex-col min-h-screen pb-14">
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
                .animate-reveal-up {
                    animation: revealUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) both;
                }
                .admin-glow-border {
                    background: linear-gradient(120deg, rgba(139,92,246,0.5), rgba(34,211,238,0.4), rgba(236,72,153,0.4), rgba(139,92,246,0.5));
                    background-size: 200% 200%;
                    animation: borderFlow 8s ease infinite;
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
            <div className="relative z-10 max-w-7xl w-full mx-auto mt-2 animate-reveal-up">
                {/* Admin Header Banner */}
                <div className="p-px rounded-3xl admin-glow-border shadow-[0_20px_65px_rgba(0,0,0,0.7)] mb-8">
                    <div className="bg-[#090b16]/85 backdrop-blur-2xl rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
                        <div>
                            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-violet-500/15 border border-violet-400/30 text-[11px] font-bold uppercase tracking-widest text-violet-300 mb-3">
                                <FaUserShield className="text-xs text-cyan-300" />
                                <span>Control Center</span>
                            </div>
                            <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight mb-1.5">
                                Admin Dashboard
                            </h1>
                            <p className="text-slate-300/80 text-sm sm:text-base">
                                Manage events and manually confirm bookings.
                            </p>
                        </div>

                        <button
                            onClick={() => setShowEventForm(!showEventForm)}
                            className={`w-full md:w-auto inline-flex items-center justify-center gap-2 font-bold py-3.5 px-6 rounded-xl border transition-all duration-300 hover:-translate-y-0.5 cursor-pointer ${
                                showEventForm
                                    ? 'bg-rose-500/20 hover:bg-rose-500/30 text-rose-200 border-rose-400/35'
                                    : 'bg-linear-to-r from-violet-600 to-cyan-500 hover:from-violet-500 hover:to-cyan-400 text-white border-white/20 shadow-[0_0_25px_rgba(139,92,246,0.4)] hover:shadow-[0_0_32px_rgba(34,211,238,0.55)]'
                            }`}
                        >
                            {showEventForm ? (
                                <>
                                    <FaTimes className="text-xs" />
                                    <span>Cancel Creation</span>
                                </>
                            ) : (
                                <>
                                    <FaPlus className="text-xs" />
                                    <span>Create New Event</span>
                                </>
                            )}
                        </button>
                    </div>
                </div>

                {/* Admin Stats Row */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <div className="bg-white/5 hover:bg-white/8 backdrop-blur-2xl p-6 rounded-2xl border border-white/15 shadow-[0_10px_35px_rgba(0,0,0,0.45)] flex items-center justify-between transition-all duration-300 hover:-translate-y-1">
                        <div>
                            <p className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-1.5">
                                Total Revenue
                            </p>
                            <h3 className="text-3xl font-black text-emerald-400">₹{totalRevenue}</h3>
                        </div>
                        <div className="w-13 h-13 bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 rounded-2xl flex items-center justify-center text-xl font-black shadow-[0_0_20px_rgba(16,185,129,0.2)]">
                            ₹
                        </div>
                    </div>

                    <div className="bg-white/5 hover:bg-white/8 backdrop-blur-2xl p-6 rounded-2xl border border-white/15 shadow-[0_10px_35px_rgba(0,0,0,0.45)] flex items-center justify-between transition-all duration-300 hover:-translate-y-1">
                        <div>
                            <p className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-1.5">
                                Paid Clients
                            </p>
                            <h3 className="text-3xl font-black text-cyan-300">{paidClientsCount}</h3>
                        </div>
                        <div className="w-13 h-13 bg-cyan-500/15 border border-cyan-400/30 text-cyan-300 rounded-2xl flex items-center justify-center text-xl shadow-[0_0_20px_rgba(34,211,238,0.2)]">
                            👤
                        </div>
                    </div>

                    <div className="bg-white/5 hover:bg-white/8 backdrop-blur-2xl p-6 rounded-2xl border border-white/15 shadow-[0_10px_35px_rgba(0,0,0,0.45)] flex items-center justify-between transition-all duration-300 hover:-translate-y-1">
                        <div>
                            <p className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-1.5">
                                Pending Requests
                            </p>
                            <h3 className="text-3xl font-black text-amber-300">{pendingRequestsCount}</h3>
                        </div>
                        <div className="w-13 h-13 bg-amber-500/15 border border-amber-400/30 text-amber-300 rounded-2xl flex items-center justify-center text-xl shadow-[0_0_20px_rgba(251,191,36,0.2)]">
                            ⏳
                        </div>
                    </div>
                </div>

                {/* Collapsible Create Event Glass Form */}
                {showEventForm && (
                    <div className="bg-white/6 backdrop-blur-2xl p-6 sm:p-8 rounded-3xl border border-white/20 shadow-[0_20px_60px_rgba(0,0,0,0.6)] mb-10 animate-reveal-up">
                        <div className="flex items-center gap-3 mb-6">
                            <span className="w-1.5 h-7 rounded-full bg-linear-to-b from-violet-400 to-cyan-400"></span>
                            <h2 className="text-2xl font-extrabold text-white">Create New Event</h2>
                        </div>

                        <form onSubmit={handleCreateEvent} className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <input
                                required
                                type="text"
                                placeholder="Event Title"
                                className="bg-white/5 border border-white/15 text-white placeholder-slate-400 px-4 py-3.5 rounded-xl focus:outline-none focus:border-cyan-400/70 focus:bg-white/9 transition"
                                value={formData.title}
                                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                            />
                            <input
                                required
                                type="text"
                                placeholder="Category (e.g., Tech, Music)"
                                className="bg-white/5 border border-white/15 text-white placeholder-slate-400 px-4 py-3.5 rounded-xl focus:outline-none focus:border-violet-400/70 focus:bg-white/9 transition"
                                value={formData.category}
                                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                            />
                            <input
                                required
                                type="date"
                                className="bg-white/5 border border-white/15 text-slate-200 px-4 py-3.5 rounded-xl focus:outline-none focus:border-cyan-400/70 focus:bg-white/9 transition scheme-dark"
                                value={formData.date}
                                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                            />
                            <input
                                required
                                type="text"
                                placeholder="Location"
                                className="bg-white/5 border border-white/15 text-white placeholder-slate-400 px-4 py-3.5 rounded-xl focus:outline-none focus:border-violet-400/70 focus:bg-white/9 transition"
                                value={formData.location}
                                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                            />
                            <input
                                required
                                type="number"
                                placeholder="Total Seats"
                                className="bg-white/5 border border-white/15 text-white placeholder-slate-400 px-4 py-3.5 rounded-xl focus:outline-none focus:border-cyan-400/70 focus:bg-white/9 transition"
                                value={formData.totalSeats}
                                onChange={(e) => setFormData({ ...formData, totalSeats: e.target.value })}
                            />
                            <input
                                required
                                type="number"
                                placeholder="Ticket Price (0 for free)"
                                className="bg-white/5 border border-white/15 text-white placeholder-slate-400 px-4 py-3.5 rounded-xl focus:outline-none focus:border-violet-400/70 focus:bg-white/9 transition"
                                value={formData.ticketPrice}
                                onChange={(e) => setFormData({ ...formData, ticketPrice: e.target.value })}
                            />

                            <div className="md:col-span-2">
                                <input
                                    type="text"
                                    placeholder="Image URL (Provide any direct link to an image)"
                                    className="w-full bg-white/5 border border-white/15 text-white placeholder-slate-400 px-4 py-3.5 rounded-xl focus:outline-none focus:border-cyan-400/70 focus:bg-white/9 transition"
                                    value={formData.image}
                                    onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                                />
                            </div>

                            <textarea
                                required
                                placeholder="Event Description"
                                className="bg-white/5 border border-white/15 text-white placeholder-slate-400 px-4 py-3.5 rounded-xl md:col-span-2 h-32 focus:outline-none focus:border-violet-400/70 focus:bg-white/9 transition"
                                value={formData.description}
                                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            />

                            <button
                                type="submit"
                                className="md:col-span-2 bg-linear-to-r from-violet-600 to-cyan-500 hover:from-violet-500 hover:to-cyan-400 text-white font-extrabold py-3.5 mt-1 rounded-xl border border-white/20 shadow-[0_0_25px_rgba(139,92,246,0.4)] hover:shadow-[0_0_32px_rgba(34,211,238,0.55)] transition-all duration-300 cursor-pointer"
                            >
                                Publish Event
                            </button>
                        </form>
                    </div>
                )}

                {/* Two-Column Events & Bookings Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Events Section */}
                    <div className="flex flex-col">
                        <h2 className="text-2xl font-extrabold mb-5 text-white flex items-center gap-3">
                            <span className="flex items-center justify-center w-8 h-8 rounded-xl bg-violet-500/20 border border-violet-400/35 text-violet-200 text-sm font-black">
                                {events.length}
                            </span>
                            <span>All Events</span>
                        </h2>

                        <div className="bg-white/5 backdrop-blur-2xl rounded-2xl border border-white/15 shadow-[0_12px_40px_rgba(0,0,0,0.45)] overflow-hidden">
                            <ul className="divide-y divide-white/10 max-h-150 overflow-y-auto">
                                {events.length === 0 ? (
                                    <li className="p-8 text-slate-400 text-center">No events created yet.</li>
                                ) : (
                                    events.map((event) => (
                                        <li
                                            key={event._id}
                                            className="p-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:bg-white/5 transition"
                                        >
                                            <div>
                                                <h4 className="font-bold text-white text-base mb-1.5 leading-snug">
                                                    {event.title}
                                                </h4>
                                                <div className="flex flex-wrap items-center gap-4 text-xs text-slate-300">
                                                    <span className="flex items-center gap-1.5 font-medium">
                                                        <FaCalendarAlt className="text-cyan-400" />
                                                        {new Date(event.date).toLocaleDateString()}
                                                    </span>
                                                    <span className="flex items-center gap-1.5 font-medium">
                                                        <FaChair
                                                            className={
                                                                event.availableSeats > 0
                                                                    ? 'text-emerald-400'
                                                                    : 'text-rose-400'
                                                            }
                                                        />
                                                        {event.availableSeats}/{event.totalSeats} seats
                                                    </span>
                                                </div>
                                            </div>

                                            <button
                                                onClick={() => handleDeleteEvent(event._id)}
                                                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 text-rose-300 hover:text-white bg-rose-500/10 hover:bg-rose-500/80 border border-rose-400/30 px-4 py-2 rounded-xl text-xs font-bold transition-all shrink-0 cursor-pointer"
                                            >
                                                <FaTrash />
                                                <span>Delete</span>
                                            </button>
                                        </li>
                                    ))
                                )}
                            </ul>
                        </div>
                    </div>

                    {/* Bookings Section */}
                    <div className="flex flex-col">
                        <h2 className="text-2xl font-extrabold mb-5 text-white flex items-center gap-3">
                            <span className="flex items-center justify-center w-8 h-8 rounded-xl bg-amber-500/20 border border-amber-400/35 text-amber-200 text-sm font-black">
                                {bookings.length}
                            </span>
                            <span>Booking Requests</span>
                        </h2>

                        <div className="bg-white/5 backdrop-blur-2xl rounded-2xl border border-white/15 shadow-[0_12px_40px_rgba(0,0,0,0.45)] overflow-hidden">
                            <ul className="divide-y divide-white/10 max-h-150 overflow-y-auto">
                                {bookings.length === 0 ? (
                                    <li className="p-8 text-slate-400 text-center">No bookings yet.</li>
                                ) : (
                                    bookings.map((booking) => (
                                        <li
                                            key={booking._id}
                                            className={`p-6 hover:bg-white/4 transition border-l-4 ${
                                                booking.status === 'pending'
                                                    ? 'border-l-amber-400'
                                                    : booking.status === 'confirmed'
                                                    ? 'border-l-emerald-400'
                                                    : 'border-l-rose-500'
                                            }`}
                                        >
                                            <div className="flex justify-between items-start gap-3 mb-3.5">
                                                <h4 className="font-bold text-white text-lg leading-snug">
                                                    {booking.eventId?.title || 'Deleted Event'}
                                                </h4>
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

                                            <div className="bg-white/4 rounded-xl p-3.5 mb-4 border border-white/10 text-sm space-y-1.5">
                                                <p className="text-slate-200 flex flex-wrap items-center gap-2">
                                                    <span className="font-bold w-16 text-slate-400 uppercase text-[11px]">
                                                        User:
                                                    </span>
                                                    <span className="font-semibold text-white">
                                                        {booking.userId?.name}
                                                    </span>
                                                    <span className="text-slate-400 text-xs">
                                                        ({booking.userId?.email})
                                                    </span>
                                                </p>
                                                <p className="text-slate-200 flex items-center gap-2">
                                                    <span className="font-bold w-16 text-slate-400 uppercase text-[11px]">
                                                        Amount:
                                                    </span>
                                                    <span
                                                        className={`font-semibold ${
                                                            booking.amount === 0 ? 'text-emerald-400' : 'text-cyan-200'
                                                        }`}
                                                    >
                                                        {booking.amount === 0 ? 'Free' : `₹${booking.amount}`}
                                                    </span>
                                                </p>
                                                <p className="text-slate-200 flex items-center gap-2">
                                                    <span className="font-bold w-16 text-slate-400 uppercase text-[11px]">
                                                        Date:
                                                    </span>
                                                    <span className="text-slate-300 text-xs">
                                                        {new Date(booking.bookedAt).toLocaleString()}
                                                    </span>
                                                </p>
                                                {booking.eventId && (
                                                    <p className="text-slate-200 flex items-center gap-2 mt-2 pt-2 border-t border-white/10">
                                                        <span className="font-bold w-16 text-slate-400 uppercase text-[11px]">
                                                            Seats:
                                                        </span>
                                                        <span
                                                            className={`font-bold ${
                                                                booking.eventId.availableSeats > 0
                                                                    ? 'text-emerald-400'
                                                                    : 'text-rose-400'
                                                            }`}
                                                        >
                                                            {booking.eventId.availableSeats}
                                                        </span>
                                                        <span className="text-slate-400 text-xs">
                                                            remaining of {booking.eventId.totalSeats}
                                                        </span>
                                                    </p>
                                                )}
                                            </div>

                                            {/* Action buttons for admin */}
                                            {booking.status === 'pending' && (
                                                <div className="flex flex-wrap gap-2.5 mt-2">
                                                    <button
                                                        onClick={() => handleConfirmBooking(booking._id, 'paid')}
                                                        className="flex-1 min-w-31.25 inline-flex items-center justify-center gap-1.5 bg-emerald-500/20 text-emerald-200 hover:bg-emerald-500 hover:text-slate-950 border border-emerald-400/35 text-xs font-extrabold py-2.5 px-3 rounded-xl transition-all cursor-pointer"
                                                    >
                                                        <FaCheck className="text-[10px]" />
                                                        <span>Approve as Paid</span>
                                                    </button>
                                                    <button
                                                        onClick={() => handleConfirmBooking(booking._id, 'not_paid')}
                                                        className="flex-1 min-w-31.25 inline-flex items-center justify-center gap-1.5 bg-white/[0.07] text-slate-200 hover:bg-white/20 hover:text-white border border-white/15 text-xs font-bold py-2.5 px-3 rounded-xl transition-all cursor-pointer"
                                                    >
                                                        <FaCheck className="text-[10px]" />
                                                        <span>Approve Undecided</span>
                                                    </button>
                                                    <button
                                                        onClick={() => handleCancelBooking(booking._id)}
                                                        className="w-21 inline-flex items-center justify-center gap-1 bg-rose-500/15 text-rose-200 hover:bg-rose-500 hover:text-white border border-rose-400/35 text-xs font-bold py-2.5 px-3 rounded-xl transition-all cursor-pointer"
                                                    >
                                                        <FaTimes className="text-[10px]" />
                                                        <span>Reject</span>
                                                    </button>
                                                </div>
                                            )}
                                        </li>
                                    ))
                                )}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;