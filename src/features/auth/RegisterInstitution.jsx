import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Building2, Mail, Lock, User, MapPin, Phone, Sparkles, ArrowRight } from 'lucide-react';

const RegisterInstitution = () => {
    const [formData, setFormData] = useState({
        institutionName: '',
        adminName: '',
        adminEmail: '',
        adminPassword: '',
        address: '',
        contactNumber: '',
        institutionType: 'SCHOOL', // SCHOOL, COLLEGE, UNIVERSITY, TUITION
    });
    const [showPassword, setShowPassword] = useState(false);
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(false);

    const navigate = useNavigate();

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
        setError(null);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setError(null);

        try {
            const response = await fetch('http://localhost:5000/api/auth/register-institution', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Registration failed');
            }

            setSuccess(true);

            // Show success for 2 seconds then redirect to login
            setTimeout(() => {
                navigate('/login', {
                    state: {
                        message: 'Registration successful! Please login with your credentials.'
                    }
                });
            }, 2000);

        } catch (err) {
            console.error('Registration failed:', err);
            setError(err.message);
        } finally {
            setIsSubmitting(false);
        }
    };

    if (success) {
        return (
            <div className="min-h-screen relative overflow-hidden flex items-center justify-center p-4">
                {/* Revolutionary Animated Background */}
                <div className="fixed inset-0 bg-aurora bg-stars -z-10"></div>
                <div className="fixed inset-0 bg-cyber-grid opacity-30 -z-10"></div>

                {/* Success Animation */}
                <div className="relative w-full max-w-md animate-[scale-in_0.5s_ease-out]">
                    <div className="glass-ultra rounded-3xl p-16 shadow-glow-lg text-center">
                        <div className="mb-6 flex justify-center">
                            <div className="p-6 bg-gradient-to-br from-neon-green to-neon-cyan rounded-full animate-pulse">
                                <Sparkles className="w-16 h-16 text-white" strokeWidth={2.5} />
                            </div>
                        </div>
                        <h2 className="text-4xl font-black text-gradient-cyber mb-4 font-display">
                            Welcome Aboard!
                        </h2>
                        <p className="text-gray-300 text-lg mb-6">
                            Your institution has been successfully registered.
                        </p>
                        <p className="text-sm text-neon-cyan font-medium">
                            Redirecting to login...
                        </p>
                    </div>
                </div>
            </div>
        );
    }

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

            <div className="relative w-full max-w-5xl animate-[scale-in_0.5s_ease-out]">
                {/* Main Registration Card - Enhanced Visibility */}
                <div className="rounded-3xl p-10 shadow-glow-lg relative overflow-hidden" style={{
                    background: 'linear-gradient(135deg, rgba(15, 23, 42, 0.95) 0%, rgba(30, 41, 59, 0.92) 100%)',
                    backdropFilter: 'blur(24px)',
                    border: '2px solid rgba(255, 255, 255, 0.15)',
                    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.1)'
                }}>
                    {/* Animated gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-br from-neon-cyan/5 via-neon-purple/5 to-neon-pink/5 opacity-50"></div>

                    <div className="relative z-10">
                        {/* Logo & Header */}
                        <div className="text-center mb-10">
                            <div className="relative inline-block mb-6">
                                {/* Floating glow effect */}
                                <div className="absolute inset-0 bg-gradient-to-r from-neon-cyan to-neon-purple rounded-3xl blur-2xl opacity-60 animate-pulse"></div>
                                <div className="relative p-5 bg-gradient-to-br from-neon-cyan to-neon-purple rounded-3xl shadow-glow-md transform hover:scale-110 hover:rotate-6 transition-all duration-300">
                                    <Building2 className="w-14 h-14 text-white" strokeWidth={2.5} />
                                </div>
                            </div>

                            <h1 className="text-5xl font-black mb-3 font-display tracking-tight" style={{
                                background: 'linear-gradient(135deg, #06b6d4, #a855f7)',
                                WebkitBackgroundClip: 'text',
                                backgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                textShadow: '0 0 40px rgba(168, 85, 247, 0.3)'
                            }}>
                                Register Your Institution
                            </h1>
                            <p className="text-gray-200 text-lg font-semibold">
                                Join the <span className="text-neon-cyan font-bold">TeachFlow</span> ETP Ecosystem
                            </p>
                        </div>

                        {/* Error Message */}
                        {error && (
                            <div className="mb-6 p-5 rounded-xl border-2 border-red-500/50 animate-[slide-in-left_0.3s_ease-out]" style={{
                                background: 'rgba(239, 68, 68, 0.15)',
                                backdropFilter: 'blur(10px)'
                            }}>
                                <div className="flex items-center gap-3">
                                    <svg className="w-6 h-6 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    <p className="text-red-100 text-base font-semibold">
                                        {error}
                                    </p>
                                </div>
                            </div>
                        )}

                        {/* Registration Form */}
                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Institution Type */}
                            <div className="group">
                                <label className="block text-sm font-bold text-gray-200 mb-3 tracking-wide uppercase flex items-center gap-2">
                                    <Building2 className="w-4 h-4 text-neon-cyan" />
                                    Institution Type
                                </label>
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                                    {[
                                        { value: 'SCHOOL', label: 'School' },
                                        { value: 'COLLEGE', label: 'College' },
                                        { value: 'UNIVERSITY', label: 'University' },
                                        { value: 'TUITION', label: 'Tuition Center' },
                                    ].map((type) => (
                                        <button
                                            key={type.value}
                                            type="button"
                                            onClick={() => setFormData({ ...formData, institutionType: type.value })}
                                            className={`py-3 px-4 rounded-xl font-bold text-sm transition-all border-2 ${formData.institutionType === type.value
                                                    ? 'bg-gradient-to-r from-neon-cyan to-neon-purple text-white shadow-glow-md scale-105 border-transparent'
                                                    : 'bg-slate-800/80 text-gray-200 hover:text-white hover:bg-slate-700/80 border-slate-600/50'
                                                }`}
                                        >
                                            {type.label}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Institution Name */}
                            <div className="group">
                                <label htmlFor="institutionName" className="block text-sm font-bold text-gray-200 mb-3 tracking-wide uppercase">
                                    Institution Name
                                </label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                        <Building2 className="h-5 w-5 text-gray-400 group-focus-within:text-neon-cyan transition-colors" />
                                    </div>
                                    <input
                                        type="text"
                                        id="institutionName"
                                        name="institutionName"
                                        value={formData.institutionName}
                                        onChange={handleChange}
                                        required
                                        className="block w-full pl-12 pr-4 py-4 rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-neon-cyan transition-all text-base font-semibold border-2 border-slate-600/50"
                                        style={{ background: 'rgba(30, 41, 59, 0.8)' }}
                                        placeholder="Cambridge International School"
                                    />
                                </div>
                            </div>

                            {/* Admin Details Row */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {/* Admin Name */}
                                <div className="group">
                                    <label htmlFor="adminName" className="block text-sm font-bold text-gray-200 mb-3 tracking-wide uppercase">
                                        Admin Name
                                    </label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                            <User className="h-5 w-5 text-gray-400 group-focus-within:text-neon-purple transition-colors" />
                                        </div>
                                        <input
                                            type="text"
                                            id="adminName"
                                            name="adminName"
                                            value={formData.adminName}
                                            onChange={handleChange}
                                            required
                                            className="block w-full pl-12 pr-4 py-4 rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-neon-purple transition-all text-base font-semibold border-2 border-slate-600/50"
                                            style={{ background: 'rgba(30, 41, 59, 0.8)' }}
                                            placeholder="John Doe"
                                        />
                                    </div>
                                </div>

                                {/* Admin Email */}
                                <div className="group">
                                    <label htmlFor="adminEmail" className="block text-sm font-bold text-gray-200 mb-3 tracking-wide uppercase">
                                        Admin Email
                                    </label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                            <Mail className="h-5 w-5 text-gray-400 group-focus-within:text-neon-pink transition-colors" />
                                        </div>
                                        <input
                                            type="email"
                                            id="adminEmail"
                                            name="adminEmail"
                                            value={formData.adminEmail}
                                            onChange={handleChange}
                                            required
                                            className="block w-full pl-12 pr-4 py-4 rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-neon-pink transition-all text-base font-semibold border-2 border-slate-600/50"
                                            style={{ background: 'rgba(30, 41, 59, 0.8)' }}
                                            placeholder="admin@school.com"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Password */}
                            <div className="group">
                                <label htmlFor="adminPassword" className="block text-sm font-bold text-gray-200 mb-3 tracking-wide uppercase">
                                    Password
                                </label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                        <Lock className="h-5 w-5 text-gray-400 group-focus-within:text-neon-purple transition-colors" />
                                    </div>
                                    <input
                                        type={showPassword ? 'text' : 'password'}
                                        id="adminPassword"
                                        name="adminPassword"
                                        value={formData.adminPassword}
                                        onChange={handleChange}
                                        required
                                        minLength={8}
                                        className="block w-full pl-12 pr-14 py-4 rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-neon-purple transition-all text-base font-semibold border-2 border-slate-600/50"
                                        style={{ background: 'rgba(30, 41, 59, 0.8)' }}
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

                            {/* Contact Details Row */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {/* Contact Number */}
                                <div className="group">
                                    <label htmlFor="contactNumber" className="block text-sm font-bold text-gray-200 mb-3 tracking-wide uppercase">
                                        Contact Number
                                    </label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                            <Phone className="h-5 w-5 text-gray-400 group-focus-within:text-neon-green transition-colors" />
                                        </div>
                                        <input
                                            type="tel"
                                            id="contactNumber"
                                            name="contactNumber"
                                            value={formData.contactNumber}
                                            onChange={handleChange}
                                            className="block w-full pl-12 pr-4 py-4 rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-neon-green transition-all text-base font-semibold border-2 border-slate-600/50"
                                            style={{ background: 'rgba(30, 41, 59, 0.8)' }}
                                            placeholder="+1 (555) 123-4567"
                                        />
                                    </div>
                                </div>

                                {/* Address */}
                                <div className="group">
                                    <label htmlFor="address" className="block text-sm font-bold text-gray-200 mb-3 tracking-wide uppercase">
                                        Address
                                    </label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                            <MapPin className="h-5 w-5 text-gray-400 group-focus-within:text-neon-orange transition-colors" />
                                        </div>
                                        <input
                                            type="text"
                                            id="address"
                                            name="address"
                                            value={formData.address}
                                            onChange={handleChange}
                                            className="block w-full pl-12 pr-4 py-4 rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-neon-orange transition-all text-base font-semibold border-2 border-slate-600/50"
                                            style={{ background: 'rgba(30, 41, 59, 0.8)' }}
                                            placeholder="New York, USA"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Submit Button */}
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="btn-neon w-full py-4 text-lg ripple disabled:opacity-50 disabled:cursor-not-allowed group"
                            >
                                {isSubmitting ? (
                                    <span className="flex items-center justify-center gap-3">
                                        <svg className="animate-spin h-6 w-6 text-white" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3"></circle>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                        </svg>
                                        Registering...
                                    </span>
                                ) : (
                                    <span className="flex items-center justify-center gap-2">
                                        <Sparkles className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                                        Register Institution
                                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                    </span>
                                )}
                            </button>
                        </form>

                        {/* Login Link */}
                        <div className="mt-8 text-center">
                            <p className="text-gray-400 text-sm">
                                Already have an account?{' '}
                                <Link
                                    to="/login"
                                    className="text-neon-cyan hover:text-neon-purple font-semibold transition-colors"
                                >
                                    Sign In
                                </Link>
                            </p>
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

export default RegisterInstitution;
