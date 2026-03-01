'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
    Users, FileText, Newspaper, Briefcase, Plus, Pencil, Trash2, Search,
    Sparkles, ChevronRight, X, Loader2, Home, Calendar, Eye, EyeOff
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

export default function AdminBlogPage() {
    const router = useRouter();
    const [blogs, setBlogs] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [showModal, setShowModal] = useState(false);
    const [editing, setEditing] = useState<any>(null);
    const [formData, setFormData] = useState({ title: '', excerpt: '', content: '', category: '', image: '', published: false });
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (!token) { router.push('/auth/signin'); return; }
        fetch('/api/auth/me', { headers: { Authorization: `Bearer ${token}` } })
            .then(r => r.json()).then(({ user }) => {
            if (!['admin', 'marketing'].includes(user?.role)) router.push('/dashboard');
            else fetchData();
        }).catch(() => router.push('/auth/signin'));
    }, [router]);

    const fetchData = async () => { const res = await fetch('/api/blogs'); if (res.ok) setBlogs(await res.json()); setLoading(false); };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault(); setSaving(true); setError('');
        const token = localStorage.getItem('token');
        try {
            const res = await fetch(editing ? `/api/blogs/${editing.id}` : '/api/blogs', {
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
        await fetch(`/api/blogs/${id}`, { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } });
        fetchData();
    };

    const filtered = blogs.filter(b => b.title?.toLowerCase().includes(searchTerm.toLowerCase()));

    return (
        <div className="min-h-screen bg-gray-50">
            <AdminSidebar active="blog" />
            <div className="lg:pl-72">
                <div className="max-w-6xl mx-auto px-6 py-10">
                    <div className="flex items-center justify-between mb-8">
                        <div><h1 className="text-3xl font-bold text-gray-900 mb-1">Blog Management</h1><p className="text-gray-600">Manage blog posts</p></div>
                        <button onClick={() => { setEditing(null); setFormData({ title: '', excerpt: '', content: '', category: '', image: '', published: false }); setShowModal(true); }} className="btn-primary py-3 px-5"><Plus className="w-5 h-5 mr-2" />New Post</button>
                    </div>
                    <div className="relative mb-6"><Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" /><input type="text" placeholder="Search posts..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="input-field pl-12" /></div>
                    {loading ? (<div className="flex justify-center py-16"><Loader2 className="w-8 h-8 text-blue-600 animate-spin" /></div>) : (
                        <div className="space-y-4">
                            {filtered.map(blog => (
                                <div key={blog.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition-all p-6">
                                    <div className="flex items-start gap-5">
                                        {blog.image && <img src={blog.image} alt={blog.title} className="w-32 h-24 object-cover rounded-xl" />}
                                        <div className="flex-1">
                                            <div className="flex items-center gap-2 mb-2">
                                                <span className="text-xs px-3 py-1 bg-blue-50 text-blue-600 rounded-lg font-medium">{blog.category}</span>
                                                <span className={`text-xs px-3 py-1 rounded-lg font-medium flex items-center gap-1 ${blog.published ? 'bg-green-50 text-green-600' : 'bg-gray-100 text-gray-600'}`}>
                          {blog.published ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}{blog.published ? 'Published' : 'Draft'}
                        </span>
                                            </div>
                                            <h3 className="text-lg font-bold text-gray-900 mb-1">{blog.title}</h3>
                                            <p className="text-gray-600 text-sm mb-2 line-clamp-2">{blog.excerpt}</p>
                                            <div className="flex items-center gap-4 text-sm text-gray-500"><span>By {blog.author}</span><span className="flex items-center gap-1"><Calendar className="w-4 h-4" />{blog.date}</span></div>
                                        </div>
                                        <div className="flex gap-2">
                                            <button onClick={() => { setEditing(blog); setFormData({ title: blog.title, excerpt: blog.excerpt, content: blog.content, category: blog.category, image: blog.image, published: blog.published }); setShowModal(true); }} className="p-2 text-blue-600 bg-blue-50 rounded-xl hover:bg-blue-100"><Pencil className="w-4 h-4" /></button>
                                            <button onClick={() => handleDelete(blog.id)} className="p-2 text-red-600 bg-red-50 rounded-xl hover:bg-red-100"><Trash2 className="w-4 h-4" /></button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
            <Modal isOpen={showModal} onClose={() => setShowModal(false)} title={editing ? 'Edit Post' : 'Create Post'}>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div><label className="block text-sm font-semibold text-gray-700 mb-2">Title</label><input type="text" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} required className="input-field" /></div>
                    <div><label className="block text-sm font-semibold text-gray-700 mb-2">Category</label><input type="text" value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value })} required className="input-field" /></div>
                    <div><label className="block text-sm font-semibold text-gray-700 mb-2">Excerpt</label><textarea value={formData.excerpt} onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })} rows={2} className="input-field" /></div>
                    <div><label className="block text-sm font-semibold text-gray-700 mb-2">Content</label><textarea value={formData.content} onChange={(e) => setFormData({ ...formData, content: e.target.value })} rows={5} required className="input-field" /></div>
                    <div><label className="block text-sm font-semibold text-gray-700 mb-2">Image URL</label><input type="url" value={formData.image} onChange={(e) => setFormData({ ...formData, image: e.target.value })} className="input-field" /></div>
                    <div className="flex items-center gap-2"><input type="checkbox" id="pub" checked={formData.published} onChange={(e) => setFormData({ ...formData, published: e.target.checked })} className="w-4 h-4 rounded" /><label htmlFor="pub" className="text-sm font-medium text-gray-700">Publish immediately</label></div>
                    {error && <div className="p-3 bg-red-50 text-red-700 rounded-xl text-sm">{error}</div>}
                    <div className="flex gap-3 pt-2"><button type="button" onClick={() => setShowModal(false)} className="btn-secondary flex-1 py-3">Cancel</button><button type="submit" disabled={saving} className="btn-primary flex-1 py-3">{saving ? <Loader2 className="w-5 h-5 animate-spin" /> : editing ? 'Update' : 'Create'}</button></div>
                </form>
            </Modal>
        </div>
    );
}
