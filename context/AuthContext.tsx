/**
 * AuthContext - Authentication state management
 * Provides user authentication across the application
 */
'use client';

import React, { createContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { authAPI } from '@/services/api';

interface User {
    id: string;
    name: string;
    email: string;
    role: string;
}

interface AuthContextType {
    user: User | null;
    loading: boolean;
    isAuthenticated: boolean;
    signIn: (email: string, password: string) => Promise<void>;
    signUp: (name: string, email: string, password: string) => Promise<void>;
    signOut: () => void;
    checkAuth: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    const checkAuth = useCallback(async () => {
        const token = localStorage.getItem('token');
        if (!token) {
            setLoading(false);
            return;
        }

        try {
            const { user } = await authAPI.me();
            setUser(user);
        } catch (error) {
            localStorage.removeItem('token');
            setUser(null);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        checkAuth();
    }, [checkAuth]);

    const signIn = async (email: string, password: string) => {
        const { token, user } = await authAPI.signIn(email, password);
        localStorage.setItem('token', token);
        setUser(user);
    };

    const signUp = async (name: string, email: string, password: string) => {
        const { token, user } = await authAPI.signUp({ name, email, password });
        localStorage.setItem('token', token);
        setUser(user);
    };

    const signOut = () => {
        localStorage.removeItem('token');
        setUser(null);
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                isAuthenticated: !!user,
                signIn,
                signUp,
                signOut,
                checkAuth,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}
