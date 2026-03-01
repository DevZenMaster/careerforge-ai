/**
 * API Service - Centralized API calls
 * Handles all HTTP requests to the backend
 */

const API_BASE = '/api';

// Generic fetch wrapper with error handling
async function fetchAPI<T>(endpoint: string, options?: RequestInit): Promise<T> {
    const url = `${API_BASE}${endpoint}`;
    const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;

    const headers: HeadersInit = {
        'Content-Type': 'application/json',
        ...(token && { Authorization: `Bearer ${token}` }),
        ...options?.headers,
    };

    const response = await fetch(url, {
        ...options,
        headers,
    });

    if (!response.ok) {
        const error = await response.json().catch(() => ({ error: 'Request failed' }));
        throw new Error(error.error || 'Request failed');
    }

    return response.json();
}

// Auth API
export const authAPI = {
    signIn: (email: string, password: string) =>
        fetchAPI<{ token: string; user: any }>('/auth/signin', {
            method: 'POST',
            body: JSON.stringify({ email, password }),
        }),

    signUp: (data: { name: string; email: string; password: string }) =>
        fetchAPI<{ token: string; user: any }>('/auth/signup', {
            method: 'POST',
            body: JSON.stringify(data),
        }),

    forgotPassword: (email: string) =>
        fetchAPI<{ message: string }>('/auth/forgot-password', {
            method: 'POST',
            body: JSON.stringify({ email }),
        }),

    me: () => fetchAPI<{ user: any }>('/auth/me'),
};

// Users API
export const usersAPI = {
    getAll: () => fetchAPI<any[]>('/users'),
    getById: (id: string) => fetchAPI<any>(`/users/${id}`),
    create: (data: any) => fetchAPI<any>('/users', { method: 'POST', body: JSON.stringify(data) }),
    update: (id: string, data: any) => fetchAPI<any>(`/users/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
    delete: (id: string) => fetchAPI<any>(`/users/${id}`, { method: 'DELETE' }),
};

// Templates API
export const templatesAPI = {
    getAll: () => fetchAPI<any[]>('/templates'),
    getById: (id: string) => fetchAPI<any>(`/templates/${id}`),
    create: (data: any) => fetchAPI<any>('/templates', { method: 'POST', body: JSON.stringify(data) }),
    update: (id: string, data: any) => fetchAPI<any>(`/templates/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
    delete: (id: string) => fetchAPI<any>(`/templates/${id}`, { method: 'DELETE' }),
};

// Blogs API
export const blogsAPI = {
    getAll: () => fetchAPI<any[]>('/blogs'),
    getById: (id: string) => fetchAPI<any>(`/blogs/${id}`),
    create: (data: any) => fetchAPI<any>('/blogs', { method: 'POST', body: JSON.stringify(data) }),
    update: (id: string, data: any) => fetchAPI<any>(`/blogs/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
    delete: (id: string) => fetchAPI<any>(`/blogs/${id}`, { method: 'DELETE' }),
};

// Careers API
export const careersAPI = {
    getAll: () => fetchAPI<any[]>('/careers'),
    getById: (id: string) => fetchAPI<any>(`/careers/${id}`),
    create: (data: any) => fetchAPI<any>('/careers', { method: 'POST', body: JSON.stringify(data) }),
    update: (id: string, data: any) => fetchAPI<any>(`/careers/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
    delete: (id: string) => fetchAPI<any>(`/careers/${id}`, { method: 'DELETE' }),
};

// Job Match API (AI-powered)
export const jobMatchAPI = {
    analyzeResume: (resumeText: string) =>
        fetchAPI<{ score: number; suggestions: string[]; keywords: string[] }>('/job-match/analyze', {
            method: 'POST',
            body: JSON.stringify({ resumeText }),
        }),

    matchJobs: (resumeText: string, jobDescriptions: string[]) =>
        fetchAPI<{ matches: any[] }>('/job-match/match', {
            method: 'POST',
            body: JSON.stringify({ resumeText, jobDescriptions }),
        }),

    getATSScore: (resumeText: string, jobDescription: string) =>
        fetchAPI<{ score: number; feedback: string; improvements: string[] }>('/job-match/ats-score', {
            method: 'POST',
            body: JSON.stringify({ resumeText, jobDescription }),
        }),
};

// Notifications API
export const notificationsAPI = {
    getAll: () => fetchAPI<any[]>('/notifications'),
    markRead: (id: string) => fetchAPI<any>(`/notifications/${id}/read`, { method: 'PUT' }),
    delete: (id: string) => fetchAPI<any>(`/notifications/${id}`, { method: 'DELETE' }),
};

export default {
    auth: authAPI,
    users: usersAPI,
    templates: templatesAPI,
    blogs: blogsAPI,
    careers: careersAPI,
    jobMatch: jobMatchAPI,
    notifications: notificationsAPI,
};
