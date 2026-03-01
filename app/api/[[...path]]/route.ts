/**
 * CareerForge AI - Backend API Routes
 * Comprehensive API with Auth, CRUD, and AI features
 */
import { MongoClient, Db } from 'mongodb';
import { v4 as uuidv4 } from 'uuid';
import { NextResponse, NextRequest } from 'next/server';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import OpenAI from 'openai';

// Types
interface User {
    id: string;
    name: string;
    email: string;
    password: string;
    role: 'user' | 'admin' | 'hr' | 'marketing';
    twoFactorEnabled: boolean;
    notifications: boolean;
    createdAt: Date;
    updatedAt: Date;
}

interface Template {
    id: string;
    name: string;
    description: string;
    category: string;
    image: string;
    downloads: number;
    rating: number;
    content: string;
    createdAt: Date;
    updatedAt: Date;
}

interface Blog {
    id: string;
    title: string;
    excerpt: string;
    content: string;
    author: string;
    authorId: string;
    date: string;
    category: string;
    image: string;
    published: boolean;
    createdAt: Date;
    updatedAt: Date;
}

interface Career {
    id: string;
    title: string;
    department: string;
    location: string;
    type: string;
    salary: string;
    description: string;
    requirements: string[];
    active: boolean;
    createdAt: Date;
    updatedAt: Date;
}

interface JobMatch {
    id: string;
    userId: string;
    resumeText: string;
    jobDescription: string;
    score: number;
    feedback: string;
    improvements: string[];
    keywords: string[];
    createdAt: Date;
}

interface Notification {
    id: string;
    userId: string;
    type: 'info' | 'success' | 'warning' | 'error';
    title: string;
    message: string;
    read: boolean;
    createdAt: Date;
}

// MongoDB Connection
let client: MongoClient | null = null;
let db: Db | null = null;

async function connectToMongo(): Promise<Db> {
    if (!client) {
        client = new MongoClient(process.env.MONGO_URL || 'mongodb://localhost:27017');
        await client.connect();
        db = client.db(process.env.DB_NAME || 'careerforge_ai');
        console.log('Connected to MongoDB');

        // Create indexes
        await db.collection('users').createIndex({ email: 1 }, { unique: true });

        // Seed admin user if not exists
        const adminExists = await db.collection('users').findOne({ email: 'admin@careerforge.ai' });
        if (!adminExists) {
            const hashedPassword = await bcrypt.hash('Admin123!', 10);
            await db.collection('users').insertOne({
                id: uuidv4(),
                name: 'Admin User',
                email: 'admin@careerforge.ai',
                password: hashedPassword,
                role: 'admin',
                twoFactorEnabled: false,
                notifications: true,
                createdAt: new Date(),
                updatedAt: new Date(),
            });
            console.log('Admin user seeded');
        }
    }
    return db!;
}

// OpenAI Client
const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

// JWT Helper
const JWT_SECRET = process.env.JWT_SECRET || 'careerforge_super_secret_jwt_key';

function generateToken(user: any): string {
    return jwt.sign(
        { id: user.id, email: user.email, role: user.role },
        JWT_SECRET,
        { expiresIn: '7d' }
    );
}

function verifyToken(token: string): any {
    try {
        return jwt.verify(token, JWT_SECRET);
    } catch {
        return null;
    }
}

// Auth middleware helper
async function getAuthUser(request: NextRequest): Promise<any | null> {
    const authHeader = request.headers.get('authorization');
    if (!authHeader?.startsWith('Bearer ')) return null;

    const token = authHeader.substring(7);
    const decoded = verifyToken(token);
    if (!decoded) return null;

    const db = await connectToMongo();
    const user = await db.collection('users').findOne({ id: decoded.id });
    return user;
}

// CORS Helper
function handleCORS(response: NextResponse): NextResponse {
    response.headers.set('Access-Control-Allow-Origin', process.env.CORS_ORIGINS || '*');
    response.headers.set('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    response.headers.set('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    response.headers.set('Access-Control-Allow-Credentials', 'true');
    return response;
}

// JSON Response Helper
function jsonResponse(data: any, status = 200): NextResponse {
    return handleCORS(NextResponse.json(data, { status }));
}

function errorResponse(message: string, status = 400): NextResponse {
    return jsonResponse({ error: message }, status);
}

// OPTIONS Handler
export async function OPTIONS() {
    return handleCORS(new NextResponse(null, { status: 200 }));
}

// Main Route Handler
async function handleRoute(request: NextRequest, { params }: { params: { path?: string[] } }) {
    const { path = [] } = params;
    const route = `/${path.join('/')}`;
    const method = request.method;

    try {
        const db = await connectToMongo();

        // ============================================
        // ROOT ENDPOINTS
        // ============================================
        if ((route === '/' || route === '/root') && method === 'GET') {
            return jsonResponse({ message: 'CareerForge AI API v1.0', status: 'healthy' });
        }

        // ============================================
        // AUTH ENDPOINTS
        // ============================================

        // POST /api/auth/signup - Register new user
        if (route === '/auth/signup' && method === 'POST') {
            const body = await request.json();
            const { name, email, password } = body;

            if (!name || !email || !password) {
                return errorResponse('Name, email, and password are required');
            }

            // Check if user exists
            const existingUser = await db.collection('users').findOne({ email });
            if (existingUser) {
                return errorResponse('Email already registered', 409);
            }

            // Hash password and create user
            const hashedPassword = await bcrypt.hash(password, 10);
            const newUser: User = {
                id: uuidv4(),
                name,
                email,
                password: hashedPassword,
                role: 'user',
                twoFactorEnabled: false,
                notifications: true,
                createdAt: new Date(),
                updatedAt: new Date(),
            };

            await db.collection('users').insertOne(newUser);
            const token = generateToken(newUser);

            const { password: _, ...userWithoutPassword } = newUser;
            return jsonResponse({ token, user: userWithoutPassword }, 201);
        }

        // POST /api/auth/signin - User login
        if (route === '/auth/signin' && method === 'POST') {
            const body = await request.json();
            const { email, password } = body;

            if (!email || !password) {
                return errorResponse('Email and password are required');
            }

            const user = await db.collection('users').findOne({ email });
            if (!user) {
                return errorResponse('Invalid credentials', 401);
            }

            const validPassword = await bcrypt.compare(password, user.password);
            if (!validPassword) {
                return errorResponse('Invalid credentials', 401);
            }

            const token = generateToken(user);
            const { password: _, ...userWithoutPassword } = user;
            return jsonResponse({ token, user: userWithoutPassword });
        }

        // POST /api/auth/forgot-password - Request password reset
        if (route === '/auth/forgot-password' && method === 'POST') {
            const body = await request.json();
            const { email } = body;

            if (!email) {
                return errorResponse('Email is required');
            }

            const user = await db.collection('users').findOne({ email });
            if (!user) {
                // Don't reveal if email exists
                return jsonResponse({ message: 'If the email exists, a reset link will be sent' });
            }

            // In production, send email here
            // For now, just return success
            return jsonResponse({ message: 'Password reset link sent to your email' });
        }

        // GET /api/auth/me - Get current user
        if (route === '/auth/me' && method === 'GET') {
            const user = await getAuthUser(request);
            if (!user) {
                return errorResponse('Unauthorized', 401);
            }
            const { password: _, ...userWithoutPassword } = user;
            return jsonResponse({ user: userWithoutPassword });
        }

        // ============================================
        // USERS ENDPOINTS (Admin only)
        // ============================================

        // GET /api/users - List all users
        if (route === '/users' && method === 'GET') {
            const authUser = await getAuthUser(request);
            if (!authUser || authUser.role !== 'admin') {
                return errorResponse('Admin access required', 403);
            }

            const users = await db.collection('users').find({}).project({ password: 0 }).toArray();
            return jsonResponse(users);
        }

        // GET /api/users/:id - Get single user
        if (route.match(/^\/users\/[^/]+$/) && method === 'GET') {
            const authUser = await getAuthUser(request);
            if (!authUser || authUser.role !== 'admin') {
                return errorResponse('Admin access required', 403);
            }

            const userId = path[1];
            const user = await db.collection('users').findOne({ id: userId }, { projection: { password: 0 } });
            if (!user) {
                return errorResponse('User not found', 404);
            }
            return jsonResponse(user);
        }

        // POST /api/users - Create user (admin)
        if (route === '/users' && method === 'POST') {
            const authUser = await getAuthUser(request);
            if (!authUser || authUser.role !== 'admin') {
                return errorResponse('Admin access required', 403);
            }

            const body = await request.json();
            const { name, email, password, role = 'user' } = body;

            if (!name || !email || !password) {
                return errorResponse('Name, email, and password are required');
            }

            const existingUser = await db.collection('users').findOne({ email });
            if (existingUser) {
                return errorResponse('Email already registered', 409);
            }

            const hashedPassword = await bcrypt.hash(password, 10);
            const newUser: User = {
                id: uuidv4(),
                name,
                email,
                password: hashedPassword,
                role,
                twoFactorEnabled: false,
                notifications: true,
                createdAt: new Date(),
                updatedAt: new Date(),
            };

            await db.collection('users').insertOne(newUser);
            const { password: _, ...userWithoutPassword } = newUser;
            return jsonResponse(userWithoutPassword, 201);
        }

        // PUT /api/users/:id - Update user
        if (route.match(/^\/users\/[^/]+$/) && method === 'PUT') {
            const authUser = await getAuthUser(request);
            if (!authUser || authUser.role !== 'admin') {
                return errorResponse('Admin access required', 403);
            }

            const userId = path[1];
            const body = await request.json();
            const { name, email, role, twoFactorEnabled, notifications } = body;

            const updateData: any = { updatedAt: new Date() };
            if (name) updateData.name = name;
            if (email) updateData.email = email;
            if (role) updateData.role = role;
            if (typeof twoFactorEnabled === 'boolean') updateData.twoFactorEnabled = twoFactorEnabled;
            if (typeof notifications === 'boolean') updateData.notifications = notifications;

            const result = await db.collection('users').findOneAndUpdate(
                { id: userId },
                { $set: updateData },
                { returnDocument: 'after', projection: { password: 0 } }
            );

            if (!result) {
                return errorResponse('User not found', 404);
            }
            return jsonResponse(result);
        }

        // DELETE /api/users/:id - Delete user
        if (route.match(/^\/users\/[^/]+$/) && method === 'DELETE') {
            const authUser = await getAuthUser(request);
            if (!authUser || authUser.role !== 'admin') {
                return errorResponse('Admin access required', 403);
            }

            const userId = path[1];
            const result = await db.collection('users').deleteOne({ id: userId });
            if (result.deletedCount === 0) {
                return errorResponse('User not found', 404);
            }
            return jsonResponse({ message: 'User deleted successfully' });
        }

        // ============================================
        // TEMPLATES ENDPOINTS
        // ============================================

        // GET /api/templates - List all templates
        if (route === '/templates' && method === 'GET') {
            const templates = await db.collection('templates').find({}).toArray();

            // Return default templates if empty
            if (templates.length === 0) {
                const defaultTemplates = [
                    {
                        id: uuidv4(),
                        name: 'Professional',
                        description: 'Clean and modern design perfect for corporate roles',
                        category: 'Business',
                        downloads: 15420,
                        rating: 4.8,
                        image: 'https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=400&h=500&fit=crop',
                        content: '',
                        createdAt: new Date(),
                        updatedAt: new Date(),
                    },
                    {
                        id: uuidv4(),
                        name: 'Creative',
                        description: 'Stand out with a unique design for creative industries',
                        category: 'Design',
                        downloads: 12350,
                        rating: 4.9,
                        image: 'https://images.unsplash.com/photo-1581090464777-f3220bbe1b8b?w=400&h=500&fit=crop',
                        content: '',
                        createdAt: new Date(),
                        updatedAt: new Date(),
                    },
                    {
                        id: uuidv4(),
                        name: 'Executive',
                        description: 'Sophisticated template for senior-level positions',
                        category: 'Executive',
                        downloads: 8920,
                        rating: 4.7,
                        image: 'https://images.unsplash.com/photo-1601132359864-c974e79890ac?w=400&h=500&fit=crop',
                        content: '',
                        createdAt: new Date(),
                        updatedAt: new Date(),
                    },
                    {
                        id: uuidv4(),
                        name: 'Tech',
                        description: 'Optimized for software engineers and tech roles',
                        category: 'Technology',
                        downloads: 21500,
                        rating: 4.9,
                        image: 'https://images.unsplash.com/photo-1544717297-fa95b6ee9643?w=400&h=500&fit=crop',
                        content: '',
                        createdAt: new Date(),
                        updatedAt: new Date(),
                    },
                ];
                await db.collection('templates').insertMany(defaultTemplates);
                return jsonResponse(defaultTemplates);
            }

            return jsonResponse(templates);
        }

        // GET /api/templates/:id
        if (route.match(/^\/templates\/[^/]+$/) && method === 'GET') {
            const templateId = path[1];
            const template = await db.collection('templates').findOne({ id: templateId });
            if (!template) {
                return errorResponse('Template not found', 404);
            }
            return jsonResponse(template);
        }

        // POST /api/templates - Create template (admin/hr only)
        if (route === '/templates' && method === 'POST') {
            const authUser = await getAuthUser(request);
            if (!authUser || !['admin', 'hr'].includes(authUser.role)) {
                return errorResponse('Admin or HR access required', 403);
            }

            const body = await request.json();
            const { name, description, category, image, content } = body;

            if (!name || !category) {
                return errorResponse('Name and category are required');
            }

            const template: Template = {
                id: uuidv4(),
                name,
                description: description || '',
                category,
                image: image || '',
                downloads: 0,
                rating: 5.0,
                content: content || '',
                createdAt: new Date(),
                updatedAt: new Date(),
            };

            await db.collection('templates').insertOne(template);
            return jsonResponse(template, 201);
        }

        // PUT /api/templates/:id
        if (route.match(/^\/templates\/[^/]+$/) && method === 'PUT') {
            const authUser = await getAuthUser(request);
            if (!authUser || !['admin', 'hr'].includes(authUser.role)) {
                return errorResponse('Admin or HR access required', 403);
            }

            const templateId = path[1];
            const body = await request.json();
            const updateData = { ...body, updatedAt: new Date() };
            delete updateData.id;
            delete updateData.createdAt;

            const result = await db.collection('templates').findOneAndUpdate(
                { id: templateId },
                { $set: updateData },
                { returnDocument: 'after' }
            );

            if (!result) {
                return errorResponse('Template not found', 404);
            }
            return jsonResponse(result);
        }

        // DELETE /api/templates/:id
        if (route.match(/^\/templates\/[^/]+$/) && method === 'DELETE') {
            const authUser = await getAuthUser(request);
            if (!authUser || !['admin', 'hr'].includes(authUser.role)) {
                return errorResponse('Admin or HR access required', 403);
            }

            const templateId = path[1];
            const result = await db.collection('templates').deleteOne({ id: templateId });
            if (result.deletedCount === 0) {
                return errorResponse('Template not found', 404);
            }
            return jsonResponse({ message: 'Template deleted successfully' });
        }

        // ============================================
        // BLOGS ENDPOINTS
        // ============================================

        // GET /api/blogs
        if (route === '/blogs' && method === 'GET') {
            const blogs = await db.collection('blogs').find({ published: true }).sort({ date: -1 }).toArray();

            // Return default blogs if empty
            if (blogs.length === 0) {
                const defaultBlogs = [
                    {
                        id: uuidv4(),
                        title: '10 Tips to Beat ATS Systems in 2025',
                        excerpt: 'Learn the secrets to getting your resume past automated screening systems...',
                        content: 'Full article content here...',
                        author: 'Sarah Johnson',
                        authorId: '',
                        date: '2025-06-01',
                        category: 'Resume Tips',
                        image: 'https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=600&h=400&fit=crop',
                        published: true,
                        createdAt: new Date(),
                        updatedAt: new Date(),
                    },
                    {
                        id: uuidv4(),
                        title: 'The Future of AI in Recruitment',
                        excerpt: 'How artificial intelligence is transforming the hiring process...',
                        content: 'Full article content here...',
                        author: 'Michael Chen',
                        authorId: '',
                        date: '2025-05-28',
                        category: 'Industry Trends',
                        image: 'https://images.unsplash.com/photo-1581090464777-f3220bbe1b8b?w=600&h=400&fit=crop',
                        published: true,
                        createdAt: new Date(),
                        updatedAt: new Date(),
                    },
                    {
                        id: uuidv4(),
                        title: 'Remote Work: Crafting the Perfect Application',
                        excerpt: 'Special considerations for applying to remote positions...',
                        content: 'Full article content here...',
                        author: 'Emily Davis',
                        authorId: '',
                        date: '2025-05-25',
                        category: 'Career Advice',
                        image: 'https://images.unsplash.com/photo-1573497161223-d9c42d7b0bad?w=600&h=400&fit=crop',
                        published: true,
                        createdAt: new Date(),
                        updatedAt: new Date(),
                    },
                ];
                await db.collection('blogs').insertMany(defaultBlogs);
                return jsonResponse(defaultBlogs);
            }

            return jsonResponse(blogs);
        }

        // GET /api/blogs/:id
        if (route.match(/^\/blogs\/[^/]+$/) && method === 'GET') {
            const blogId = path[1];
            const blog = await db.collection('blogs').findOne({ id: blogId });
            if (!blog) {
                return errorResponse('Blog not found', 404);
            }
            return jsonResponse(blog);
        }

        // POST /api/blogs
        if (route === '/blogs' && method === 'POST') {
            const authUser = await getAuthUser(request);
            if (!authUser || !['admin', 'marketing'].includes(authUser.role)) {
                return errorResponse('Admin or Marketing access required', 403);
            }

            const body = await request.json();
            const { title, excerpt, content, category, image, published = false } = body;

            if (!title || !content) {
                return errorResponse('Title and content are required');
            }

            const blog: Blog = {
                id: uuidv4(),
                title,
                excerpt: excerpt || '',
                content,
                author: authUser.name,
                authorId: authUser.id,
                date: new Date().toISOString().split('T')[0],
                category: category || 'General',
                image: image || '',
                published,
                createdAt: new Date(),
                updatedAt: new Date(),
            };

            await db.collection('blogs').insertOne(blog);
            return jsonResponse(blog, 201);
        }

        // PUT /api/blogs/:id
        if (route.match(/^\/blogs\/[^/]+$/) && method === 'PUT') {
            const authUser = await getAuthUser(request);
            if (!authUser || !['admin', 'marketing'].includes(authUser.role)) {
                return errorResponse('Admin or Marketing access required', 403);
            }

            const blogId = path[1];
            const body = await request.json();
            const updateData = { ...body, updatedAt: new Date() };
            delete updateData.id;
            delete updateData.createdAt;

            const result = await db.collection('blogs').findOneAndUpdate(
                { id: blogId },
                { $set: updateData },
                { returnDocument: 'after' }
            );

            if (!result) {
                return errorResponse('Blog not found', 404);
            }
            return jsonResponse(result);
        }

        // DELETE /api/blogs/:id
        if (route.match(/^\/blogs\/[^/]+$/) && method === 'DELETE') {
            const authUser = await getAuthUser(request);
            if (!authUser || !['admin', 'marketing'].includes(authUser.role)) {
                return errorResponse('Admin or Marketing access required', 403);
            }

            const blogId = path[1];
            const result = await db.collection('blogs').deleteOne({ id: blogId });
            if (result.deletedCount === 0) {
                return errorResponse('Blog not found', 404);
            }
            return jsonResponse({ message: 'Blog deleted successfully' });
        }

        // ============================================
        // CAREERS ENDPOINTS
        // ============================================

        // GET /api/careers
        if (route === '/careers' && method === 'GET') {
            const careers = await db.collection('careers').find({ active: true }).toArray();

            // Return default careers if empty
            if (careers.length === 0) {
                const defaultCareers = [
                    {
                        id: uuidv4(),
                        title: 'Senior Full Stack Engineer',
                        department: 'Engineering',
                        location: 'Remote',
                        type: 'Full-time',
                        salary: '$150k - $200k',
                        description: 'Build the future of AI-powered career tools with our talented engineering team.',
                        requirements: ['5+ years experience', 'React/Node.js', 'MongoDB'],
                        active: true,
                        createdAt: new Date(),
                        updatedAt: new Date(),
                    },
                    {
                        id: uuidv4(),
                        title: 'Machine Learning Engineer',
                        department: 'AI/ML',
                        location: 'San Francisco, CA',
                        type: 'Full-time',
                        salary: '$170k - $220k',
                        description: 'Develop cutting-edge ML models for resume analysis and job matching.',
                        requirements: ['3+ years ML experience', 'Python', 'TensorFlow/PyTorch'],
                        active: true,
                        createdAt: new Date(),
                        updatedAt: new Date(),
                    },
                    {
                        id: uuidv4(),
                        title: 'Product Designer',
                        department: 'Design',
                        location: 'New York, NY',
                        type: 'Full-time',
                        salary: '$120k - $160k',
                        description: 'Create beautiful, intuitive experiences that help millions land their dream jobs.',
                        requirements: ['4+ years UX/UI experience', 'Figma', 'User research'],
                        active: true,
                        createdAt: new Date(),
                        updatedAt: new Date(),
                    },
                    {
                        id: uuidv4(),
                        title: 'Content Marketing Manager',
                        department: 'Marketing',
                        location: 'Remote',
                        type: 'Full-time',
                        salary: '$90k - $120k',
                        description: 'Lead our content strategy and help job seekers succeed with expert career advice.',
                        requirements: ['3+ years content marketing', 'SEO knowledge', 'B2B SaaS experience'],
                        active: true,
                        createdAt: new Date(),
                        updatedAt: new Date(),
                    },
                ];
                await db.collection('careers').insertMany(defaultCareers);
                return jsonResponse(defaultCareers);
            }

            return jsonResponse(careers);
        }

        // GET /api/careers/:id
        if (route.match(/^\/careers\/[^/]+$/) && method === 'GET') {
            const careerId = path[1];
            const career = await db.collection('careers').findOne({ id: careerId });
            if (!career) {
                return errorResponse('Career not found', 404);
            }
            return jsonResponse(career);
        }

        // POST /api/careers
        if (route === '/careers' && method === 'POST') {
            const authUser = await getAuthUser(request);
            if (!authUser || !['admin', 'hr'].includes(authUser.role)) {
                return errorResponse('Admin or HR access required', 403);
            }

            const body = await request.json();
            const { title, department, location, type, salary, description, requirements = [], active = true } = body;

            if (!title || !department) {
                return errorResponse('Title and department are required');
            }

            const career: Career = {
                id: uuidv4(),
                title,
                department,
                location: location || 'Remote',
                type: type || 'Full-time',
                salary: salary || 'Competitive',
                description: description || '',
                requirements,
                active,
                createdAt: new Date(),
                updatedAt: new Date(),
            };

            await db.collection('careers').insertOne(career);
            return jsonResponse(career, 201);
        }

        // PUT /api/careers/:id
        if (route.match(/^\/careers\/[^/]+$/) && method === 'PUT') {
            const authUser = await getAuthUser(request);
            if (!authUser || !['admin', 'hr'].includes(authUser.role)) {
                return errorResponse('Admin or HR access required', 403);
            }

            const careerId = path[1];
            const body = await request.json();
            const updateData = { ...body, updatedAt: new Date() };
            delete updateData.id;
            delete updateData.createdAt;

            const result = await db.collection('careers').findOneAndUpdate(
                { id: careerId },
                { $set: updateData },
                { returnDocument: 'after' }
            );

            if (!result) {
                return errorResponse('Career not found', 404);
            }
            return jsonResponse(result);
        }

        // DELETE /api/careers/:id
        if (route.match(/^\/careers\/[^/]+$/) && method === 'DELETE') {
            const authUser = await getAuthUser(request);
            if (!authUser || !['admin', 'hr'].includes(authUser.role)) {
                return errorResponse('Admin or HR access required', 403);
            }

            const careerId = path[1];
            const result = await db.collection('careers').deleteOne({ id: careerId });
            if (result.deletedCount === 0) {
                return errorResponse('Career not found', 404);
            }
            return jsonResponse({ message: 'Career deleted successfully' });
        }

        // ============================================
        // JOB MATCH / AI ANALYSIS ENDPOINTS
        // ============================================

        // POST /api/job-match/analyze - Analyze resume
        if (route === '/job-match/analyze' && method === 'POST') {
            const body = await request.json();
            const { resumeText } = body;

            if (!resumeText) {
                return errorResponse('Resume text is required');
            }

            try {
                const completion = await openai.chat.completions.create({
                    model: 'gpt-4o',
                    messages: [
                        {
                            role: 'system',
                            content: `You are an expert career coach and resume analyst. Analyze the resume and provide:
1. An overall score out of 100
2. Key strengths (3-5 points)
3. Improvement suggestions (3-5 points)
4. Important keywords found

Respond in JSON format:
{
  "score": number,
  "strengths": ["string"],
  "suggestions": ["string"],
  "keywords": ["string"]
}`
                        },
                        {
                            role: 'user',
                            content: `Analyze this resume:\n\n${resumeText}`
                        }
                    ],
                    response_format: { type: 'json_object' }
                });

                const result = JSON.parse(completion.choices[0].message.content || '{}');
                return jsonResponse(result);
            } catch (error: any) {
                console.error('OpenAI Error:', error);

                // Provide user-friendly error messages
                let errorMessage = 'AI analysis is temporarily unavailable. ';
                if (error.message?.includes('quota')) {
                    errorMessage += 'The AI service quota has been exceeded. Please contact support or try again later.';
                } else if (error.message?.includes('API key')) {
                    errorMessage += 'The AI service is not properly configured. Please contact support.';
                } else if (error.status === 429) {
                    errorMessage += 'Too many requests. Please try again in a few moments.';
                } else {
                    errorMessage += 'Please try again later or contact support if the issue persists.';
                }

                return errorResponse(errorMessage, 503);
            }
        }

        // POST /api/job-match/ats-score - Get ATS compatibility score
        if (route === '/job-match/ats-score' && method === 'POST') {
            const body = await request.json();
            const { resumeText, jobDescription } = body;

            if (!resumeText || !jobDescription) {
                return errorResponse('Resume text and job description are required');
            }

            try {
                const completion = await openai.chat.completions.create({
                    model: 'gpt-4o',
                    messages: [
                        {
                            role: 'system',
                            content: `You are an ATS (Applicant Tracking System) expert. Compare the resume against the job description and provide:
1. A compatibility score (0-100) based on keyword matching, skills alignment, and experience relevance
2. Detailed feedback explaining the score
3. Specific improvements to increase the score (5-7 actionable points)

Be specific and helpful. Consider:
- Keyword density and relevance
- Skills match
- Experience alignment
- Format and structure
- Industry-specific terms

Respond in JSON format:
{
  "score": number,
  "feedback": "string",
  "improvements": ["string"]
}`
                        },
                        {
                            role: 'user',
                            content: `RESUME:\n${resumeText}\n\nJOB DESCRIPTION:\n${jobDescription}`
                        }
                    ],
                    response_format: { type: 'json_object' }
                });

                const result = JSON.parse(completion.choices[0].message.content || '{}');

                // Optionally save to history
                const authUser = await getAuthUser(request);
                if (authUser) {
                    const jobMatch: JobMatch = {
                        id: uuidv4(),
                        userId: authUser.id,
                        resumeText,
                        jobDescription,
                        score: result.score,
                        feedback: result.feedback,
                        improvements: result.improvements,
                        keywords: [],
                        createdAt: new Date(),
                    };
                    await db.collection('job_matches').insertOne(jobMatch);
                }

                return jsonResponse(result);
            } catch (error: any) {
                console.error('OpenAI Error:', error);

                // Provide user-friendly error messages
                let errorMessage = 'AI analysis is temporarily unavailable. ';
                if (error.message?.includes('quota')) {
                    errorMessage += 'The AI service quota has been exceeded. Please contact support or try again later.';
                } else if (error.message?.includes('API key')) {
                    errorMessage += 'The AI service is not properly configured. Please contact support.';
                } else if (error.status === 429) {
                    errorMessage += 'Too many requests. Please try again in a few moments.';
                } else {
                    errorMessage += 'Please try again later or contact support if the issue persists.';
                }

                return errorResponse(errorMessage, 503);
            }
        }

        // POST /api/job-match/match - Match resume to multiple jobs
        if (route === '/job-match/match' && method === 'POST') {
            const body = await request.json();
            const { resumeText, jobDescriptions } = body;

            if (!resumeText || !jobDescriptions?.length) {
                return errorResponse('Resume text and job descriptions are required');
            }

            try {
                const completion = await openai.chat.completions.create({
                    model: 'gpt-4o',
                    messages: [
                        {
                            role: 'system',
                            content: `You are a job matching expert. Match the resume against multiple job descriptions and rank them by compatibility.

For each job, provide:
1. Match percentage (0-100)
2. Key matching skills
3. Missing qualifications
4. Overall recommendation

Respond in JSON format:
{
  "matches": [
    {
      "index": number,
      "score": number,
      "matchingSkills": ["string"],
      "missingQualifications": ["string"],
      "recommendation": "string"
    }
  ]
}`
                        },
                        {
                            role: 'user',
                            content: `RESUME:\n${resumeText}\n\nJOB DESCRIPTIONS:\n${jobDescriptions.map((jd: string, i: number) => `Job ${i + 1}:\n${jd}`).join('\n\n')}`
                        }
                    ],
                    response_format: { type: 'json_object' }
                });

                const result = JSON.parse(completion.choices[0].message.content || '{}');
                return jsonResponse(result);
            } catch (error: any) {
                console.error('OpenAI Error:', error);

                // Provide user-friendly error messages
                let errorMessage = 'AI matching is temporarily unavailable. ';
                if (error.message?.includes('quota')) {
                    errorMessage += 'The AI service quota has been exceeded. Please contact support or try again later.';
                } else if (error.message?.includes('API key')) {
                    errorMessage += 'The AI service is not properly configured. Please contact support.';
                } else if (error.status === 429) {
                    errorMessage += 'Too many requests. Please try again in a few moments.';
                } else {
                    errorMessage += 'Please try again later or contact support if the issue persists.';
                }

                return errorResponse(errorMessage, 503);
            }
        }

        // GET /api/job-match/history - Get user's analysis history
        if (route === '/job-match/history' && method === 'GET') {
            const authUser = await getAuthUser(request);
            if (!authUser) {
                return errorResponse('Unauthorized', 401);
            }

            const history = await db.collection('job_matches')
                .find({ userId: authUser.id })
                .sort({ createdAt: -1 })
                .limit(20)
                .toArray();

            return jsonResponse(history);
        }

        // ============================================
        // NOTIFICATIONS ENDPOINTS
        // ============================================

        // GET /api/notifications
        if (route === '/notifications' && method === 'GET') {
            const authUser = await getAuthUser(request);
            if (!authUser) {
                return errorResponse('Unauthorized', 401);
            }

            const notifications = await db.collection('notifications')
                .find({ userId: authUser.id })
                .sort({ createdAt: -1 })
                .limit(50)
                .toArray();

            return jsonResponse(notifications);
        }

        // PUT /api/notifications/:id/read
        if (route.match(/^\/notifications\/[^/]+\/read$/) && method === 'PUT') {
            const authUser = await getAuthUser(request);
            if (!authUser) {
                return errorResponse('Unauthorized', 401);
            }

            const notificationId = path[1];
            const result = await db.collection('notifications').findOneAndUpdate(
                { id: notificationId, userId: authUser.id },
                { $set: { read: true } },
                { returnDocument: 'after' }
            );

            if (!result) {
                return errorResponse('Notification not found', 404);
            }
            return jsonResponse(result);
        }

        // DELETE /api/notifications/:id
        if (route.match(/^\/notifications\/[^/]+$/) && method === 'DELETE') {
            const authUser = await getAuthUser(request);
            if (!authUser) {
                return errorResponse('Unauthorized', 401);
            }

            const notificationId = path[1];
            const result = await db.collection('notifications').deleteOne({
                id: notificationId,
                userId: authUser.id
            });

            if (result.deletedCount === 0) {
                return errorResponse('Notification not found', 404);
            }
            return jsonResponse({ message: 'Notification deleted successfully' });
        }

        // ============================================
        // ADMIN ENDPOINTS
        // ============================================

        // GET /api/admin/stats - Dashboard statistics
        if (route === '/admin/stats' && method === 'GET') {
            const authUser = await getAuthUser(request);
            if (!authUser || authUser.role !== 'admin') {
                return errorResponse('Admin access required', 403);
            }

            const totalUsers = await db.collection('users').countDocuments();
            const totalTemplates = await db.collection('templates').countDocuments();
            const totalJobMatches = await db.collection('job_matches').countDocuments();
            const totalResumes = await db.collection('job_matches').countDocuments();

            return jsonResponse({
                totalUsers,
                totalTemplates,
                totalJobMatches,
                totalResumes,
                usersGrowth: 12.5,
                templatesGrowth: 8.2,
                matchesGrowth: 23.1,
            });
        }

        // GET /api/admin/resumes - List all resumes/job matches
        if (route === '/admin/resumes' && method === 'GET') {
            const authUser = await getAuthUser(request);
            if (!authUser || authUser.role !== 'admin') {
                return errorResponse('Admin access required', 403);
            }

            const resumes = await db.collection('job_matches').find({}).toArray();
            return jsonResponse(resumes);
        }

        // DELETE /api/admin/resumes/:id - Delete a resume
        if (route.match(/^\/admin\/resumes\/[^/]+$/) && method === 'DELETE') {
            const authUser = await getAuthUser(request);
            if (!authUser || authUser.role !== 'admin') {
                return errorResponse('Admin access required', 403);
            }

            const resumeId = path[2];
            const result = await db.collection('job_matches').deleteOne({ id: resumeId });
            if (result.deletedCount === 0) {
                return errorResponse('Resume not found', 404);
            }
            return jsonResponse({ message: 'Resume deleted successfully' });
        }

        // PUT /api/admin/settings - Update system settings
        if (route === '/admin/settings' && method === 'PUT') {
            const authUser = await getAuthUser(request);
            if (!authUser || authUser.role !== 'admin') {
                return errorResponse('Admin access required', 403);
            }

            const body = await request.json();

            // Store settings in database
            await db.collection('settings').updateOne(
                { key: 'system' },
                { $set: { ...body, updatedAt: new Date(), updatedBy: authUser.id } },
                { upsert: true }
            );

            return jsonResponse({ message: 'Settings updated successfully' });
        }

        // GET /api/admin/notifications - Get system notifications
        if (route === '/admin/notifications' && method === 'GET') {
            const authUser = await getAuthUser(request);
            if (!authUser || authUser.role !== 'admin') {
                return errorResponse('Admin access required', 403);
            }

            const notifications = await db.collection('system_notifications')
                .find({})
                .sort({ createdAt: -1 })
                .limit(50)
                .toArray();

            return jsonResponse(notifications);
        }

        // POST /api/admin/notifications - Create system notification
        if (route === '/admin/notifications' && method === 'POST') {
            const authUser = await getAuthUser(request);
            if (!authUser || authUser.role !== 'admin') {
                return errorResponse('Admin access required', 403);
            }

            const body = await request.json();
            const { type, title, message, target } = body;

            if (!title || !message) {
                return errorResponse('Title and message are required');
            }

            // Get target users count
            let targetFilter = {};
            if (target === 'admins') {
                targetFilter = { role: 'admin' };
            } else if (target === 'users') {
                targetFilter = { role: { $ne: 'admin' } };
            }

            const targetUsersCount = await db.collection('users').countDocuments(targetFilter);

            const notification = {
                id: uuidv4(),
                type,
                title,
                message,
                target,
                sentTo: targetUsersCount,
                createdAt: new Date(),
                createdBy: authUser.id,
            };

            await db.collection('system_notifications').insertOne(notification);

            // Create individual notifications for users
            const targetUsers = await db.collection('users').find(targetFilter).toArray();
            const userNotifications = targetUsers.map((user) => ({
                id: uuidv4(),
                userId: user.id,
                type,
                title,
                message,
                read: false,
                createdAt: new Date(),
            }));

            if (userNotifications.length > 0) {
                await db.collection('notifications').insertMany(userNotifications);
            }

            return jsonResponse(notification, 201);
        }

        // DELETE /api/admin/notifications/:id - Delete notification
        if (route.match(/^\/admin\/notifications\/[^/]+$/) && method === 'DELETE') {
            const authUser = await getAuthUser(request);
            if (!authUser || authUser.role !== 'admin') {
                return errorResponse('Admin access required', 403);
            }

            const notificationId = path[2];
            const result = await db.collection('system_notifications').deleteOne({ id: notificationId });
            if (result.deletedCount === 0) {
                return errorResponse('Notification not found', 404);
            }
            return jsonResponse({ message: 'Notification deleted successfully' });
        }

        // ============================================
        // STATUS ENDPOINT (for health checks)
        // ============================================
        if (route === '/status' && method === 'GET') {
            return jsonResponse({
                status: 'healthy',
                timestamp: new Date().toISOString(),
                version: '1.0.0'
            });
        }

        // Route not found
        return errorResponse(`Route ${route} not found`, 404);

    } catch (error: any) {
        console.error('API Error:', error);
        return errorResponse(error.message || 'Internal server error', 500);
    }
}

// Export HTTP Methods
export const GET = handleRoute;
export const POST = handleRoute;
export const PUT = handleRoute;
export const DELETE = handleRoute;
export const PATCH = handleRoute;
