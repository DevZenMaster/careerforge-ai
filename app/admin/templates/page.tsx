'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
    Users,
    FileText,
    Newspaper,
    Briefcase,
    Plus,
    Pencil,
    Trash2,
    Search,
    Sparkles,
    ChevronRight,
    X,
    Loader2,
    Home,
    LogOut,
    Star,
    Download,
    LayoutDashboard,
    FolderKanban,
    BarChart3,
    BookOpen,
    Bell, Settings
} from 'lucide-react';

// Sidebar Component
function AdminSidebar({ active }: { active: string }) {
    const items = [

        { id: 'Overview', label: 'Overview', href: '/admin/overview', icon: LayoutDashboard },
        { id: 'Users', label: 'Users', href: '/admin/users', icon: Users },
        { id: 'Resumes', label: 'Resumes',  href: '/admin/resumes', icon: FileText },
        { id: 'Templates', label: 'Templates', href: '/admin/templates', icon: FolderKanban },
        { id: 'Analytics', label: 'Analytics', href: '/admin/analytics', icon: BarChart3 },
        { id: 'Blog', label: 'Blog', href: '/admin/blog', icon: BookOpen },
        { id: 'Careers', label: 'Careers', href: '/admin/careers', icon: Briefcase },
        { id: 'Notifications', label: 'Notifications', href: '/admin/notifications', icon: Bell },
        { id: 'Settings', label: 'Settings', href: '/admin/settings', icon: Settings },
    ];

    return (
        <aside className="fixed left-0 top-0 bottom-0 w-72 bg-white border-r border-gray-100 hidden lg:flex flex-col">
            <div className="p-6 border-b border-gray-100">
                <Link href="/" className="flex items-center gap-3">
                    <div className="w-10 h-10 gradient-bg rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30">
                        <Sparkles className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-xl font-bold gradient-text">Admin Panel</span>
                </Link>
            </div>
            <nav className="flex-1 p-4">
                {items.map(item => (
                    <Link key={item.id} href={item.href}
                          className={`flex items-center gap-3 px-4 py-3.5 rounded-xl mb-2 transition-all duration-300 ${
                              active === item.id ? 'bg-blue-50 text-blue-600 shadow-sm' : 'text-gray-600 hover:bg-gray-50'
                          }`}>
                        <item.icon className="w-5 h-5" />
                        <span className="font-medium">{item.label}</span>
                        {active === item.id && <ChevronRight className="w-5 h-5 ml-auto" />}
                    </Link>
                ))}
            </nav>
            <div className="p-4 border-t border-gray-100 space-y-2">
                <Link href="/dashboard" className="flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-xl">
                    <Home className="w-5 h-5" /><span className="font-medium">Dashboard</span>
                </Link>
            </div>
        </aside>
    );
}

function Modal({ isOpen, onClose, title, children }: { isOpen: boolean; onClose: () => void; title: string; children: React.ReactNode }) {
    if (!isOpen) return null;
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
            <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-md mx-4 animate-scale-in">
                <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
                    <h3 className="text-xl font-bold text-gray-900">{title}</h3>
                    <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-xl"><X className="w-5 h-5 text-gray-500" /></button>
                </div>
                <div className="p-6">{children}</div>
            </div>
        </div>
    );
}

export default function AdminTemplatesPage() {
    const router = useRouter();
    const [templates, setTemplates] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [showModal, setShowModal] = useState(false);
    const [editing, setEditing] = useState<any>(null);
    const [formData, setFormData] = useState({ name: '', description: '', category: '', image: '' });
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (!token) { router.push('/auth/signin'); return; }
        fetch('/api/auth/me', { headers: { Authorization: `Bearer ${token}` } })
            .then(r => r.json())
            .then(({ user }) => {
                if (!['admin', 'hr'].includes(user?.role)) router.push('/dashboard');
                else fetchData();
            }).catch(() => router.push('/auth/signin'));
    }, [router]);

    const fetchData = async () => {
        const res = await fetch('/api/templates');
        if (res.ok) setTemplates(await res.json());
        setLoading(false);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault(); setSaving(true); setError('');
        const token = localStorage.getItem('token');
        try {
            const res = await fetch(editing ? `/api/templates/${editing.id}` : '/api/templates', {
                method: editing ? 'PUT' : 'POST',
                headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
                body: JSON.stringify(formData),
            });
            if (res.ok) { setShowModal(false); setEditing(null); fetchData(); }
            else setError((await res.json()).error || 'Failed');
        } catch { setError('Network error'); }
        finally { setSaving(false); }
    };

    const handleDelete = async (id: string) => {
        if (!confirm('Delete?')) return;
        const token = localStorage.getItem('token');
        await fetch(`/api/templates/${id}`, { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } });
        fetchData();
    };

    const filtered = templates.filter(t => t.name?.toLowerCase().includes(searchTerm.toLowerCase()));

    return (
        <div className="min-h-screen bg-gray-50">
            <AdminSidebar active="templates" />
            <div className="lg:pl-72">
                <div className="max-w-6xl mx-auto px-6 py-10">
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900 mb-1">Template Management</h1>
                            <p className="text-gray-600">Manage resume templates</p>
                        </div>
                        <button onClick={() => { setEditing(null); setFormData({ name: '', description: '', category: '', image: '' }); setShowModal(true); }} className="btn-primary py-3 px-5">
                            <Plus className="w-5 h-5 mr-2" />Add Template
                        </button>
                    </div>
                    <div className="relative mb-6">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input type="text" placeholder="Search templates..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="input-field pl-12" />
                    </div>
                    {loading ? (
                        <div className="flex justify-center py-16"><Loader2 className="w-8 h-8 text-blue-600 animate-spin" /></div>
                    ) : (
                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {filtered.map(t => (
                                <div key={t.id} className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-lg transition-all group">
                                    <div className="aspect-[3/4] bg-gray-100 relative overflow-hidden">
                                        {t.image ? <img src={t.image} alt={t.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform" /> : <FileText className="w-16 h-16 text-gray-300 absolute inset-0 m-auto" />}
                                    </div>
                                    <div className="p-5">
                                        <div className="flex justify-between mb-2">
                                            <span className="text-xs px-3 py-1 bg-blue-50 text-blue-600 rounded-lg font-medium">{t.category}</span>
                                            <div className="flex items-center gap-1"><Star className="w-4 h-4 text-yellow-500 fill-yellow-500" /><span className="text-sm text-gray-600">{t.rating}</span></div>
                                        </div>
                                        <h3 className="font-bold text-gray-900 mb-1">{t.name}</h3>
                                        <p className="text-sm text-gray-500 flex items-center gap-1"><Download className="w-3.5 h-3.5" />{t.downloads?.toLocaleString() || 0} downloads</p>
                                        <div className="flex gap-2 mt-3">
                                            <button onClick={() => { setEditing(t); setFormData({ name: t.name, description: t.description, category: t.category, image: t.image }); setShowModal(true); }} className="flex-1 py-2 text-sm font-medium text-blue-600 bg-blue-50 rounded-xl hover:bg-blue-100"><Pencil className="w-4 h-4 inline mr-1" />Edit</button>
                                            <button onClick={() => handleDelete(t.id)} className="p-2 text-red-600 bg-red-50 rounded-xl hover:bg-red-100"><Trash2 className="w-4 h-4" /></button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
            <Modal isOpen={showModal} onClose={() => setShowModal(false)} title={editing ? 'Edit Template' : 'Create Template'}>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div><label className="block text-sm font-semibold text-gray-700 mb-2">Name</label><input type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required className="input-field" /></div>
                    <div><label className="block text-sm font-semibold text-gray-700 mb-2">Category</label><input type="text" value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value })} required className="input-field" /></div>
                    <div><label className="block text-sm font-semibold text-gray-700 mb-2">Description</label><textarea value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} rows={3} className="input-field" /></div>
                    <div><label className="block text-sm font-semibold text-gray-700 mb-2">Image URL</label><input type="url" value={formData.image} onChange={(e) => setFormData({ ...formData, image: e.target.value })} className="input-field" /></div>
                    {error && <div className="p-3 bg-red-50 text-red-700 rounded-xl text-sm">{error}</div>}
                    <div className="flex gap-3 pt-2">
                        <button type="button" onClick={() => setShowModal(false)} className="btn-secondary flex-1 py-3">Cancel</button>
                        <button type="submit" disabled={saving} className="btn-primary flex-1 py-3">{saving ? <Loader2 className="w-5 h-5 animate-spin" /> : editing ? 'Update' : 'Create'}</button>
                    </div>
                </form>
            </Modal>
        </div>
    );
}
