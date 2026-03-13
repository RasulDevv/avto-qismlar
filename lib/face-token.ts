import crypto from 'crypto';

const secret = process.env.FACE_TOKEN_SECRET || process.env.NEXTAUTH_SECRET || 'dev-face-secret';

export function createFaceToken(userId: string) {
  const payload = `${userId}:${Date.now()}`;
  const sig = crypto.createHmac('sha256', secret).update(payload).digest('hex');
  return Buffer.from(`${payload}:${sig}`).toString('base64url');
}

export function verifyFaceToken(token: string, userId: string, maxAgeMs = 3 * 60 * 1000) {
  try {
    const decoded = Buffer.from(token, 'base64url').toString('utf8');
    const [sub, ts, sig] = decoded.split(':');
    if (!sub || !ts || !sig) return false;
    if (sub !== userId) return false;
    const age = Date.now() - Number(ts);
    if (age > maxAgeMs) return false;
    const expected = crypto.createHmac('sha256', secret).update(`${sub}:${ts}`).digest('hex');
    return crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected));
  } catch {
    return false;
  }
}
