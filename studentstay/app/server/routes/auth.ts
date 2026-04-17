import { Router, Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { OAuth2Client } from 'google-auth-library';
import db from '../db.js';
import { authMiddleware, type AuthRequest } from '../middleware/auth.js';

const router = Router();

const GOOGLE_CLIENT_ID = process.env.GOOGLE_CLIENT_ID || '';
const googleClient = new OAuth2Client(GOOGLE_CLIENT_ID);

// ─── POST /api/auth/signup ──────────────────────────────────────────────────

router.post('/signup', async (req: Request, res: Response): Promise<void> => {
  try {
    const { name, email, phone, password, isLandlord } = req.body;

    // Validation
    if (!name || !email || !phone || !password) {
      res.status(400).json({ error: 'All fields are required (name, email, phone, password).' });
      return;
    }

    if (password.length < 6) {
      res.status(400).json({ error: 'Password must be at least 6 characters.' });
      return;
    }

    const role = isLandlord ? 'landlord' : 'student';

    // Check if user already exists
    const existingUserRes = await db.query('SELECT id FROM users WHERE email = $1', [email]);
    if (existingUserRes.rows.length > 0) {
      res.status(409).json({ error: 'An account with this email already exists.' });
      return;
    }

    // Hash password
    const salt = bcrypt.genSaltSync(10);
    const hashedPassword = bcrypt.hashSync(password, salt);

    // Insert user
    const insertRes = await db.query(
      'INSERT INTO users (name, email, phone, password, role) VALUES ($1, $2, $3, $4, $5) RETURNING id',
      [name, email, phone, hashedPassword, role]
    );

    const userId = insertRes.rows[0].id;

    // Generate JWT
    const token = jwt.sign(
      { id: userId, email, name, role },
      process.env.JWT_SECRET || 'fallback_secret',
      { expiresIn: '7d' }
    );

    res.status(201).json({
      message: 'Account created successfully.',
      token,
      user: { id: userId, name, email, phone, role },
    });
  } catch (err: any) {
    console.error('Signup error:', err);
    res.status(500).json({ error: 'Internal server error.' });
  }
});

// ─── POST /api/auth/login ───────────────────────────────────────────────────

router.post('/login', async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400).json({ error: 'Email and password are required.' });
      return;
    }

    // Find user
    const userRes = await db.query('SELECT * FROM users WHERE email = $1', [email]);
    const user = userRes.rows[0];
    
    if (!user) {
      res.status(401).json({ error: 'Invalid email or password.' });
      return;
    }

    // Check password — if user signed up with Google and has no password
    if (!user.password) {
      res.status(401).json({ error: 'This account uses Google Sign-In. Please login with Google.' });
      return;
    }

    // Check password
    const isMatch = bcrypt.compareSync(password, user.password);
    if (!isMatch) {
      res.status(401).json({ error: 'Invalid email or password.' });
      return;
    }

    // Generate JWT
    const token = jwt.sign(
      { id: user.id, email: user.email, name: user.name, role: user.role },
      process.env.JWT_SECRET || 'fallback_secret',
      { expiresIn: '7d' }
    );

    res.json({
      message: 'Logged in successfully.',
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        avatar: user.avatar,
      },
    });
  } catch (err: any) {
    console.error('Login error:', err);
    res.status(500).json({ error: 'Internal server error.' });
  }
});

// ─── POST /api/auth/google ──────────────────────────────────────────────────
// Verifies Google ID token. If user exists, logs them in.
// If user is new, returns { isNewUser: true } so frontend shows role selection.

router.post('/google', async (req: Request, res: Response): Promise<void> => {
  try {
    const { credential } = req.body;

    if (!credential) {
      res.status(400).json({ error: 'Google credential is required.' });
      return;
    }

    let payload: any;

    try {
      const ticket = await googleClient.verifyIdToken({
        idToken: credential,
        audience: GOOGLE_CLIENT_ID,
      });
      payload = ticket.getPayload();
    } catch (verifyErr) {
      console.error('Google token verification failed:', verifyErr);
      res.status(401).json({ error: 'Invalid Google token.' });
      return;
    }

    if (!payload || !payload.email) {
      res.status(401).json({ error: 'Invalid Google token payload.' });
      return;
    }

    const { email, name, picture, sub: googleId } = payload;

    // Check if user already exists
    const existingUserRes = await db.query('SELECT * FROM users WHERE email = $1', [email]);

    if (existingUserRes.rows.length > 0) {
      // Existing user → log them in
      const user = existingUserRes.rows[0];

      const token = jwt.sign(
        { id: user.id, email: user.email, name: user.name, role: user.role },
        process.env.JWT_SECRET || 'fallback_secret',
        { expiresIn: '7d' }
      );

      res.json({
        isNewUser: false,
        message: 'Logged in successfully with Google.',
        token,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          phone: user.phone || '',
          role: user.role,
          avatar: user.avatar || picture,
        },
      });
    } else {
      // New user → need role selection
      // Return Google profile info so the frontend can show the role selection page
      res.json({
        isNewUser: true,
        googleProfile: {
          email,
          name: name || '',
          avatar: picture || '',
          googleId,
        },
      });
    }
  } catch (err: any) {
    console.error('Google auth error:', err);
    res.status(500).json({ error: 'Internal server error.' });
  }
});

// ─── POST /api/auth/google/complete ─────────────────────────────────────────
// Completes Google signup after user selects role and optionally provides phone.

router.post('/google/complete', async (req: Request, res: Response): Promise<void> => {
  try {
    const { credential, role, phone } = req.body;

    if (!credential || !role) {
      res.status(400).json({ error: 'Google credential and role are required.' });
      return;
    }

    if (!['student', 'landlord'].includes(role)) {
      res.status(400).json({ error: 'Role must be student or landlord.' });
      return;
    }

    let payload: any;

    try {
      const ticket = await googleClient.verifyIdToken({
        idToken: credential,
        audience: GOOGLE_CLIENT_ID,
      });
      payload = ticket.getPayload();
    } catch (verifyErr) {
      console.error('Google token verification failed:', verifyErr);
      res.status(401).json({ error: 'Invalid Google token.' });
      return;
    }

    if (!payload || !payload.email) {
      res.status(401).json({ error: 'Invalid Google token payload.' });
      return;
    }

    const { email, name, picture } = payload;

    // Double-check user doesn't already exist
    const existingUserRes = await db.query('SELECT id FROM users WHERE email = $1', [email]);
    if (existingUserRes.rows.length > 0) {
      res.status(409).json({ error: 'An account with this email already exists. Please login instead.' });
      return;
    }

    // Create the user (no password for Google users)
    const insertRes = await db.query(
      'INSERT INTO users (name, email, phone, password, avatar, role) VALUES ($1, $2, $3, $4, $5, $6) RETURNING id',
      [name || 'Google User', email, phone || '', null, picture || '', role]
    );

    const userId = insertRes.rows[0].id;

    const token = jwt.sign(
      { id: userId, email, name: name || 'Google User', role },
      process.env.JWT_SECRET || 'fallback_secret',
      { expiresIn: '7d' }
    );

    res.status(201).json({
      message: 'Account created successfully with Google.',
      token,
      user: {
        id: userId,
        name: name || 'Google User',
        email,
        phone: phone || '',
        role,
        avatar: picture || '',
      },
    });
  } catch (err: any) {
    console.error('Google complete error:', err);
    res.status(500).json({ error: 'Internal server error.' });
  }
});

// ─── GET /api/auth/me ───────────────────────────────────────────────────────

router.get('/me', authMiddleware, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userRes = await db.query(
      'SELECT id, name, email, phone, role, avatar, created_at FROM users WHERE id = $1',
      [req.user!.id]
    );
    const user = userRes.rows[0];

    if (!user) {
      res.status(404).json({ error: 'User not found.' });
      return;
    }

    res.json({ user });
  } catch (err: any) {
    console.error('Get user error:', err);
    res.status(500).json({ error: 'Internal server error.' });
  }
});

// ─── PUT /api/auth/profile ──────────────────────────────────────────────────
// Allows authenticated users to update their profile (phone, name).

router.put('/profile', authMiddleware, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { phone, name } = req.body;
    const userId = req.user!.id;

    const updates: string[] = [];
    const values: any[] = [];
    let paramIndex = 1;

    if (phone !== undefined) {
      updates.push(`phone = $${paramIndex++}`);
      values.push(phone);
    }

    if (name !== undefined && name.trim()) {
      updates.push(`name = $${paramIndex++}`);
      values.push(name.trim());
    }

    if (updates.length === 0) {
      res.status(400).json({ error: 'No fields to update.' });
      return;
    }

    values.push(userId);
    await db.query(
      `UPDATE users SET ${updates.join(', ')} WHERE id = $${paramIndex}`,
      values
    );

    // Fetch updated user
    const userRes = await db.query(
      'SELECT id, name, email, phone, role, avatar FROM users WHERE id = $1',
      [userId]
    );

    res.json({
      message: 'Profile updated successfully.',
      user: userRes.rows[0],
    });
  } catch (err: any) {
    console.error('Profile update error:', err);
    res.status(500).json({ error: 'Internal server error.' });
  }
});

export default router;
