import { Router } from 'express';
import db from '../db.js';
const router = Router();
// ─── POST /api/contact ──────────────────────────────────────────────────────
router.post('/', async (req, res) => {
    try {
        const { name, email, phone, message, roomTypeInterest, preferredDate } = req.body;
        if (!name || !email || !message) {
            return res.status(400).json({ error: 'Name, email, and message are required.' });
        }
        const result = await db.query(`INSERT INTO contacts (
        name, email, phone, message, room_type_interest, preferred_date
      ) VALUES ($1, $2, $3, $4, $5, $6) RETURNING id`, [name, email, phone || '', message, roomTypeInterest || '', preferredDate || '']);
        res.status(201).json({
            message: 'Message sent successfully. We will get back to you soon!',
            contactId: result.rows[0].id
        });
    }
    catch (err) {
        console.error('Contact form error:', err);
        res.status(500).json({ error: 'Internal server error.' });
    }
});
export default router;
//# sourceMappingURL=contact.js.map