/**
 * Admin Overview Dashboard
 * Main dashboard with charts and statistics
 */
'use client';

import React, { useEffect, useState } from 'react';
import {
    Users,
    FileText,
    TrendingUp,
    Activity,
    Download,
    Star,
    Briefcase,
    BookOpen,
} from 'lucide-react';
import {
    LineChart,
    Line,
    BarChart,
    Bar,
    PieChart,
    Pie,
    Cell,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
} from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

interface Stats {
    totalUsers: number;
    totalTemplates: number;
    totalJobMatches: number;
    totalResumes: number;
    usersGrowth: number;
    templatesGrowth: number;
    matchesGrowth: number;
}

export default function AdminOverview() {
    const [stats, setStats] = useState<Stats>({
        totalUsers: 0,
        totalTemplates: 0,
        totalJobMatches: 0,
        totalResumes: 0,
        usersGrowth: 0,
        templatesGrowth: 0,
        matchesGrowth: 0,
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchStats();
    }, []);

    const fetchStats = async () => {
        try {
            const response = await fetch('/api/admin/stats', {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`,
                },
            });
            if (response.ok) {
                const data = await response.json();
                setStats(data);
            }
        } catch (error) {
            console.error('Failed to fetch stats:', error);
        } finally {
            setLoading(false);
        }
    };

    // Mock data for charts (will be replaced with real data from API)
    const userGrowthData = [
        { month: 'Jan', users: 120 },
        { month: 'Feb', users: 180 },
        { month: 'Mar', users: 250 },
        { month: 'Apr', users: 320 },
        { month: 'May', users: 410 },
        { month: 'Jun', users: 520 },
    ];

    const templateUsageData = [
        { name: 'Professional', downloads: 2400 },
        { name: 'Creative', downloads: 1800 },
        { name: 'Executive', downloads: 1200 },
        { name: 'Tech', downloads: 3000 },
        { name: 'Modern', downloads: 2200 },
    ];

    const jobMatchData = [
        { day: 'Mon', matches: 45 },
        { day: 'Tue', matches: 52 },
        { day: 'Wed', matches: 48 },
        { day: 'Thu', matches: 61 },
        { day: 'Fri', matches: 55 },
        { day: 'Sat', matches: 30 },
        { day: 'Sun', matches: 28 },
    ];

    const systemHealthData = [
        { name: 'API Uptime', value: 99.8, color: '#10b981' },
        { name: 'Database', value: 98.5, color: '#3b82f6' },
        { name: 'AI Services', value: 97.2, color: '#8b5cf6' },
    ];

    const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

    const statCards = [
        {
            title: 'Total Users',
            value: loading ? '...' : stats.totalUsers.toLocaleString(),
            change: '+12.5%',
            icon: Users,
            color: 'blue',
        },
        {
            title: 'Templates',
            value: loading ? '...' : stats.totalTemplates.toLocaleString(),
            change: '+8.2%',
            icon: FileText,
            color: 'green',
        },
        {
            title: 'Job Matches',
            value: loading ? '...' : stats.totalJobMatches.toLocaleString(),
            change: '+23.1%',
            icon: TrendingUp,
            color: 'purple',
        },
        {
            title: 'ATS Scans',
            value: loading ? '...' : stats.totalResumes.toLocaleString(),
            change: '+15.7%',
            icon: Activity,
            color: 'orange',
        },
    ];

    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-bold text-gray-900">Overview Dashboard</h1>
                <p className="text-gray-500 mt-1">Welcome back! Here's what's happening today.</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {statCards.map((stat) => {
                    const Icon = stat.icon;
                    return (
                        <Card key={stat.title}>
                            <CardContent className="p-6">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                                        <p className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</p>
                                        <p className="text-sm text-green-600 mt-2 flex items-center gap-1">
                                            <TrendingUp className="w-4 h-4" />
                                            {stat.change} from last month
                                        </p>
                                    </div>
                                    <div className={`w-12 h-12 bg-${stat.color}-100 rounded-lg flex items-center justify-center`}>
                                        <Icon className={`w-6 h-6 text-${stat.color}-600`} />
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    );
                })}
            </div>

            {/* Charts Row 1 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* User Growth Chart */}
                <Card>
                    <CardHeader>
                        <CardTitle>User Growth</CardTitle>
                        <CardDescription>Monthly active users over time</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ResponsiveContainer width="100%" height={300}>
                            <LineChart data={userGrowthData}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="month" />
                                <YAxis />
                                <Tooltip />
                                <Legend />
                                <Line
                                    type="monotone"
                                    dataKey="users"
                                    stroke="#3b82f6"
                                    strokeWidth={2}
                                    name="Users"
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                {/* Template Usage Chart */}
                <Card>
                    <CardHeader>
                        <CardTitle>Template Downloads</CardTitle>
                        <CardDescription>Most popular templates this month</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ResponsiveContainer width="100%" height={300}>
                            <BarChart data={templateUsageData}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="name" />
                                <YAxis />
                                <Tooltip />
                                <Legend />
                                <Bar dataKey="downloads" name="Downloads">
                                    {templateUsageData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>
            </div>

            {/* Charts Row 2 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Job Matches Chart */}
                <Card>
                    <CardHeader>
                        <CardTitle>Job Match Activity</CardTitle>
                        <CardDescription>Daily job matching requests this week</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ResponsiveContainer width="100%" height={300}>
                            <BarChart data={jobMatchData}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="day" />
                                <YAxis />
                                <Tooltip />
                                <Legend />
                                <Bar dataKey="matches" fill="#8b5cf6" name="Matches" />
                            </BarChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                {/* System Health */}
                <Card>
                    <CardHeader>
                        <CardTitle>System Health</CardTitle>
                        <CardDescription>Current system performance metrics</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {systemHealthData.map((metric) => (
                                <div key={metric.name}>
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="text-sm font-medium text-gray-700">{metric.name}</span>
                                        <span className="text-sm font-semibold" style={{ color: metric.color }}>
                      {metric.value}%
                    </span>
                                    </div>
                                    <div className="w-full bg-gray-200 rounded-full h-2">
                                        <div
                                            className="h-2 rounded-full transition-all duration-500"
                                            style={{ width: `${metric.value}%`, backgroundColor: metric.color }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="mt-6 pt-6 border-t border-gray-200">
                            <div className="flex items-center justify-between text-sm">
                                <span className="text-gray-600">Last checked</span>
                                <span className="font-medium text-gray-900">
                  {new Date().toLocaleTimeString()}
                </span>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Quick Actions */}
            <Card>
                <CardHeader>
                    <CardTitle>Quick Actions</CardTitle>
                    <CardDescription>Common administrative tasks</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        <button className="p-4 border-2 border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-all">
                            <Users className="w-6 h-6 text-blue-600 mb-2" />
                            <p className="font-medium text-gray-900">Manage Users</p>
                            <p className="text-xs text-gray-500 mt-1">View and edit users</p>
                        </button>
                        <button className="p-4 border-2 border-gray-200 rounded-lg hover:border-green-500 hover:bg-green-50 transition-all">
                            <FileText className="w-6 h-6 text-green-600 mb-2" />
                            <p className="font-medium text-gray-900">Add Template</p>
                            <p className="text-xs text-gray-500 mt-1">Create new template</p>
                        </button>
                        <button className="p-4 border-2 border-gray-200 rounded-lg hover:border-purple-500 hover:bg-purple-50 transition-all">
                            <BookOpen className="w-6 h-6 text-purple-600 mb-2" />
                            <p className="font-medium text-gray-900">Write Blog Post</p>
                            <p className="text-xs text-gray-500 mt-1">Publish new article</p>
                        </button>
                        <button className="p-4 border-2 border-gray-200 rounded-lg hover:border-orange-500 hover:bg-orange-50 transition-all">
                            <Briefcase className="w-6 h-6 text-orange-600 mb-2" />
                            <p className="font-medium text-gray-900">Post Job</p>
                            <p className="text-xs text-gray-500 mt-1">Add career opening</p>
                        </button>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
