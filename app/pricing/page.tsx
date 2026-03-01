'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Sparkles, Check, X, Zap, Crown, Building, ArrowRight, Twitter, Linkedin, Github, Mail } from 'lucide-react';

function Navbar() {
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-white shadow-lg">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div className="flex items-center justify-between h-20">
                <Link href="/" className="flex items-center gap-3"><div className="w-10 h-10 gradient-bg rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30"><Sparkles className="w-6 h-6 text-white" /></div><span className="text-2xl font-bold gradient-text">CareerForge AI</span></Link>
                <div className="hidden md:flex items-center gap-8"><Link href="/features" className="nav-link">Features</Link><Link href="/job-match" className="nav-link">ATS Score</Link><Link href="/templates" className="nav-link">Templates</Link><Link href="/pricing" className="text-blue-600 font-semibold">Pricing</Link></div>
                <div className="hidden md:flex items-center gap-4"><Link href="/auth/signin" className="nav-link">Sign In</Link><Link href="/auth/signup" className="btn-primary text-sm py-2.5 px-5">Get Started</Link></div>
            </div></div>
        </nav>
    );
}

function Footer() {
    return (
        <footer className="bg-gray-900 text-gray-300 py-12"><div className="max-w-7xl mx-auto px-4 text-center">
            <p className="text-gray-500 text-sm">© 2025 CareerForge AI. All rights reserved.</p>
        </div></footer>
    );
}

export default function PricingPage() {
    const [annual, setAnnual] = useState(false);
    const plans = [
        { name: 'Free', icon: Zap, price: { monthly: 0, annual: 0 }, description: 'Get started with basic features', features: [{ name: '3 Resume analyses per month', included: true }, { name: '1 Basic template', included: true }, { name: 'ATS score check', included: true }, { name: 'Email support', included: true }, { name: 'AI job matching', included: false }, { name: 'Cover letter generator', included: false }, { name: 'Priority support', included: false }], cta: 'Get Started', popular: false },
        { name: 'Pro', icon: Sparkles, price: { monthly: 19, annual: 15 }, description: 'Perfect for active job seekers', features: [{ name: 'Unlimited analyses', included: true }, { name: 'All premium templates', included: true }, { name: 'ATS score check', included: true }, { name: 'AI job matching', included: true }, { name: 'Cover letter generator', included: true }, { name: 'LinkedIn optimization', included: true }, { name: 'Priority support', included: true }], cta: 'Start Free Trial', popular: true },
        { name: 'Enterprise', icon: Crown, price: { monthly: 49, annual: 39 }, description: 'For teams and organizations', features: [{ name: 'Everything in Pro', included: true }, { name: 'Team management', included: true }, { name: 'Custom templates', included: true }, { name: 'API access', included: true }, { name: 'Dedicated account manager', included: true }, { name: 'Custom integrations', included: true }, { name: 'SSO & advanced security', included: true }], cta: 'Contact Sales', popular: false },
    ];

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />
            <main className="pt-20">
                {/* Hero */}
                <section className="py-16 bg-gradient-to-br from-amber-50 via-white to-orange-50">
                    <div className="max-w-7xl mx-auto px-4 text-center">
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-100 rounded-full text-amber-700 font-semibold text-sm mb-6"><Sparkles className="w-4 h-4" />Pricing Plans</div>
                        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Choose the <span className="gradient-text">Perfect Plan</span></h1>
                        <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-10">Start free and upgrade as you grow. All plans include our core AI features.</p>
                        {/* Toggle */}
                        <div className="inline-flex items-center gap-4 p-1.5 bg-white rounded-full shadow-lg border border-gray-100">
                            <button onClick={() => setAnnual(false)} className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all ${!annual ? 'gradient-bg text-white' : 'text-gray-600'}`}>Monthly</button>
                            <button onClick={() => setAnnual(true)} className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all ${annual ? 'gradient-bg text-white' : 'text-gray-600'}`}>Annual <span className="text-emerald-500 ml-1">-20%</span></button>
                        </div>
                    </div>
                </section>

                {/* Plans */}
                <section className="py-16">
                    <div className="max-w-7xl mx-auto px-4">
                        <div className="grid md:grid-cols-3 gap-8">
                            {plans.map((p, i) => (
                                <div key={i} className={`relative bg-white rounded-3xl p-8 transition-all ${p.popular ? 'border-2 border-blue-500 shadow-2xl shadow-blue-500/20 scale-105 z-10' : 'border-2 border-gray-100 shadow-lg'}`}>
                                    {p.popular && <div className="absolute -top-4 left-1/2 -translate-x-1/2"><span className="gradient-bg text-white text-sm font-bold px-4 py-1.5 rounded-full shadow-lg">Most Popular</span></div>}
                                    <div className="flex items-center gap-3 mb-4">
                                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${p.popular ? 'gradient-bg' : 'bg-gray-100'}`}><p.icon className={`w-6 h-6 ${p.popular ? 'text-white' : 'text-gray-600'}`} /></div>
                                        <h3 className="text-2xl font-bold text-gray-900">{p.name}</h3>
                                    </div>
                                    <div className="flex items-baseline gap-1 mb-2">
                                        <span className="text-5xl font-bold text-gray-900">${annual ? p.price.annual : p.price.monthly}</span>
                                        <span className="text-gray-500">/month</span>
                                    </div>
                                    <p className="text-gray-600 mb-6">{p.description}</p>
                                    <ul className="space-y-4 mb-8">
                                        {p.features.map((f, j) => (
                                            <li key={j} className="flex items-center gap-3">
                                                {f.included ? <Check className={`w-5 h-5 ${p.popular ? 'text-blue-600' : 'text-emerald-500'}`} /> : <X className="w-5 h-5 text-gray-300" />}
                                                <span className={f.included ? 'text-gray-700' : 'text-gray-400'}>{f.name}</span>
                                            </li>
                                        ))}
                                    </ul>
                                    <button className={`w-full py-4 rounded-xl font-semibold text-lg ${p.popular ? 'btn-primary' : 'btn-secondary'}`}>{p.cta}</button>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* FAQ */}
                <section className="py-16 bg-white">
                    <div className="max-w-3xl mx-auto px-4">
                        <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Frequently Asked Questions</h2>
                        <div className="space-y-6">
                            {[
                                { q: 'Can I cancel my subscription anytime?', a: 'Yes, you can cancel anytime. Your access will continue until the end of your billing period.' },
                                { q: 'Is there a free trial for Pro?', a: 'Yes! Pro comes with a 14-day free trial. No credit card required.' },
                                { q: 'What payment methods do you accept?', a: 'We accept all major credit cards, PayPal, and bank transfers for Enterprise plans.' },
                                { q: 'Do you offer refunds?', a: 'Yes, we offer a 30-day money-back guarantee for all paid plans.' },
                            ].map((faq, i) => (
                                <div key={i} className="bg-gray-50 rounded-2xl p-6">
                                    <h3 className="font-bold text-gray-900 mb-2">{faq.q}</h3>
                                    <p className="text-gray-600">{faq.a}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
}
