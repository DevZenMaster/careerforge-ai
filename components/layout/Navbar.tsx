/**
 * Navbar Component
 * Main navigation with responsive design
 */
'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Menu, X, Sparkles, User, LogOut } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/common/Button';

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const { user, isAuthenticated, signOut } = useAuth();

    const navLinks = [
        { href: '/', label: 'Home' },
        { href: '/features', label: 'ATS Score' },
        { href: '/job-match', label: 'Job Match' },
        { href: '/templates', label: 'Templates' },
        { href: '/pricing', label: 'Pricing' },
    ];

    return (
        <nav className="fixed top-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                            <Sparkles className="w-5 h-5 text-white" />
                        </div>
                        <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              CareerForge AI
            </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-8">
                        {navLinks.map(link => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="text-gray-600 hover:text-blue-600 transition-colors font-medium"
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>

                    {/* Desktop Auth Buttons */}
                    <div className="hidden md:flex items-center gap-3">
                        {isAuthenticated ? (
                            <>
                                <Link href="/dashboard">
                                    <Button variant="ghost" size="sm">
                                        <User className="w-4 h-4 mr-2" />
                                        {user?.name || 'Dashboard'}
                                    </Button>
                                </Link>
                                {user?.role === 'admin' && (
                                    <Link href="/admin/users">
                                        <Button variant="secondary" size="sm">Admin</Button>
                                    </Link>
                                )}
                                <Button variant="ghost" size="sm" onClick={signOut}>
                                    <LogOut className="w-4 h-4" />
                                </Button>
                            </>
                        ) : (
                            <>
                                <Link href="/auth/signin">
                                    <Button variant="ghost" size="sm">Sign In</Button>
                                </Link>
                                <Link href="/auth/signup">
                                    <Button variant="outline" size="sm">Get Started</Button>
                                </Link>
                            </>
                        )}
                        <Link href="/features">
                            <Button variant="primary" size="sm">
                                <Sparkles className="w-4 h-4 mr-2" />
                                CareerForge Intelligence
                            </Button>
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden bg-white border-t border-gray-100">
                    <div className="px-4 py-4 space-y-3">
                        {navLinks.map(link => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="block py-2 text-gray-600 hover:text-blue-600 transition-colors font-medium"
                                onClick={() => setIsOpen(false)}
                            >
                                {link.label}
                            </Link>
                        ))}
                        <div className="pt-4 border-t border-gray-100 space-y-3">
                            {isAuthenticated ? (
                                <>
                                    <Link href="/dashboard" className="block">
                                        <Button variant="secondary" className="w-full">Dashboard</Button>
                                    </Link>
                                    <Button variant="ghost" className="w-full" onClick={signOut}>
                                        Sign Out
                                    </Button>
                                </>
                            ) : (
                                <>
                                    <Link href="/auth/signin" className="block">
                                        <Button variant="ghost" className="w-full">Sign In</Button>
                                    </Link>
                                    <Link href="/auth/signup" className="block">
                                        <Button variant="outline" className="w-full">Get Started</Button>
                                    </Link>
                                </>
                            )}
                            <Button variant="primary" className="w-full">
                                <Sparkles className="w-4 h-4 mr-2" />
                                CareerForge Intelligence
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
}

export default Navbar;
