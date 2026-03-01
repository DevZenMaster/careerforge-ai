'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Sparkles, FileText, Star, Download, Eye, ArrowRight, Twitter, Linkedin, Github, Mail } from 'lucide-react';

function Navbar() {
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-white shadow-lg">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div className="flex items-center justify-between h-20">
                <Link href="/" className="flex items-center gap-3"><div className="w-10 h-10 gradient-bg rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30"><Sparkles className="w-6 h-6 text-white" /></div><span className="text-2xl font-bold gradient-text">CareerForge AI</span></Link>
                <div className="hidden md:flex items-center gap-8"><Link href="/features" className="nav-link">Features</Link><Link href="/job-match" className="nav-link">ATS Score</Link><Link href="/templates" className="text-blue-600 font-semibold">Templates</Link><Link href="/pricing" className="nav-link">Pricing</Link></div>
                <div className="hidden md:flex items-center gap-4"><Link href="/auth/signin" className="nav-link">Sign In</Link><Link href="/auth/signup" className="btn-primary text-sm py-2.5 px-5">Get Started</Link></div>
            </div></div>
        </nav>
    );
}

function Footer() {
    return (
        <footer className="bg-gray-900 text-gray-300 py-12"><div className="max-w-7xl mx-auto px-4 text-center">
            <div className="flex items-center justify-center gap-3 mb-4"><div className="w-8 h-8 gradient-bg rounded-lg flex items-center justify-center"><Sparkles className="w-5 h-5 text-white" /></div><span className="text-xl font-bold text-white">CareerForge AI</span></div>
            <p className="text-gray-500 text-sm">© 2025 CareerForge AI. All rights reserved.</p>
        </div></footer>
    );
}

export default function TemplatesPage() {
    const [templates, setTemplates] = useState([
        { id: '1', name: 'Professional', category: 'Business', rating: 4.8, downloads: 15420, image: 'https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=400&h=500&fit=crop', description: 'Clean and modern design perfect for corporate roles' },
        { id: '2', name: 'Creative', category: 'Design', rating: 4.9, downloads: 12350, image: 'https://images.unsplash.com/photo-1581090464777-f3220bbe1b8b?w=400&h=500&fit=crop', description: 'Stand out with a unique design for creative industries' },
        { id: '3', name: 'Executive', category: 'Executive', rating: 4.7, downloads: 8920, image: 'https://images.unsplash.com/photo-1601132359864-c974e79890ac?w=400&h=500&fit=crop', description: 'Sophisticated template for senior-level positions' },
        { id: '4', name: 'Tech', category: 'Technology', rating: 4.9, downloads: 21500, image: 'https://images.unsplash.com/photo-1544717297-fa95b6ee9643?w=400&h=500&fit=crop', description: 'Optimized for software engineers and tech roles' },
        { id: '5', name: 'Minimal', category: 'General', rating: 4.6, downloads: 9800, image: 'https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=400&h=500&fit=crop', description: 'Simple and elegant design for any industry' },
        { id: '6', name: 'Academic', category: 'Education', rating: 4.8, downloads: 6500, image: 'https://images.unsplash.com/photo-1581090464777-f3220bbe1b8b?w=400&h=500&fit=crop', description: 'Perfect for researchers and academics' },
    ]);
    const [selectedCategory, setSelectedCategory] = useState('All');

    useEffect(() => { fetch('/api/templates').then(r => r.json()).then(data => { if (data?.length > 0) setTemplates(data); }).catch(() => {}); }, []);

    const categories = ['All', ...new Set(templates.map(t => t.category))];
    const filtered = selectedCategory === 'All' ? templates : templates.filter(t => t.category === selectedCategory);

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />
            <main className="pt-20">
                {/* Hero */}
                <section className="py-16 bg-gradient-to-br from-purple-50 via-white to-indigo-50">
                    <div className="max-w-7xl mx-auto px-4 text-center">
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-100 rounded-full text-purple-700 font-semibold text-sm mb-6"><FileText className="w-4 h-4" />Resume Templates</div>
                        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Professional Templates for <span className="gradient-text">Every Career</span></h1>
                        <p className="text-xl text-gray-600 max-w-2xl mx-auto">Choose from our collection of ATS-optimized templates designed by hiring experts.</p>
                    </div>
                </section>

                {/* Templates */}
                <section className="py-16">
                    <div className="max-w-7xl mx-auto px-4">
                        {/* Filter */}
                        <div className="flex flex-wrap justify-center gap-2 mb-12">
                            {categories.map(cat => (
                                <button key={cat} onClick={() => setSelectedCategory(cat)} className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${selectedCategory === cat ? 'gradient-bg text-white shadow-lg shadow-blue-500/30' : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'}`}>{cat}</button>
                            ))}
                        </div>

                        {/* Grid */}
                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                            {filtered.map(t => (
                                <div key={t.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all group border border-gray-100 hover:border-blue-200">
                                    <div className="relative aspect-[3/4] bg-gray-100 overflow-hidden">
                                        <img src={t.image} alt={t.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all flex items-end justify-center pb-6 gap-3">
                                            <button className="px-4 py-2 bg-white text-gray-900 rounded-xl text-sm font-semibold flex items-center gap-2 shadow-lg"><Eye className="w-4 h-4" />Preview</button>
                                            <button className="px-4 py-2 gradient-bg text-white rounded-xl text-sm font-semibold flex items-center gap-2 shadow-lg"><Download className="w-4 h-4" />Use</button>
                                        </div>
                                    </div>
                                    <div className="p-6">
                                        <div className="flex items-center justify-between mb-3">
                                            <span className="text-xs px-3 py-1.5 bg-blue-50 text-blue-600 rounded-lg font-semibold">{t.category}</span>
                                            <div className="flex items-center gap-1"><Star className="w-4 h-4 text-yellow-500 fill-yellow-500" /><span className="text-sm text-gray-600 font-medium">{t.rating}</span></div>
                                        </div>
                                        <h3 className="text-xl font-bold text-gray-900 mb-2">{t.name}</h3>
                                        <p className="text-gray-600 text-sm mb-3">{t.description}</p>
                                        <p className="text-sm text-gray-400 flex items-center gap-1"><Download className="w-4 h-4" />{t.downloads?.toLocaleString()} downloads</p>
                                    </div>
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
