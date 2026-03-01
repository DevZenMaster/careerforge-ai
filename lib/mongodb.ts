/**
 * MongoDB connection utility
 * Manages database connection pooling and provides helper functions
 */
import { MongoClient, Db } from 'mongodb';

let client: MongoClient | null = null;
let db: Db | null = null;

/**
 * Connect to MongoDB and return database instance
 * Uses connection pooling for efficiency
 */
export async function connectToMongo(): Promise<Db> {
    if (!client) {
        client = new MongoClient(process.env.MONGO_URL || 'mongodb://localhost:27017');
        await client.connect();
        db = client.db(process.env.DB_NAME || 'careerforge_ai');
        console.log('Connected to MongoDB');
    }
    return db!;
}

/**
 * Get the database instance
 */
export function getDb(): Db | null {
    return db;
}

export default connectToMongo;
