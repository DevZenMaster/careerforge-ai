/**
 * Admin Resumes Management
 * View and manage all uploaded resumes and CV scans
 */
'use client';

import React, { useEffect, useState } from 'react';
import {
    FileText,
    Search,
    Download,
    Trash2,
    Eye,
    Calendar,
    User,
    TrendingUp,
    Filter,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface Resume {
    id: string;
    userId: string;
    userName: string;
    userEmail: string;
    fileName: string;
    score: number;
    jobTitle?: string;
    uploadedAt: Date;
    size: number;
}

export default function AdminResumes() {
    const [resumes, setResumes] = useState<Resume[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterScore, setFilterScore] = useState('all');

    useEffect(() => {
        fetchResumes();
    }, []);

    const fetchResumes = async () => {
        try {
            const response = await fetch('/api/admin/resumes', {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`,
                },
            });
            if (response.ok) {
                const data = await response.json();
                setResumes(data);
            }
        } catch (error) {
            console.error('Failed to fetch resumes:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm('Are you sure you want to delete this resume?')) return;

        try {
            const response = await fetch(`/api/admin/resumes/${id}`, {
                method: 'DELETE',
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`,
                },
            });
            if (response.ok) {
                setResumes(resumes.filter((r) => r.id !== id));
            }
        } catch (error) {
            console.error('Failed to delete resume:', error);
        }
    };

    // Mock data for demonstration
    const mockResumes: Resume[] = [
        {
            id: '1',
            userId: 'user1',
            userName: 'John Doe',
            userEmail: 'john@example.com',
            fileName: 'john_doe_resume.pdf',
            score: 85,
            jobTitle: 'Software Engineer',
            uploadedAt: new Date('2025-06-10'),
            size: 245000,
        },
        {
            id: '2',
            userId: 'user2',
            userName: 'Jane Smith',
            userEmail: 'jane@example.com',
            fileName: 'jane_smith_cv.pdf',
            score: 92,
            jobTitle: 'Product Manager',
            uploadedAt: new Date('2025-06-09'),
            size: 312000,
        },
        {
            id: '3',
            userId: 'user3',
            userName: 'Mike Johnson',
            userEmail: 'mike@example.com',
            fileName: 'mike_resume.pdf',
            score: 78,
            jobTitle: 'UX Designer',
            uploadedAt: new Date('2025-06-08'),
            size: 198000,
        },
    ];

    const displayResumes = resumes.length > 0 ? resumes : mockResumes;

    const filteredResumes = displayResumes.filter((resume) => {
        const matchesSearch =
            resume.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            resume.userEmail.toLowerCase().includes(searchTerm.toLowerCase()) ||
            resume.fileName.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesFilter =
            filterScore === 'all' ||
            (filterScore === 'high' && resume.score >= 80) ||
            (filterScore === 'medium' && resume.score >= 60 && resume.score < 80) ||
            (filterScore === 'low' && resume.score < 60);

        return matchesSearch && matchesFilter;
    });

    const stats = {
        total: displayResumes.length,
        highScore: displayResumes.filter((r) => r.score >= 80).length,
        avgScore:
            displayResumes.reduce((sum, r) => sum + r.score, 0) / displayResumes.length || 0,
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-bold text-gray-900">Resume Management</h1>
                <p className="text-gray-500 mt-1">View and manage all uploaded resumes and ATS scans</p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card>
                    <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-600">Total Resumes</p>
                                <p className="text-3xl font-bold text-gray-900 mt-2">{stats.total}</p>
                            </div>
                            <FileText className="w-10 h-10 text-blue-600" />
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-600">High Score (80+)</p>
                                <p className="text-3xl font-bold text-gray-900 mt-2">{stats.highScore}</p>
                            </div>
                            <TrendingUp className="w-10 h-10 text-green-600" />
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-600">Average Score</p>
                                <p className="text-3xl font-bold text-gray-900 mt-2">
                                    {stats.avgScore.toFixed(1)}
                                </p>
                            </div>
                            <TrendingUp className="w-10 h-10 text-purple-600" />
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Filters & Search */}
            <Card>
                <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row gap-4">
                        <div className="flex-1">
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                <Input
                                    type="text"
                                    placeholder="Search by name, email, or filename..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="pl-10"
                                />
                            </div>
                        </div>
                        <div className="flex gap-2">
                            <select
                                value={filterScore}
                                onChange={(e) => setFilterScore(e.target.value)}
                                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            >
                                <option value="all">All Scores</option>
                                <option value="high">High (80+)</option>
                                <option value="medium">Medium (60-79)</option>
                                <option value="low">Low (&lt;60)</option>
                            </select>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Resumes Table */}
            <Card>
                <CardHeader>
                    <CardTitle>All Resumes ({filteredResumes.length})</CardTitle>
                </CardHeader>
                <CardContent>
                    {loading ? (
                        <div className="text-center py-8 text-gray-500">Loading...</div>
                    ) : filteredResumes.length === 0 ? (
                        <div className="text-center py-8 text-gray-500">No resumes found</div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead>
                                <tr className="border-b border-gray-200">
                                    <th className="text-left py-3 px-4 font-semibold text-gray-700">User</th>
                                    <th className="text-left py-3 px-4 font-semibold text-gray-700">File Name</th>
                                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Job Title</th>
                                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Score</th>
                                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Uploaded</th>
                                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Actions</th>
                                </tr>
                                </thead>
                                <tbody>
                                {filteredResumes.map((resume) => (
                                    <tr key={resume.id} className="border-b border-gray-100 hover:bg-gray-50">
                                        <td className="py-3 px-4">
                                            <div>
                                                <p className="font-medium text-gray-900">{resume.userName}</p>
                                                <p className="text-sm text-gray-500">{resume.userEmail}</p>
                                            </div>
                                        </td>
                                        <td className="py-3 px-4">
                                            <div className="flex items-center gap-2">
                                                <FileText className="w-4 h-4 text-gray-400" />
                                                <span className="text-sm text-gray-700">{resume.fileName}</span>
                                            </div>
                                        </td>
                                        <td className="py-3 px-4">
                                            <span className="text-sm text-gray-700">{resume.jobTitle || 'N/A'}</span>
                                        </td>
                                        <td className="py-3 px-4">
                        <span
                            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                resume.score >= 80
                                    ? 'bg-green-100 text-green-800'
                                    : resume.score >= 60
                                        ? 'bg-yellow-100 text-yellow-800'
                                        : 'bg-red-100 text-red-800'
                            }`}
                        >
                          {resume.score}%
                        </span>
                                        </td>
                                        <td className="py-3 px-4">
                        <span className="text-sm text-gray-600">
                          {new Date(resume.uploadedAt).toLocaleDateString()}
                        </span>
                                        </td>
                                        <td className="py-3 px-4">
                                            <div className="flex items-center gap-2">
                                                <button className="p-1.5 hover:bg-blue-50 rounded-lg text-blue-600">
                                                    <Eye className="w-4 h-4" />
                                                </button>
                                                <button className="p-1.5 hover:bg-green-50 rounded-lg text-green-600">
                                                    <Download className="w-4 h-4" />
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(resume.id)}
                                                    className="p-1.5 hover:bg-red-50 rounded-lg text-red-600"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
