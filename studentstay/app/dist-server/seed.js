import db from './db.js';
import bcrypt from 'bcryptjs';
async function seed() {
    try {
        console.log('🌱 Start Seeding...');
        // 1. Clear existing data (optional, but good for fresh starts)
        // Note: We use TRUNCATE for speed OR standard DELETE
        console.log('Cleaning existing data...');
        await db.query('TRUNCATE users, properties, bookings, contacts RESTART IDENTITY CASCADE');
        // 2. Seed Users
        console.log('Seeding users...');
        const salt = bcrypt.genSaltSync(10);
        const hashedAdminPassword = bcrypt.hashSync('admin123', salt);
        const hashedUserPassword = bcrypt.hashSync('user123', salt);
        await db.query('INSERT INTO users (name, email, phone, password, role) VALUES ($1, $2, $3, $4, $5)', ['Admin User', 'admin@stutel.in', '0000000000', hashedAdminPassword, 'admin']);
        await db.query('INSERT INTO users (name, email, phone, password, role) VALUES ($1, $2, $3, $4, $5)', ['Standard Student', 'student@stutel.in', '1111111111', hashedUserPassword, 'student']);
        console.log('  ✅ Users seeded.');
        // 3. Seed Properties
        const properties = [
            {
                id: 'prop1',
                title: 'HelloWorld Skyz Premium PG - Vijay Nagar',
                type: 'single',
                description: 'Experience comfortable student living in this modern single room located just minutes from DAVV Takshashila Campus campus. The room features a comfortable single bed, dedicated study desk with ergonomic chair, and plenty of natural light. The ensuite bathroom offers privacy and convenience.',
                shortDescription: 'Cozy private room with ensuite bathroom, perfect for focused studying.',
                location: { address: 'Vijay Nagar, Near Scheme 54', city: 'Indore', state: 'Madhya Pradesh', zipCode: '452010', country: 'India', coordinates: { lat: 22.7533, lng: 75.8937 }, nearUniversity: 'DAVV Takshashila Campus', distanceToUniversity: '0.5 km' },
                images: ['/images/room-single.jpg', '/images/room-shared.jpg'],
                mainImage: '/images/room-single.jpg',
                price: { min: 15000, max: 15000, currency: '₹', period: 'month', deposit: 30000, utilities: 'included' },
                amenities: [{ name: 'WiFi', icon: 'Wifi', category: 'connectivity' }, { name: 'Security', icon: 'Shield', category: 'safety' }],
                rooms: [{ id: 'room1-1', name: 'Standard Single', price: 15000, pricePeriod: 'month', size: '15 sqm', bedType: 'Single Bed', maxOccupancy: 1, available: true }],
                owner: { id: 'owner1', name: 'Priya Sharma', verified: true },
                rating: { overall: 4.8, totalReviews: 156 },
                availability: { availableFrom: '2024-04-01', minimumStay: '3 months', instantBook: true },
                houseRules: ['No smoking', 'Quiet hours from 10 PM'],
                features: ['Private Bathroom', 'High-Speed WiFi'],
                verified: true,
                featured: true,
            },
            {
                id: 'prop2',
                title: 'Meenu Girls Hostel - Geeta Bhawan',
                type: 'shared',
                description: 'Live with a roommate in this comfortable 2-bedroom apartment near SGSITS College. Each bedroom is furnished with a bed, desk, and wardrobe.',
                shortDescription: 'Spacious shared apartment with 2 bedrooms, shared kitchen and living area.',
                location: { address: 'Geeta Bhawan Square', city: 'Indore', state: 'Madhya Pradesh', zipCode: '452001', country: 'India', coordinates: { lat: 22.7196, lng: 75.8577 }, nearUniversity: 'SGSITS College', distanceToUniversity: '0.8 km' },
                images: ['/images/room-shared.jpg', '/images/room-hostel.jpg'],
                mainImage: '/images/room-shared.jpg',
                price: { min: 8000, max: 8000, currency: '₹', period: 'month', deposit: 16000, utilities: 'included' },
                amenities: [{ name: 'WiFi', icon: 'Wifi', category: 'connectivity' }, { name: 'AC', icon: 'Wind', category: 'comfort' }],
                rooms: [{ id: 'room2-1', name: 'Bedroom 1', price: 8000, pricePeriod: 'month', available: true }],
                owner: { id: 'owner2', name: 'Rajesh Kumar', verified: true },
                rating: { overall: 4.6, totalReviews: 89 },
                availability: { availableFrom: '2024-03-15', minimumStay: '6 months', instantBook: false },
                houseRules: ['No smoking', 'Respect roommate privacy'],
                features: ['Shared Living Space', 'Close to Campus'],
                verified: true,
                featured: true,
            }
        ];
        console.log('Seeding properties...');
        for (const p of properties) {
            await db.query(`
            INSERT INTO properties (
                id, title, type, description, short_description,
                location_json, images_json, main_image, price_json,
                amenities_json, rooms_json, owner_json, 
                rating_json, availability_json, house_rules_json,
                features_json, verified, featured
            ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18)
            ON CONFLICT (id) DO NOTHING
        `, [
                p.id, p.title, p.type, p.description, p.shortDescription,
                p.location, p.images, p.mainImage, p.price,
                p.amenities, p.rooms, p.owner,
                p.rating, p.availability, p.houseRules,
                p.features, p.verified, p.featured
            ]);
            console.log(`  ✅ Property seeded: ${p.title}`);
        }
        console.log('\n🎉 Database Seeded Successfully!');
        process.exit(0);
    }
    catch (err) {
        console.error('❌ Seeding failed:', err);
        process.exit(1);
    }
}
seed();
//# sourceMappingURL=seed.js.map