'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Sparkles, Briefcase, MapPin, DollarSign, Clock, ArrowRight, Search, Users, Zap, Heart } from 'lucide-react';

function Navbar() {
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-white shadow-lg"><div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div className="flex items-center justify-between h-20">
            <Link href="/" className="flex items-center gap-3"><div className="w-10 h-10 gradient-bg rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30"><Sparkles className="w-6 h-6 text-white" /></div><span className="text-2xl font-bold gradient-text">CareerForge AI</span></Link>
            <div className="hidden md:flex items-center gap-8"><Link href="/features" className="nav-link">Features</Link><Link href="/job-match" className="nav-link">ATS Score</Link><Link href="/templates" className="nav-link">Templates</Link><Link href="/pricing" className="nav-link">Pricing</Link></div>
            <div className="hidden md:flex items-center gap-4"><Link href="/auth/signin" className="nav-link">Sign In</Link><Link href="/auth/signup" className="btn-primary text-sm py-2.5 px-5">Get Started</Link></div>
        </div></div></nav>
    );
}

function Footer() {
    return (<footer className="bg-gray-900 text-gray-300 py-12"><div className="max-w-7xl mx-auto px-4 text-center"><p className="text-gray-500 text-sm">© 2025 CareerForge AI. All rights reserved.</p></div></footer>);
}

export default function CareersPage() {
    const [careers, setCareers] = useState([
        { id: '1', title: 'Senior Full Stack Engineer', department: 'Engineering', location: 'Remote', type: 'Full-time', salary: '$150k - $200k', description: 'Build the future of AI-powered career tools.' },
        { id: '2', title: 'Machine Learning Engineer', department: 'AI/ML', location: 'San Francisco', type: 'Full-time', salary: '$170k - $220k', description: 'Develop cutting-edge ML models for resume analysis.' },
        { id: '3', title: 'Product Designer', department: 'Design', location: 'New York', type: 'Full-time', salary: '$120k - $160k', description: 'Create beautiful, intuitive experiences.' },
        { id: '4', title: 'Content Marketing Manager', department: 'Marketing', location: 'Remote', type: 'Full-time', salary: '$90k - $120k', description: 'Lead our content strategy and growth.' },
    ]);
    const benefits = [
        { icon: Zap, title: 'Competitive Salary', description: 'Top-of-market compensation packages' },
        { icon: Heart, title: 'Health & Wellness', description: 'Comprehensive health, dental, and vision' },
        { icon: Users, title: 'Remote-First', description: 'Work from anywhere in the world' },
        { icon: Briefcase, title: 'Growth Opportunities', description: 'Clear career progression paths' },
    ];

    useEffect(() => { fetch('/api/careers').then(r => r.json()).then(data => { if (data?.length > 0) setCareers(data); }).catch(() => {}); }, []);

    return (
        <div className="min-h-screen bg-gray-50"><Navbar />
            <main className="pt-20">
                {/* Hero */}
                <section className="py-20 bg-gradient-to-br from-green-50 via-white to-emerald-50">
                    <div className="max-w-7xl mx-auto px-4 text-center">
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-100 rounded-full text-green-700 font-semibold text-sm mb-6"><Briefcase className="w-4 h-4" />Careers</div>
                        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Join Our <span className="gradient-text">Mission</span></h1>
                        <p className="text-xl text-gray-600 max-w-2xl mx-auto">Help us transform how people find their dream careers. We\'re always looking for talented individuals.</p>
                    </div>
                </section>
                {/* Benefits */}
                <section className="py-16 bg-white"><div className="max-w-7xl mx-auto px-4">
                    <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Why Work With Us?</h2>
                    <div className="grid md:grid-cols-4 gap-8">
                        {benefits.map((b, i) => (<div key={i} className="text-center">
                            <div className="w-14 h-14 gradient-bg rounded-2xl flex items-center justify-center mx-auto mb-4"><b.icon className="w-7 h-7 text-white" /></div>
                            <h3 className="font-bold text-gray-900 mb-2">{b.title}</h3>
                            <p className="text-gray-600 text-sm">{b.description}</p>
                        </div>))}
                    </div>
                </div></section>
                {/* Jobs */}
                <section className="py-16"><div className="max-w-4xl mx-auto px-4">
                    <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Open Positions</h2>
                    <div className="space-y-4">
                        {careers.map(c => (<div key={c.id} className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm hover:shadow-lg hover:border-blue-200 transition-all">
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                <div>
                                    <div className="flex items-center gap-2 mb-2">
                                        <span className="text-xs px-3 py-1 bg-blue-50 text-blue-600 rounded-lg font-semibold">{c.department}</span>
                                    </div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-2">{c.title}</h3>
                                    <p className="text-gray-600 text-sm mb-3">{c.description}</p>
                                    <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                                        <span className="flex items-center gap-1"><MapPin className="w-4 h-4" />{c.location}</span>
                                        <span className="flex items-center gap-1"><Clock className="w-4 h-4" />{c.type}</span>
                                        <span className="flex items-center gap-1"><DollarSign className="w-4 h-4" />{c.salary}</span>
                                    </div>
                                </div>
                                <button className="btn-primary py-3 px-6 whitespace-nowrap">Apply Now<ArrowRight className="w-4 h-4 ml-2" /></button>
                            </div>
                        </div>))}
                    </div>
                </div></section>
            </main>
            <Footer />
        </div>
    );
}
