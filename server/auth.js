import crypto from 'node:crypto';

const SECRET = process.env.SESSION_SECRET || 'pasazoo-dev-session-secret';
const PASSWORD = process.env.ADMIN_PASSWORD || 'pasazoo';
export const COOKIE_NAME = 'pz_admin';
const MAX_AGE = 7 * 24 * 60 * 60 * 1000;

function sign(value) {
  return crypto.createHmac('sha256', SECRET).update(value).digest('hex');
}

export function checkPassword(input) {
  if (typeof input !== 'string') return false;
  const a = Buffer.from(input);
  const b = Buffer.from(PASSWORD);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

export function createToken() {
  const issued = Date.now().toString(36);
  return `${issued}.${sign(issued)}`;
}

export function verifyToken(token) {
  if (!token || typeof token !== 'string') return false;
  const [issued, signature] = token.split('.');
  if (!issued || !signature) return false;
  if (Date.now() - parseInt(issued, 36) > MAX_AGE) return false;
  const expected = sign(issued);
  if (expected.length !== signature.length) return false;
  return crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(signature));
}

export const cookieOptions = {
  httpOnly: true,
  sameSite: 'lax',
  path: '/',
  maxAge: MAX_AGE,
  secure: false,
};
