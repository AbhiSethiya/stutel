import { Router } from 'express';
import db from '../db.js';
import { authMiddleware } from '../middleware/auth.js';
const router = Router();
// ─── POST /api/bookings ─────────────────────────────────────────────────────
router.post('/', authMiddleware, async (req, res) => {
    try {
        const { propertyId, roomId, moveInDate, duration, specialRequests } = req.body;
        if (!propertyId || !roomId || !moveInDate || !duration) {
            res.status(400).json({ error: 'propertyId, roomId, moveInDate, and duration are required.' });
            return;
        }
        // Verify property exists
        const propertyRes = await db.query('SELECT * FROM properties WHERE id = $1', [propertyId]);
        const property = propertyRes.rows[0];
        if (!property) {
            res.status(404).json({ error: 'Property not found.' });
            return;
        }
        // Parse rooms to find the selected room and calculate total
        const rooms = property.rooms_json;
        const selectedRoom = rooms.find((r) => r.id === roomId);
        const priceData = property.price_json;
        const monthlyRent = selectedRoom?.price || priceData.min;
        const deposit = priceData.deposit || 0;
        const totalAmount = (monthlyRent * Number(duration)) + deposit;
        const result = await db.query(`INSERT INTO bookings (
        user_id, property_id, room_id, move_in_date, duration, special_requests, total_amount
      ) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING id`, [req.user.id, propertyId, roomId, moveInDate, Number(duration), specialRequests || '', totalAmount]);
        res.status(201).json({
            message: 'Booking created successfully.',
            booking: {
                id: result.rows[0].id,
                propertyId,
                roomId,
                moveInDate,
                duration: Number(duration),
                specialRequests: specialRequests || '',
                totalAmount,
                status: 'pending',
            },
        });
    }
    catch (err) {
        console.error('Create booking error:', err);
        res.status(500).json({ error: 'Internal server error.' });
    }
});
// ─── GET /api/bookings/me ───────────────────────────────────────────────────
router.get('/me', authMiddleware, async (req, res) => {
    try {
        const result = await db.query(`SELECT b.*, p.title as property_title, p.main_image as property_image, p.price_json
       FROM bookings b
       JOIN properties p ON b.property_id = p.id
       WHERE b.user_id = $1
       ORDER BY b.created_at DESC`, [req.user.id]);
        res.json({ bookings: result.rows });
    }
    catch (err) {
        console.error('Get my bookings error:', err);
        res.status(500).json({ error: 'Internal server error.' });
    }
});
// ─── GET /api/bookings/manage ───────────────────────────────────────────────
router.get('/manage', authMiddleware, async (req, res) => {
    try {
        if (req.user?.role !== 'landlord' && req.user?.role !== 'admin') {
            res.status(403).json({ error: 'Only landlords and admins can access this route.' });
            return;
        }
        const result = await db.query(`SELECT b.*, p.title as property_title, u.name as user_name, u.email as user_email, u.phone as user_phone
       FROM bookings b
       JOIN properties p ON b.property_id = p.id
       JOIN users u ON b.user_id = u.id
       WHERE p.owner_json->>'id' = $1
       ORDER BY b.created_at DESC`, [req.user.id.toString()]);
        const bookings = result.rows.map((row) => ({
            ...row,
            user: {
                id: row.user_id,
                name: row.user_name,
                email: row.user_email,
                phone: row.user_phone
            }
        }));
        res.json({ bookings });
    }
    catch (err) {
        console.error('Get landlord bookings error:', err);
        res.status(500).json({ error: 'Internal server error.' });
    }
});
// ─── PUT /api/bookings/:id/status ──────────────────────────────────────────
router.put('/:id/status', authMiddleware, async (req, res) => {
    try {
        const { status } = req.body;
        if (!['pending', 'confirmed', 'cancelled', 'completed', 'approved', 'rejected'].includes(status)) {
            res.status(400).json({ error: 'Invalid status.' });
            return;
        }
        // Verify ownership or admin
        const result = await db.query(`SELECT b.id, p.owner_json, b.user_id
       FROM bookings b
       JOIN properties p ON b.property_id = p.id
       WHERE b.id = $1`, [req.params.id]);
        const booking = result.rows[0];
        if (!booking) {
            res.status(404).json({ error: 'Booking not found.' });
            return;
        }
        const isOwner = booking.owner_json.id === req.user.id.toString();
        const isStudent = booking.user_id === req.user.id;
        const isAdmin = req.user.role === 'admin';
        if (!isOwner && !isAdmin && (!isStudent || status !== 'cancelled')) {
            res.status(403).json({ error: 'Not authorized to update this booking.' });
            return;
        }
        await db.query('UPDATE bookings SET status = $1, updated_at = NOW() WHERE id = $2', [status, req.params.id]);
        res.json({ message: 'Booking status updated successfully', id: req.params.id, status });
    }
    catch (err) {
        console.error('Update booking status error:', err);
        res.status(500).json({ error: 'Internal server error.' });
    }
});
export default router;
//# sourceMappingURL=bookings.js.map