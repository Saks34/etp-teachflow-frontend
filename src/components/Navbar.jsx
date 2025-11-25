import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../features/auth/authSlice';

const Navbar = () => {
    const { user, isAuthenticated } = useSelector((state) => state.auth);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleLogout = () => {
        dispatch(logout());
        navigate('/login');
    };

    const isActive = (path) => location.pathname === path;

    const navLinks = [
        { path: '/', label: 'Dashboard', icon: '🏠', showFor: ['all'] },
        { path: '/classroom', label: 'Classroom', icon: '🎥', showFor: ['TEACHER', 'STUDENT'] },
        { path: '/tasks', label: 'Tasks', icon: '✅', showFor: ['TEACHER', 'STUDENT'] },
        { path: '/timetable', label: 'Timetable', icon: '📅', showFor: ['all'] },
        { path: '/resources', label: 'Resources', icon: '📚', showFor: ['all'] },
    ];

    const shouldShowLink = (showFor) => {
        if (showFor.includes('all')) return true;
        return showFor.includes(user?.role);
    };

    return (
        <nav className={`fixed w-full top-0 z-50 transition-all duration-500 ${scrolled ? 'glass-ultra shadow-glow-md' : 'glass-card'
            }`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    {/* Logo with Glow Effect */}
                    <Link to="/" className="flex items-center space-x-3 group relative">
                        <div className="relative">
                            <div className="absolute inset-0 bg-gradient-to-r from-neon-cyan to-neon-purple rounded-2xl blur-lg opacity-50 group-hover:opacity-100 transition-opacity"></div>
                            <div className="relative p-3 bg-gradient-to-br from-neon-cyan to-neon-purple rounded-2xl transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-glow-sm">
                                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                                </svg>
                            </div>
                        </div>
                        <div>
                            <span className="text-2xl font-black text-gradient-cyber font-display tracking-tight">
                                TeachFlow
                            </span>
                            <p className="text-xs text-gray-400 font-medium tracking-wider">ETP ECOSYSTEM</p>
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    {isAuthenticated && (
                        <div className="hidden lg:flex items-center space-x-2">
                            {navLinks.map((link) =>
                                shouldShowLink(link.showFor) && (
                                    <Link
                                        key={link.path}
                                        to={link.path}
                                        className={`relative px-5 py-2.5 rounded-xl font-semibold transition-all duration-300 group ${isActive(link.path)
                                                ? 'glass-subtle text-white shadow-glow-sm'
                                                : 'text-gray-300 hover:text-white hover:glass-subtle'
                                            }`}
                                    >
                                        {isActive(link.path) && (
                                            <div className="absolute inset-0 bg-gradient-to-r from-neon-cyan to-neon-purple opacity-20 rounded-xl"></div>
                                        )}
                                        <span className="relative flex items-center gap-2">
                                            <span className="text-lg group-hover:scale-125 transition-transform inline-block">
                                                {link.icon}
                                            </span>
                                            {link.label}
                                        </span>
                                    </Link>
                                )
                            )}
                        </div>
                    )}

                    {/* User Section */}
                    <div className="flex items-center space-x-4">
                        {isAuthenticated ? (
                            <>
                                {/* User Profile */}
                                <div className="hidden md:flex items-center space-x-4 glass-subtle px-5 py-3 rounded-xl">
                                    <div className="text-right">
                                        <p className="text-sm font-bold text-white">{user?.name}</p>
                                        <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">{user?.role}</p>
                                    </div>
                                    <div className="relative">
                                        <div className="absolute inset-0 bg-gradient-to-br from-neon-cyan to-neon-purple rounded-full blur-md opacity-50"></div>
                                        <div className="relative w-12 h-12 rounded-full bg-gradient-to-br from-neon-cyan to-neon-purple flex items-center justify-center text-white font-bold text-lg shadow-glow-sm">
                                            {user?.name?.charAt(0).toUpperCase()}
                                        </div>
                                    </div>
                                </div>

                                {/* Logout Button */}
                                <button
                                    onClick={handleLogout}
                                    className="relative px-6 py-3 rounded-xl font-bold text-white overflow-hidden group transition-all duration-300"
                                >
                                    <div className="absolute inset-0 bg-gradient-to-r from-red-500 to-pink-600 opacity-80 group-hover:opacity-100 transition-opacity"></div>
                                    <div className="absolute inset-0 bg-red-500/20 backdrop-blur-sm"></div>
                                    <span className="relative flex items-center gap-2">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                                        </svg>
                                        Logout
                                    </span>
                                </button>
                            </>
                        ) : (
                            <div className="flex items-center space-x-3">
                                <Link
                                    to="/login"
                                    className="px-6 py-3 text-gray-300 hover:text-white font-bold transition-colors"
                                >
                                    Login
                                </Link>
                                <Link
                                    to="/register"
                                    className="btn-neon ripple"
                                >
                                    Sign Up
                                </Link>
                            </div>
                        )}

                        {/* Mobile Menu Button */}
                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="lg:hidden p-3 glass-subtle rounded-xl text-white hover:scale-110 transition-transform"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                {mobileMenuOpen ? (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                ) : (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                )}
                            </svg>
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {mobileMenuOpen && isAuthenticated && (
                    <div className="lg:hidden py-4 space-y-2 animate-[slide-up_0.3s_ease-out]">
                        {navLinks.map((link) =>
                            shouldShowLink(link.showFor) && (
                                <Link
                                    key={link.path}
                                    to={link.path}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className={`flex items-center gap-3 px-4 py-3 rounded-xl font-semibold transition-all ${isActive(link.path)
                                            ? 'glass-subtle text-white'
                                            : 'text-gray-300 hover:text-white hover:glass-subtle'
                                        }`}
                                >
                                    <span className="text-xl">{link.icon}</span>
                                    {link.label}
                                </Link>
                            )
                        )}
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
