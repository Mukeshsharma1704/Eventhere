import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/axios';
import {
    FaCalendarAlt,
    FaMapMarkerAlt,
    FaSearch,
    FaRegClock,
    FaTicketAlt,
    FaShieldAlt,
    FaArrowRight
} from 'react-icons/fa';

const Home = () => {
    const [events, setEvents] = useState([]);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(true);
    const [brokenImages, setBrokenImages] = useState({});

    useEffect(() => {
        const timeoutId = setTimeout(() => {
            fetchEvents();
        }, 400);
        return () => clearTimeout(timeoutId);
    }, [search]);

    const fetchEvents = async () => {
        try {
            const { data } = await api.get(`/events?search=${encodeURIComponent(search)}`);
            setEvents(Array.isArray(data) ? data : []);
        } catch (error) {
            console.error('Error fetching events:', error);
            setEvents([]);
        } finally {
            setLoading(false);
        }
    };

    const handleImageError = (id) => {
        setBrokenImages((prev) => ({ ...prev, [id]: true }));
    };

    return (
        <div className="relative flex flex-col min-h-screen overflow-x-clip touch-pan-y bg-[#06070e]">
            <style>{`
                @keyframes heroPan {
                    0% { transform: scale(1.03) translate3d(0, 0, 0); }
                    50% { transform: scale(1.08) translate3d(-1%, -0.8%, 0); }
                    100% { transform: scale(1.03) translate3d(0, 0, 0); }
                }
                @keyframes orbitOne {
                    0% { transform: translate3d(0, 0, 0) scale(1); }
                    50% { transform: translate3d(18vw, 12vh, 0) scale(1.1); }
                    100% { transform: translate3d(0, 0, 0) scale(1); }
                }
                @keyframes orbitTwo {
                    0% { transform: translate3d(0, 0, 0) scale(1.04); }
                    50% { transform: translate3d(-18vw, -12vh, 0) scale(0.95); }
                    100% { transform: translate3d(0, 0, 0) scale(1.04); }
                }
                @keyframes gridScroll {
                    0% { background-position: 0px 0px; }
                    100% { background-position: 48px 48px; }
                }
                @keyframes revealUp {
                    from { opacity: 0; transform: translate3d(0, 14px, 0); }
                    to { opacity: 1; transform: translate3d(0, 0, 0); }
                }
                @keyframes shimmer {
                    100% { transform: translate3d(100%, 0, 0); }
                }
                .smooth-card {
                    contain: layout style;
                }
                .animate-hero-pan {
                    animation: heroPan 24s ease-in-out infinite;
                    will-change: transform;
                }
                .animate-orbit-1 {
                    animation: orbitOne 24s ease-in-out infinite;
                    will-change: transform;
                }
                .animate-orbit-2 {
                    animation: orbitTwo 28s ease-in-out infinite;
                    will-change: transform;
                }
                .animate-grid-scroll {
                    animation: gridScroll 18s linear infinite;
                }
                .animate-reveal-1 {
                    animation: revealUp 0.45s cubic-bezier(0.16, 1, 0.3, 1) 0.04s both;
                }
                .animate-reveal-2 {
                    animation: revealUp 0.45s cubic-bezier(0.16, 1, 0.3, 1) 0.1s both;
                }
                .animate-reveal-3 {
                    animation: revealUp 0.45s cubic-bezier(0.16, 1, 0.3, 1) 0.16s both;
                }
                .animate-reveal-4 {
                    animation: revealUp 0.45s cubic-bezier(0.16, 1, 0.3, 1) 0.22s both;
                }
                .shimmer-bar::after {
                    content: '';
                    position: absolute;
                    inset: 0;
                    transform: translate3d(-100%, 0, 0);
                    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.5), transparent);
                    animation: shimmer 2.6s infinite;
                }
                @media (prefers-reduced-motion: reduce), (max-width: 767px) {
                    .animate-hero-pan,
                    .animate-orbit-1,
                    .animate-orbit-2,
                    .animate-grid-scroll,
                    .shimmer-bar::after {
                        animation: none !important;
                        will-change: auto !important;
                    }
                }
            `}</style>

            {/* Lightweight Background Layer */}
            <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#06070e]">
                {/* Static subtle dark gradient on mobile; subtle grid + orbs on desktop */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_15%,rgba(124,58,237,0.18),transparent_55%),radial-gradient(circle_at_85%_30%,rgba(34,211,238,0.14),transparent_55%)]"></div>

                <div className="hidden sm:block absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-size-[48px_48px] animate-grid-scroll"></div>
                <div className="hidden sm:block absolute top-10 left-10 w-120 h-120 rounded-full bg-violet-600/20 blur-[100px] animate-orbit-1"></div>
                <div className="hidden sm:block absolute top-1/3 right-8 w-115 h-115 rounded-full bg-cyan-500/15 blur-[100px] animate-orbit-2"></div>
            </div>

            {/* Foreground Content */}
            <div className="relative z-10 flex flex-col grow">
                {/* Hero Section */}
                <div className="relative rounded-3xl overflow-hidden mb-12 sm:mb-14 shadow-[0_18px_55px_rgba(0,0,0,0.55)] border border-white/15 bg-[#0c0e1d]/90 sm:bg-[#0c0e1d]/75 sm:backdrop-blur-xl">
                    <div className="absolute inset-0 opacity-35 bg-[url('https://images.unsplash.com/photo-1459749411175-04bf5292ceea?q=80&w=1800&auto=format&fit=crop')] bg-cover bg-center animate-hero-pan"></div>
                    <div className="absolute inset-0 bg-linear-to-br from-[#090a14]/90 via-[#120d26]/80 to-[#07141d]/90"></div>

                    <div className="relative p-7 sm:p-12 md:p-20 text-center flex flex-col items-center z-10">
                        <span className="animate-reveal-1 inline-flex items-center gap-2 bg-white/10 text-white sm:backdrop-blur-md px-4 sm:px-5 py-2 rounded-full text-xs font-bold tracking-widest uppercase mb-5 border border-white/20">
                            <span className="w-2 h-2 rounded-full bg-emerald-400 sm:animate-pulse"></span>
                            Welcome to Eventhere
                        </span>

                        <h1 className="animate-reveal-2 text-4xl sm:text-5xl md:text-7xl font-black mb-5 sm:mb-6 leading-tight tracking-tight text-white">
                            Find Your Next <br />
                            <span className="text-transparent bg-clip-text bg-linear-to-r from-violet-300 via-fuchsia-300 to-cyan-300">
                                Unforgettable
                            </span>{' '}
                            Experience
                        </h1>

                        <p className="animate-reveal-3 text-slate-300 text-base sm:text-lg md:text-xl mb-8 sm:mb-10 max-w-2xl mx-auto font-light leading-relaxed">
                            Discover the best tech conferences, late-night music festivals, and hands-on workshops happening directly in your area. Secure your spot today.
                        </p>

                        {/* Search Bar */}
                        <div className="animate-reveal-4 w-full max-w-2xl mx-auto relative flex items-center group">
                            <FaSearch className="absolute left-5 sm:left-6 z-10 text-slate-300 text-lg sm:text-xl group-focus-within:text-cyan-300 transition-colors" />
                            <input
                                type="text"
                                placeholder="Search events by title..."
                                className="relative w-full pl-14 sm:pl-16 pr-5 sm:pr-6 py-4 sm:py-5 rounded-full text-base sm:text-lg text-white bg-[#101324]/95 sm:bg-white/10 sm:backdrop-blur-xl border border-white/25 focus:border-cyan-300/70 focus:outline-none transition-colors placeholder-slate-400 font-medium shadow-xl"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </div>
                    </div>
                </div>

                {/* Features Row */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mb-14 sm:mb-16 px-1 sm:px-2">
                    <div className="smooth-card group relative bg-[#0c0e1d]/90 sm:bg-white/5 hover:bg-[#12162c] sm:hover:bg-white/10 sm:backdrop-blur-xl p-7 sm:p-8 rounded-2xl border border-white/15 hover:border-violet-400/50 shadow-lg flex flex-col items-center text-center transition-colors duration-200">
                        <div className="w-15 h-15 bg-violet-500/20 border border-violet-400/30 text-violet-300 rounded-2xl flex items-center justify-center text-2xl mb-5">
                            <FaRegClock />
                        </div>
                        <h3 className="text-xl font-bold text-white mb-2.5">Fast Booking</h3>
                        <p className="text-slate-300 text-sm leading-relaxed">
                            Secure your tickets instantly with our fast streamlined booking infrastructure built for speed.
                        </p>
                    </div>

                    <div className="smooth-card group relative bg-[#0c0e1d]/90 sm:bg-white/5 hover:bg-[#12162c] sm:hover:bg-white/10 sm:backdrop-blur-xl p-7 sm:p-8 rounded-2xl border border-white/15 hover:border-cyan-400/50 shadow-lg flex flex-col items-center text-center transition-colors duration-200">
                        <div className="w-15 h-15 bg-cyan-500/20 border border-cyan-400/30 text-cyan-300 rounded-2xl flex items-center justify-center text-2xl mb-5">
                            <FaTicketAlt />
                        </div>
                        <h3 className="text-xl font-bold text-white mb-2.5">Seamless Access</h3>
                        <p className="text-slate-300 text-sm leading-relaxed">
                            Download tickets instantly or manage them right from your personal dashboard with easily.
                        </p>
                    </div>

                    <div className="smooth-card group relative bg-[#0c0e1d]/90 sm:bg-white/5 hover:bg-[#12162c] sm:hover:bg-white/10 sm:backdrop-blur-xl p-7 sm:p-8 rounded-2xl border border-white/15 hover:border-emerald-400/50 shadow-lg flex flex-col items-center text-center transition-colors duration-200">
                        <div className="w-15 h-15 bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 rounded-2xl flex items-center justify-center text-2xl mb-5">
                            <FaShieldAlt />
                        </div>
                        <h3 className="text-xl font-bold text-white mb-2.5">Secure Platform</h3>
                        <p className="text-slate-300 text-sm leading-relaxed">
                            All transactions and registrations are bounded by cutting-edge security and 2FA OTP tech.
                        </p>
                    </div>
                </div>

                {/* Upcoming Events Header */}
                <div className="flex items-center justify-between mb-8 px-1 sm:px-2 border-b border-white/15 pb-4">
                    <div className="flex items-center gap-3">
                        <span className="w-1.5 h-8 rounded-full bg-linear-to-b from-violet-400 to-cyan-400"></span>
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">Upcoming Events</h2>
                    </div>
                    <div className="bg-white/8 sm:backdrop-blur-md text-cyan-200 px-3.5 sm:px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold border border-white/15">
                        {events.length} results found
                    </div>
                </div>

                {loading ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                        {[1, 2, 3].map((n) => (
                            <div
                                key={n}
                                className="h-96 rounded-2xl bg-[#0c0e1d]/90 sm:bg-white/5 sm:backdrop-blur-xl border border-white/15 p-6 animate-pulse flex flex-col justify-between"
                            >
                                <div className="h-44 rounded-xl bg-white/10"></div>
                                <div className="space-y-3">
                                    <div className="h-3 w-20 rounded bg-white/10"></div>
                                    <div className="h-5 w-3/4 rounded bg-white/10"></div>
                                    <div className="h-3 w-1/2 rounded bg-white/10"></div>
                                </div>
                                <div className="h-10 rounded-xl bg-white/10"></div>
                            </div>
                        ))}
                    </div>
                ) : events.length === 0 ? (
                    <div className="text-center py-20 text-lg sm:text-xl text-slate-200 bg-[#0c0e1d]/90 sm:bg-white/5 sm:backdrop-blur-xl rounded-2xl border border-dashed border-white/20">
                        No events found matching your search.
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                        {events.map((event, index) => {
                            const imgSrc = event.imageUrl || event.image;
                            const showImage = Boolean(imgSrc) && !brokenImages[event._id];

                            return (
                                <div
                                    key={event._id}
                                    style={{ animationDelay: `${Math.min(index * 60, 360)}ms` }}
                                    className="smooth-card animate-reveal-1 group relative bg-[#0c0e1d]/92 sm:bg-white/6 hover:bg-[#12162c] sm:hover:bg-white/11 sm:backdrop-blur-xl rounded-2xl overflow-hidden shadow-xl border border-white/15 hover:border-violet-400/50 transition-colors duration-200 flex flex-col"
                                >
                                    <div className="h-52 bg-slate-900 overflow-hidden relative">
                                        {showImage ? (
                                            <img
                                                src={imgSrc}
                                                alt={event.title}
                                                loading="lazy"
                                                decoding="async"
                                                onError={() => handleImageError(event._id)}
                                                className="w-full h-full object-cover sm:group-hover:scale-105 transition-transform duration-500"
                                            />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center bg-linear-to-br from-violet-900/50 via-slate-900 to-cyan-900/50 text-white font-bold text-2xl">
                                                {event.category || 'Event'}
                                            </div>
                                        )}
                                        <div className="absolute inset-0 bg-linear-to-t from-[#090b16]/90 via-transparent to-transparent"></div>

                                        {/* Price Pill */}
                                        <div className="absolute top-4 right-4 bg-black/75 sm:backdrop-blur-md px-3.5 py-1 rounded-full text-sm font-extrabold border border-white/20">
                                            {event.ticketPrice === 0 ? (
                                                <span className="text-emerald-400">FREE</span>
                                            ) : (
                                                <span className="text-white">₹{event.ticketPrice}</span>
                                            )}
                                        </div>

                                        {/* Category Tag */}
                                        <div className="absolute bottom-3 left-4 bg-black/65 sm:bg-white/15 sm:backdrop-blur-md px-3 py-1 rounded-full text-[11px] font-bold text-cyan-200 uppercase tracking-wider border border-white/20">
                                            {event.category}
                                        </div>
                                    </div>

                                    <div className="p-6 grow flex flex-col">
                                        <h2 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-200 transition-colors">
                                            {event.title}
                                        </h2>

                                        <div className="flex flex-col gap-2.5 mb-5 text-slate-200 text-sm">
                                            <div className="flex items-center gap-2.5">
                                                <FaCalendarAlt className="text-violet-400 shrink-0" />
                                                <span>
                                                    {new Date(event.date).toLocaleDateString(undefined, {
                                                        weekday: 'long',
                                                        year: 'numeric',
                                                        month: 'long',
                                                        day: 'numeric'
                                                    })}
                                                </span>
                                            </div>
                                            <div className="flex items-center gap-2.5">
                                                <FaMapMarkerAlt className="text-cyan-400 shrink-0" />
                                                <span>{event.location}</span>
                                            </div>
                                        </div>

                                        <div className="mt-auto">
                                            <div className="w-full bg-white/10 rounded-full h-2 mb-2 overflow-hidden border border-white/10">
                                                <div
                                                    className="relative overflow-hidden shimmer-bar bg-linear-to-r from-violet-500 via-fuchsia-500 to-cyan-400 h-2 rounded-full transition-all duration-500"
                                                    style={{
                                                        width: `${Math.min(100, Math.max(0, (event.availableSeats / event.totalSeats) * 100))}%`
                                                    }}
                                                ></div>
                                            </div>
                                            <p className="text-xs text-slate-300 mb-4">
                                                {event.availableSeats} of {event.totalSeats} seats remaining
                                            </p>
                                            <Link
                                                to={`/events/${event._id}`}
                                                className="flex items-center justify-center gap-2 w-full text-center bg-white/12 hover:bg-linear-to-r hover:from-violet-600 hover:to-cyan-500 text-white font-semibold py-2.5 rounded-xl border border-white/20 hover:border-transparent transition-all duration-200"
                                            >
                                                <span>View Details</span>
                                                <FaArrowRight className="text-xs opacity-80" />
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}

                {/* Footer Section */}
                <footer className="mt-16 sm:mt-20 pt-10 pb-8 border-t border-white/15 text-center">
                    <div className="inline-flex justify-center items-center gap-2.5 mb-4 px-5 py-2 rounded-full bg-white/6 border border-white/15">
                        <FaTicketAlt className="text-violet-400 text-xl" />
                        <span className="text-xl font-bold bg-clip-text text-transparent bg-linear-to-r from-white to-slate-300">
                            Eventhere
                        </span>
                    </div>
                    <p className="text-slate-300 text-sm mb-6 max-w-md mx-auto">
                        The simplest, most dynamic way to manage, discover, and host world-class events in your local city. Let's make memories together.
                    </p>
                    <div className="text-xs text-slate-400 font-medium uppercase tracking-wider">
                        &copy; {new Date().getFullYear()} Eventhere Platform. All rights reserved.
                    </div>
                </footer>
            </div>
        </div>
    );
};

export default Home;