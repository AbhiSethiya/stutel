import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
const __filename = fileURLToPath(import.meta.url);
const __dirnameSafe = path.dirname(__filename);
// Load environment variables
dotenv.config({ path: path.join(__dirnameSafe, '..', '.env') });
import authRoutes from './routes/auth.js';
import propertiesRoutes from './routes/properties.js';
import bookingsRoutes from './routes/bookings.js';
import contactRoutes from './routes/contact.js';
import adminRoutes from './routes/admin.js';
const app = express();
const PORT = process.env.PORT || 3001;
// ─── Security Limits ────────────────────────────────────────────────────────
const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // limit each IP to 100 requests per windowMs
    message: { error: 'Too many requests from this IP, please try again later.' }
});
const authLimiter = rateLimit({
    windowMs: 60 * 60 * 1000, // 1 hour
    max: 20, // limit each IP to 20 auth requests
    message: { error: 'Too many authentication attempts, please try again later.' }
});
// ─── Middleware ─────────────────────────────────────────────────────────────
app.use(helmet());
app.use(cors({
    origin: [
        'http://localhost:5173',
        'http://localhost:5174',
        'http://localhost:3000',
        'https://abhisethiya.github.io',
        'https://stutel.in',
        /\.vercel\.app$/, // Allow all Vercel subdomains (including previews)
        'https://studentstay.vercel.app'
    ],
    credentials: true,
}));
app.use(express.json());
// Apply global rate limiter to all /api routes
app.use('/api/', apiLimiter);
// ─── Routes ─────────────────────────────────────────────────────────────────
app.use('/api/auth', authLimiter, authRoutes);
app.use('/api/properties', propertiesRoutes);
app.use('/api/bookings', bookingsRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/admin', adminRoutes);
// ─── Health Check ───────────────────────────────────────────────────────────
app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});
// ─── Start Server ───────────────────────────────────────────────────────────
app.listen(PORT, () => {
    console.log(`\n🏠 Stutel API Server running on http://localhost:${PORT}`);
    console.log(`   Health: http://localhost:${PORT}/api/health`);
    console.log(`   Auth:   http://localhost:${PORT}/api/auth`);
    console.log(`   Props:  http://localhost:${PORT}/api/properties\n`);
});
//# sourceMappingURL=server.js.map