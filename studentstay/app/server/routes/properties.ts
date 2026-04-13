import { Router, Request, Response } from 'express';
import db from '../db.js';
import { authMiddleware, type AuthRequest } from '../middleware/auth.js';

const router = Router();

// ─── GET /api/properties ────────────────────────────────────────────────────

router.get('/', (req: Request, res: Response): void => {
  try {
    const { type, minPrice, maxPrice, search, featured } = req.query;

    let query = 'SELECT * FROM properties WHERE 1=1';
    const params: any[] = [];

    if (type && type !== 'all') {
      query += ' AND type = ?';
      params.push(type);
    }

    if (minPrice) {
      query += ' AND CAST(json_extract(price_json, "$.min") AS REAL) >= ?';
      params.push(Number(minPrice));
    }

    if (maxPrice) {
      query += ' AND CAST(json_extract(price_json, "$.max") AS REAL) <= ?';
      params.push(Number(maxPrice));
    }

    if (search) {
      query += ' AND (title LIKE ? OR description LIKE ? OR short_description LIKE ?)';
      const searchPattern = `%${search}%`;
      params.push(searchPattern, searchPattern, searchPattern);
    }

    if (featured === 'true') {
      query += ' AND featured = 1';
    }

    query += ' ORDER BY featured DESC, created_at DESC';

    const rows = db.prepare(query).all(...params) as any[];

    // Parse JSON fields
    const properties = rows.map((row) => ({
      id: row.id,
      title: row.title,
      type: row.type,
      description: row.description,
      shortDescription: row.short_description,
      location: JSON.parse(row.location_json),
      images: JSON.parse(row.images_json),
      mainImage: row.main_image,
      price: JSON.parse(row.price_json),
      amenities: JSON.parse(row.amenities_json),
      rooms: JSON.parse(row.rooms_json),
      owner: JSON.parse(row.owner_json),
      reviews: JSON.parse(row.reviews_json),
      rating: JSON.parse(row.rating_json),
      availability: JSON.parse(row.availability_json),
      houseRules: JSON.parse(row.house_rules_json),
      features: JSON.parse(row.features_json),
      verified: !!row.verified,
      featured: !!row.featured,
      views: row.views,
      saved: row.saved,
    }));

    res.json({ properties, total: properties.length });
  } catch (err: any) {
    console.error('Get properties error:', err);
    res.status(500).json({ error: 'Internal server error.' });
  }
});

// ─── GET /api/properties/me ─────────────────────────────────────────────────

router.get('/me', authMiddleware, (req: AuthRequest, res: Response): void => {
  try {
    if (req.user?.role !== 'landlord') {
      res.status(403).json({ error: 'Only landlords can access this route.' });
      return;
    }

    const rows = db.prepare('SELECT * FROM properties WHERE json_extract(owner_json, "$.id") = ? ORDER BY created_at DESC').all(req.user.id.toString()) as any[];

    const properties = rows.map((row) => ({
      id: row.id,
      title: row.title,
      type: row.type,
      location: JSON.parse(row.location_json),
      images: JSON.parse(row.images_json),
      mainImage: row.main_image,
      price: JSON.parse(row.price_json),
      availability: JSON.parse(row.availability_json),
      verified: !!row.verified,
      featured: !!row.featured,
      views: row.views,
      saved: row.saved,
    }));

    res.json({ properties });
  } catch (err: any) {
    console.error('Get landlord properties error:', err);
    res.status(500).json({ error: 'Internal server error.' });
  }
});

// ─── POST /api/properties ───────────────────────────────────────────────────

router.post('/', authMiddleware, (req: AuthRequest, res: Response): void => {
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

    db.prepare(`
      INSERT INTO properties (
        id, title, type, description, short_description,
        location_json, images_json, main_image, price_json,
        amenities_json, rooms_json, owner_json, reviews_json,
        rating_json, availability_json, house_rules_json, features_json
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      newId, title, type, description || '', shortDescription || '',
      JSON.stringify(location), JSON.stringify(images || []), mainImage, JSON.stringify(price),
      JSON.stringify(amenities || []), JSON.stringify(rooms || []), JSON.stringify(owner),
      '[]', JSON.stringify({ overall: 0, totalReviews: 0 }),
      JSON.stringify(availability || {}), JSON.stringify(houseRules || []), JSON.stringify(features || [])
    );

    res.status(201).json({ message: 'Property created successfully', propertyId: newId });
  } catch (err: any) {
    console.error('Create property error:', err);
    res.status(500).json({ error: 'Internal server error.' });
  }
});

// ─── GET /api/properties/:id ────────────────────────────────────────────────

router.get('/:id', (req: Request, res: Response): void => {
  try {
    const row = db.prepare('SELECT * FROM properties WHERE id = ?').get(req.params.id) as any;

    if (!row) {
      res.status(404).json({ error: 'Property not found.' });
      return;
    }

    // Increment views
    db.prepare('UPDATE properties SET views = views + 1 WHERE id = ?').run(req.params.id);

    const property = {
      id: row.id,
      title: row.title,
      type: row.type,
      description: row.description,
      shortDescription: row.short_description,
      location: JSON.parse(row.location_json),
      images: JSON.parse(row.images_json),
      mainImage: row.main_image,
      price: JSON.parse(row.price_json),
      amenities: JSON.parse(row.amenities_json),
      rooms: JSON.parse(row.rooms_json),
      owner: JSON.parse(row.owner_json),
      reviews: JSON.parse(row.reviews_json),
      rating: JSON.parse(row.rating_json),
      availability: JSON.parse(row.availability_json),
      houseRules: JSON.parse(row.house_rules_json),
      features: JSON.parse(row.features_json),
      verified: !!row.verified,
      featured: !!row.featured,
      views: row.views + 1,
      saved: row.saved,
    };

    res.json({ property });
  } catch (err: any) {
    console.error('Get property error:', err);
    res.status(500).json({ error: 'Internal server error.' });
  }
});

export default router;
