/**
 * Admin Notifications Management
 * Create and manage system notifications
 */
'use client';

import React, { useState, useEffect } from 'react';
import {
    Bell,
    Plus,
    Trash2,
    Send,
    AlertCircle,
    CheckCircle,
    Info,
    AlertTriangle,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

interface Notification {
    id: string;
    type: 'info' | 'success' | 'warning' | 'error';
    title: string;
    message: string;
    target: 'all' | 'admins' | 'users';
    createdAt: Date;
    sentTo: number;
}

export default function AdminNotifications() {
    const [notifications, setNotifications] = useState<Notification[]>([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({
        type: 'info' as 'info' | 'success' | 'warning' | 'error',
        title: '',
        message: '',
        target: 'all' as 'all' | 'admins' | 'users',
    });

    useEffect(() => {
        fetchNotifications();
    }, []);

    const fetchNotifications = async () => {
        try {
            const response = await fetch('/api/admin/notifications', {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`,
                },
            });
            if (response.ok) {
                const data = await response.json();
                setNotifications(data);
            }
        } catch (error) {
            console.error('Failed to fetch notifications:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!formData.title || !formData.message) {
            alert('Please fill in all fields');
            return;
        }

        try {
            const response = await fetch('/api/admin/notifications', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${localStorage.getItem('token')}`,
                },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
                alert('Notification sent successfully!');
                setFormData({ type: 'info', title: '', message: '', target: 'all' });
                setShowForm(false);
                fetchNotifications();
            } else {
                alert('Failed to send notification');
            }
        } catch (error) {
            console.error('Failed to send notification:', error);
            alert('Failed to send notification');
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm('Are you sure you want to delete this notification?')) return;

        try {
            const response = await fetch(`/api/admin/notifications/${id}`, {
                method: 'DELETE',
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`,
                },
            });
            if (response.ok) {
                setNotifications(notifications.filter((n) => n.id !== id));
            }
        } catch (error) {
            console.error('Failed to delete notification:', error);
        }
    };

    // Mock data for demonstration
    const mockNotifications: Notification[] = [
        {
            id: '1',
            type: 'success',
            title: 'New Feature Released',
            message: 'Check out our new AI-powered job matching feature!',
            target: 'all',
            createdAt: new Date('2025-06-10'),
            sentTo: 1234,
        },
        {
            id: '2',
            type: 'warning',
            title: 'Scheduled Maintenance',
            message: 'System maintenance scheduled for tonight at 2 AM EST.',
            target: 'all',
            createdAt: new Date('2025-06-09'),
            sentTo: 1234,
        },
        {
            id: '3',
            type: 'info',
            title: 'New Templates Available',
            message: 'We have added 5 new professional resume templates.',
            target: 'users',
            createdAt: new Date('2025-06-08'),
            sentTo: 890,
        },
    ];

    const displayNotifications = notifications.length > 0 ? notifications : mockNotifications;

    const getNotificationIcon = (type: string) => {
        switch (type) {
            case 'success':
                return <CheckCircle className="w-5 h-5 text-green-600" />;
            case 'warning':
                return <AlertTriangle className="w-5 h-5 text-yellow-600" />;
            case 'error':
                return <AlertCircle className="w-5 h-5 text-red-600" />;
            default:
                return <Info className="w-5 h-5 text-blue-600" />;
        }
    };

    const getNotificationColor = (type: string) => {
        switch (type) {
            case 'success':
                return 'bg-green-50 border-green-200';
            case 'warning':
                return 'bg-yellow-50 border-yellow-200';
            case 'error':
                return 'bg-red-50 border-red-200';
            default:
                return 'bg-blue-50 border-blue-200';
        }
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Notifications Management</h1>
                    <p className="text-gray-500 mt-1">Create and manage system notifications</p>
                </div>
                <Button onClick={() => setShowForm(!showForm)}>
                    <Plus className="w-4 h-4 mr-2" />
                    Create Notification
                </Button>
            </div>

            {/* Create Form */}
            {showForm && (
                <Card>
                    <CardHeader>
                        <CardTitle>Create New Notification</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <Label htmlFor="type">Type</Label>
                                    <select
                                        id="type"
                                        value={formData.type}
                                        onChange={(e) =>
                                            setFormData({
                                                ...formData,
                                                type: e.target.value as 'info' | 'success' | 'warning' | 'error',
                                            })
                                        }
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    >
                                        <option value="info">Info</option>
                                        <option value="success">Success</option>
                                        <option value="warning">Warning</option>
                                        <option value="error">Error</option>
                                    </select>
                                </div>
                                <div>
                                    <Label htmlFor="target">Send To</Label>
                                    <select
                                        id="target"
                                        value={formData.target}
                                        onChange={(e) =>
                                            setFormData({
                                                ...formData,
                                                target: e.target.value as 'all' | 'admins' | 'users',
                                            })
                                        }
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    >
                                        <option value="all">All Users</option>
                                        <option value="admins">Admins Only</option>
                                        <option value="users">Regular Users</option>
                                    </select>
                                </div>
                            </div>
                            <div>
                                <Label htmlFor="title">Title</Label>
                                <Input
                                    id="title"
                                    value={formData.title}
                                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                    placeholder="Notification title"
                                    required
                                />
                            </div>
                            <div>
                                <Label htmlFor="message">Message</Label>
                                <Textarea
                                    id="message"
                                    value={formData.message}
                                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                    placeholder="Notification message"
                                    rows={4}
                                    required
                                />
                            </div>
                            <div className="flex gap-3">
                                <Button type="submit">
                                    <Send className="w-4 h-4 mr-2" />
                                    Send Notification
                                </Button>
                                <Button type="button" variant="outline" onClick={() => setShowForm(false)}>
                                    Cancel
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            )}

            {/* Notifications List */}
            <Card>
                <CardHeader>
                    <CardTitle>Recent Notifications ({displayNotifications.length})</CardTitle>
                </CardHeader>
                <CardContent>
                    {loading ? (
                        <div className="text-center py-8 text-gray-500">Loading...</div>
                    ) : displayNotifications.length === 0 ? (
                        <div className="text-center py-8 text-gray-500">
                            No notifications found. Create your first notification above.
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {displayNotifications.map((notification) => (
                                <div
                                    key={notification.id}
                                    className={`p-4 rounded-lg border-2 ${getNotificationColor(notification.type)}`}
                                >
                                    <div className="flex items-start justify-between">
                                        <div className="flex items-start gap-3 flex-1">
                                            {getNotificationIcon(notification.type)}
                                            <div className="flex-1">
                                                <div className="flex items-center gap-2 mb-1">
                                                    <h4 className="font-semibold text-gray-900">{notification.title}</h4>
                                                    <span className="text-xs px-2 py-0.5 bg-white rounded-full text-gray-600">
                            {notification.target}
                          </span>
                                                </div>
                                                <p className="text-sm text-gray-700 mb-2">{notification.message}</p>
                                                <div className="flex items-center gap-4 text-xs text-gray-500">
                          <span>
                            Sent to {notification.sentTo.toLocaleString()} users
                          </span>
                                                    <span>•</span>
                                                    <span>{new Date(notification.createdAt).toLocaleDateString()}</span>
                                                </div>
                                            </div>
                                        </div>
                                        <button
                                            onClick={() => handleDelete(notification.id)}
                                            className="p-2 hover:bg-white rounded-lg text-red-600 transition-colors"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </CardContent>
            </Card>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <Card>
                    <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-600">Total Sent</p>
                                <p className="text-2xl font-bold text-gray-900 mt-1">3,702</p>
                            </div>
                            <Bell className="w-8 h-8 text-blue-600" />
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-600">This Week</p>
                                <p className="text-2xl font-bold text-gray-900 mt-1">42</p>
                            </div>
                            <Send className="w-8 h-8 text-green-600" />
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-600">Open Rate</p>
                                <p className="text-2xl font-bold text-gray-900 mt-1">87%</p>
                            </div>
                            <CheckCircle className="w-8 h-8 text-purple-600" />
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-600">Click Rate</p>
                                <p className="text-2xl font-bold text-gray-900 mt-1">64%</p>
                            </div>
                            <Info className="w-8 h-8 text-orange-600" />
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
