/**
 * Providers - Client-side providers wrapper
 * Wraps the app with necessary context providers
 */
'use client';

import { AuthProvider } from '@/context/AuthContext';

export function Providers({ children }: { children: React.ReactNode }) {
    return <AuthProvider>{children}</AuthProvider>;
}
