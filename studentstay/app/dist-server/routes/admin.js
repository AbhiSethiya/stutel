import { Router } from 'express';
import db from '../db.js';
import { authMiddleware } from '../middleware/auth.js';
import { ingestProperties } from '../scripts/ingest-places.js';
const router = Router();
// Middleware to ensure admin role
const requireAdmin = (req, res, next) => {
    if (req.user?.role !== 'admin') {
        return res.status(403).json({ error: 'Forbidden. Admin access required.' });
    }
    next();
};
// Apply to all routes
router.use(authMiddleware);
router.use(requireAdmin);
// ─── GET /api/admin/metrics ─────────────────────────────────────────────────
router.get('/metrics', async (req, res) => {
    try {
        const usersCount = (await db.query('SELECT COUNT(*) as count FROM users')).rows[0].count;
        const propertiesCount = (await db.query('SELECT COUNT(*) as count FROM properties')).rows[0].count;
        const bookingsCount = (await db.query('SELECT COUNT(*) as count FROM bookings')).rows[0].count;
        const revenueRow = (await db.query('SELECT SUM(total_amount) as total FROM bookings WHERE status = \'completed\'')).rows[0];
        res.json({
            metrics: {
                users: parseInt(usersCount),
                properties: parseInt(propertiesCount),
                bookings: parseInt(bookingsCount),
                revenue: parseFloat(revenueRow.total || 0)
            }
        });
    }
    catch (err) {
        console.error('Admin metrics error:', err);
        res.status(500).json({ error: 'Server error' });
    }
});
// ─── POST /api/admin/ingest ─────────────────────────────────────────────────
router.post('/ingest', async (req, res) => {
    try {
        const { query: searchQuery } = req.body || {};
        const result = await ingestProperties(searchQuery);
        if (result.success) {
            res.json({
                message: `Ingestion complete: ${result.newCount ?? result.count} new, ${result.updatedCount ?? 0} updated properties.`,
                ...result
            });
        }
        else {
            res.status(500).json({ error: result.error });
        }
    }
    catch (err) {
        console.error('Ingestion endpoint error:', err);
        res.status(500).json({ error: 'Server error during ingestion' });
    }
});
// ─── GET /api/admin/users ───────────────────────────────────────────────────
router.get('/users', async (req, res) => {
    try {
        const result = await db.query('SELECT id, name, email, phone, role, created_at FROM users ORDER BY created_at DESC');
        res.json({ users: result.rows });
    }
    catch (err) {
        console.error('Admin users error:', err);
        res.status(500).json({ error: 'Server error' });
    }
});
// ─── DELETE /api/admin/users/:id ────────────────────────────────────────────
router.delete('/users/:id', async (req, res) => {
    const client = await db.pool.connect();
    try {
        const userId = req.params.id;
        if (userId === req.user?.id.toString()) {
            return res.status(400).json({ error: 'Cannot delete yourself.' });
        }
        await client.query('BEGIN');
        // First delete bookings associated with this user
        await client.query('DELETE FROM bookings WHERE user_id = $1', [userId]);
        // Delete properties if landlord
        await client.query('DELETE FROM properties WHERE owner_json->>\'id\' = $1', [userId.toString()]);
        // Delete the user
        await client.query('DELETE FROM users WHERE id = $1', [userId]);
        await client.query('COMMIT');
        res.json({ success: true });
    }
    catch (err) {
        await client.query('ROLLBACK');
        console.error('Admin users delete error:', err);
        res.status(500).json({ error: 'Server error' });
    }
    finally {
        client.release();
    }
});
// ─── POST /api/admin/users/bulk-delete ──────────────────────────────────────
router.post('/users/bulk-delete', async (req, res) => {
    const client = await db.pool.connect();
    try {
        const { ids } = req.body;
        if (!Array.isArray(ids) || ids.length === 0)
            return res.status(400).json({ error: 'No IDs provided' });
        if (ids.includes(req.user?.id.toString()) || ids.includes(req.user?.id)) {
            return res.status(400).json({ error: 'Cannot delete yourself in bulk action.' });
        }
        await client.query('BEGIN');
        for (const id of ids) {
            await client.query('DELETE FROM bookings WHERE user_id = $1', [id]);
            await client.query('DELETE FROM properties WHERE owner_json->>\'id\' = $1', [id.toString()]);
            await client.query('DELETE FROM users WHERE id = $1', [id]);
        }
        await client.query('COMMIT');
        res.json({ success: true, count: ids.length });
    }
    catch (err) {
        await client.query('ROLLBACK');
        console.error('Admin users bulk delete error:', err);
        res.status(500).json({ error: 'Server error' });
    }
    finally {
        client.release();
    }
});
// ─── GET /api/admin/properties ──────────────────────────────────────────────
router.get('/properties', async (req, res) => {
    try {
        const result = await db.query('SELECT id, title, type, price_json, owner_json, created_at, views FROM properties ORDER BY created_at DESC');
        const properties = result.rows.map(r => ({
            id: r.id,
            title: r.title,
            type: r.type,
            price: r.price_json,
            owner: r.owner_json.name,
            createdAt: r.created_at,
            views: r.views
        }));
        res.json({ properties });
    }
    catch (err) {
        console.error('Admin properties error:', err);
        res.status(500).json({ error: 'Server error' });
    }
});
// ─── DELETE /api/admin/properties/:id ───────────────────────────────────────
router.delete('/properties/:id', async (req, res) => {
    const client = await db.pool.connect();
    try {
        await client.query('BEGIN');
        await client.query('DELETE FROM bookings WHERE property_id = $1', [req.params.id]);
        await client.query('DELETE FROM properties WHERE id = $1', [req.params.id]);
        await client.query('COMMIT');
        res.json({ success: true });
    }
    catch (err) {
        await client.query('ROLLBACK');
        console.error('Admin properties delete error:', err);
        res.status(500).json({ error: 'Server error' });
    }
    finally {
        client.release();
    }
});
// ─── POST /api/admin/properties/bulk-delete ─────────────────────────────────
router.post('/properties/bulk-delete', async (req, res) => {
    const client = await db.pool.connect();
    try {
        const { ids } = req.body;
        if (!Array.isArray(ids) || ids.length === 0)
            return res.status(400).json({ error: 'No IDs provided' });
        await client.query('BEGIN');
        await client.query('DELETE FROM bookings WHERE property_id = ANY($1)', [ids]);
        await client.query('DELETE FROM properties WHERE id = ANY($1)', [ids]);
        await client.query('COMMIT');
        res.json({ success: true, count: ids.length });
    }
    catch (err) {
        await client.query('ROLLBACK');
        console.error('Admin properties bulk delete error:', err);
        res.status(500).json({ error: 'Server error' });
    }
    finally {
        client.release();
    }
});
// ─── GET /api/admin/bookings ────────────────────────────────────────────────
router.get('/bookings', async (req, res) => {
    try {
        const result = await db.query(`
      SELECT b.id, b.status, b.move_in_date, b.total_amount, b.created_at,
             u.name as student_name, p.title as property_title
      FROM bookings b
      JOIN users u ON b.user_id = u.id
      JOIN properties p ON b.property_id = p.id
      ORDER BY b.created_at DESC
    `);
        res.json({ bookings: result.rows });
    }
    catch (err) {
        console.error('Admin bookings error:', err);
        res.status(500).json({ error: 'Server error' });
    }
});
export default router;
//# sourceMappingURL=admin.js.map