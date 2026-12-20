import { MongoClient } from 'mongodb';

const globalForMongo = globalThis;

/**
 * Returns a cached MongoDB database instance across Vercel serverless invocations.
 */
export async function getDb() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error('MONGODB_URI environment variable is not configured.');
  }

  if (!globalForMongo.__mongoClientPromise) {
    const client = new MongoClient(uri);
    globalForMongo.__mongoClientPromise = client.connect();
  }

  const client = await globalForMongo.__mongoClientPromise;
  return client.db(process.env.MONGODB_DB || 'vitsion_db');
}
