'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
    Users, FileText, Newspaper, Briefcase, Plus, Pencil, Trash2, Search,
    Sparkles, ChevronRight, X, Loader2, Home, MapPin, DollarSign, Eye, EyeOff
} from 'lucide-react';

function AdminSidebar({ active }: { active: string }) {
    const items = [
        { id: 'users', label: 'Users', icon: Users, href: '/admin/users' },
        { id: 'templates', label: 'Templates', icon: FileText, href: '/admin/templates' },
        { id: 'blog', label: 'Blog Posts', icon: Newspaper, href: '/admin/blog' },
        { id: 'careers', label: 'Careers', icon: Briefcase, href: '/admin/careers' },
    ];
    return (
        <aside className="fixed left-0 top-0 bottom-0 w-72 bg-white border-r border-gray-100 hidden lg:flex flex-col">
            <div className="p-6 border-b border-gray-100"><Link href="/" className="flex items-center gap-3"><div className="w-10 h-10 gradient-bg rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30"><Sparkles className="w-6 h-6 text-white" /></div><span className="text-xl font-bold gradient-text">Admin Panel</span></Link></div>
            <nav className="flex-1 p-4">{items.map(item => (<Link key={item.id} href={item.href} className={`flex items-center gap-3 px-4 py-3.5 rounded-xl mb-2 transition-all ${active === item.id ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-50'}`}><item.icon className="w-5 h-5" /><span className="font-medium">{item.label}</span>{active === item.id && <ChevronRight className="w-5 h-5 ml-auto" />}</Link>))}</nav>
            <div className="p-4 border-t border-gray-100"><Link href="/dashboard" className="flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-xl"><Home className="w-5 h-5" /><span className="font-medium">Dashboard</span></Link></div>
        </aside>
    );
}

function Modal({ isOpen, onClose, title, children }: any) {
    if (!isOpen) return null;
    return (<div className="fixed inset-0 z-50 flex items-center justify-center"><div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} /><div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-lg mx-4"><div className="flex items-center justify-between px-6 py-5 border-b border-gray-100"><h3 className="text-xl font-bold text-gray-900">{title}</h3><button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-xl"><X className="w-5 h-5 text-gray-500" /></button></div><div className="p-6 max-h-[70vh] overflow-y-auto">{children}</div></div></div>);
}

export default function AdminCareersPage() {
    const router = useRouter();
    const [careers, setCareers] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [showModal, setShowModal] = useState(false);
    const [editing, setEditing] = useState<any>(null);
    const [formData, setFormData] = useState({ title: '', department: '', location: '', type: 'Full-time', salary: '', description: '', active: true });
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (!token) { router.push('/auth/signin'); return; }
        fetch('/api/auth/me', { headers: { Authorization: `Bearer ${token}` } })
            .then(r => r.json()).then(({ user }) => {
            if (!['admin', 'hr'].includes(user?.role)) router.push('/dashboard');
            else fetchData();
        }).catch(() => router.push('/auth/signin'));
    }, [router]);

    const fetchData = async () => { const res = await fetch('/api/careers'); if (res.ok) setCareers(await res.json()); setLoading(false); };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault(); setSaving(true); setError('');
        const token = localStorage.getItem('token');
        try {
            const res = await fetch(editing ? `/api/careers/${editing.id}` : '/api/careers', {
                method: editing ? 'PUT' : 'POST',
                headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
                body: JSON.stringify(formData),
            });
            if (res.ok) { setShowModal(false); setEditing(null); fetchData(); }
            else setError((await res.json()).error || 'Failed');
        } catch { setError('Network error'); } finally { setSaving(false); }
    };

    const handleDelete = async (id: string) => {
        if (!confirm('Delete?')) return;
        const token = localStorage.getItem('token');
        await fetch(`/api/careers/${id}`, { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } });
        fetchData();
    };

    const filtered = careers.filter(c => c.title?.toLowerCase().includes(searchTerm.toLowerCase()));

    return (
        <div className="min-h-screen bg-gray-50">
            <AdminSidebar active="careers" />
            <div className="lg:pl-72">
                <div className="max-w-6xl mx-auto px-6 py-10">
                    <div className="flex items-center justify-between mb-8">
                        <div><h1 className="text-3xl font-bold text-gray-900 mb-1">Career Management</h1><p className="text-gray-600">Manage job postings</p></div>
                        <button onClick={() => { setEditing(null); setFormData({ title: '', department: '', location: '', type: 'Full-time', salary: '', description: '', active: true }); setShowModal(true); }} className="btn-primary py-3 px-5"><Plus className="w-5 h-5 mr-2" />New Position</button>
                    </div>
                    <div className="relative mb-6"><Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" /><input type="text" placeholder="Search positions..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="input-field pl-12" /></div>
                    {loading ? (<div className="flex justify-center py-16"><Loader2 className="w-8 h-8 text-blue-600 animate-spin" /></div>) : (
                        <div className="space-y-4">
                            {filtered.map(career => (
                                <div key={career.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition-all p-6">
                                    <div className="flex items-start justify-between">
                                        <div className="flex-1">
                                            <div className="flex items-center gap-2 mb-2">
                                                <span className="text-xs px-3 py-1 bg-blue-50 text-blue-600 rounded-lg font-medium">{career.department}</span>
                                                <span className={`text-xs px-3 py-1 rounded-lg font-medium flex items-center gap-1 ${career.active ? 'bg-green-50 text-green-600' : 'bg-gray-100 text-gray-600'}`}>
                          {career.active ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}{career.active ? 'Active' : 'Inactive'}
                        </span>
                                            </div>
                                            <h3 className="text-xl font-bold text-gray-900 mb-2">{career.title}</h3>
                                            <p className="text-gray-600 text-sm mb-3 line-clamp-2">{career.description}</p>
                                            <div className="flex items-center gap-4 text-sm text-gray-500">
                                                <span className="flex items-center gap-1"><MapPin className="w-4 h-4" />{career.location}</span>
                                                <span className="flex items-center gap-1"><Briefcase className="w-4 h-4" />{career.type}</span>
                                                <span className="flex items-center gap-1"><DollarSign className="w-4 h-4" />{career.salary}</span>
                                            </div>
                                        </div>
                                        <div className="flex gap-2">
                                            <button onClick={() => { setEditing(career); setFormData({ title: career.title, department: career.department, location: career.location, type: career.type, salary: career.salary, description: career.description, active: career.active }); setShowModal(true); }} className="p-2 text-blue-600 bg-blue-50 rounded-xl hover:bg-blue-100"><Pencil className="w-4 h-4" /></button>
                                            <button onClick={() => handleDelete(career.id)} className="p-2 text-red-600 bg-red-50 rounded-xl hover:bg-red-100"><Trash2 className="w-4 h-4" /></button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
            <Modal isOpen={showModal} onClose={() => setShowModal(false)} title={editing ? 'Edit Position' : 'Create Position'}>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div><label className="block text-sm font-semibold text-gray-700 mb-2">Job Title</label><input type="text" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} required className="input-field" /></div>
                        <div><label className="block text-sm font-semibold text-gray-700 mb-2">Department</label><input type="text" value={formData.department} onChange={(e) => setFormData({ ...formData, department: e.target.value })} required className="input-field" /></div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div><label className="block text-sm font-semibold text-gray-700 mb-2">Location</label><input type="text" value={formData.location} onChange={(e) => setFormData({ ...formData, location: e.target.value })} className="input-field" /></div>
                        <div><label className="block text-sm font-semibold text-gray-700 mb-2">Type</label><select value={formData.type} onChange={(e) => setFormData({ ...formData, type: e.target.value })} className="input-field"><option>Full-time</option><option>Part-time</option><option>Contract</option><option>Internship</option></select></div>
                    </div>
                    <div><label className="block text-sm font-semibold text-gray-700 mb-2">Salary Range</label><input type="text" value={formData.salary} onChange={(e) => setFormData({ ...formData, salary: e.target.value })} className="input-field" /></div>
                    <div><label className="block text-sm font-semibold text-gray-700 mb-2">Description</label><textarea value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} rows={4} required className="input-field" /></div>
                    <div className="flex items-center gap-2"><input type="checkbox" id="active" checked={formData.active} onChange={(e) => setFormData({ ...formData, active: e.target.checked })} className="w-4 h-4 rounded" /><label htmlFor="active" className="text-sm font-medium text-gray-700">Active (visible to public)</label></div>
                    {error && <div className="p-3 bg-red-50 text-red-700 rounded-xl text-sm">{error}</div>}
                    <div className="flex gap-3 pt-2"><button type="button" onClick={() => setShowModal(false)} className="btn-secondary flex-1 py-3">Cancel</button><button type="submit" disabled={saving} className="btn-primary flex-1 py-3">{saving ? <Loader2 className="w-5 h-5 animate-spin" /> : editing ? 'Update' : 'Create'}</button></div>
                </form>
            </Modal>
        </div>
    );
}
