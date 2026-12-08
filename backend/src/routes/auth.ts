import { Router } from 'express';
import crypto from 'node:crypto';
import type { UserSession } from '@mind-arena/shared';

interface StoredUser {
  id: string;
  username: string;
  passwordHash: string;
}

const usersByUsername = new Map<string, StoredUser>();
const sessions = new Map<string, UserSession>();

function hashPassword(password: string): string {
  return crypto.createHash('sha256').update(password).digest('hex');
}

function createSession(id: string, username: string, isGuest: boolean): UserSession {
  const token = crypto.randomBytes(24).toString('hex');
  const session: UserSession = { id, username, isGuest, token };
  sessions.set(token, session);
  return session;
}

export const authRouter = Router();

authRouter.post('/guest', (_req, res) => {
  const randId = Math.floor(1000 + Math.random() * 9000);
  const id = `guest_${crypto.randomBytes(4).toString('hex')}`;
  const username = `Guest_${randId}`;
  const user = createSession(id, username, true);
  res.json({ user });
});

authRouter.post('/register', (req, res) => {
  const { username, password } = req.body ?? {};
  if (typeof username !== 'string' || username.trim().length < 2) {
    res.status(400).json({ error: 'Username must be at least 2 characters.' });
    return;
  }
  if (typeof password !== 'string' || password.length < 4) {
    res.status(400).json({ error: 'Password must be at least 4 characters.' });
    return;
  }
  const key = username.trim().toLowerCase();
  if (usersByUsername.has(key)) {
    res.status(409).json({ error: 'Username already taken.' });
    return;
  }
  const id = `user_${crypto.randomBytes(6).toString('hex')}`;
  const stored: StoredUser = {
    id,
    username: username.trim(),
    passwordHash: hashPassword(password),
  };
  usersByUsername.set(key, stored);
  const user = createSession(id, stored.username, false);
  res.json({ user });
});

authRouter.post('/login', (req, res) => {
  const { username, password } = req.body ?? {};
  if (typeof username !== 'string' || typeof password !== 'string') {
    res.status(400).json({ error: 'Username and password are required.' });
    return;
  }
  const stored = usersByUsername.get(username.trim().toLowerCase());
  if (!stored || stored.passwordHash !== hashPassword(password)) {
    res.status(401).json({ error: 'Invalid username or password.' });
    return;
  }
  const user = createSession(stored.id, stored.username, false);
  res.json({ user });
});
