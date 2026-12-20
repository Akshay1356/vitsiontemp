import { ObjectId } from 'mongodb';
import { getDb } from './_db.js';
import { checkRateLimit, extractToken, getClientIp, parseBody, verifyToken } from './_auth.js';

const COLLECTION = 'contacts';
const CONTACT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const MAX_SUBMISSIONS_PER_IP = 10;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function sanitizeText(value, allowNewlines = false) {
  if (typeof value !== 'string') return '';
  const pattern = allowNewlines
    ? /[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g
    : /[\x00-\x1F\x7F]/g;
  return value.replace(pattern, '').trim();
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  try {
    const db = await getDb();
    const collection = db.collection(COLLECTION);

    if (req.method === 'POST') {
      const ip = getClientIp(req);
      const limit = checkRateLimit(`contact:${ip}`, MAX_SUBMISSIONS_PER_IP, CONTACT_WINDOW_MS);
      if (!limit.allowed) {
        res.setHeader('Retry-After', String(limit.retryAfterSec));
        return res.status(429).json({ error: 'Too many requests. Please try again later.' });
      }

      const body = parseBody(req);
      const name = sanitizeText(body.name, false);
      const email = sanitizeText(body.email, false).toLowerCase();
      const message = sanitizeText(body.message, true);

      if (!name || !email || !message) {
        return res.status(400).json({ error: 'All fields are required' });
      }

      if (!EMAIL_REGEX.test(email)) {
        return res.status(400).json({ error: 'Please enter a valid email address' });
      }

      if (name.length > 200 || email.length > 320 || message.length > 5000) {
        return res.status(400).json({ error: 'Input exceeds maximum length' });
      }

      const doc = {
        name,
        email,
        message,
        date: new Date().toISOString(),
      };

      const result = await collection.insertOne(doc);
      return res.status(201).json({
        message: 'Contact saved successfully',
        contact: {
          id: result.insertedId.toString(),
          ...doc,
        },
      });
    }

    // Reading and deleting contact submissions require admin authentication
    const session = verifyToken(extractToken(req));
    if (!session) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    if (req.method === 'GET') {
      const docs = await collection.find({}).sort({ date: -1 }).limit(500).toArray();
      const contacts = docs.map((doc) => ({
        id: doc._id ? doc._id.toString() : String(doc.id),
        name: doc.name,
        email: doc.email,
        message: doc.message,
        date: doc.date,
      }));
      return res.status(200).json(contacts);
    }

    if (req.method === 'DELETE') {
      const rawId =
        typeof req.query?.id === 'string'
          ? req.query.id
          : typeof parseBody(req).id === 'string'
            ? parseBody(req).id
            : '';

      const id = rawId.trim();
      if (!id) {
        return res.status(400).json({ error: 'Contact ID is required' });
      }

      let filter;
      if (ObjectId.isValid(id) && String(new ObjectId(id)) === id) {
        filter = { _id: new ObjectId(id) };
      } else if (/^\d+$/.test(id)) {
        filter = { id: Number(id) };
      } else {
        return res.status(400).json({ error: 'Invalid contact ID format' });
      }

      const result = await collection.deleteOne(filter);
      if (result.deletedCount === 0) {
        return res.status(404).json({ error: 'Message not found' });
      }

      return res.status(200).json({ message: 'Deleted successfully' });
    }

    return res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    console.error('Contact API error:', err);
    return res.status(500).json({ error: 'Internal server error' });
  }
}
