import crypto from 'crypto';

const TOKEN_TTL_MS = 1000 * 60 * 60 * 12; // 12 hours
const MAX_RATE_BUCKETS = 1000;
const rateBuckets = new Map();

function getSigningKey() {
  if (process.env.ADMIN_SECRET) {
    return crypto.createHash('sha256').update(process.env.ADMIN_SECRET).digest();
  }
  if (process.env.MONGODB_URI) {
    return crypto
      .createHmac('sha256', 'vitsion-admin-token-key')
      .update(process.env.MONGODB_URI)
      .digest();
  }
  throw new Error('ADMIN_SECRET or MONGODB_URI environment variable must be set.');
}

/**
 * Constant-time string comparison using SHA-256 digests so lengths never leak.
 */
export function safeEqualStrings(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string') return false;
  const hashA = crypto.createHash('sha256').update(a).digest();
  const hashB = crypto.createHash('sha256').update(b).digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

/**
 * Signs a short-lived HMAC token for admin contact management.
 */
export function signToken(username) {
  const payload = Buffer.from(
    JSON.stringify({ username, exp: Date.now() + TOKEN_TTL_MS })
  ).toString('base64url');
  const sig = crypto.createHmac('sha256', getSigningKey()).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

/**
 * Verifies an admin bearer token and returns the decoded payload, or null if invalid.
 */
export function verifyToken(token) {
  if (!token || typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;

  const [payload, sig] = parts;
  const expectedSig = crypto
    .createHmac('sha256', getSigningKey())
    .update(payload)
    .digest('base64url');

  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(sigBuf, expectedBuf)) {
    return null;
  }

  try {
    const decoded = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    if (!decoded.exp || Date.now() > decoded.exp) return null;
    return decoded;
  } catch {
    return null;
  }
}

/**
 * Extracts bearer token from request headers.
 */
export function extractToken(req) {
  const authHeader = req.headers?.authorization || req.headers?.Authorization;
  if (typeof authHeader === 'string' && authHeader.startsWith('Bearer ')) {
    return authHeader.slice(7).trim();
  }
  const customHeader = req.headers?.['x-admin-token'];
  return typeof customHeader === 'string' ? customHeader.trim() : null;
}

/**
 * Parses request body safely for Vercel serverless functions.
 */
export function parseBody(req) {
  if (!req.body) return {};
  if (typeof req.body === 'string') {
    try {
      const parsed = JSON.parse(req.body);
      return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
    } catch {
      return {};
    }
  }
  return typeof req.body === 'object' && !Array.isArray(req.body) ? req.body : {};
}

/**
 * Returns the best-effort client IP address from request headers.
 */
export function getClientIp(req) {
  const forwarded = req.headers?.['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.length > 0) {
    return forwarded.split(',')[0].trim();
  }
  const realIp = req.headers?.['x-real-ip'];
  if (typeof realIp === 'string' && realIp.length > 0) {
    return realIp.trim();
  }
  return req.socket?.remoteAddress || 'unknown';
}

/**
 * Simple per-instance sliding window rate limiter to mitigate burst abuse.
 */
export function checkRateLimit(key, maxRequests, windowMs) {
  const now = Date.now();
  if (rateBuckets.size > MAX_RATE_BUCKETS) {
    for (const [k, entry] of rateBuckets) {
      if (entry.resetAt <= now) rateBuckets.delete(k);
    }
  }

  const current = rateBuckets.get(key);
  if (!current || current.resetAt <= now) {
    rateBuckets.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, retryAfterSec: 0 };
  }

  if (current.count >= maxRequests) {
    return {
      allowed: false,
      retryAfterSec: Math.max(1, Math.ceil((current.resetAt - now) / 1000)),
    };
  }

  current.count += 1;
  return { allowed: true, retryAfterSec: 0 };
}
