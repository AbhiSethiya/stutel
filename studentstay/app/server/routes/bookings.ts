import { Router, Response } from 'express';
import db from '../db.js';
import { authMiddleware, type AuthRequest } from '../middleware/auth.js';

const router = Router();

// ─── POST /api/bookings ─────────────────────────────────────────────────────

router.post('/', authMiddleware, (req: AuthRequest, res: Response): void => {
  try {
    const { propertyId, roomId, moveInDate, duration, specialRequests } = req.body;

    if (!propertyId || !roomId || !moveInDate || !duration) {
      res.status(400).json({ error: 'propertyId, roomId, moveInDate, and duration are required.' });
      return;
    }

    // Verify property exists
    const property = db.prepare('SELECT * FROM properties WHERE id = ?').get(propertyId) as any;
    if (!property) {
      res.status(404).json({ error: 'Property not found.' });
      return;
    }

    // Parse rooms to find the selected room and calculate total
    const rooms = JSON.parse(property.rooms_json);
    const selectedRoom = rooms.find((r: any) => r.id === roomId);
    const priceData = JSON.parse(property.price_json);
    const monthlyRent = selectedRoom?.price || priceData.min;
    const totalAmount = monthlyRent * Number(duration) + priceData.deposit;

    const result = db.prepare(
      `INSERT INTO bookings (user_id, property_id, room_id, move_in_date, duration, special_requests, total_amount)
       VALUES (?, ?, ?, ?, ?, ?, ?)`
    ).run(req.user!.id, propertyId, roomId, moveInDate, Number(duration), specialRequests || '', totalAmount);

    res.status(201).json({
      message: 'Booking created successfully.',
      booking: {
        id: result.lastInsertRowid,
        propertyId,
        roomId,
        moveInDate,
        duration: Number(duration),
        specialRequests: specialRequests || '',
        totalAmount,
        status: 'pending',
      },
    });
  } catch (err: any) {
    console.error('Create booking error:', err);
    res.status(500).json({ error: 'Internal server error.' });
  }
});

// ─── GET /api/bookings ──────────────────────────────────────────────────────

router.get('/', authMiddleware, (req: AuthRequest, res: Response): void => {
  try {
    const rows = db.prepare(
      `SELECT b.*, p.title as property_title, p.main_image as property_image, p.price_json
       FROM bookings b
       JOIN properties p ON b.property_id = p.id
       WHERE b.user_id = ?
       ORDER BY b.created_at DESC`
    ).all(req.user!.id) as any[];

    const bookings = rows.map((row) => ({
      id: row.id,
      propertyId: row.property_id,
      propertyTitle: row.property_title,
      propertyImage: row.property_image,
      roomId: row.room_id,
      moveInDate: row.move_in_date,
      duration: row.duration,
      specialRequests: row.special_requests,
      totalAmount: row.total_amount,
      status: row.status,
      createdAt: row.created_at,
    }));

    res.json({ bookings });
  } catch (err: any) {
    console.error('Get bookings error:', err);
    res.status(500).json({ error: 'Internal server error.' });
  }
});

// ─── GET /api/bookings/manage ───────────────────────────────────────────────

router.get('/manage', authMiddleware, (req: AuthRequest, res: Response): void => {
  try {
    if (req.user?.role !== 'landlord') {
      res.status(403).json({ error: 'Only landlords can access this route.' });
      return;
    }

    const rows = db.prepare(
      `SELECT b.*, p.title as property_title, u.name as user_name, u.email as user_email, u.phone as user_phone
       FROM bookings b
       JOIN properties p ON b.property_id = p.id
       JOIN users u ON b.user_id = u.id
       WHERE json_extract(p.owner_json, "$.id") = ?
       ORDER BY b.created_at DESC`
    ).all(req.user.id.toString()) as any[];

    const bookings = rows.map((row) => ({
      id: row.id,
      propertyId: row.property_id,
      propertyTitle: row.property_title,
      roomId: row.room_id,
      moveInDate: row.move_in_date,
      duration: row.duration,
      specialRequests: row.special_requests,
      totalAmount: row.total_amount,
      status: row.status,
      createdAt: row.created_at,
      user: {
        id: row.user_id,
        name: row.user_name,
        email: row.user_email,
        phone: row.user_phone
      }
    }));

    res.json({ bookings });
  } catch (err: any) {
    console.error('Get landlord bookings error:', err);
    res.status(500).json({ error: 'Internal server error.' });
  }
});

// ─── PUT /api/bookings/:id/status ──────────────────────────────────────────

router.put('/:id/status', authMiddleware, (req: AuthRequest, res: Response): void => {
  try {
    if (req.user?.role !== 'landlord') {
      res.status(403).json({ error: 'Only landlords can access this route.' });
      return;
    }

    const { status } = req.body;
    if (!['approved', 'rejected', 'completed'].includes(status)) {
      res.status(400).json({ error: 'Invalid status.' });
      return;
    }

    // Verify the landlord owns the property this booking is for
    const bookingAndProperty = db.prepare(
      `SELECT b.id, p.owner_json 
       FROM bookings b
       JOIN properties p ON b.property_id = p.id
       WHERE b.id = ?`
    ).get(req.params.id) as any;

    if (!bookingAndProperty) {
      res.status(404).json({ error: 'Booking not found.' });
      return;
    }

    const owner = JSON.parse(bookingAndProperty.owner_json);
    if (owner.id !== req.user.id.toString()) {
      res.status(403).json({ error: 'You do not own the property for this booking.' });
      return;
    }

    db.prepare('UPDATE bookings SET status = ? WHERE id = ?').run(status, req.params.id);

    res.json({ message: 'Booking status updated successfully', id: req.params.id, status });
  } catch (err: any) {
    console.error('Update booking status error:', err);
    res.status(500).json({ error: 'Internal server error.' });
  }
});

export default router;
