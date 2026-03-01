'use client';

import React from 'react';
import Link from 'next/link';
import { Sparkles, Users, Target, Award, Heart, Globe, ArrowRight, Twitter, Linkedin, Github, Mail } from 'lucide-react';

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
    return (
        <footer className="bg-gray-900 text-gray-300 py-12"><div className="max-w-7xl mx-auto px-4 text-center"><p className="text-gray-500 text-sm">© 2025 CareerForge AI. All rights reserved.</p></div></footer>
    );
}

export default function AboutPage() {
    const team = [
        { name: 'Sarah Chen', role: 'CEO & Co-Founder', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop' },
        { name: 'Michael Park', role: 'CTO & Co-Founder', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop' },
        { name: 'Emily Johnson', role: 'Head of AI', image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop' },
        { name: 'David Kim', role: 'Head of Product', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop' },
    ];
    const values = [
        { icon: Target, title: 'Mission-Driven', description: 'We are on a mission to democratize career success through AI technology.' },
        { icon: Heart, title: 'User-Centric', description: 'Every feature we build starts with understanding our users needs.' },
        { icon: Award, title: 'Excellence', description: 'We strive for excellence in everything we do, from code to customer service.' },
        { icon: Globe, title: 'Inclusive', description: 'We believe everyone deserves access to career-advancing tools.' },
    ];
    return (
        <div className="min-h-screen bg-white"><Navbar />
            <main className="pt-20">
                {/* Hero */}
                <section className="py-20 bg-gradient-to-br from-blue-50 via-white to-indigo-50">
                    <div className="max-w-7xl mx-auto px-4 text-center">
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 rounded-full text-blue-700 font-semibold text-sm mb-6"><Users className="w-4 h-4" />About Us</div>
                        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">Empowering Careers <span className="gradient-text">Worldwide</span></h1>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto">We are building the future of career development with AI-powered tools that help job seekers land their dream roles.</p>
                    </div>
                </section>
                {/* Story */}
                <section className="py-20"><div className="max-w-4xl mx-auto px-4">
                    <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
                    <div className="prose prose-lg text-gray-600 space-y-4">
                        <p>CareerForge AI was founded in 2023 by a team of career coaches, HR professionals, and AI engineers who saw a gap in the job market. Too many talented individuals were being overlooked by automated screening systems simply because their resumes weren\'t optimized.</p>
                        <p>We set out to level the playing field by creating AI-powered tools that help everyone present their best professional selves. Today, we\'ve helped over 50,000 job seekers improve their resumes and land interviews at top companies worldwide.</p>
                        <p>Our mission is simple: to democratize access to career success. We believe that with the right tools and guidance, anyone can achieve their professional dreams.</p>
                    </div>
                </div></section>
                {/* Values */}
                <section className="py-20 bg-gray-50"><div className="max-w-7xl mx-auto px-4">
                    <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Our Values</h2>
                    <div className="grid md:grid-cols-4 gap-8">
                        {values.map((v, i) => (<div key={i} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                            <div className="w-12 h-12 gradient-bg rounded-xl flex items-center justify-center mb-4"><v.icon className="w-6 h-6 text-white" /></div>
                            <h3 className="text-lg font-bold text-gray-900 mb-2">{v.title}</h3>
                            <p className="text-gray-600 text-sm">{v.description}</p>
                        </div>))}
                    </div>
                </div></section>
                {/* Team */}
                <section className="py-20"><div className="max-w-7xl mx-auto px-4">
                    <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Meet Our Team</h2>
                    <div className="grid md:grid-cols-4 gap-8">
                        {team.map((t, i) => (<div key={i} className="text-center">
                            <img src={t.image} alt={t.name} className="w-32 h-32 rounded-full mx-auto mb-4 object-cover" />
                            <h3 className="font-bold text-gray-900">{t.name}</h3>
                            <p className="text-gray-600 text-sm">{t.role}</p>
                        </div>))}
                    </div>
                </div></section>
                {/* CTA */}
                <section className="py-20 gradient-bg"><div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-3xl font-bold text-white mb-6">Join Our Journey</h2>
                    <p className="text-white/80 mb-8">Be part of the career revolution. Start optimizing your resume today.</p>
                    <Link href="/auth/signup" className="inline-flex items-center gap-2 bg-white text-blue-600 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-gray-100">Get Started Free<ArrowRight className="w-5 h-5" /></Link>
                </div></section>
            </main>
            <Footer />
        </div>
    );
}
