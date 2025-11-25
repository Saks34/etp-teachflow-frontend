import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { useAddStudentFamilyMutation } from '../../services/api';

const Dashboard = () => {
    const { user } = useSelector((state) => state.auth);
    const [addStudentFamily, { isLoading: isAdding }] = useAddStudentFamilyMutation();
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

    const [studentForm, setStudentForm] = useState({
        studentName: '',
        studentEmail: '',
        guardianName: '',
        guardianEmail: ''
    });
    const [message, setMessage] = useState('');

    useEffect(() => {
        const handleMouseMove = (e) => {
            setMousePosition({ x: e.clientX, y: e.clientY });
        };
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    const handleAddStudent = async (e) => {
        e.preventDefault();
        setMessage('');
        try {
            await addStudentFamily(studentForm).unwrap();
            setMessage('Student and Guardian added successfully!');
            setStudentForm({ studentName: '', studentEmail: '', guardianName: '', guardianEmail: '' });
        } catch (err) {
            setMessage('Error adding student: ' + (err.data?.message || err.message));
        }
    };

    const getGreeting = () => {
        const hour = new Date().getHours();
        if (hour < 12) return 'Good Morning';
        if (hour < 18) return 'Good Afternoon';
        return 'Good Evening';
    };

    const features = [
        {
            title: 'Live Classroom',
            description: 'Immersive learning with HD streaming and smart attendance',
            icon: (
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
            ),
            link: '/classroom',
            gradient: 'from-cyan-400 via-blue-500 to-purple-600',
            iconBg: 'from-cyan-500 to-blue-600',
            available: user?.role === 'TEACHER' || user?.role === 'STUDENT',
        },
        {
            title: 'Task Board',
            description: 'Intelligent task management with drag-and-drop magic',
            icon: (
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                </svg>
            ),
            link: '/tasks',
            gradient: 'from-purple-400 via-pink-500 to-rose-600',
            iconBg: 'from-purple-500 to-pink-600',
            available: user?.role === 'TEACHER' || user?.role === 'STUDENT',
        },
        {
            title: 'Timetable',
            description: 'AI-powered scheduling that adapts to your rhythm',
            icon: (
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
            ),
            link: '/timetable',
            gradient: 'from-emerald-400 via-green-500 to-teal-600',
            iconBg: 'from-emerald-500 to-green-600',
            available: true,
        },
        {
            title: 'Resources',
            description: 'Premium study materials with intelligent PDF viewer',
            icon: (
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
            ),
            link: '/resources',
            gradient: 'from-orange-400 via-red-500 to-pink-600',
            iconBg: 'from-orange-500 to-red-600',
            available: true,
        },
    ];

    const stats = [
        {
            label: 'Classes Attended',
            value: '24',
            icon: '📚',
            gradient: 'from-cyan-500 to-blue-600',
            trend: '+12%',
            trendUp: true
        },
        {
            label: 'Tasks Completed',
            value: '18',
            icon: '✅',
            gradient: 'from-purple-500 to-pink-600',
            trend: '+8%',
            trendUp: true
        },
        {
            label: 'Attendance Rate',
            value: '95%',
            icon: '📊',
            gradient: 'from-emerald-500 to-green-600',
            trend: '+3%',
            trendUp: true
        },
        {
            label: 'Active Courses',
            value: '6',
            icon: '🎓',
            gradient: 'from-orange-500 to-red-600',
            trend: '+2',
            trendUp: true
        },
    ];

    const recentActivities = [
        { action: 'Joined live class', subject: 'Advanced Mathematics', time: '2 hours ago', icon: '🎥', color: 'cyan' },
        { action: 'Completed task', subject: 'Physics Assignment', time: '5 hours ago', icon: '✅', color: 'purple' },
        { action: 'Uploaded resource', subject: 'Chemistry Notes', time: '1 day ago', icon: '📄', color: 'emerald' },
    ];

    return (
        <div className="min-h-screen relative overflow-hidden">
            {/* Animated Background */}
            <div className="fixed inset-0 bg-aurora bg-stars -z-10"></div>
            <div className="fixed inset-0 bg-cyber-grid -z-10"></div>

            {/* Cursor Glow Effect */}
            <div
                className="fixed w-96 h-96 rounded-full pointer-events-none -z-10 transition-all duration-300 ease-out blur-3xl"
                style={{
                    left: mousePosition.x - 192,
                    top: mousePosition.y - 192,
                    background: 'radial-gradient(circle, rgba(14, 165, 233, 0.15) 0%, transparent 70%)'
                }}
            ></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative">
                {/* Welcome Section */}
                <div className="mb-12 animate-[slide-up_0.6s_ease-out]">
                    <h1 className="text-display text-gradient-cyber mb-4 font-display">
                        {getGreeting()}, {user?.name}!
                        <span className="inline-block ml-3 animate-[float_3s_ease-in-out_infinite]">👋</span>
                    </h1>
                    <p className="text-body-lg text-gray-300/90 font-medium tracking-wide">
                        Welcome to your <span className="text-neon-cyan font-bold">TeachFlow</span> command center
                    </p>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                    {stats.map((stat, index) => (
                        <div
                            key={index}
                            className="glass-ultra rounded-2xl p-6 card-hover group relative overflow-hidden"
                            style={{ animationDelay: `${index * 0.1}s` }}
                        >
                            {/* Animated gradient border on hover */}
                            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                <div className={`absolute inset-0 bg-gradient-to-br ${stat.gradient} opacity-20 rounded-2xl`}></div>
                            </div>

                            <div className="relative z-10">
                                <div className="flex items-start justify-between mb-4">
                                    <div className={`p-3 bg-gradient-to-br ${stat.gradient} rounded-xl shadow-glow-sm group-hover:scale-110 transition-transform duration-300`}>
                                        <span className="text-4xl">{stat.icon}</span>
                                    </div>
                                    {stat.trendUp && (
                                        <div className="flex items-center gap-1 text-neon-green text-sm font-semibold px-3 py-1 bg-emerald-500/10 rounded-full border border-emerald-500/20">
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                                            </svg>
                                            {stat.trend}
                                        </div>
                                    )}
                                </div>

                                <div className="space-y-1">
                                    <p className="text-5xl font-bold text-white font-display tracking-tight">
                                        {stat.value}
                                    </p>
                                    <p className="text-gray-300/80 text-sm font-medium tracking-wide">
                                        {stat.label}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Features Grid */}
                <div className="mb-12">
                    <h2 className="text-heading text-gradient-aurora mb-8 font-display">
                        🚀 Quick Access
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {features.map((feature, index) => (
                            feature.available ? (
                                <Link
                                    key={index}
                                    to={feature.link}
                                    className="glass-ultra rounded-2xl p-6 card-hover group relative overflow-hidden shine-effect"
                                    style={{ animationDelay: `${index * 0.1 + 0.4}s` }}
                                >
                                    {/* Gradient overlay on hover */}
                                    <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-2xl`}></div>

                                    <div className="relative z-10">
                                        <div className={`inline-flex p-4 bg-gradient-to-br ${feature.iconBg} rounded-2xl mb-6 text-white shadow-glow-md group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                                            {feature.icon}
                                        </div>

                                        <h3 className="text-2xl font-bold text-white mb-3 font-display group-hover:text-neon-cyan transition-colors">
                                            {feature.title}
                                        </h3>

                                        <p className="text-gray-300/80 text-sm leading-relaxed mb-4">
                                            {feature.description}
                                        </p>

                                        <div className="flex items-center text-neon-cyan font-semibold text-sm group-hover:translate-x-2 transition-transform">
                                            Explore
                                            <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                            </svg>
                                        </div>
                                    </div>
                                </Link>
                            ) : (
                                <div
                                    key={index}
                                    className="glass-ultra rounded-2xl p-6 opacity-50 cursor-not-allowed relative overflow-hidden"
                                >
                                    <div className="relative z-10">
                                        <div className={`inline-flex p-4 bg-gradient-to-br ${feature.iconBg} rounded-2xl mb-6 text-white/50`}>
                                            {feature.icon}
                                        </div>

                                        <h3 className="text-2xl font-bold text-white/60 mb-3 font-display">
                                            {feature.title}
                                        </h3>

                                        <p className="text-gray-400/60 text-sm leading-relaxed mb-4">
                                            {feature.description}
                                        </p>

                                        <div className="flex items-center text-yellow-400/80 font-semibold text-sm px-3 py-1 bg-yellow-400/10 rounded-full inline-flex border border-yellow-400/20">
                                            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                            </svg>
                                            Restricted
                                        </div>
                                    </div>
                                </div>
                            )
                        ))}
                    </div>
                </div>

                {/* Institute Admin Section */}
                {(user?.role === 'INSTITUTION_ADMIN' || user?.role === 'SUPER_ADMIN') && (
                    <div className="glass-ultra rounded-2xl p-8 mb-12 relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-pink-500/10"></div>

                        <div className="relative z-10">
                            <h2 className="text-heading text-gradient-cyber mb-8 font-display">
                                👨‍👩‍👧‍👦 Add Student & Guardian
                            </h2>

                            {message && (
                                <div className={`mb-6 p-4 rounded-xl font-medium ${message.includes('Error') ? 'bg-red-500/20 text-red-200 border border-red-500/30' : 'bg-green-500/20 text-green-200 border border-green-500/30'}`}>
                                    {message}
                                </div>
                            )}

                            <form onSubmit={handleAddStudent} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-gray-200 mb-3 font-semibold text-sm tracking-wide">Student Name</label>
                                    <input
                                        type="text"
                                        value={studentForm.studentName}
                                        onChange={(e) => setStudentForm({ ...studentForm, studentName: e.target.value })}
                                        className="w-full glass-subtle rounded-xl p-4 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-neon-cyan transition-all"
                                        placeholder="Enter student's full name"
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="block text-gray-200 mb-3 font-semibold text-sm tracking-wide">Student Email</label>
                                    <input
                                        type="email"
                                        value={studentForm.studentEmail}
                                        onChange={(e) => setStudentForm({ ...studentForm, studentEmail: e.target.value })}
                                        className="w-full glass-subtle rounded-xl p-4 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-neon-cyan transition-all"
                                        placeholder="student@example.com"
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="block text-gray-200 mb-3 font-semibold text-sm tracking-wide">Guardian Name</label>
                                    <input
                                        type="text"
                                        value={studentForm.guardianName}
                                        onChange={(e) => setStudentForm({ ...studentForm, guardianName: e.target.value })}
                                        className="w-full glass-subtle rounded-xl p-4 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-neon-cyan transition-all"
                                        placeholder="Enter guardian's full name"
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="block text-gray-200 mb-3 font-semibold text-sm tracking-wide">Guardian Email</label>
                                    <input
                                        type="email"
                                        value={studentForm.guardianEmail}
                                        onChange={(e) => setStudentForm({ ...studentForm, guardianEmail: e.target.value })}
                                        className="w-full glass-subtle rounded-xl p-4 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-neon-cyan transition-all"
                                        placeholder="guardian@example.com"
                                        required
                                    />
                                </div>

                                <div className="md:col-span-2">
                                    <button
                                        type="submit"
                                        disabled={isAdding}
                                        className="w-full btn-neon ripple disabled:opacity-50 disabled:cursor-not-allowed text-lg py-4"
                                    >
                                        {isAdding ? (
                                            <span className="flex items-center justify-center">
                                                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                                </svg>
                                                Adding...
                                            </span>
                                        ) : (
                                            '✨ Add Student Family'
                                        )}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}

                {/* Recent Activity */}
                <div className="glass-ultra rounded-2xl p-8 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-purple-500/5"></div>

                    <div className="relative z-10">
                        <h2 className="text-heading text-gradient-aurora mb-8 font-display">
                            ⚡ Recent Activity
                        </h2>

                        <div className="space-y-4">
                            {recentActivities.map((activity, index) => (
                                <div
                                    key={index}
                                    className="glass-card rounded-xl p-5 hover:bg-white/10 transition-all duration-300 cursor-pointer group"
                                >
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-5">
                                            <div className={`p-3 bg-gradient-to-br from-${activity.color}-500 to-${activity.color}-600 rounded-xl text-3xl shadow-glow-sm group-hover:scale-110 transition-transform`}>
                                                {activity.icon}
                                            </div>
                                            <div>
                                                <p className="text-white font-semibold text-lg mb-1">
                                                    {activity.action}
                                                </p>
                                                <p className="text-gray-300/80 text-sm">
                                                    {activity.subject}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <span className="text-gray-400 text-sm font-medium">
                                                {activity.time}
                                            </span>
                                            <svg className="w-5 h-5 text-gray-400 group-hover:text-neon-cyan group-hover:translate-x-1 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                            </svg>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
