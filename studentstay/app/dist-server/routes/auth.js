import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import db from '../db.js';
import { authMiddleware } from '../middleware/auth.js';
const router = Router();
// ─── POST /api/auth/signup ──────────────────────────────────────────────────
router.post('/signup', async (req, res) => {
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
        const insertRes = await db.query('INSERT INTO users (name, email, phone, password, role) VALUES ($1, $2, $3, $4, $5) RETURNING id', [name, email, phone, hashedPassword, role]);
        const userId = insertRes.rows[0].id;
        // Generate JWT
        const token = jwt.sign({ id: userId, email, name, role }, process.env.JWT_SECRET || 'fallback_secret', { expiresIn: '7d' });
        res.status(201).json({
            message: 'Account created successfully.',
            token,
            user: { id: userId, name, email, phone, role },
        });
    }
    catch (err) {
        console.error('Signup error:', err);
        res.status(500).json({ error: 'Internal server error.' });
    }
});
// ─── POST /api/auth/login ───────────────────────────────────────────────────
router.post('/login', async (req, res) => {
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
        // Check password
        const isMatch = bcrypt.compareSync(password, user.password);
        if (!isMatch) {
            res.status(401).json({ error: 'Invalid email or password.' });
            return;
        }
        // Generate JWT
        const token = jwt.sign({ id: user.id, email: user.email, name: user.name, role: user.role }, process.env.JWT_SECRET || 'fallback_secret', { expiresIn: '7d' });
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
    }
    catch (err) {
        console.error('Login error:', err);
        res.status(500).json({ error: 'Internal server error.' });
    }
});
// ─── GET /api/auth/me ───────────────────────────────────────────────────────
router.get('/me', authMiddleware, async (req, res) => {
    try {
        const userRes = await db.query('SELECT id, name, email, phone, role, avatar, created_at FROM users WHERE id = $1', [req.user.id]);
        const user = userRes.rows[0];
        if (!user) {
            res.status(404).json({ error: 'User not found.' });
            return;
        }
        res.json({ user });
    }
    catch (err) {
        console.error('Get user error:', err);
        res.status(500).json({ error: 'Internal server error.' });
    }
});
export default router;
//# sourceMappingURL=auth.js.map