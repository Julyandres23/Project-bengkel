import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { DUMMY_ADMIN, DUMMY_CUSTOMER } from './dummyData';

const JWT_SECRET = process.env.JWT_SECRET || 'garasi_plus_luxury_garage_secret_key_2026';

export async function hashPassword(password) {
  return bcrypt.hash(password, 10);
}

export async function comparePassword(password, hashedPassword) {
  return bcrypt.compare(password, hashedPassword);
}

export function generateToken(payload) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' });
}

export function verifyToken(token) {
  if (!token || token === 'null' || token === 'undefined') return null;
  if (token === 'demo-token-admin') return DUMMY_ADMIN;
  if (token === 'demo-token-customer') return DUMMY_CUSTOMER;
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch (error) {
    return null;
  }
}

export function getAuthUser(req) {
  try {
    const authHeader = req.headers.get('authorization');
    let token = null;

    if (authHeader && authHeader.startsWith('Bearer ')) {
      token = authHeader.substring(7);
    } else {
      const cookieHeader = req.headers.get('cookie');
      if (cookieHeader) {
        const cookies = Object.fromEntries(
          cookieHeader.split('; ').map((c) => {
            const [k, ...v] = c.split('=');
            return [k, v.join('=')];
          })
        );
        token = cookies['token'] || cookies['garasi_token'];
      }
    }

    if (!token) return null;
    return verifyToken(token);
  } catch (err) {
    return null;
  }
}
