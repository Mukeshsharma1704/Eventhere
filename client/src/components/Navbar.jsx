import React, { useContext } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import {
    FaTicketAlt,
    FaSignOutAlt,
    FaThLarge,
    FaUserCircle,
    FaCompass,
    FaEnvelope
} from 'react-icons/fa';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();
    const location = useLocation();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const isActive = (path) => location.pathname === path;

    return (
        <header className="sticky top-4 z-50 px-4 sm:px-6 lg:px-8 pointer-events-none">
            <style>{`
                @keyframes borderFlow {
                    0%, 100% { background-position: 0% 50%; }
                    50% { background-position: 100% 50%; }
                }
                .nav-glow-border {
                    background: linear-gradient(90deg, rgba(139,92,246,0.45), rgba(236,72,153,0.35), rgba(34,211,238,0.45), rgba(139,92,246,0.45));
                    background-size: 200% 200%;
                    animation: borderFlow 8s ease infinite;
                }
            `}</style>

            {/* Floating Capsule Container */}
            <div className="pointer-events-auto max-w-6xl mx-auto p-px rounded-2xl md:rounded-full nav-glow-border shadow-[0_14px_45px_rgba(0,0,0,0.65)]">
                <nav className="relative bg-[#090b16]/75 backdrop-blur-2xl rounded-2xl md:rounded-full px-5 py-3 flex flex-col md:flex-row items-center justify-between gap-3">
                    
                    {/* Left: Brand Logo */}
                    <Link
                        to="/"
                        className="group flex items-center gap-3 text-white font-black text-xl tracking-tight"
                    >
                        <span className="relative flex items-center justify-center w-9 h-9 rounded-full bg-linear-to-tr from-violet-600 via-fuchsia-500 to-cyan-400 p-[1.5px] shadow-[0_0_20px_rgba(139,92,246,0.5)] group-hover:scale-110 transition-transform duration-300">
                            <span className="w-full h-full rounded-full bg-[#090b16] flex items-center justify-center">
                                <FaTicketAlt className="text-sm text-cyan-300 group-hover:-rotate-12 transition-transform duration-300" />
                            </span>
                        </span>
                        <span className="bg-clip-text text-transparent bg-linear-to-r from-white via-violet-100 to-cyan-200">
                            Eventhere
                        </span>
                    </Link>

                    {/* Center: Segmented Glass Navigation Pill */}
                    <div className="flex items-center gap-1.5 bg-white/4 border border-white/10 rounded-full p-1">
                        <Link
                            to="/"
                            className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-semibold transition-all duration-300 cursor-pointer ${
                                isActive('/')
                                    ? 'bg-linear-to-r from-violet-600/80 to-cyan-500/80 text-white shadow-[0_0_18px_rgba(139,92,246,0.45)]'
                                    : 'text-slate-300 hover:text-white hover:bg-white/6'
                            }`}
                        >
                            <FaCompass className="text-xs opacity-80" />
                            <span>Events</span>
                        </Link>

                        <Link
                            to="/contact"
                            className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-semibold transition-all duration-300 cursor-pointer ${
                                isActive('/contact')
                                    ? 'bg-linear-to-r from-violet-600/80 to-cyan-500/80 text-white shadow-[0_0_18px_rgba(139,92,246,0.45)]'
                                    : 'text-slate-300 hover:text-white hover:bg-white/6'
                            }`}
                        >
                            <FaEnvelope className="text-xs opacity-80" />
                            <span>Contact Us</span>
                        </Link>

                        {user && (
                            <Link
                                to={user.role === 'admin' ? '/admin' : '/dashboard'}
                                className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                                    isActive('/admin') || isActive('/dashboard')
                                        ? 'bg-linear-to-r from-violet-600/80 to-cyan-500/80 text-white shadow-[0_0_18px_rgba(34,211,238,0.45)]'
                                        : 'text-slate-300 hover:text-white hover:bg-white/6'
                                }`}
                            >
                                <FaThLarge className="text-xs opacity-80" />
                                <span>Dashboard</span>
                            </Link>
                        )}
                    </div>

                    {/* Right: User Pill / Auth Buttons */}
                    <div className="flex items-center gap-3">
                        {user ? (
                            <>
                                {user.name && (
                                    <div className="hidden sm:flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-slate-200">
                                        <FaUserCircle className="text-violet-400 text-sm" />
                                        <span className="max-w-27.5 truncate">{user.name}</span>
                                        {user.role === 'admin' && (
                                            <span className="px-1.5 py-0.5 text-[10px] font-bold uppercase rounded bg-cyan-500/20 text-cyan-300 border border-cyan-400/30">
                                                Admin
                                            </span>
                                        )}
                                    </div>
                                )}

                                <button
                                    onClick={handleLogout}
                                    className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-semibold text-rose-200 bg-rose-500/15 hover:bg-rose-500/30 border border-rose-400/30 hover:border-rose-400/60 shadow-md transition-all duration-300 cursor-pointer"
                                >
                                    <FaSignOutAlt className="text-xs" />
                                    <span>Logout</span>
                                </button>
                            </>
                        ) : (
                            <>
                                <Link
                                    to="/login"
                                    className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                                        isActive('/login')
                                            ? 'bg-white/15 text-white border border-white/20'
                                            : 'text-slate-300 hover:text-white hover:bg-white/[0.07]'
                                    }`}
                                >
                                    Login
                                </Link>

                                <Link
                                    to="/register"
                                    className="px-5 py-1.5 rounded-full text-sm font-bold text-slate-950 bg-linear-to-r from-violet-200 via-white to-cyan-200 hover:from-white hover:to-cyan-100 shadow-[0_0_22px_rgba(255,255,255,0.3)] hover:shadow-[0_0_28px_rgba(34,211,238,0.5)] transition-all duration-300 hover:-translate-y-0.5"
                                >
                                    Sign Up
                                </Link>
                            </>
                        )}
                    </div>
                </nav>
            </div>
        </header>
    );
};

export default Navbar;