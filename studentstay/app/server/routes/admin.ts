import { Router, Response } from 'express';
import db from '../db.js';
import { authMiddleware, type AuthRequest } from '../middleware/auth.js';
import { ingestProperties } from '../scripts/ingest-places.js';

const router = Router();

// Middleware to ensure admin role
const requireAdmin = (req: AuthRequest, res: Response, next: Function) => {
  if (req.user?.role !== 'admin') {
    return res.status(403).json({ error: 'Forbidden. Admin access required.' });
  }
  next();
};

// Apply to all routes
router.use(authMiddleware);
router.use(requireAdmin);

// ─── GET /api/admin/metrics ─────────────────────────────────────────────────
router.get('/metrics', (req: AuthRequest, res: Response) => {
  try {
    const usersCount = (db.prepare('SELECT COUNT(*) as count FROM users').get() as any).count;
    const propertiesCount = (db.prepare('SELECT COUNT(*) as count FROM properties').get() as any).count;
    const bookingsCount = (db.prepare('SELECT COUNT(*) as count FROM bookings').get() as any).count;
    const revenueRow = db.prepare('SELECT SUM(total_amount) as total FROM bookings WHERE status = "completed"').get() as any;
    
    res.json({
      metrics: {
        users: usersCount,
        properties: propertiesCount,
        bookings: bookingsCount,
        revenue: revenueRow.total || 0
      }
    });
  } catch (err) {
    console.error('Admin metrics error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// ─── POST /api/admin/ingest ─────────────────────────────────────────────────
router.post('/ingest', async (req: AuthRequest, res: Response) => {
  try {
    const { query } = req.body || {};
    const result = await ingestProperties(query) as any;
    if (result.success) {
      res.json({ 
        message: `Ingestion complete: ${result.newCount ?? result.count} new, ${result.updatedCount ?? 0} updated properties.`,
        ...result
      });
    } else {
      res.status(500).json({ error: result.error });
    }
  } catch (err) {
    console.error('Ingestion endpoint error:', err);
    res.status(500).json({ error: 'Server error during ingestion' });
  }
});

// ─── GET /api/admin/users ───────────────────────────────────────────────────
router.get('/users', (req: AuthRequest, res: Response) => {
  try {
    const users = db.prepare('SELECT id, name, email, phone, role, created_at FROM users ORDER BY created_at DESC').all();
    res.json({ users });
  } catch (err) {
    console.error('Admin users error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// ─── DELETE /api/admin/users/:id ────────────────────────────────────────────
router.delete('/users/:id', (req: AuthRequest, res: Response) => {
  try {
    const userId = req.params.id;
    if (userId === req.user?.id.toString()) {
      return res.status(400).json({ error: 'Cannot delete yourself.' });
    }
    
    // First delete bookings associated with this user
    db.prepare('DELETE FROM bookings WHERE user_id = ?').run(userId);
    // Delete properties if landlord
    db.prepare('DELETE FROM properties WHERE json_extract(owner_json, "$.id") = ?').run(userId.toString());
    // Delete the user
    db.prepare('DELETE FROM users WHERE id = ?').run(userId);
    
    res.json({ success: true });
  } catch (err) {
    console.error('Admin users delete error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// ─── POST /api/admin/users/bulk-delete ──────────────────────────────────────
router.post('/users/bulk-delete', (req: AuthRequest, res: Response) => {
  try {
    const { ids } = req.body;
    if (!Array.isArray(ids) || ids.length === 0) return res.status(400).json({ error: 'No IDs provided' });
    if (ids.includes(req.user?.id.toString()) || ids.includes(req.user?.id as any)) {
      return res.status(400).json({ error: 'Cannot delete yourself in bulk action.' });
    }
    
    const deleteMany = db.transaction((userIds: any[]) => {
      for (const id of userIds) {
        db.prepare('DELETE FROM bookings WHERE user_id = ?').run(id);
        db.prepare('DELETE FROM properties WHERE json_extract(owner_json, "$.id") = ?').run(id.toString());
        db.prepare('DELETE FROM users WHERE id = ?').run(id);
      }
    });
    
    deleteMany(ids);
    res.json({ success: true, count: ids.length });
  } catch (err) {
    console.error('Admin users bulk delete error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// ─── GET /api/admin/properties ──────────────────────────────────────────────
router.get('/properties', (req: AuthRequest, res: Response) => {
  try {
    const rows = db.prepare('SELECT id, title, type, price_json, owner_json, created_at, views FROM properties ORDER BY created_at DESC').all() as any[];
    
    const properties = rows.map(r => ({
      id: r.id,
      title: r.title,
      type: r.type,
      price: JSON.parse(r.price_json),
      owner: JSON.parse(r.owner_json).name,
      createdAt: r.created_at,
      views: r.views
    }));
    
    res.json({ properties });
  } catch (err) {
    console.error('Admin properties error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// ─── DELETE /api/admin/properties/:id ───────────────────────────────────────
router.delete('/properties/:id', (req: AuthRequest, res: Response) => {
  try {
    db.prepare('DELETE FROM bookings WHERE property_id = ?').run(req.params.id);
    db.prepare('DELETE FROM properties WHERE id = ?').run(req.params.id);
    res.json({ success: true });
  } catch (err) {
    console.error('Admin properties delete error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// ─── POST /api/admin/properties/bulk-delete ─────────────────────────────────
router.post('/properties/bulk-delete', (req: AuthRequest, res: Response) => {
  try {
    const { ids } = req.body;
    if (!Array.isArray(ids) || ids.length === 0) return res.status(400).json({ error: 'No IDs provided' });
    
    const placeholders = ids.map(() => '?').join(',');
    const deleteMany = db.transaction((propIds: any[]) => {
      db.prepare(`DELETE FROM bookings WHERE property_id IN (${placeholders})`).run(...propIds);
      db.prepare(`DELETE FROM properties WHERE id IN (${placeholders})`).run(...propIds);
    });
    
    deleteMany(ids);
    res.json({ success: true, count: ids.length });
  } catch (err) {
    console.error('Admin properties bulk delete error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// ─── GET /api/admin/bookings ────────────────────────────────────────────────
router.get('/bookings', (req: AuthRequest, res: Response) => {
  try {
    const rows = db.prepare(`
      SELECT b.id, b.status, b.move_in_date, b.total_amount, b.created_at,
             u.name as student_name, p.title as property_title
      FROM bookings b
      JOIN users u ON b.user_id = u.id
      JOIN properties p ON b.property_id = p.id
      ORDER BY b.created_at DESC
    `).all() as any[];
    
    res.json({ bookings: rows });
  } catch (err) {
    console.error('Admin bookings error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

export default router;
