/**
 * BlogSection Component
 * Blog posts display
 */
'use client';

import React, { useState, useEffect } from 'react';
import { Calendar, User, ArrowRight } from 'lucide-react';
import { Card, CardContent } from '@/components/common/Card';
import { blogsAPI } from '@/services/api';

const defaultBlogs = [
    {
        id: '1',
        title: '10 Tips to Beat ATS Systems in 2025',
        excerpt: 'Learn the secrets to getting your resume past automated screening systems...',
        author: 'Sarah Johnson',
        date: '2025-06-01',
        category: 'Resume Tips',
        image: 'https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=600&h=400&fit=crop',
    },
    {
        id: '2',
        title: 'The Future of AI in Recruitment',
        excerpt: 'How artificial intelligence is transforming the hiring process...',
        author: 'Michael Chen',
        date: '2025-05-28',
        category: 'Industry Trends',
        image: 'https://images.unsplash.com/photo-1581090464777-f3220bbe1b8b?w=600&h=400&fit=crop',
    },
    {
        id: '3',
        title: 'Remote Work: Crafting the Perfect Application',
        excerpt: 'Special considerations for applying to remote positions...',
        author: 'Emily Davis',
        date: '2025-05-25',
        category: 'Career Advice',
        image: 'https://images.unsplash.com/photo-1573497161223-d9c42d7b0bad?w=600&h=400&fit=crop',
    },
];

export function BlogSection() {
    const [blogs, setBlogs] = useState(defaultBlogs);

    useEffect(() => {
        blogsAPI.getAll()
            .then(data => {
                if (data && data.length > 0) {
                    setBlogs(data);
                }
            })
            .catch(() => {});
    }, []);

    return (
        <section id="blog-section" className="py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-12">
          <span className="inline-block px-4 py-1 bg-indigo-100 text-indigo-600 rounded-full text-sm font-medium mb-4">
            Blog
          </span>
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                        Career Insights & Tips
                    </h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Expert advice and industry insights to help you succeed in your job search.
                    </p>
                </div>

                {/* Blog Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {blogs.slice(0, 3).map(blog => (
                        <Card key={blog.id} hover className="group">
                            <div className="aspect-video overflow-hidden">
                                <img
                                    src={blog.image}
                                    alt={blog.title}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                />
                            </div>
                            <CardContent className="p-6">
                <span className="inline-block px-3 py-1 bg-blue-100 text-blue-600 text-xs font-medium rounded-full mb-3">
                  {blog.category}
                </span>
                                <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                                    {blog.title}
                                </h3>
                                <p className="text-gray-600 mb-4 line-clamp-2">{blog.excerpt}</p>
                                <div className="flex items-center justify-between text-sm text-gray-500">
                                    <div className="flex items-center gap-2">
                                        <User className="w-4 h-4" />
                                        {blog.author}
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Calendar className="w-4 h-4" />
                                        {blog.date}
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                {/* View All */}
                <div className="text-center mt-10">
                    <a
                        href="#blog"
                        className="inline-flex items-center gap-2 text-blue-600 font-medium hover:text-blue-700 transition-colors"
                    >
                        View All Articles
                        <ArrowRight className="w-4 h-4" />
                    </a>
                </div>
            </div>
        </section>
    );
}

export default BlogSection;
