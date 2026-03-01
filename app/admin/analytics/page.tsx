/**
 * Admin Analytics & Reports
 * Comprehensive analytics dashboard
 */
'use client';

import React, { useState } from 'react';
import {
    TrendingUp,
    Users,
    FileText,
    Briefcase,
    Calendar,
    Download,
} from 'lucide-react';
import {
    LineChart,
    Line,
    BarChart,
    Bar,
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
} from 'recharts';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function AdminAnalytics() {
    const [dateRange, setDateRange] = useState('30');

    // Mock analytics data
    const userActivityData = [
        { date: '2025-05-15', newUsers: 12, activeUsers: 145, jobMatches: 34 },
        { date: '2025-05-20', newUsers: 18, activeUsers: 168, jobMatches: 42 },
        { date: '2025-05-25', newUsers: 15, activeUsers: 182, jobMatches: 38 },
        { date: '2025-05-30', newUsers: 22, activeUsers: 201, jobMatches: 51 },
        { date: '2025-06-05', newUsers: 28, activeUsers: 225, jobMatches: 58 },
        { date: '2025-06-10', newUsers: 31, activeUsers: 248, jobMatches: 63 },
    ];

    const templatePopularityData = [
        { template: 'Professional', views: 1250, downloads: 890 },
        { template: 'Creative', views: 980, downloads: 720 },
        { template: 'Executive', views: 850, downloads: 620 },
        { template: 'Tech', views: 1420, downloads: 1100 },
        { template: 'Modern', views: 760, downloads: 540 },
    ];

    const conversionMetrics = [
        { week: 'Week 1', visitors: 2400, signups: 240, conversions: 120 },
        { week: 'Week 2', visitors: 2800, signups: 310, conversions: 155 },
        { week: 'Week 3', visitors: 3200, signups: 380, conversions: 190 },
        { week: 'Week 4', visitors: 3600, signups: 450, conversions: 225 },
    ];

    const revenueData = [
        { month: 'Jan', revenue: 4500, subscriptions: 45 },
        { month: 'Feb', revenue: 5200, subscriptions: 52 },
        { month: 'Mar', revenue: 6100, subscriptions: 61 },
        { month: 'Apr', revenue: 7300, subscriptions: 73 },
        { month: 'May', revenue: 8500, subscriptions: 85 },
        { month: 'Jun', revenue: 9800, subscriptions: 98 },
    ];

    const topMetrics = [
        {
            title: 'Total Revenue',
            value: '$45,231',
            change: '+20.1%',
            icon: TrendingUp,
            positive: true,
        },
        {
            title: 'Active Users',
            value: '2,451',
            change: '+15.3%',
            icon: Users,
            positive: true,
        },
        {
            title: 'Template Downloads',
            value: '8,932',
            change: '+12.5%',
            icon: FileText,
            positive: true,
        },
        {
            title: 'Job Matches',
            value: '1,234',
            change: '+28.4%',
            icon: Briefcase,
            positive: true,
        },
    ];

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Analytics & Reports</h1>
                    <p className="text-gray-500 mt-1">Comprehensive insights and performance metrics</p>
                </div>
                <div className="flex items-center gap-3">
                    <select
                        value={dateRange}
                        onChange={(e) => setDateRange(e.target.value)}
                        className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                        <option value="7">Last 7 days</option>
                        <option value="30">Last 30 days</option>
                        <option value="90">Last 90 days</option>
                        <option value="365">Last year</option>
                    </select>
                    <Button variant="outline">
                        <Download className="w-4 h-4 mr-2" />
                        Export Report
                    </Button>
                </div>
            </div>

            {/* Top Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {topMetrics.map((metric) => {
                    const Icon = metric.icon;
                    return (
                        <Card key={metric.title}>
                            <CardContent className="p-6">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm font-medium text-gray-600">{metric.title}</p>
                                        <p className="text-3xl font-bold text-gray-900 mt-2">{metric.value}</p>
                                        <p
                                            className={`text-sm mt-2 flex items-center gap-1 ${
                                                metric.positive ? 'text-green-600' : 'text-red-600'
                                            }`}
                                        >
                                            <TrendingUp className="w-4 h-4" />
                                            {metric.change}
                                        </p>
                                    </div>
                                    <Icon className="w-10 h-10 text-blue-600" />
                                </div>
                            </CardContent>
                        </Card>
                    );
                })}
            </div>

            {/* User Activity Chart */}
            <Card>
                <CardHeader>
                    <CardTitle>User Activity Trends</CardTitle>
                    <CardDescription>New users, active users, and job matches over time</CardDescription>
                </CardHeader>
                <CardContent>
                    <ResponsiveContainer width="100%" height={350}>
                        <AreaChart data={userActivityData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="date" />
                            <YAxis />
                            <Tooltip />
                            <Legend />
                            <Area
                                type="monotone"
                                dataKey="activeUsers"
                                stackId="1"
                                stroke="#3b82f6"
                                fill="#3b82f6"
                                name="Active Users"
                            />
                            <Area
                                type="monotone"
                                dataKey="newUsers"
                                stackId="2"
                                stroke="#10b981"
                                fill="#10b981"
                                name="New Users"
                            />
                            <Area
                                type="monotone"
                                dataKey="jobMatches"
                                stackId="3"
                                stroke="#8b5cf6"
                                fill="#8b5cf6"
                                name="Job Matches"
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                </CardContent>
            </Card>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Template Popularity */}
                <Card>
                    <CardHeader>
                        <CardTitle>Template Popularity</CardTitle>
                        <CardDescription>Views vs Downloads comparison</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ResponsiveContainer width="100%" height={300}>
                            <BarChart data={templatePopularityData}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="template" />
                                <YAxis />
                                <Tooltip />
                                <Legend />
                                <Bar dataKey="views" fill="#3b82f6" name="Views" />
                                <Bar dataKey="downloads" fill="#10b981" name="Downloads" />
                            </BarChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                {/* Conversion Funnel */}
                <Card>
                    <CardHeader>
                        <CardTitle>Conversion Metrics</CardTitle>
                        <CardDescription>Visitors to signups to conversions</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ResponsiveContainer width="100%" height={300}>
                            <LineChart data={conversionMetrics}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="week" />
                                <YAxis />
                                <Tooltip />
                                <Legend />
                                <Line type="monotone" dataKey="visitors" stroke="#3b82f6" name="Visitors" />
                                <Line type="monotone" dataKey="signups" stroke="#10b981" name="Signups" />
                                <Line
                                    type="monotone"
                                    dataKey="conversions"
                                    stroke="#8b5cf6"
                                    name="Conversions"
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>
            </div>

            {/* Revenue Chart */}
            <Card>
                <CardHeader>
                    <CardTitle>Revenue & Subscriptions</CardTitle>
                    <CardDescription>Monthly revenue and active subscriptions</CardDescription>
                </CardHeader>
                <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={revenueData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="month" />
                            <YAxis yAxisId="left" />
                            <YAxis yAxisId="right" orientation="right" />
                            <Tooltip />
                            <Legend />
                            <Bar yAxisId="left" dataKey="revenue" fill="#10b981" name="Revenue ($)" />
                            <Bar
                                yAxisId="right"
                                dataKey="subscriptions"
                                fill="#8b5cf6"
                                name="Subscriptions"
                            />
                        </BarChart>
                    </ResponsiveContainer>
                </CardContent>
            </Card>

            {/* Key Insights */}
            <Card>
                <CardHeader>
                    <CardTitle>Key Insights</CardTitle>
                    <CardDescription>Important trends and observations</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        <div className="p-4 bg-green-50 border-l-4 border-green-500 rounded">
                            <h4 className="font-semibold text-green-900">User Growth</h4>
                            <p className="text-sm text-green-800 mt-1">
                                User signups increased by 28% this month, with the highest growth in the Tech
                                template category.
                            </p>
                        </div>
                        <div className="p-4 bg-blue-50 border-l-4 border-blue-500 rounded">
                            <h4 className="font-semibold text-blue-900">Template Performance</h4>
                            <p className="text-sm text-blue-800 mt-1">
                                The Tech template is the most popular with 1,100 downloads. Consider creating more
                                tech-focused templates.
                            </p>
                        </div>
                        <div className="p-4 bg-purple-50 border-l-4 border-purple-500 rounded">
                            <h4 className="font-semibold text-purple-900">Conversion Rate</h4>
                            <p className="text-sm text-purple-800 mt-1">
                                Conversion rate improved to 6.25%, up from 5.0% last month. The new onboarding flow
                                is working well.
                            </p>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
