'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Sparkles, Target, Upload, Loader2, CheckCircle, AlertCircle, Brain, FileCheck, ArrowRight, Twitter, Linkedin, Github, Mail } from 'lucide-react';

function Navbar() {
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-white shadow-lg">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div className="flex items-center justify-between h-20">
                <Link href="/" className="flex items-center gap-3"><div className="w-10 h-10 gradient-bg rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30"><Sparkles className="w-6 h-6 text-white" /></div><span className="text-2xl font-bold gradient-text">CareerForge AI</span></Link>
                <div className="hidden md:flex items-center gap-8"><Link href="/features" className="nav-link">Features</Link><Link href="/job-match" className="text-blue-600 font-semibold">ATS Score</Link><Link href="/templates" className="nav-link">Templates</Link><Link href="/pricing" className="nav-link">Pricing</Link></div>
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

export default function JobMatchPage() {
    const [resumeText, setResumeText] = useState('');
    const [jobDescription, setJobDescription] = useState('');
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState<any>(null);
    const [error, setError] = useState('');

    const handleAnalyze = async () => {
        if (!resumeText.trim() || !jobDescription.trim()) { setError('Please enter both resume text and job description'); return; }
        setLoading(true); setError(''); setResult(null);
        try {
            const response = await fetch('/api/job-match/ats-score', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ resumeText, jobDescription }) });
            const data = await response.json();
            if (response.ok) { setResult(data); } else { setError(data.error || 'Analysis failed'); }
        } catch { setError('Network error'); } finally { setLoading(false); }
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />
            <main className="pt-20">
                {/* Hero */}
                <section className="py-16 bg-gradient-to-br from-emerald-50 via-white to-blue-50">
                    <div className="max-w-7xl mx-auto px-4 text-center">
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-100 rounded-full text-emerald-700 font-semibold text-sm mb-6"><Target className="w-4 h-4" />AI-Powered Analysis</div>
                        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Get Your <span className="gradient-text">ATS Score</span> Instantly</h1>
                        <p className="text-xl text-gray-600 max-w-2xl mx-auto">Paste your resume and job description to get AI-powered analysis and improvement suggestions.</p>
                    </div>
                </section>

                {/* Main Content */}
                <section className="py-16">
                    <div className="max-w-7xl mx-auto px-4">
                        <div className="grid lg:grid-cols-2 gap-10">
                            {/* Input */}
                            <div className="space-y-6">
                                <div className="bg-white rounded-2xl border-2 border-gray-100 p-6 shadow-sm hover:shadow-lg hover:border-blue-200 transition-all">
                                    <div className="flex items-center gap-3 mb-4"><div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center"><Upload className="w-5 h-5 text-blue-600" /></div><h3 className="font-bold text-gray-900 text-lg">Your Resume</h3></div>
                                    <textarea value={resumeText} onChange={(e) => setResumeText(e.target.value)} placeholder="Paste your resume text here..." className="input-field h-48 resize-none" />
                                </div>
                                <div className="bg-white rounded-2xl border-2 border-gray-100 p-6 shadow-sm hover:shadow-lg hover:border-emerald-200 transition-all">
                                    <div className="flex items-center gap-3 mb-4"><div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center"><Target className="w-5 h-5 text-emerald-600" /></div><h3 className="font-bold text-gray-900 text-lg">Job Description</h3></div>
                                    <textarea value={jobDescription} onChange={(e) => setJobDescription(e.target.value)} placeholder="Paste the job description here..." className="input-field h-48 resize-none" />
                                </div>
                                <button onClick={handleAnalyze} disabled={loading} className="btn-primary w-full text-lg py-4">
                                    {loading ? <><Loader2 className="w-5 h-5 mr-2 animate-spin" />Analyzing...</> : <><Sparkles className="w-5 h-5 mr-2" />Analyze Match</>}
                                </button>
                                {error && <div className="flex items-center gap-3 p-4 bg-red-50 text-red-700 rounded-xl border border-red-100"><AlertCircle className="w-5 h-5" /><p className="font-medium">{error}</p></div>}
                            </div>

                            {/* Results */}
                            <div className={`bg-white rounded-2xl border-2 p-8 transition-all ${result ? 'border-blue-500 shadow-xl shadow-blue-500/10' : 'border-gray-100'}`}>
                                <h3 className="font-bold text-gray-900 text-lg mb-6">Analysis Results</h3>
                                {loading ? (
                                    <div className="flex flex-col items-center justify-center py-16">
                                        <div className="w-20 h-20 gradient-bg rounded-full flex items-center justify-center mb-6 animate-pulse"><Brain className="w-10 h-10 text-white" /></div>
                                        <p className="text-gray-600 font-medium">AI is analyzing your resume...</p>
                                    </div>
                                ) : result ? (
                                    <div className="space-y-6">
                                        <div className="text-center">
                                            <div className="inline-flex items-center justify-center w-36 h-36 rounded-full gradient-bg shadow-xl shadow-blue-500/30 mb-4"><span className="text-5xl font-bold text-white">{result.score}%</span></div>
                                            <p className="text-lg font-semibold text-gray-900">ATS Compatibility Score</p>
                                        </div>
                                        <div className="bg-blue-50 rounded-xl p-5 border border-blue-100">
                                            <h4 className="font-bold text-gray-900 mb-2">AI Feedback</h4>
                                            <p className="text-gray-700">{result.feedback}</p>
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-gray-900 mb-4">Suggested Improvements</h4>
                                            <ul className="space-y-3">{result.improvements?.map((item: string, i: number) => (<li key={i} className="flex items-start gap-3"><CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" /><span className="text-gray-700">{item}</span></li>))}</ul>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="text-center py-16 text-gray-400"><Target className="w-20 h-20 mx-auto mb-6 opacity-30" /><p className="text-lg">Enter your resume and job description to get your ATS score</p></div>
                                )}
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
}
