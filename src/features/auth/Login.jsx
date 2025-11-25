import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { useLoginMutation } from '../../services/api';
import { setCredentials } from './authSlice';

const Login = () => {
    const [formData, setFormData] = useState({
        email: '',
        password: '',
    });
    const [showPassword, setShowPassword] = useState(false);
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

    const navigate = useNavigate();
    const location = useLocation();
    const dispatch = useDispatch();

    const [login, { isLoading, error }] = useLoginMutation();

    const from = location.state?.from?.pathname || '/';

    useEffect(() => {
        const handleMouseMove = (e) => {
            setMousePosition({ x: e.clientX, y: e.clientY });
        };
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const result = await login(formData).unwrap();
            dispatch(setCredentials(result));
            navigate(from, { replace: true });
        } catch (err) {
            console.error('Login failed:', err);
        }
    };

    return (
        <div className="min-h-screen relative overflow-hidden flex items-center justify-center p-4">
            {/* Revolutionary Animated Background */}
            <div className="fixed inset-0 bg-aurora bg-stars -z-10"></div>
            <div className="fixed inset-0 bg-cyber-grid opacity-30 -z-10"></div>

            {/* Divine Cursor Glow */}
            <div
                className="fixed w-[800px] h-[800px] rounded-full pointer-events-none -z-10 transition-all duration-700 ease-out blur-3xl"
                style={{
                    left: mousePosition.x - 400,
                    top: mousePosition.y - 400,
                    background: 'radial-gradient(circle, rgba(14, 165, 233, 0.2) 0%, rgba(139, 92, 246, 0.15) 50%, transparent 70%)'
                }}
            ></div>

            <div className="relative w-full max-w-md animate-[scale-in_0.5s_ease-out]">
                {/* Main Login Card */}
                <div className="glass-ultra rounded-3xl p-10 shadow-glow-lg relative overflow-hidden">
                    {/* Animated gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-br from-neon-cyan/10 via-neon-purple/10 to-neon-pink/10 opacity-50"></div>

                    <div className="relative z-10">
                        {/* Logo & Header */}
                        <div className="text-center mb-10">
                            <div className="relative inline-block mb-6">
                                {/* Floating glow effect */}
                                <div className="absolute inset-0 bg-gradient-to-r from-neon-cyan to-neon-purple rounded-3xl blur-2xl opacity-60 animate-pulse"></div>
                                <div className="relative p-5 bg-gradient-to-br from-neon-cyan to-neon-purple rounded-3xl shadow-glow-md transform hover:scale-110 hover:rotate-6 transition-all duration-300">
                                    <svg className="w-14 h-14 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                                    </svg>
                                </div>
                            </div>

                            <h1 className="text-4xl font-black text-gradient-cyber mb-3 font-display tracking-tight">
                                Welcome Back
                            </h1>
                            <p className="text-gray-300/90 text-lg font-medium">
                                Sign in to <span className="text-neon-cyan font-bold">TeachFlow</span> ETP
                            </p>
                        </div>

                        {/* Error Message */}
                        {error && (
                            <div className="mb-6 p-4 glass-subtle rounded-xl border-l-4 border-red-500 animate-[slide-in-left_0.3s_ease-out]">
                                <div className="flex items-center gap-3">
                                    <svg className="w-5 h-5 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    <p className="text-red-200 text-sm font-medium">
                                        {error.data?.message || 'Login failed. Please check your credentials.'}
                                    </p>
                                </div>
                            </div>
                        )}

                        {/* Login Form */}
                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Email Field */}
                            <div className="group">
                                <label htmlFor="email" className="block text-sm font-bold text-gray-200 mb-3 tracking-wide uppercase">
                                    Email Address
                                </label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                        <svg className="h-5 w-5 text-gray-400 group-focus-within:text-neon-cyan transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                                        </svg>
                                    </div>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        className="block w-full pl-12 pr-4 py-4 glass-subtle rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-neon-cyan transition-all text-base font-medium"
                                        placeholder="you@example.com"
                                    />
                                </div>
                            </div>

                            {/* Password Field */}
                            <div className="group">
                                <label htmlFor="password" className="block text-sm font-bold text-gray-200 mb-3 tracking-wide uppercase">
                                    Password
                                </label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                        <svg className="h-5 w-5 text-gray-400 group-focus-within:text-neon-purple transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                        </svg>
                                    </div>
                                    <input
                                        type={showPassword ? 'text' : 'password'}
                                        id="password"
                                        name="password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        required
                                        className="block w-full pl-12 pr-14 py-4 glass-subtle rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-neon-purple transition-all text-base font-medium"
                                        placeholder="••••••••••••"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-neon-cyan transition-all hover:scale-110"
                                    >
                                        {showPassword ? (
                                            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                                            </svg>
                                        ) : (
                                            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                            </svg>
                                        )}
                                    </button>
                                </div>
                            </div>

                            {/* Remember & Forgot */}
                            <div className="flex items-center justify-between">
                                <div className="flex items-center group cursor-pointer">
                                    <input
                                        id="remember-me"
                                        name="remember-me"
                                        type="checkbox"
                                        className="h-4 w-4 glass-subtle border border-white/20 rounded accent-neon-cyan cursor-pointer"
                                    />
                                    <label htmlFor="remember-me" className="ml-3 text-sm text-gray-300 font-medium cursor-pointer group-hover:text-white transition-colors">
                                        Remember me
                                    </label>
                                </div>

                                <a href="#" className="text-sm text-neon-cyan hover:text-neon-purple font-semibold transition-colors">
                                    Forgot password?
                                </a>
                            </div>

                            {/* Submit Button */}
                            <button
                                type="submit"
                                disabled={isLoading}
                                className="btn-neon w-full py-4 text-lg ripple disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {isLoading ? (
                                    <span className="flex items-center justify-center gap-3">
                                        <svg className="animate-spin h-6 w-6 text-white" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3"></circle>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                        </svg>
                                        Signing in...
                                    </span>
                                ) : (
                                    <span className="flex items-center justify-center gap-2">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                                        </svg>
                                        Sign In
                                    </span>
                                )}
                            </button>
                        </form>

                        {/* B2B Notice */}
                        <div className="mt-8 p-5 glass-subtle rounded-2xl border border-neon-cyan/20">
                            <div className="flex items-start gap-4">
                                <div className="p-2 bg-neon-cyan/20 rounded-xl shrink-0">
                                    <svg className="w-5 h-5 text-neon-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="text-white font-bold text-sm mb-1">Strict B2B Platform</h3>
                                    <p className="text-gray-400 text-sm leading-relaxed mb-2">
                                        Students, teachers, and parents: Contact your institution administrator for access credentials.
                                    </p>
                                    <p className="text-gray-400 text-sm leading-relaxed">
                                        Institution Admin? <Link to="/register" className="text-neon-cyan hover:text-neon-purple font-semibold transition-colors">Register your institution here</Link>
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="mt-8 text-center">
                    <p className="text-gray-400 text-sm font-medium">
                        © 2025 <span className="text-gradient-cyber font-bold">TeachFlow ETP</span>. All rights reserved.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Login;
