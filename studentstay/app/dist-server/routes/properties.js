import { Router } from 'express';
import db from '../db.js';
import { authMiddleware } from '../middleware/auth.js';
const router = Router();
// ─── GET /api/properties ────────────────────────────────────────────────────
router.get('/', async (req, res) => {
    try {
        const { type, minPrice, maxPrice, search, featured } = req.query;
        let query = 'SELECT * FROM properties WHERE 1=1';
        const params = [];
        let paramIndex = 1;
        if (type && type !== 'all') {
            query += ` AND type = $${paramIndex++}`;
            params.push(type);
        }
        if (minPrice) {
            query += ` AND (price_json->>'min')::numeric >= $${paramIndex++}`;
            params.push(Number(minPrice));
        }
        if (maxPrice) {
            query += ` AND (price_json->>'max')::numeric <= $${paramIndex++}`;
            params.push(Number(maxPrice));
        }
        if (search) {
            query += ` AND (title ILIKE $${paramIndex} OR description ILIKE $${paramIndex} OR short_description ILIKE $${paramIndex})`;
            const searchPattern = `%${search}%`;
            params.push(searchPattern);
            paramIndex++;
        }
        if (featured === 'true') {
            query += ' AND featured = true';
        }
        query += ' ORDER BY featured DESC, created_at DESC';
        const result = await db.query(query, params);
        const rows = result.rows;
        // Postgres with JSONB returns objects directly, no need for JSON.parse
        const properties = rows.map((row) => ({
            ...row,
            shortDescription: row.short_description,
            location: row.location_json,
            images: row.images_json,
            price: row.price_json,
            amenities: row.amenities_json,
            rooms: row.rooms_json,
            owner: row.owner_json,
            reviews: row.reviews_json,
            rating: row.rating_json,
            availability: row.availability_json,
            houseRules: row.house_rules_json,
            features: row.features_json,
        }));
        res.json({ properties, total: properties.length });
    }
    catch (err) {
        console.error('Get properties error:', err);
        res.status(500).json({ error: 'Internal server error.' });
    }
});
// ─── GET /api/properties/me ─────────────────────────────────────────────────
router.get('/me', authMiddleware, async (req, res) => {
    try {
        if (req.user?.role !== 'landlord') {
            res.status(403).json({ error: 'Only landlords can access this route.' });
            return;
        }
        const result = await db.query('SELECT * FROM properties WHERE owner_json->>\'id\' = $1 ORDER BY created_at DESC', [req.user.id.toString()]);
        const properties = result.rows.map((row) => ({
            ...row,
            location: row.location_json,
            images: row.images_json,
            price: row.price_json,
            availability: row.availability_json,
        }));
        res.json({ properties });
    }
    catch (err) {
        console.error('Get landlord properties error:', err);
        res.status(500).json({ error: 'Internal server error.' });
    }
});
// ─── POST /api/properties ───────────────────────────────────────────────────
router.post('/', authMiddleware, async (req, res) => {
    try {
        if (req.user?.role !== 'landlord') {
            res.status(403).json({ error: 'Only landlords can create properties.' });
            return;
        }
        const { title, type, description, shortDescription, location, images, price, amenities, rooms, availability, houseRules, features } = req.body;
        if (!title || !type || !location || !price) {
            res.status(400).json({ error: 'Missing required property fields.' });
            return;
        }
        const newId = `prop_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`;
        const mainImage = images && images.length > 0 ? images[0] : '';
        const owner = {
            id: req.user.id.toString(),
            name: req.user.name,
            email: req.user.email,
            phone: req.user.phone || '',
            verified: false,
            responseTime: 'Within 24 hours',
            memberSince: new Date().getFullYear().toString(),
            totalListings: 1,
            rating: 0,
            reviews: 0
        };
        // Postgres handles JSON objects directly for jsonb columns
        await db.query(`
      INSERT INTO properties (
        id, title, type, description, short_description,
        location_json, images_json, main_image, price_json,
        amenities_json, rooms_json, owner_json, reviews_json,
        rating_json, availability_json, house_rules_json, features_json
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17)
    `, [
            newId, title, type, description || '', shortDescription || '',
            location, images || [], mainImage, price,
            amenities || [], rooms || [], owner,
            [], { overall: 0, totalReviews: 0 },
            availability || {}, houseRules || [], features || []
        ]);
        res.status(201).json({ message: 'Property created successfully', propertyId: newId });
    }
    catch (err) {
        console.error('Create property error:', err);
        res.status(500).json({ error: 'Internal server error.' });
    }
});
// ─── GET /api/properties/:id ────────────────────────────────────────────────
router.get('/:id', async (req, res) => {
    try {
        const result = await db.query('SELECT * FROM properties WHERE id = $1', [req.params.id]);
        const row = result.rows[0];
        if (!row) {
            res.status(404).json({ error: 'Property not found.' });
            return;
        }
        // Increment views
        await db.query('UPDATE properties SET views = views + 1 WHERE id = $1', [req.params.id]);
        const property = {
            ...row,
            shortDescription: row.short_description,
            location: row.location_json,
            images: row.images_json,
            price: row.price_json,
            amenities: row.amenities_json,
            rooms: row.rooms_json,
            owner: row.owner_json,
            reviews: row.reviews_json,
            rating: row.rating_json,
            availability: row.availability_json,
            houseRules: row.house_rules_json,
            features: row.features_json,
            views: row.views + 1,
        };
        res.json({ property });
    }
    catch (err) {
        console.error('Get property error:', err);
        res.status(500).json({ error: 'Internal server error.' });
    }
});
export default router;
//# sourceMappingURL=properties.js.map