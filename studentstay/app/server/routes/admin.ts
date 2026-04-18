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
router.get('/metrics', async (req: AuthRequest, res: Response) => {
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
  } catch (err) {
    console.error('Admin metrics error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// ─── POST /api/admin/ingest ─────────────────────────────────────────────────
router.post('/ingest', async (req: AuthRequest, res: Response) => {
  try {
    const { query: searchQuery } = req.body || {};
    const result = await ingestProperties(searchQuery) as any;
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
router.get('/users', async (req: AuthRequest, res: Response) => {
  try {
    const result = await db.query('SELECT id, name, email, phone, role, created_at FROM users ORDER BY created_at DESC');
    res.json({ users: result.rows });
  } catch (err) {
    console.error('Admin users error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// ─── DELETE /api/admin/users/:id ────────────────────────────────────────────
router.delete('/users/:id', async (req: AuthRequest, res: Response) => {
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
  } catch (err) {
    await client.query('ROLLBACK');
    console.error('Admin users delete error:', err);
    res.status(500).json({ error: 'Server error' });
  } finally {
    client.release();
  }
});

// ─── POST /api/admin/users/bulk-delete ──────────────────────────────────────
router.post('/users/bulk-delete', async (req: AuthRequest, res: Response) => {
  const client = await db.pool.connect();
  try {
    const { ids } = req.body;
    if (!Array.isArray(ids) || ids.length === 0) return res.status(400).json({ error: 'No IDs provided' });
    if (ids.includes(req.user?.id.toString()) || ids.includes(req.user?.id as any)) {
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
  } catch (err) {
    await client.query('ROLLBACK');
    console.error('Admin users bulk delete error:', err);
    res.status(500).json({ error: 'Server error' });
  } finally {
    client.release();
  }
});

// ─── GET /api/admin/properties ──────────────────────────────────────────────
router.get('/properties', async (req: AuthRequest, res: Response) => {
  try {
    const result = await db.query('SELECT id, title, type, price_json, owner_json, created_at, views, main_image, images_json FROM properties ORDER BY created_at DESC');
    
    const properties = result.rows.map(r => ({
      id: r.id,
      title: r.title,
      type: r.type,
      price: r.price_json,
      owner: r.owner_json.name,
      createdAt: r.created_at,
      views: r.views,
      mainImage: r.main_image,
      images: r.images_json
    }));
    
    res.json({ properties });
  } catch (err) {
    console.error('Admin properties error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// ─── GET /api/admin/properties/:id ──────────────────────────────────────────
// Fetch full property data for editing
router.get('/properties/:id', async (req: AuthRequest, res: Response) => {
  try {
    const result = await db.query('SELECT * FROM properties WHERE id = $1', [req.params.id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Property not found.' });
    }
    const r = result.rows[0];
    const property = {
      id: r.id,
      title: r.title,
      type: r.type,
      description: r.description,
      shortDescription: r.short_description,
      location: r.location_json,
      images: r.images_json,
      mainImage: r.main_image,
      price: r.price_json,
      amenities: r.amenities_json,
      rooms: r.rooms_json,
      owner: r.owner_json,
      reviews: r.reviews_json,
      rating: r.rating_json,
      availability: r.availability_json,
      houseRules: r.house_rules_json,
      features: r.features_json,
      verified: r.verified,
      featured: r.featured,
      views: r.views,
      saved: r.saved,
    };
    res.json({ property });
  } catch (err) {
    console.error('Admin get property error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// ─── PUT /api/admin/properties/:id ──────────────────────────────────────────
// Full property update for admin
router.put('/properties/:id', async (req: AuthRequest, res: Response) => {
  try {
    const propertyId = req.params.id;
    const {
      title, type, description, shortDescription,
      location, images, mainImage,
      price, amenities, rooms, owner,
      reviews, rating, availability,
      houseRules, features, verified, featured
    } = req.body;

    // Check property exists
    const existing = await db.query('SELECT id FROM properties WHERE id = $1', [propertyId]);
    if (existing.rows.length === 0) {
      return res.status(404).json({ error: 'Property not found.' });
    }

    // Build dynamic update
    const updates: string[] = [];
    const values: any[] = [];
    let idx = 1;

    const addField = (col: string, val: any) => {
      if (val !== undefined) {
        updates.push(`${col} = $${idx++}`);
        values.push(val);
      }
    };

    addField('title', title);
    addField('type', type);
    addField('description', description);
    addField('short_description', shortDescription);

    // JSON fields
    if (location !== undefined) { updates.push(`location_json = $${idx++}`); values.push(JSON.stringify(location)); }
    if (images !== undefined) { updates.push(`images_json = $${idx++}`); values.push(JSON.stringify(images)); }
    if (mainImage !== undefined) { updates.push(`main_image = $${idx++}`); values.push(mainImage); }
    if (price !== undefined) { updates.push(`price_json = $${idx++}`); values.push(JSON.stringify(price)); }
    if (amenities !== undefined) { updates.push(`amenities_json = $${idx++}`); values.push(JSON.stringify(amenities)); }
    if (rooms !== undefined) { updates.push(`rooms_json = $${idx++}`); values.push(JSON.stringify(rooms)); }
    if (owner !== undefined) { updates.push(`owner_json = $${idx++}`); values.push(JSON.stringify(owner)); }
    if (reviews !== undefined) { updates.push(`reviews_json = $${idx++}`); values.push(JSON.stringify(reviews)); }
    if (rating !== undefined) { updates.push(`rating_json = $${idx++}`); values.push(JSON.stringify(rating)); }
    if (availability !== undefined) { updates.push(`availability_json = $${idx++}`); values.push(JSON.stringify(availability)); }
    if (houseRules !== undefined) { updates.push(`house_rules_json = $${idx++}`); values.push(JSON.stringify(houseRules)); }
    if (features !== undefined) { updates.push(`features_json = $${idx++}`); values.push(JSON.stringify(features)); }

    if (verified !== undefined) { updates.push(`verified = $${idx++}`); values.push(verified); }
    if (featured !== undefined) { updates.push(`featured = $${idx++}`); values.push(featured); }

    if (updates.length === 0) {
      return res.status(400).json({ error: 'No fields to update.' });
    }

    values.push(propertyId);
    await db.query(
      `UPDATE properties SET ${updates.join(', ')} WHERE id = $${idx}`,
      values
    );

    res.json({ success: true, message: 'Property updated successfully.' });
  } catch (err: any) {
    console.error('Admin property update error:', err);
    res.status(500).json({ error: err.message || 'Server error' });
  }
});

// ─── DELETE /api/admin/properties/:id ───────────────────────────────────────
router.delete('/properties/:id', async (req: AuthRequest, res: Response) => {
  const client = await db.pool.connect();
  try {
    await client.query('BEGIN');
    await client.query('DELETE FROM bookings WHERE property_id = $1', [req.params.id]);
    await client.query('DELETE FROM properties WHERE id = $1', [req.params.id]);
    await client.query('COMMIT');
    res.json({ success: true });
  } catch (err) {
    await client.query('ROLLBACK');
    console.error('Admin properties delete error:', err);
    res.status(500).json({ error: 'Server error' });
  } finally {
    client.release();
  }
});

// ─── POST /api/admin/properties/bulk-delete ─────────────────────────────────
router.post('/properties/bulk-delete', async (req: AuthRequest, res: Response) => {
  const client = await db.pool.connect();
  try {
    const { ids } = req.body;
    if (!Array.isArray(ids) || ids.length === 0) return res.status(400).json({ error: 'No IDs provided' });
    
    await client.query('BEGIN');
    await client.query('DELETE FROM bookings WHERE property_id = ANY($1)', [ids]);
    await client.query('DELETE FROM properties WHERE id = ANY($1)', [ids]);
    await client.query('COMMIT');
    
    res.json({ success: true, count: ids.length });
  } catch (err) {
    await client.query('ROLLBACK');
    console.error('Admin properties bulk delete error:', err);
    res.status(500).json({ error: 'Server error' });
  } finally {
    client.release();
  }
});

// ─── GET /api/admin/bookings ────────────────────────────────────────────────
router.get('/bookings', async (req: AuthRequest, res: Response) => {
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
  } catch (err) {
    console.error('Admin bookings error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// ─── GET /api/admin/claims ──────────────────────────────────────────────────
router.get('/claims', async (req: AuthRequest, res: Response) => {
  try {
    const result = await db.query(`
      SELECT c.id, c.status, c.created_at, c.user_id, c.property_id,
             u.name as landlord_name, u.email as landlord_email, u.phone as landlord_phone,
             p.title as property_title, p.price_json
      FROM property_claims c
      JOIN users u ON c.user_id = u.id
      JOIN properties p ON c.property_id = p.id
      ORDER BY 
        CASE WHEN c.status = 'pending' THEN 1 ELSE 2 END,
        c.created_at DESC
    `);
    
    res.json({ claims: result.rows });
  } catch (err) {
    console.error('Admin claims GET error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// ─── PUT /api/admin/claims/:id/status ───────────────────────────────────────
router.put('/claims/:id/status', async (req: AuthRequest, res: Response) => {
  const client = await db.pool.connect();
  try {
    await client.query('BEGIN');
    const { id } = req.params;
    const { status } = req.body;

    if (!['approved', 'rejected'].includes(status)) {
      await client.query('ROLLBACK');
      res.status(400).json({ error: 'Invalid status' });
      return;
    }

    // 1. Update the claim status
    const claimRes = await client.query(`
      UPDATE property_claims SET status = $1, updated_at = NOW() WHERE id = $2 RETURNING property_id, user_id
    `, [status, id]);

    if (claimRes.rows.length === 0) {
      await client.query('ROLLBACK');
      res.status(404).json({ error: 'Claim not found' });
      return;
    }

    // 2. If approved, update the property owner!
    if (status === 'approved') {
      const { property_id, user_id } = claimRes.rows[0];
      
      // Get the claiming user's details to populate owner_json
      const userRes = await client.query('SELECT id, name, email, phone FROM users WHERE id = $1', [user_id]);
      if (userRes.rows.length === 0) throw new Error('User not found');
      
      const user = userRes.rows[0];
      const ownerJson = {
        id: user.id.toString(),
        name: user.name,
        email: user.email,
        phone: user.phone || '',
        verified: true, // we assume they are verified if admin approves them
        memberSince: new Date().getFullYear().toString(),
        totalListings: 1, // simplified
        rating: 0,
        reviews: 0
      };

      await client.query(`
        UPDATE properties SET owner_json = $1 WHERE id = $2
      `, [JSON.stringify(ownerJson), property_id]);

      // Reject all other pending claims for this specific property
      await client.query(`
        UPDATE property_claims SET status = 'rejected' WHERE property_id = $1 AND id != $2 AND status = 'pending'
      `, [property_id, id]);
    }

    await client.query('COMMIT');
    res.json({ message: `Claim ${status} successfully` });
  } catch (err) {
    await client.query('ROLLBACK');
    console.error('Admin claims PUT error:', err);
    res.status(500).json({ error: 'Server error' });
  } finally {
    client.release();
  }
});

export default router;
