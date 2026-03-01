'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Sparkles, Mail, Phone, MapPin, Send, MessageSquare, Clock, CheckCircle, Loader2 } from 'lucide-react';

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

export default function ContactPage() {
    const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
    const [loading, setLoading] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        await new Promise(r => setTimeout(r, 1500));
        setLoading(false);
        setSubmitted(true);
    };

    const contactInfo = [
        { icon: Mail, label: 'Email', value: 'support@careerforge.ai', href: 'mailto:support@careerforge.ai' },
        { icon: Phone, label: 'Phone', value: '+1 (555) 123-4567', href: 'tel:+15551234567' },
        { icon: MapPin, label: 'Address', value: '123 AI Street, San Francisco, CA 94102' },
        { icon: Clock, label: 'Hours', value: 'Mon-Fri, 9AM-6PM PST' },
    ];

    return (
        <div className="min-h-screen bg-gray-50"><Navbar />
            <main className="pt-20">
                {/* Hero */}
                <section className="py-16 bg-gradient-to-br from-blue-50 via-white to-indigo-50">
                    <div className="max-w-7xl mx-auto px-4 text-center">
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 rounded-full text-blue-700 font-semibold text-sm mb-6"><MessageSquare className="w-4 h-4" />Contact Us</div>
                        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Get in <span className="gradient-text">Touch</span></h1>
                        <p className="text-xl text-gray-600 max-w-2xl mx-auto">Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.</p>
                    </div>
                </section>
                {/* Contact */}
                <section className="py-16"><div className="max-w-6xl mx-auto px-4">
                    <div className="grid lg:grid-cols-2 gap-12">
                        {/* Form */}
                        <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
                            {submitted ? (
                                <div className="text-center py-12">
                                    <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6"><CheckCircle className="w-10 h-10 text-emerald-600" /></div>
                                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Message Sent!</h2>
                                    <p className="text-gray-600">Thank you for reaching out. We'll get back to you within 24 hours.</p>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div className="grid md:grid-cols-2 gap-6">
                                        <div><label className="block text-sm font-semibold text-gray-700 mb-2">Name</label><input type="text" required value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="input-field" /></div>
                                        <div><label className="block text-sm font-semibold text-gray-700 mb-2">Email</label><input type="email" required value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="input-field" /></div>
                                    </div>
                                    <div><label className="block text-sm font-semibold text-gray-700 mb-2">Subject</label><input type="text" required value={formData.subject} onChange={(e) => setFormData({...formData, subject: e.target.value})} className="input-field" /></div>
                                    <div><label className="block text-sm font-semibold text-gray-700 mb-2">Message</label><textarea rows={5} required value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})} className="input-field resize-none" /></div>
                                    <button type="submit" disabled={loading} className="btn-primary w-full py-4">{loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <><Send className="w-5 h-5 mr-2" />Send Message</>}</button>
                                </form>
                            )}
                        </div>
                        {/* Info */}
                        <div className="space-y-6">
                            {contactInfo.map((c, i) => (<div key={i} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 flex items-start gap-4">
                                <div className="w-12 h-12 gradient-bg rounded-xl flex items-center justify-center flex-shrink-0"><c.icon className="w-6 h-6 text-white" /></div>
                                <div>
                                    <h3 className="font-bold text-gray-900 mb-1">{c.label}</h3>
                                    {c.href ? <a href={c.href} className="text-blue-600 hover:underline">{c.value}</a> : <p className="text-gray-600">{c.value}</p>}
                                </div>
                            </div>))}
                        </div>
                    </div>
                </div></section>
            </main>
            <Footer />
        </div>
    );
}
