'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Sparkles, Mail, ArrowLeft, CheckCircle, Loader2 } from 'lucide-react';

export default function ForgotPasswordPage() {
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const response = await fetch('/api/auth/forgot-password', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email }),
            });

            if (response.ok) {
                setSubmitted(true);
            } else {
                const data = await response.json();
                setError(data.error || 'Failed to send reset email');
            }
        } catch {
            setError('Network error. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center relative overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-indigo-50" />
            <div className="absolute top-1/4 -left-40 w-80 h-80 bg-blue-400/20 rounded-full blur-3xl" />
            <div className="absolute bottom-1/4 -right-40 w-96 h-96 bg-indigo-400/20 rounded-full blur-3xl" />

            <div className="relative w-full max-w-md mx-4">
                {/* Logo */}
                <Link href="/" className="flex items-center justify-center gap-3 mb-10">
                    <div className="w-12 h-12 gradient-bg rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/30">
                        <Sparkles className="w-7 h-7 text-white" />
                    </div>
                    <span className="text-3xl font-bold gradient-text">CareerForge AI</span>
                </Link>

                {/* Card */}
                <div className="bg-white rounded-3xl shadow-2xl shadow-gray-200/50 border border-gray-100 p-10">
                    {submitted ? (
                        <div className="text-center">
                            <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
                                <CheckCircle className="w-10 h-10 text-emerald-600" />
                            </div>
                            <h1 className="text-3xl font-bold text-gray-900 mb-3">Check your email</h1>
                            <p className="text-gray-600 mb-8">
                                We've sent password reset instructions to <strong className="text-gray-900">{email}</strong>
                            </p>
                            <Link href="/auth/signin" className="btn-secondary w-full py-4">
                                <ArrowLeft className="w-5 h-5 mr-2" />
                                Back to Sign In
                            </Link>
                        </div>
                    ) : (
                        <>
                            <div className="text-center mb-8">
                                <h1 className="text-3xl font-bold text-gray-900 mb-2">Forgot password?</h1>
                                <p className="text-gray-600">No worries! Enter your email and we'll send reset instructions.</p>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
                                    <div className="relative">
                                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                        <input
                                            type="email"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            placeholder="you@example.com"
                                            required
                                            className="input-field pl-12"
                                        />
                                    </div>
                                </div>

                                {error && (
                                    <div className="p-4 bg-red-50 text-red-700 rounded-xl text-sm font-medium border border-red-100">
                                        {error}
                                    </div>
                                )}

                                <button type="submit" disabled={loading} className="btn-primary w-full text-lg py-4">
                                    {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Send Reset Link'}
                                </button>
                            </form>

                            <Link href="/auth/signin" className="flex items-center justify-center gap-2 text-gray-600 hover:text-gray-900 mt-8 font-medium">
                                <ArrowLeft className="w-4 h-4" />
                                Back to Sign In
                            </Link>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}
