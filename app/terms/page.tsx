'use client';

import React from 'react';
import Link from 'next/link';
import { Sparkles, FileText, Users, ShoppingCart, Ban, CheckCircle } from 'lucide-react';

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

export default function TermsPage() {
    return (
        <div className="min-h-screen bg-white"><Navbar />
            <main className="pt-20">
                <section className="py-16 bg-gradient-to-br from-blue-50 via-white to-indigo-50">
                    <div className="max-w-7xl mx-auto px-4 text-center">
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 rounded-full text-blue-700 font-semibold text-sm mb-6"><FileText className="w-4 h-4" />Terms</div>
                        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Terms of <span className="gradient-text">Service</span></h1>
                        <p className="text-xl text-gray-600 max-w-2xl mx-auto">Last updated: January 1, 2025</p>
                    </div>
                </section>
                <section className="py-16"><div className="max-w-4xl mx-auto px-4 prose prose-lg">
                    <div className="space-y-8">
                        <div className="bg-gray-50 rounded-2xl p-8">
                            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3"><Users className="w-6 h-6 text-blue-600" />1. Acceptance of Terms</h2>
                            <p className="text-gray-600">By accessing or using CareerForge AI, you agree to be bound by these Terms of Service. If you disagree with any part of these terms, you may not access our service.</p>
                        </div>
                        <div className="bg-gray-50 rounded-2xl p-8">
                            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3"><CheckCircle className="w-6 h-6 text-blue-600" />2. Use of Service</h2>
                            <p className="text-gray-600 mb-4">You agree to use CareerForge AI only for lawful purposes and in accordance with these Terms:</p>
                            <ul className="space-y-3 text-gray-600">
                                <li className="flex items-start gap-2"><CheckCircle className="w-5 h-5 text-emerald-500 mt-0.5" />You must be at least 18 years old to use this service</li>
                                <li className="flex items-start gap-2"><CheckCircle className="w-5 h-5 text-emerald-500 mt-0.5" />You are responsible for maintaining the security of your account</li>
                                <li className="flex items-start gap-2"><CheckCircle className="w-5 h-5 text-emerald-500 mt-0.5" />You must provide accurate information when creating an account</li>
                                <li className="flex items-start gap-2"><CheckCircle className="w-5 h-5 text-emerald-500 mt-0.5" />You may not use the service for any illegal or unauthorized purpose</li>
                            </ul>
                        </div>
                        <div className="bg-gray-50 rounded-2xl p-8" id="acceptable-use">
                            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3"><Ban className="w-6 h-6 text-blue-600" />3. Prohibited Activities</h2>
                            <p className="text-gray-600 mb-4">You may not:</p>
                            <ul className="space-y-3 text-gray-600">
                                <li className="flex items-start gap-2"><Ban className="w-5 h-5 text-red-500 mt-0.5" />Use the service to create fake or misleading resumes</li>
                                <li className="flex items-start gap-2"><Ban className="w-5 h-5 text-red-500 mt-0.5" />Attempt to gain unauthorized access to our systems</li>
                                <li className="flex items-start gap-2"><Ban className="w-5 h-5 text-red-500 mt-0.5" />Upload malicious code or content</li>
                                <li className="flex items-start gap-2"><Ban className="w-5 h-5 text-red-500 mt-0.5" />Resell or redistribute our service without permission</li>
                            </ul>
                        </div>
                        <div className="bg-gray-50 rounded-2xl p-8">
                            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3"><ShoppingCart className="w-6 h-6 text-blue-600" />4. Payment Terms</h2>
                            <ul className="space-y-3 text-gray-600">
                                <li className="flex items-start gap-2"><CheckCircle className="w-5 h-5 text-emerald-500 mt-0.5" />Subscription fees are billed in advance on a monthly or annual basis</li>
                                <li className="flex items-start gap-2"><CheckCircle className="w-5 h-5 text-emerald-500 mt-0.5" />You may cancel your subscription at any time</li>
                                <li className="flex items-start gap-2"><CheckCircle className="w-5 h-5 text-emerald-500 mt-0.5" />Refunds are available within 30 days of purchase</li>
                                <li className="flex items-start gap-2"><CheckCircle className="w-5 h-5 text-emerald-500 mt-0.5" />Prices may be updated with 30 days notice</li>
                            </ul>
                        </div>
                        <div className="text-center mt-12">
                            <p className="text-gray-600 mb-4">Questions about our terms?</p>
                            <Link href="/contact" className="btn-primary">Contact Us</Link>
                        </div>
                    </div>
                </div></section>
            </main>
            <Footer />
        </div>
    );
}
