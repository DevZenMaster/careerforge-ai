'use client';

import React from 'react';
import Link from 'next/link';
import { Sparkles, FileText, Scale, Shield, Users } from 'lucide-react';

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

export default function LegalPage() {
    const sections = [
        { icon: FileText, title: 'Terms of Service', description: 'Read our terms of service that govern your use of CareerForge AI.', href: '/terms' },
        { icon: Shield, title: 'Privacy Policy', description: 'Learn how we collect, use, and protect your personal information.', href: '/privacy' },
        { icon: Scale, title: 'Cookie Policy', description: 'Understand how we use cookies and similar technologies.', href: '/privacy#cookies' },
        { icon: Users, title: 'Acceptable Use', description: 'Guidelines for acceptable use of our services and platform.', href: '/terms#acceptable-use' },
    ];

    return (
        <div className="min-h-screen bg-gray-50"><Navbar />
            <main className="pt-20">
                <section className="py-16 bg-gradient-to-br from-gray-50 via-white to-gray-50">
                    <div className="max-w-7xl mx-auto px-4 text-center">
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-full text-gray-700 font-semibold text-sm mb-6"><Scale className="w-4 h-4" />Legal</div>
                        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Legal <span className="gradient-text">Information</span></h1>
                        <p className="text-xl text-gray-600 max-w-2xl mx-auto">Important legal documents governing your use of CareerForge AI.</p>
                    </div>
                </section>
                <section className="py-16"><div className="max-w-4xl mx-auto px-4">
                    <div className="grid md:grid-cols-2 gap-6">
                        {sections.map((s, i) => (<Link key={i} href={s.href} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-lg hover:border-blue-200 transition-all">
                            <div className="w-12 h-12 gradient-bg rounded-xl flex items-center justify-center mb-4"><s.icon className="w-6 h-6 text-white" /></div>
                            <h2 className="text-xl font-bold text-gray-900 mb-2">{s.title}</h2>
                            <p className="text-gray-600">{s.description}</p>
                        </Link>))}
                    </div>
                </div></section>
            </main>
            <Footer />
        </div>
    );
}
