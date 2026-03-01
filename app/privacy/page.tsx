'use client';

import React from 'react';
import Link from 'next/link';
import { Sparkles, Shield, Lock, Eye, Database, Globe, CheckCircle } from 'lucide-react';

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

export default function PrivacyPage() {
    return (
        <div className="min-h-screen bg-white"><Navbar />
            <main className="pt-20">
                <section className="py-16 bg-gradient-to-br from-emerald-50 via-white to-teal-50">
                    <div className="max-w-7xl mx-auto px-4 text-center">
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-100 rounded-full text-emerald-700 font-semibold text-sm mb-6"><Shield className="w-4 h-4" />Privacy</div>
                        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Privacy <span className="gradient-text">Policy</span></h1>
                        <p className="text-xl text-gray-600 max-w-2xl mx-auto">Last updated: January 1, 2025</p>
                    </div>
                </section>
                <section className="py-16"><div className="max-w-4xl mx-auto px-4 prose prose-lg">
                    <div className="space-y-8">
                        <div className="bg-gray-50 rounded-2xl p-8">
                            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3"><Database className="w-6 h-6 text-blue-600" />Information We Collect</h2>
                            <ul className="space-y-3 text-gray-600">
                                <li className="flex items-start gap-2"><CheckCircle className="w-5 h-5 text-emerald-500 mt-0.5" />Account information (name, email, password)</li>
                                <li className="flex items-start gap-2"><CheckCircle className="w-5 h-5 text-emerald-500 mt-0.5" />Resume and job application data you submit</li>
                                <li className="flex items-start gap-2"><CheckCircle className="w-5 h-5 text-emerald-500 mt-0.5" />Usage data and analytics</li>
                                <li className="flex items-start gap-2"><CheckCircle className="w-5 h-5 text-emerald-500 mt-0.5" />Device and browser information</li>
                            </ul>
                        </div>
                        <div className="bg-gray-50 rounded-2xl p-8">
                            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3"><Eye className="w-6 h-6 text-blue-600" />How We Use Your Information</h2>
                            <ul className="space-y-3 text-gray-600">
                                <li className="flex items-start gap-2"><CheckCircle className="w-5 h-5 text-emerald-500 mt-0.5" />Provide and improve our AI-powered services</li>
                                <li className="flex items-start gap-2"><CheckCircle className="w-5 h-5 text-emerald-500 mt-0.5" />Analyze resumes and provide personalized recommendations</li>
                                <li className="flex items-start gap-2"><CheckCircle className="w-5 h-5 text-emerald-500 mt-0.5" />Send service updates and marketing communications</li>
                                <li className="flex items-start gap-2"><CheckCircle className="w-5 h-5 text-emerald-500 mt-0.5" />Protect against fraud and ensure security</li>
                            </ul>
                        </div>
                        <div className="bg-gray-50 rounded-2xl p-8">
                            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3"><Lock className="w-6 h-6 text-blue-600" />Data Security</h2>
                            <p className="text-gray-600 mb-4">We implement industry-standard security measures to protect your data:</p>
                            <ul className="space-y-3 text-gray-600">
                                <li className="flex items-start gap-2"><CheckCircle className="w-5 h-5 text-emerald-500 mt-0.5" />End-to-end encryption for all data transfers</li>
                                <li className="flex items-start gap-2"><CheckCircle className="w-5 h-5 text-emerald-500 mt-0.5" />Secure data centers with SOC 2 compliance</li>
                                <li className="flex items-start gap-2"><CheckCircle className="w-5 h-5 text-emerald-500 mt-0.5" />Regular security audits and penetration testing</li>
                                <li className="flex items-start gap-2"><CheckCircle className="w-5 h-5 text-emerald-500 mt-0.5" />Access controls and authentication requirements</li>
                            </ul>
                        </div>
                        <div className="bg-gray-50 rounded-2xl p-8">
                            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3"><Globe className="w-6 h-6 text-blue-600" />Your Rights</h2>
                            <p className="text-gray-600 mb-4">You have the right to:</p>
                            <ul className="space-y-3 text-gray-600">
                                <li className="flex items-start gap-2"><CheckCircle className="w-5 h-5 text-emerald-500 mt-0.5" />Access, update, or delete your personal data</li>
                                <li className="flex items-start gap-2"><CheckCircle className="w-5 h-5 text-emerald-500 mt-0.5" />Opt-out of marketing communications</li>
                                <li className="flex items-start gap-2"><CheckCircle className="w-5 h-5 text-emerald-500 mt-0.5" />Request a copy of your data (data portability)</li>
                                <li className="flex items-start gap-2"><CheckCircle className="w-5 h-5 text-emerald-500 mt-0.5" />Lodge a complaint with a supervisory authority</li>
                            </ul>
                        </div>
                        <div className="text-center mt-12">
                            <p className="text-gray-600 mb-4">Questions about our privacy practices?</p>
                            <Link href="/contact" className="btn-primary">Contact Us</Link>
                        </div>
                    </div>
                </div></section>
            </main>
            <Footer />
        </div>
    );
}
