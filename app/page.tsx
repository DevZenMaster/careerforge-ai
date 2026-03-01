'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
    Sparkles, ArrowRight, FileCheck, Target, Brain, Zap, Shield, BarChart3,
    Star, Menu, X, Twitter, Linkedin, Github, Mail, CheckCircle
} from 'lucide-react';

// ============================================
// NAVBAR COMPONENT
// ============================================
function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { href: '/features', label: 'Features' },
        { href: '/job-match', label: 'ATS Score' },
        { href: '/templates', label: 'Templates' },
        { href: '/pricing', label: 'Pricing' },
    ];

    return (
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'bg-white/95 backdrop-blur-xl shadow-lg shadow-gray-100/50' : 'bg-transparent'}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    <Link href="/" className="flex items-center gap-3 group">
                        <div className="w-10 h-10 gradient-bg rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30 group-hover:shadow-blue-500/50 transition-shadow">
                            <Sparkles className="w-6 h-6 text-white" />
                        </div>
                        <span className="text-2xl font-bold gradient-text">CareerForge AI</span>
                    </Link>
                    <div className="hidden md:flex items-center gap-8">
                        {navLinks.map(link => (<Link key={link.href} href={link.href} className="nav-link text-base">{link.label}</Link>))}
                    </div>
                    <div className="hidden md:flex items-center gap-4">
                        <Link href="/auth/signin" className="nav-link text-base">Sign In</Link>
                        <Link href="/auth/signup" className="btn-secondary text-sm py-2.5 px-5">Get Started</Link>
                        <Link href="/job-match" className="btn-primary text-sm py-2.5 px-5"><Sparkles className="w-4 h-4 mr-2" />Try AI Analysis</Link>
                    </div>
                    <button onClick={() => setIsOpen(!isOpen)} className="md:hidden p-2 rounded-xl hover:bg-gray-100">
                        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>
            </div>
            {isOpen && (
                <div className="md:hidden bg-white border-t border-gray-100 shadow-xl">
                    <div className="px-4 py-6 space-y-4">
                        {navLinks.map(link => (<Link key={link.href} href={link.href} onClick={() => setIsOpen(false)} className="block py-3 text-gray-600 hover:text-blue-600 font-medium text-lg">{link.label}</Link>))}
                        <div className="pt-4 border-t border-gray-100 space-y-3">
                            <Link href="/auth/signin" className="block w-full text-center py-3 text-gray-600 font-medium">Sign In</Link>
                            <Link href="/auth/signup" className="btn-secondary w-full">Get Started Free</Link>
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
}

// ============================================
// HERO SECTION
// ============================================
function HeroSection() {
    return (
        <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-indigo-50" />
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-1/4 -left-40 w-80 h-80 bg-blue-400/20 rounded-full blur-3xl animate-pulse" />
                <div className="absolute bottom-1/4 -right-40 w-96 h-96 bg-indigo-400/20 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}} />
            </div>
            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <div className="text-center lg:text-left">
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100/80 backdrop-blur-sm rounded-full text-blue-700 font-semibold text-sm mb-8">
                            <Sparkles className="w-4 h-4" />AI-Powered Career Transformation
                        </div>
                        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 leading-[1.1] mb-8">
                            Land Your <span className="gradient-text">Dream Job</span> with AI
                        </h1>
                        <p className="text-xl md:text-2xl text-gray-600 mb-10 leading-relaxed max-w-xl">
                            CareerForge AI analyzes your resume, matches you with perfect opportunities, and provides actionable insights.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12">
                            <Link href="/job-match" className="btn-primary text-lg py-4 px-8"><FileCheck className="w-5 h-5 mr-2" />Check ATS Score</Link>
                            <Link href="/auth/signup" className="btn-secondary text-lg py-4 px-8">Get Started Free<ArrowRight className="w-5 h-5 ml-2" /></Link>
                        </div>
                        <div className="flex flex-wrap justify-center lg:justify-start gap-8">
                            {[{value:'50K+',label:'Resumes Analyzed'},{value:'95%',label:'Success Rate'},{value:'4.9',label:'User Rating',icon:Star}].map((stat,i)=>(
                                <div key={i} className="text-center">
                                    <div className="text-3xl md:text-4xl font-bold text-gray-900 flex items-center gap-1">{stat.value}{stat.icon&&<stat.icon className="w-6 h-6 text-yellow-500 fill-yellow-500"/>}</div>
                                    <div className="text-sm text-gray-500 font-medium">{stat.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="relative hidden lg:block">
                        <div className="relative">
                            <div className="absolute inset-0 gradient-bg rounded-3xl blur-3xl opacity-20 animate-pulse" />
                            <div className="relative bg-white rounded-3xl shadow-2xl shadow-gray-200/50 overflow-hidden border border-gray-100">
                                <img src="https://images.unsplash.com/photo-1544717297-fa95b6ee9643?w=800&h=600&fit=crop" alt="Professional" className="w-full h-auto" />
                                <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-xl rounded-2xl p-5 shadow-xl border border-white/50">
                                    <div className="flex items-center gap-4">
                                        <div className="w-14 h-14 bg-gradient-to-br from-green-400 to-emerald-500 rounded-2xl flex items-center justify-center shadow-lg shadow-green-500/30"><Target className="w-7 h-7 text-white" /></div>
                                        <div><div className="text-sm text-gray-500 font-medium">ATS Compatibility</div><div className="text-3xl font-bold text-green-600">94% Match</div></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

// ============================================
// FEATURES PREVIEW
// ============================================
function FeaturesPreview() {
    const features = [
        {icon:FileCheck,title:'ATS Score Analysis',description:'Get instant feedback on your resume performance.',color:'from-blue-500 to-blue-600',shadow:'shadow-blue-500/30'},
        {icon:Target,title:'Smart Job Matching',description:'AI finds perfect job opportunities for your skills.',color:'from-emerald-500 to-green-600',shadow:'shadow-emerald-500/30'},
        {icon:Brain,title:'AI Resume Analysis',description:'Deep learning provides actionable improvements.',color:'from-purple-500 to-indigo-600',shadow:'shadow-purple-500/30'},
    ];
    return (
        <section className="py-24 bg-gray-50/50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 rounded-full text-blue-700 font-semibold text-sm mb-6"><Sparkles className="w-4 h-4" />Powerful Features</div>
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Everything you need to <span className="gradient-text">succeed</span></h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">AI-powered tools to optimize your resume and accelerate your career.</p>
                </div>
                <div className="grid md:grid-cols-3 gap-8">
                    {features.map((f,i)=>(
                        <div key={i} className="feature-card group">
                            <div className={`w-16 h-16 bg-gradient-to-br ${f.color} rounded-2xl flex items-center justify-center mb-6 shadow-lg ${f.shadow} group-hover:scale-110 transition-transform duration-500`}><f.icon className="w-8 h-8 text-white" /></div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">{f.title}</h3>
                            <p className="text-gray-600">{f.description}</p>
                        </div>
                    ))}
                </div>
                <div className="text-center mt-12"><Link href="/features" className="btn-secondary">View All Features<ArrowRight className="w-5 h-5 ml-2" /></Link></div>
            </div>
        </section>
    );
}

// ============================================
// PRICING PREVIEW
// ============================================
function PricingPreview() {
    const plans = [
        {name:'Free',price:'$0',period:'forever',features:['3 Resume analyses','1 Basic template','ATS score check'],cta:'Get Started',popular:false},
        {name:'Pro',price:'$19',period:'per month',features:['Unlimited analyses','All premium templates','AI job matching','Priority support'],cta:'Start Free Trial',popular:true},
        {name:'Enterprise',price:'$49',period:'per month',features:['Everything in Pro','Team management','Custom templates','API access'],cta:'Contact Sales',popular:false},
    ];
    return (
        <section className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-100 rounded-full text-amber-700 font-semibold text-sm mb-6"><Sparkles className="w-4 h-4" />Pricing</div>
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Choose your <span className="gradient-text">plan</span></h2>
                </div>
                <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                    {plans.map((p,i)=>(
                        <div key={i} className={`relative bg-white rounded-3xl p-8 transition-all duration-500 ${p.popular?'border-2 border-blue-500 shadow-2xl shadow-blue-500/20 scale-105 z-10':'border-2 border-gray-100 shadow-lg'}`}>
                            {p.popular&&<div className="absolute -top-4 left-1/2 -translate-x-1/2"><span className="gradient-bg text-white text-sm font-bold px-4 py-1.5 rounded-full shadow-lg">Most Popular</span></div>}
                            <h3 className="text-xl font-bold text-gray-900 mb-2">{p.name}</h3>
                            <div className="flex items-baseline gap-1 mb-4"><span className="text-5xl font-bold text-gray-900">{p.price}</span><span className="text-gray-500">/{p.period}</span></div>
                            <ul className="space-y-3 mb-8">
                                {p.features.map((f,j)=>(<li key={j} className="flex items-center gap-3"><CheckCircle className={`w-5 h-5 ${p.popular?'text-blue-600':'text-emerald-500'}`} /><span className="text-gray-700">{f}</span></li>))}
                            </ul>
                            <button className={`w-full py-4 rounded-xl font-semibold ${p.popular?'btn-primary':'btn-secondary'}`}>{p.cta}</button>
                        </div>
                    ))}
                </div>
                <div className="text-center mt-12"><Link href="/pricing" className="text-blue-600 hover:text-blue-700 font-medium">View detailed pricing<ArrowRight className="w-4 h-4 inline ml-1" /></Link></div>
            </div>
        </section>
    );
}

// ============================================
// FOOTER
// ============================================
function Footer() {
    const links = {
        Product:[{href:'/features',label:'Features'},{href:'/job-match',label:'Job Match'},{href:'/templates',label:'Templates'},{href:'/pricing',label:'Pricing'}],
        Company:[{href:'/about',label:'About'},{href:'/blog',label:'Blog'},{href:'/careers',label:'Careers'},{href:'/contact',label:'Contact'}],
        Legal:[{href:'/privacy',label:'Privacy'},{href:'/terms',label:'Terms'},{href:'/security',label:'Security'}],
    };
    return (
        <footer className="bg-gray-900 text-gray-300 pt-20 pb-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid md:grid-cols-4 gap-12 mb-16">
                    <div>
                        <div className="flex items-center gap-3 mb-6"><div className="w-10 h-10 gradient-bg rounded-xl flex items-center justify-center"><Sparkles className="w-6 h-6 text-white" /></div><span className="text-2xl font-bold text-white">CareerForge AI</span></div>
                        <p className="text-gray-400 mb-6">Transform your career with AI-powered resume analysis and job matching.</p>
                        <div className="flex gap-4">{[Twitter,Linkedin,Github,Mail].map((Icon,i)=>(<a key={i} href="#" className="w-10 h-10 bg-gray-800 rounded-xl flex items-center justify-center hover:bg-blue-600 transition-colors"><Icon className="w-5 h-5" /></a>))}</div>
                    </div>
                    {Object.entries(links).map(([cat,items])=>(<div key={cat}><h4 className="text-white font-bold mb-6">{cat}</h4><ul className="space-y-3">{items.map(l=>(<li key={l.href}><Link href={l.href} className="hover:text-white transition-colors">{l.label}</Link></li>))}</ul></div>))}
                </div>
                <div className="border-t border-gray-800 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
                    <p className="text-gray-500 text-sm">© 2025 CareerForge AI. All rights reserved.</p>
                    <div className="flex gap-6 text-sm"><Link href="/privacy" className="hover:text-white">Privacy</Link><Link href="/terms" className="hover:text-white">Terms</Link></div>
                </div>
            </div>
        </footer>
    );
}

// ============================================
// MAIN PAGE
// ============================================
export default function HomePage() {
    return (
        <div className="min-h-screen">
            <Navbar />
            <main>
                <HeroSection />
                <FeaturesPreview />
                <PricingPreview />
            </main>
            <Footer />
        </div>
    );
}
