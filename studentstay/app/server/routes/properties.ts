import { Router, Request, Response } from 'express';
import db from '../db.js';
import { authMiddleware, type AuthRequest } from '../middleware/auth.js';

const router = Router();

// ─── GET /api/properties ────────────────────────────────────────────────────

router.get('/', async (req: Request, res: Response): Promise<void> => {
  try {
    const { type, minPrice, maxPrice, search, featured } = req.query;

    let query = 'SELECT * FROM properties WHERE 1=1';
    const params: any[] = [];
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
      mainImage: row.main_image,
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
  } catch (err: any) {
    console.error('Get properties error:', err);
    res.status(500).json({ error: 'Internal server error.' });
  }
});

// ─── GET /api/properties/me ─────────────────────────────────────────────────

router.get('/me', authMiddleware, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    if (req.user?.role !== 'landlord') {
      res.status(403).json({ error: 'Only landlords can access this route.' });
      return;
    }

    const result = await db.query(
      'SELECT * FROM properties WHERE owner_json->>\'id\' = $1 ORDER BY created_at DESC', 
      [req.user.id.toString()]
    );
    
    const properties = result.rows.map((row) => ({
      ...row,
      mainImage: row.main_image,
      location: row.location_json,
      images: row.images_json,
      price: row.price_json,
      availability: row.availability_json,
    }));

    res.json({ properties });
  } catch (err: any) {
    console.error('Get landlord properties error:', err);
    res.status(500).json({ error: 'Internal server error.' });
  }
});

// ─── POST /api/properties ───────────────────────────────────────────────────

router.post('/', authMiddleware, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    if (req.user?.role !== 'landlord') {
      res.status(403).json({ error: 'Only landlords can create properties.' });
      return;
    }

    const {
      title, type, description, shortDescription, location,
      images, price, amenities, rooms, availability, houseRules, features
    } = req.body;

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

    // Postgres native pg driver requires explicit JSON.stringify for nested objects occasionally.
    await db.query(`
      INSERT INTO properties (
        id, title, type, description, short_description,
        location_json, images_json, main_image, price_json,
        amenities_json, rooms_json, owner_json, reviews_json,
        rating_json, availability_json, house_rules_json, features_json
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17)
    `, [
      newId, title, type, description || '', shortDescription || '',
      JSON.stringify(location || {}), JSON.stringify(images || []), mainImage || '', JSON.stringify(price || {}),
      JSON.stringify(amenities || []), JSON.stringify(rooms || []), JSON.stringify(owner),
      JSON.stringify([]), JSON.stringify({ overall: 0, totalReviews: 0 }),
      JSON.stringify(availability || {}), JSON.stringify(houseRules || []), JSON.stringify(features || [])
    ]);

    res.status(201).json({ message: 'Property created successfully', propertyId: newId });
  } catch (err: any) {
    console.error('Create property error:', err);
    res.status(500).json({ error: 'Internal server error.' });
  }
});

// ─── GET /api/properties/:id ────────────────────────────────────────────────

router.get('/:id', async (req: Request, res: Response): Promise<void> => {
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
      mainImage: row.main_image,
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
  } catch (err: any) {
    console.error('Get property error:', err);
    res.status(500).json({ error: 'Internal server error.' });
  }
});

// ─── POST /api/properties/:id/claim ─────────────────────────────────────────

router.post('/:id/claim', authMiddleware, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    if (req.user?.role !== 'landlord') {
      res.status(403).json({ error: 'Only landlords can claim properties.' });
      return;
    }

    const { id } = req.params;

    // Check if property exists and who owns it
    const propRes = await db.query('SELECT owner_json FROM properties WHERE id = $1', [id]);
    if (propRes.rows.length === 0) {
      res.status(404).json({ error: 'Property not found.' });
      return;
    }

    const owner = propRes.rows[0].owner_json;
    if (owner?.id !== 'admin' && owner?.name !== 'Stutel Automated') {
      res.status(400).json({ error: 'This property is already owned by a verified landlord.' });
      return;
    }

    // Check if claim already exists for this user and property
    const claimRes = await db.query('SELECT id FROM property_claims WHERE property_id = $1 AND user_id = $2', [id, req.user.id]);
    if (claimRes.rows.length > 0) {
      res.status(400).json({ error: 'You have already submitted a claim for this property.' });
      return;
    }

    // Create the claim
    await db.query(`
      INSERT INTO property_claims (property_id, user_id, status)
      VALUES ($1, $2, 'pending')
    `, [id, req.user.id]);

    res.json({ message: 'Claim submitted successfully. Awaiting admin approval.' });
  } catch (err: any) {
    console.error('Claim property error:', err);
    res.status(500).json({ error: 'Internal server error.' });
  }
});

// ─── PUT /api/properties/:id/landlord ───────────────────────────────────────

router.put('/:id/landlord', authMiddleware, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    if (req.user?.role !== 'landlord') {
      res.status(403).json({ error: 'Only landlords can edit properties.' });
      return;
    }

    const { id } = req.params;
    
    // Verify ownership
    const propRes = await db.query('SELECT owner_json FROM properties WHERE id = $1', [id]);
    if (propRes.rows.length === 0) {
      res.status(404).json({ error: 'Property not found.' });
      return;
    }
    
    if (propRes.rows[0].owner_json?.id !== req.user.id.toString()) {
      res.status(403).json({ error: 'You do not have permission to edit this property.' });
      return;
    }

    const {
      title, type, description, shortDescription, location,
      images, price, amenities, rooms, availability, houseRules, features,
      verified, featured
    } = req.body;

    const mainImage = images && images.length > 0 ? images[0] : '';

    await db.query(`
      UPDATE properties SET
        title = COALESCE($1, title),
        type = COALESCE($2, type),
        description = COALESCE($3, description),
        short_description = COALESCE($4, short_description),
        location_json = COALESCE($5, location_json),
        images_json = COALESCE($6, images_json),
        main_image = COALESCE($7, main_image),
        price_json = COALESCE($8, price_json),
        amenities_json = COALESCE($9, amenities_json),
        rooms_json = COALESCE($10, rooms_json),
        availability_json = COALESCE($11, availability_json),
        house_rules_json = COALESCE($12, house_rules_json),
        features_json = COALESCE($13, features_json)
      WHERE id = $14
    `, [
      title, type, description, shortDescription, 
      location ? JSON.stringify(location) : null,
      images ? JSON.stringify(images) : null, mainImage, 
      price ? JSON.stringify(price) : null, 
      amenities ? JSON.stringify(amenities) : null, 
      rooms ? JSON.stringify(rooms) : null,
      availability ? JSON.stringify(availability) : null, 
      houseRules ? JSON.stringify(houseRules) : null, 
      features ? JSON.stringify(features) : null, id
    ]);

    res.json({ message: 'Property updated successfully.' });
  } catch (err: any) {
    console.error('Update property error:', err);
    res.status(500).json({ error: 'Internal server error.' });
  }
});

// ─── DELETE /api/properties/:id/landlord ────────────────────────────────────

router.delete('/:id/landlord', authMiddleware, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    if (req.user?.role !== 'landlord') {
      res.status(403).json({ error: 'Only landlords can delete properties.' });
      return;
    }

    const { id } = req.params;
    
    const propRes = await db.query('SELECT owner_json FROM properties WHERE id = $1', [id]);
    if (propRes.rows.length === 0) {
      res.status(404).json({ error: 'Property not found.' });
      return;
    }
    
    if (propRes.rows[0].owner_json?.id !== req.user.id.toString()) {
      res.status(403).json({ error: 'You do not have permission to delete this property.' });
      return;
    }

    await db.query('DELETE FROM properties WHERE id = $1', [id]);
    res.json({ message: 'Property deleted successfully.' });
  } catch (err: any) {
    console.error('Delete property error:', err);
    res.status(500).json({ error: 'Internal server error.' });
  }
});

export default router;
