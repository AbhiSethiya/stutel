import { Router, Request, Response } from 'express';
import db from '../db.js';

const router = Router();

// ─── POST /api/contact ──────────────────────────────────────────────────────

router.post('/', (req: Request, res: Response): void => {
  try {
    const { name, email, phone, message, roomTypeInterest, preferredDate } = req.body;

    if (!name || !email || !message) {
      res.status(400).json({ error: 'Name, email, and message are required.' });
      return;
    }

    const result = db.prepare(
      `INSERT INTO contacts (name, email, phone, message, room_type_interest, preferred_date)
       VALUES (?, ?, ?, ?, ?, ?)`
    ).run(name, email, phone || '', message, roomTypeInterest || '', preferredDate || '');

    res.status(201).json({
      message: 'Thank you! We\'ll contact you within 24 hours.',
      contactId: result.lastInsertRowid,
    });
  } catch (err: any) {
    console.error('Contact form error:', err);
    res.status(500).json({ error: 'Internal server error.' });
  }
});

export default router;
