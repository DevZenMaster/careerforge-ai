'use client';

import React from 'react';
import Link from 'next/link';
import { Sparkles, Shield, Lock, Server, Eye, CheckCircle, AlertTriangle } from 'lucide-react';

function Navbar() {
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-white shadow-lg"><div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div className="flex items-center justify-between h-20">
            <Link href="/" className="flex items-center gap-3"><div className="w-10 h-10 gradient-bg rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30"><Sparkles className="w-6 h-6 text-white" /></div><span className="text-2xl font-bold gradient-text">CareerForge AI</span></Link>
            <div className="hidden md:flex items-center gap-4"><Link href="/auth/signin" className="nav-link">Sign In</Link><Link href="/auth/signup" className="btn-primary text-sm py-2.5 px-5">Get Started</Link></div>
        </div></div></nav>
    );
}

function Footer() {
    return (<footer className="bg-gray-900 text-gray-300 py-12"><div className="max-w-7xl mx-auto px-4 text-center"><p className="text-gray-500 text-sm">© 2025 CareerForge AI. All rights reserved.</p></div></footer>);
}

export default function SecurityPage() {
    const securityFeatures = [
        { icon: Lock, title: 'End-to-End Encryption', description: 'All data is encrypted in transit and at rest using AES-256 encryption.' },
        { icon: Server, title: 'Secure Infrastructure', description: 'Our servers are hosted in SOC 2 Type II certified data centers.' },
        { icon: Eye, title: 'Access Controls', description: 'Role-based access controls ensure only authorized personnel access data.' },
        { icon: Shield, title: 'Regular Audits', description: 'We conduct regular security audits and penetration testing.' },
    ];
    const certifications = ['SOC 2 Type II', 'GDPR Compliant', 'CCPA Compliant', 'ISO 27001'];

    return (
        <div className="min-h-screen bg-white"><Navbar />
            <main className="pt-20">
                <section className="py-16 bg-gradient-to-br from-red-50 via-white to-orange-50">
                    <div className="max-w-7xl mx-auto px-4 text-center">
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-100 rounded-full text-red-700 font-semibold text-sm mb-6"><Shield className="w-4 h-4" />Security</div>
                        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Security <span className="gradient-text">First</span></h1>
                        <p className="text-xl text-gray-600 max-w-2xl mx-auto">Your data security is our top priority. Learn about the measures we take to protect your information.</p>
                    </div>
                </section>
                {/* Features */}
                <section className="py-16"><div className="max-w-7xl mx-auto px-4">
                    <div className="grid md:grid-cols-2 gap-8">
                        {securityFeatures.map((f, i) => (<div key={i} className="bg-gray-50 rounded-2xl p-8">
                            <div className="w-14 h-14 gradient-bg rounded-2xl flex items-center justify-center mb-6"><f.icon className="w-7 h-7 text-white" /></div>
                            <h2 className="text-xl font-bold text-gray-900 mb-3">{f.title}</h2>
                            <p className="text-gray-600">{f.description}</p>
                        </div>))}
                    </div>
                </div></section>
                {/* Certifications */}
                <section className="py-16 bg-gray-50"><div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-3xl font-bold text-gray-900 mb-8">Compliance & Certifications</h2>
                    <div className="flex flex-wrap justify-center gap-4">
                        {certifications.map((c, i) => (<div key={i} className="bg-white px-6 py-3 rounded-full shadow-sm border border-gray-100 flex items-center gap-2"><CheckCircle className="w-5 h-5 text-emerald-500" /><span className="font-semibold text-gray-700">{c}</span></div>))}
                    </div>
                </div></section>
                {/* Report */}
                <section className="py-16"><div className="max-w-4xl mx-auto px-4 text-center">
                    <div className="bg-amber-50 rounded-2xl p-8 border border-amber-100">
                        <AlertTriangle className="w-12 h-12 text-amber-500 mx-auto mb-4" />
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">Report a Security Issue</h2>
                        <p className="text-gray-600 mb-6">If you discover a security vulnerability, please report it to our security team immediately.</p>
                        <a href="mailto:security@careerforge.ai" className="btn-primary">Contact Security Team</a>
                    </div>
                </div></section>
            </main>
            <Footer />
        </div>
    );
}
