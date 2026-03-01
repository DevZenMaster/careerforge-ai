'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Sparkles, Calendar, User, ArrowRight, Search, Clock, Tag } from 'lucide-react';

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

export default function BlogPage() {
    const [blogs, setBlogs] = useState([
        { id: '1', title: '10 Tips to Beat ATS Systems in 2025', excerpt: 'Learn the secrets to getting your resume past automated screening systems and into the hands of recruiters.', author: 'Sarah Chen', date: '2025-06-01', category: 'Resume Tips', image: 'https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=600&h=400&fit=crop', readTime: '5 min read' },
        { id: '2', title: 'The Future of AI in Recruitment', excerpt: 'How artificial intelligence is transforming the hiring process and what it means for job seekers.', author: 'Michael Park', date: '2025-05-28', category: 'Industry Trends', image: 'https://images.unsplash.com/photo-1581090464777-f3220bbe1b8b?w=600&h=400&fit=crop', readTime: '8 min read' },
        { id: '3', title: 'Remote Work: Crafting the Perfect Application', excerpt: 'Special considerations and strategies for applying to remote positions in today\'s competitive market.', author: 'Emily Johnson', date: '2025-05-25', category: 'Career Advice', image: 'https://images.unsplash.com/photo-1573497161223-d9c42d7b0bad?w=600&h=400&fit=crop', readTime: '6 min read' },
        { id: '4', title: 'How to Highlight Soft Skills on Your Resume', excerpt: 'Soft skills are increasingly important. Learn how to showcase them effectively on your resume.', author: 'David Kim', date: '2025-05-20', category: 'Resume Tips', image: 'https://images.unsplash.com/photo-1544717297-fa95b6ee9643?w=600&h=400&fit=crop', readTime: '4 min read' },
    ]);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => { fetch('/api/blogs').then(r => r.json()).then(data => { if (data?.length > 0) setBlogs(data); }).catch(() => {}); }, []);

    const filtered = blogs.filter(b => b.title.toLowerCase().includes(searchTerm.toLowerCase()) || b.category.toLowerCase().includes(searchTerm.toLowerCase()));

    return (
        <div className="min-h-screen bg-gray-50"><Navbar />
            <main className="pt-20">
                {/* Hero */}
                <section className="py-16 bg-gradient-to-br from-indigo-50 via-white to-purple-50">
                    <div className="max-w-7xl mx-auto px-4 text-center">
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-100 rounded-full text-indigo-700 font-semibold text-sm mb-6"><Sparkles className="w-4 h-4" />Blog</div>
                        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Career Insights & <span className="gradient-text">Expert Tips</span></h1>
                        <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">Expert advice and industry insights to help you succeed in your job search.</p>
                        <div className="max-w-md mx-auto relative"><Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" /><input type="text" placeholder="Search articles..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="input-field pl-12" /></div>
                    </div>
                </section>
                {/* Posts */}
                <section className="py-16"><div className="max-w-7xl mx-auto px-4">
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filtered.map(b => (<article key={b.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all group border border-gray-100">
                            <div className="aspect-video overflow-hidden"><img src={b.image} alt={b.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" /></div>
                            <div className="p-6">
                                <div className="flex items-center gap-3 mb-3">
                                    <span className="text-xs px-3 py-1 bg-blue-50 text-blue-600 rounded-full font-semibold">{b.category}</span>
                                    <span className="text-xs text-gray-400 flex items-center gap-1"><Clock className="w-3 h-3" />{b.readTime}</span>
                                </div>
                                <h2 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">{b.title}</h2>
                                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{b.excerpt}</p>
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2 text-sm text-gray-500"><User className="w-4 h-4" />{b.author}</div>
                                    <div className="flex items-center gap-2 text-sm text-gray-500"><Calendar className="w-4 h-4" />{b.date}</div>
                                </div>
                            </div>
                        </article>))}
                    </div>
                </div></section>
            </main>
            <Footer />
        </div>
    );
}
