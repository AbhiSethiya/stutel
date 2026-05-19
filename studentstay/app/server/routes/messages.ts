import { Router, Request, Response } from 'express';
import db from '../db.js';
import { authMiddleware, type AuthRequest } from '../middleware/auth.js';
import { sanitize } from '../middleware/sanitize.js';

const router = Router();

// ─── POST /api/messages/conversations ────────────────────────────────────────

// Starts a new conversation or returns an existing one
router.post('/conversations', authMiddleware, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { propertyId, landlordId } = req.body;
    const studentId = req.user?.id;

    if (!propertyId || !landlordId) {
      res.status(400).json({ error: 'Property ID and Landlord ID are required.' });
      return;
    }

    if (req.user?.role !== 'student' && req.user?.role !== 'user') {
      res.status(403).json({ error: 'Only students can initiate conversations with landlords.' });
      return;
    }

    // Check if conversation already exists
    const existing = await db.query(
      'SELECT * FROM conversations WHERE property_id = $1 AND student_id = $2',
      [propertyId, studentId]
    );

    if (existing.rows.length > 0) {
      res.status(200).json({ conversation: existing.rows[0] });
      return;
    }

    // Create new conversation
    const newConv = await db.query(
      'INSERT INTO conversations (property_id, student_id, landlord_id) VALUES ($1, $2, $3) RETURNING *',
      [propertyId, studentId, landlordId]
    );

    res.status(201).json({ conversation: newConv.rows[0] });
  } catch (err: any) {
    console.error('Start conversation error:', err);
    res.status(500).json({ error: 'Internal server error.' });
  }
});

// ─── GET /api/messages/conversations ─────────────────────────────────────────

// Get all conversations for the logged in user
router.get('/conversations', authMiddleware, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user?.id;
    const role = req.user?.role;

    let query = '';
    let params = [userId];

    if (role === 'landlord') {
      query = `
        SELECT c.*, p.title as property_title, u.name as other_party_name, u.avatar as other_party_avatar
        FROM conversations c
        JOIN properties p ON c.property_id = p.id
        JOIN users u ON c.student_id = u.id
        WHERE c.landlord_id = $1
        ORDER BY c.updated_at DESC
      `;
    } else {
      query = `
        SELECT c.*, p.title as property_title, u.name as other_party_name, u.avatar as other_party_avatar
        FROM conversations c
        JOIN properties p ON c.property_id = p.id
        JOIN users u ON c.landlord_id = u.id
        WHERE c.student_id = $1
        ORDER BY c.updated_at DESC
      `;
    }

    const { rows } = await db.query(query, params);
    
    // Also fetch last message for each conversation
    const conversations = await Promise.all(rows.map(async (conv) => {
      const msgRes = await db.query(
        'SELECT * FROM messages WHERE conversation_id = $1 ORDER BY created_at DESC LIMIT 1',
        [conv.id]
      );
      return {
        ...conv,
        lastMessage: msgRes.rows[0] || null
      };
    }));

    res.json({ conversations });
  } catch (err: any) {
    console.error('Get conversations error:', err);
    res.status(500).json({ error: 'Internal server error.' });
  }
});

// ─── GET /api/messages/:conversationId ───────────────────────────────────────

// Get messages for a specific conversation
router.get('/:conversationId', authMiddleware, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { conversationId } = req.params;
    const userId = req.user?.id;

    // Verify user is part of the conversation
    const conv = await db.query('SELECT * FROM conversations WHERE id = $1', [conversationId]);
    if (conv.rows.length === 0) {
      res.status(404).json({ error: 'Conversation not found.' });
      return;
    }

    if (conv.rows[0].student_id !== userId && conv.rows[0].landlord_id !== userId && req.user?.role !== 'admin') {
      res.status(403).json({ error: 'Unauthorized.' });
      return;
    }

    const msgRes = await db.query(
      'SELECT * FROM messages WHERE conversation_id = $1 ORDER BY created_at ASC',
      [conversationId]
    );

    // Mark messages as read by other party
    await db.query(
      'UPDATE messages SET read = TRUE WHERE conversation_id = $1 AND sender_id != $2 AND read = FALSE',
      [conversationId, userId]
    );

    res.json({ messages: msgRes.rows });
  } catch (err: any) {
    console.error('Get messages error:', err);
    res.status(500).json({ error: 'Internal server error.' });
  }
});

// ─── POST /api/messages/:conversationId ───────────────────────────────────────

// Send a new message
router.post('/:conversationId', authMiddleware, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { conversationId } = req.params;
    const { content } = sanitize(req.body);
    const userId = req.user?.id;

    if (!content) {
      res.status(400).json({ error: 'Message content is required.' });
      return;
    }

    const conv = await db.query('SELECT * FROM conversations WHERE id = $1', [conversationId]);
    if (conv.rows.length === 0) {
      res.status(404).json({ error: 'Conversation not found.' });
      return;
    }

    if (conv.rows[0].student_id !== userId && conv.rows[0].landlord_id !== userId && req.user?.role !== 'admin') {
      res.status(403).json({ error: 'Unauthorized.' });
      return;
    }

    const newMsg = await db.query(
      'INSERT INTO messages (conversation_id, sender_id, content) VALUES ($1, $2, $3) RETURNING *',
      [conversationId, userId, content]
    );

    // Update conversation updated_at
    await db.query('UPDATE conversations SET updated_at = NOW() WHERE id = $1', [conversationId]);

    res.status(201).json({ message: newMsg.rows[0] });
  } catch (err: any) {
    console.error('Send message error:', err);
    res.status(500).json({ error: 'Internal server error.' });
  }
});

export default router;
