'use client';

import React from 'react';
import Link from 'next/link';
import { Sparkles, FileCheck, Target, Brain, Zap, Shield, BarChart3, ArrowRight, CheckCircle, Menu, X, Twitter, Linkedin, Github, Mail } from 'lucide-react';
import { useState, useEffect } from 'react';

function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    useEffect(() => { const h = () => setScrolled(window.scrollY > 20); window.addEventListener('scroll', h); return () => window.removeEventListener('scroll', h); }, []);
    return (
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'bg-white/95 backdrop-blur-xl shadow-lg' : 'bg-white'}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div className="flex items-center justify-between h-20">
                <Link href="/" className="flex items-center gap-3"><div className="w-10 h-10 gradient-bg rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30"><Sparkles className="w-6 h-6 text-white" /></div><span className="text-2xl font-bold gradient-text">CareerForge AI</span></Link>
                <div className="hidden md:flex items-center gap-8"><Link href="/features" className="text-blue-600 font-semibold">Features</Link><Link href="/job-match" className="nav-link">ATS Score</Link><Link href="/templates" className="nav-link">Templates</Link><Link href="/pricing" className="nav-link">Pricing</Link></div>
                <div className="hidden md:flex items-center gap-4"><Link href="/auth/signin" className="nav-link">Sign In</Link><Link href="/auth/signup" className="btn-primary text-sm py-2.5 px-5">Get Started</Link></div>
            </div></div>
        </nav>
    );
}

function Footer() {
    return (
        <footer className="bg-gray-900 text-gray-300 py-12"><div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="flex items-center justify-center gap-3 mb-4"><div className="w-8 h-8 gradient-bg rounded-lg flex items-center justify-center"><Sparkles className="w-5 h-5 text-white" /></div><span className="text-xl font-bold text-white">CareerForge AI</span></div>
            <p className="text-gray-400 mb-6">Transform your career with AI</p>
            <div className="flex justify-center gap-4 mb-6">{[Twitter,Linkedin,Github,Mail].map((Icon,i)=>(<a key={i} href="#" className="w-10 h-10 bg-gray-800 rounded-xl flex items-center justify-center hover:bg-blue-600 transition-colors"><Icon className="w-5 h-5" /></a>))}</div>
            <p className="text-gray-500 text-sm">© 2025 CareerForge AI. All rights reserved.</p>
        </div></footer>
    );
}

export default function FeaturesPage() {
    const features = [
        {icon:FileCheck,title:'ATS Score Analysis',description:'Get instant, detailed feedback on how your resume performs against Applicant Tracking Systems. Our AI scans for keywords, formatting issues, and optimization opportunities.',color:'from-blue-500 to-blue-600',shadow:'shadow-blue-500/30',benefits:['Keyword optimization','Format validation','Score breakdown','Improvement tips']},
        {icon:Target,title:'Smart Job Matching',description:'AI-powered matching algorithm analyzes your skills, experience, and preferences to find perfect job opportunities tailored specifically for you.',color:'from-emerald-500 to-green-600',shadow:'shadow-emerald-500/30',benefits:['Personalized matches','Skill gap analysis','Salary insights','Company culture fit']},
        {icon:Brain,title:'AI Resume Analysis',description:'Deep learning algorithms analyze every aspect of your resume and provide actionable recommendations to improve your chances of landing interviews.',color:'from-purple-500 to-indigo-600',shadow:'shadow-purple-500/30',benefits:['Content analysis','Achievement highlighting','Industry standards','Competitive insights']},
        {icon:Zap,title:'Instant Optimization',description:'One-click improvements powered by AI to transform your resume. Get suggestions for better phrasing, stronger action verbs, and impactful achievements.',color:'from-amber-500 to-orange-600',shadow:'shadow-amber-500/30',benefits:['One-click fixes','Action verb suggestions','Achievement quantification','Industry keywords']},
        {icon:Shield,title:'Privacy First',description:'Your data security is our priority. All resume data is encrypted, processed securely, and never shared with third parties.',color:'from-rose-500 to-red-600',shadow:'shadow-rose-500/30',benefits:['End-to-end encryption','GDPR compliant','Data deletion','No third-party sharing']},
        {icon:BarChart3,title:'Analytics Dashboard',description:'Track your job search progress with detailed analytics. Monitor application status, interview success rates, and career growth metrics.',color:'from-cyan-500 to-teal-600',shadow:'shadow-cyan-500/30',benefits:['Application tracking','Success metrics','Progress reports','Goal setting']},
    ];

    return (
        <div className="min-h-screen bg-white">
            <Navbar />
            <main className="pt-20">
                {/* Hero */}
                <section className="py-20 bg-gradient-to-br from-blue-50 via-white to-indigo-50">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 rounded-full text-blue-700 font-semibold text-sm mb-6"><Sparkles className="w-4 h-4" />All Features</div>
                        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">Powerful Features for <span className="gradient-text">Career Success</span></h1>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-10">Everything you need to optimize your resume, find perfect jobs, and accelerate your career growth.</p>
                        <Link href="/job-match" className="btn-primary text-lg py-4 px-8"><FileCheck className="w-5 h-5 mr-2" />Try ATS Analysis Free</Link>
                    </div>
                </section>

                {/* Features Grid */}
                <section className="py-24">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="space-y-24">
                            {features.map((f,i)=>(
                                <div key={i} className={`grid lg:grid-cols-2 gap-12 items-center ${i%2===1?'lg:flex-row-reverse':''}`}>
                                    <div className={i%2===1?'lg:order-2':''}>
                                        <div className={`w-20 h-20 bg-gradient-to-br ${f.color} rounded-3xl flex items-center justify-center mb-6 shadow-xl ${f.shadow}`}><f.icon className="w-10 h-10 text-white" /></div>
                                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{f.title}</h2>
                                        <p className="text-lg text-gray-600 mb-8">{f.description}</p>
                                        <ul className="grid grid-cols-2 gap-4">
                                            {f.benefits.map((b,j)=>(<li key={j} className="flex items-center gap-3"><CheckCircle className="w-5 h-5 text-green-500" /><span className="text-gray-700 font-medium">{b}</span></li>))}
                                        </ul>
                                    </div>
                                    <div className={`bg-gradient-to-br ${f.color} rounded-3xl p-1 ${i%2===1?'lg:order-1':''}`}>
                                        <div className="bg-white rounded-[22px] p-8 h-full">
                                            <div className="aspect-video bg-gray-100 rounded-xl flex items-center justify-center"><f.icon className="w-24 h-24 text-gray-300" /></div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CTA */}
                <section className="py-20 gradient-bg">
                    <div className="max-w-4xl mx-auto px-4 text-center">
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Ready to Transform Your Career?</h2>
                        <p className="text-xl text-white/80 mb-8">Join thousands of professionals who have landed their dream jobs with CareerForge AI.</p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link href="/auth/signup" className="bg-white text-blue-600 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-gray-100 transition-colors">Get Started Free</Link>
                            <Link href="/pricing" className="bg-white/10 text-white border-2 border-white/30 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white/20 transition-colors">View Pricing</Link>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
}
