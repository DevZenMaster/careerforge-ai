'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
    FileCheck, Target, FileText, History, TrendingUp, Clock, Sparkles,
    ArrowRight, LogOut, User, Settings, BarChart3, Briefcase
} from 'lucide-react';

export default function DashboardPage() {
    const router = useRouter();
    const [user, setUser] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [history, setHistory] = useState<any[]>([]);

    useEffect(() => {
        const fetchData = async () => {
            const token = localStorage.getItem('token');
            if (!token) {
                router.push('/auth/signin');
                return;
            }

            try {
                const response = await fetch('/api/auth/me', {
                    headers: { Authorization: `Bearer ${token}` },
                });
                if (response.ok) {
                    const { user } = await response.json();
                    setUser(user);

                    // Fetch history
                    const historyRes = await fetch('/api/job-match/history', {
                        headers: { Authorization: `Bearer ${token}` },
                    });
                    if (historyRes.ok) {
                        setHistory(await historyRes.json());
                    }
                } else {
                    router.push('/auth/signin');
                }
            } catch {
                router.push('/auth/signin');
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [router]);

    const handleSignOut = () => {
        localStorage.removeItem('token');
        router.push('/');
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

    const stats = [
        { label: 'Resume Analyses', value: history.length, icon: FileCheck, color: 'from-blue-500 to-blue-600', shadow: 'shadow-blue-500/30' },
        { label: 'Average Score', value: history.length > 0 ? Math.round(history.reduce((a, b) => a + (b.score || 0), 0) / history.length) + '%' : 'N/A', icon: TrendingUp, color: 'from-emerald-500 to-green-600', shadow: 'shadow-emerald-500/30' },
        { label: 'Job Matches', value: history.length, icon: Target, color: 'from-purple-500 to-indigo-600', shadow: 'shadow-purple-500/30' },
    ];

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <header className="bg-white border-b border-gray-100 sticky top-0 z-40">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
                    <Link href="/" className="flex items-center gap-3">
                        <div className="w-10 h-10 gradient-bg rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30">
                            <Sparkles className="w-6 h-6 text-white" />
                        </div>
                        <span className="text-2xl font-bold gradient-text">CareerForge AI</span>
                    </Link>
                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2 px-4 py-2 bg-gray-50 rounded-xl">
                            <User className="w-5 h-5 text-gray-500" />
                            <span className="font-medium text-gray-700">{user?.name}</span>
                        </div>
                        {user?.role === 'admin' && (
                            <Link href="/admin/users" className="btn-secondary py-2 px-4 text-sm">
                                <Settings className="w-4 h-4 mr-2" />
                                Admin Panel
                            </Link>
                        )}
                        <button onClick={handleSignOut} className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-xl transition-colors">
                            <LogOut className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
                {/* Welcome */}
                <div className="mb-10">
                    <h1 className="text-4xl font-bold text-gray-900 mb-2">Welcome back, {user?.name?.split(' ')[0]}!</h1>
                    <p className="text-lg text-gray-600">Track your progress and optimize your career journey.</p>
                </div>

                {/* Stats */}
                <div className="grid md:grid-cols-3 gap-6 mb-10">
                    {stats.map((stat, i) => (
                        <div key={i} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300">
                            <div className="flex items-center gap-4">
                                <div className={`w-14 h-14 bg-gradient-to-br ${stat.color} rounded-2xl flex items-center justify-center shadow-lg ${stat.shadow}`}>
                                    <stat.icon className="w-7 h-7 text-white" />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500 font-medium">{stat.label}</p>
                                    <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Quick Actions */}
                <div className="grid md:grid-cols-2 gap-6 mb-10">
                    <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-lg hover:border-blue-200 transition-all duration-300 group">
                        <div className="flex items-start gap-5">
                            <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                                <FileCheck className="w-7 h-7 text-blue-600" />
                            </div>
                            <div className="flex-1">
                                <h3 className="text-xl font-bold text-gray-900 mb-2">ATS Score Check</h3>
                                <p className="text-gray-600 mb-4">Analyze your resume against a job description and get instant feedback.</p>
                                <Link href="/#job-match" className="btn-primary py-2.5 px-5 text-sm">
                                    Analyze Resume
                                    <ArrowRight className="w-4 h-4 ml-2" />
                                </Link>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-lg hover:border-purple-200 transition-all duration-300 group">
                        <div className="flex items-start gap-5">
                            <div className="w-14 h-14 bg-purple-100 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                                <FileText className="w-7 h-7 text-purple-600" />
                            </div>
                            <div className="flex-1">
                                <h3 className="text-xl font-bold text-gray-900 mb-2">Resume Templates</h3>
                                <p className="text-gray-600 mb-4">Choose from our collection of ATS-optimized professional templates.</p>
                                <Link href="/#templates" className="btn-secondary py-2.5 px-5 text-sm">
                                    Browse Templates
                                    <ArrowRight className="w-4 h-4 ml-2" />
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>

                {/* History */}
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                    <div className="px-8 py-6 border-b border-gray-100 flex items-center gap-3">
                        <History className="w-6 h-6 text-gray-600" />
                        <h2 className="text-xl font-bold text-gray-900">Recent Analyses</h2>
                    </div>

                    {history.length > 0 ? (
                        <div className="divide-y divide-gray-100">
                            {history.slice(0, 5).map((item, i) => (
                                <div key={i} className="px-8 py-5 hover:bg-gray-50 transition-colors flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
                                            <span className="text-sm font-bold text-white">{item.score}%</span>
                                        </div>
                                        <div>
                                            <p className="font-semibold text-gray-900">Resume Analysis</p>
                                            <p className="text-sm text-gray-500 flex items-center gap-1">
                                                <Clock className="w-4 h-4" />
                                                {new Date(item.createdAt).toLocaleDateString()}
                                            </p>
                                        </div>
                                    </div>
                                    <button className="text-blue-600 hover:text-blue-700 font-medium text-sm">View Details</button>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="px-8 py-16 text-center">
                            <History className="w-16 h-16 text-gray-200 mx-auto mb-4" />
                            <p className="text-gray-500 text-lg mb-4">No analyses yet. Start by checking your ATS score!</p>
                            <Link href="/#job-match" className="btn-primary py-3 px-6">
                                Get Started
                            </Link>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}
