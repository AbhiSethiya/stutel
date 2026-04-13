import db from './db.js';
import bcrypt from 'bcryptjs';

// ─── Reset Database ─────────────────────────────────────────────────────────
console.log('Resetting database...');

// Temporarily disable foreign keys to allow full reset
db.pragma('foreign_keys = OFF');

// Delete in a safe order or just clear everything
db.prepare('DELETE FROM bookings').run();
db.prepare('DELETE FROM contacts').run();
db.prepare('DELETE FROM properties').run();
db.prepare('DELETE FROM users').run();

// Re-enable foreign keys
db.pragma('foreign_keys = ON');

// ─── Seed Users ─────────────────────────────────────────────────────────────
console.log('Seeding users...');

const salt = bcrypt.genSaltSync(10);
const hashedAdminPassword = bcrypt.hashSync('admin123', salt);
const hashedUserPassword = bcrypt.hashSync('user123', salt);

const userStmt = db.prepare('INSERT INTO users (name, email, phone, password, role) VALUES (?, ?, ?, ?, ?)');

userStmt.run('Admin User', 'admin@stutel.in', '0000000000', hashedAdminPassword, 'admin');
userStmt.run('Standard Student', 'student@stutel.in', '1111111111', hashedUserPassword, 'student');

console.log('  ✅ Created Admin: admin@stutel.in / admin123');
console.log('  ✅ Created Student: student@stutel.in / user123');


// ─── Seed Properties ────────────────────────────────────────────────────────
// This seeds the database with the existing static property data

const properties = [
  {
    id: 'prop1',
    title: 'HelloWorld Skyz Premium PG - Vijay Nagar',
    type: 'single',
    description: 'Experience comfortable student living in this modern single room located just minutes from DAVV Takshashila Campus campus. The room features a comfortable single bed, dedicated study desk with ergonomic chair, and plenty of natural light. The ensuite bathroom offers privacy and convenience. High-speed WiFi throughout the building ensures you can study and stream without interruption.',
    shortDescription: 'Cozy private room with ensuite bathroom, perfect for focused studying.',
    location: { address: 'Vijay Nagar, Near Scheme 54', city: 'Indore', state: 'Madhya Pradesh', zipCode: '452010', country: 'India', coordinates: { lat: 22.7533, lng: 75.8937 }, nearUniversity: 'DAVV Takshashila Campus', distanceToUniversity: '0.5 km', nearbyPlaces: [{ name: 'DAVV Takshashila Campus Library', distance: '0.4 km', type: 'academic' }, { name: 'Vijay Nagar Square', distance: '0.8 km', type: 'transport' }, { name: '56 Dukan', distance: '1.0 km', type: 'dining' }, { name: 'Bombay Hospital', distance: '2.5 km', type: 'health' }] },
    images: ['/images/room-single.jpg', '/images/properties/prop1-2.jpg', '/images/properties/prop1-3.jpg', '/images/properties/prop1-4.jpg'],
    mainImage: '/images/room-single.jpg',
    price: { min: 15000, max: 15000, currency: '₹', period: 'month', deposit: 30000, utilities: 'included' },
    amenities: [{ name: 'WiFi', icon: 'Wifi', category: 'connectivity' }, { name: 'Hot Water', icon: 'Droplets', category: 'basic' }, { name: 'Kitchen', icon: 'ChefHat', category: 'kitchen' }, { name: 'Private Bathroom', icon: 'Bath', category: 'bathroom' }, { name: '24/7 Security', icon: 'Shield', category: 'safety' }, { name: 'Study Desk', icon: 'BookOpen', category: 'comfort' }, { name: 'Wardrobe', icon: 'Shirt', category: 'comfort' }],
    rooms: [{ id: 'room1-1', name: 'Standard Single', price: 15000, pricePeriod: 'month', size: '15 sqm', bedType: 'Single Bed', maxOccupancy: 1, available: true, images: ['/images/room-single.jpg'], description: 'Cozy single room with study area and private bathroom' }],
    owner: { id: 'owner1', name: 'Priya Sharma', avatar: '/images/owners/owner1.jpg', phone: '+91 98765 43210', email: 'priya@Stutel.in', verified: true, responseTime: 'Within 1 hour', memberSince: '2019', totalListings: 12, rating: 4.8, reviews: 156 },
    reviews: [{ id: 'rev1', author: 'Arjun Mehta', avatar: '/images/reviews/reviewer1.jpg', rating: 5, date: '2024-02-15', comment: 'Amazing place! The room was exactly as described, super clean and the location is perfect for university.', helpful: 24 }, { id: 'rev2', author: 'Sneha Gupta', avatar: '/images/reviews/reviewer2.jpg', rating: 5, date: '2024-01-28', comment: 'Best student accommodation I have stayed in. Fast WiFi, great common areas.', helpful: 18 }],
    rating: { overall: 4.8, cleanliness: 4.9, location: 5.0, value: 4.7, communication: 4.8, accuracy: 4.9, totalReviews: 156 },
    availability: { availableFrom: '2024-04-01', minimumStay: '3 months', maximumStay: '12 months', instantBook: true },
    houseRules: ['No smoking inside the property', 'No pets allowed', 'Quiet hours from 10 PM to 7 AM', 'Guests must be registered', 'Keep common areas clean'],
    features: ['Private Bathroom', 'Study Desk', 'High-Speed WiFi', 'All Bills Included'],
    verified: true,
    featured: true,
    views: 1245,
    saved: 89,
  },
  {
    id: 'prop2',
    title: 'Meenu Girls Hostel - Geeta Bhawan',
    type: 'shared',
    description: 'Live with a roommate in this comfortable 2-bedroom apartment near SGSITS College. Each bedroom is furnished with a bed, desk, and wardrobe. The shared spaces include a fully-equipped kitchen, cozy living room with TV, and a shared bathroom.',
    shortDescription: 'Spacious shared apartment with 2 bedrooms, shared kitchen and living area.',
    location: { address: 'Geeta Bhawan Square', city: 'Indore', state: 'Madhya Pradesh', zipCode: '452001', country: 'India', coordinates: { lat: 22.7196, lng: 75.8577 }, nearUniversity: 'SGSITS College', distanceToUniversity: '0.8 km', nearbyPlaces: [{ name: 'Prestige Institute', distance: '0.5 km', type: 'academic' }, { name: 'Geeta Bhawan Market', distance: '0.3 km', type: 'shopping' }, { name: 'Chappan Dukan', distance: '0.4 km', type: 'dining' }] },
    images: ['/images/room-shared.jpg', '/images/properties/prop2-2.jpg', '/images/properties/prop2-3.jpg'],
    mainImage: '/images/room-shared.jpg',
    price: { min: 8000, max: 8000, currency: '₹', period: 'month', deposit: 16000, utilities: 'included' },
    amenities: [{ name: 'WiFi', icon: 'Wifi', category: 'connectivity' }, { name: 'Air Conditioning', icon: 'Wind', category: 'comfort' }, { name: 'Kitchen', icon: 'ChefHat', category: 'kitchen' }, { name: 'Shared Bathroom', icon: 'Bath', category: 'bathroom' }, { name: '24/7 Security', icon: 'Shield', category: 'safety' }, { name: 'Study Desk', icon: 'BookOpen', category: 'comfort' }, { name: 'TV', icon: 'Tv', category: 'comfort' }],
    rooms: [{ id: 'room2-1', name: 'Bedroom 1', price: 8000, pricePeriod: 'month', size: '12 sqm', bedType: 'Single Bed', maxOccupancy: 1, available: true, images: ['/images/room-shared.jpg'], description: 'Bright bedroom with window facing the park' }, { id: 'room2-2', name: 'Bedroom 2', price: 8000, pricePeriod: 'month', size: '12 sqm', bedType: 'Single Bed', maxOccupancy: 1, available: false, images: ['/images/room-shared.jpg'], description: 'Cozy bedroom with built-in wardrobe' }],
    owner: { id: 'owner2', name: 'Rajesh Kumar', avatar: '/images/owners/owner2.jpg', phone: '+91 98765 43211', email: 'rajesh@universityhousing.in', verified: true, responseTime: 'Within 2 hours', memberSince: '2020', totalListings: 8, rating: 4.9, reviews: 89 },
    reviews: [{ id: 'rev2', author: 'Sneha Gupta', avatar: '/images/reviews/reviewer2.jpg', rating: 5, date: '2024-01-28', comment: 'Best student accommodation I have stayed in. Fast WiFi, great common areas.', helpful: 18 }, { id: 'rev3', author: 'Rahul Verma', avatar: '/images/reviews/reviewer3.jpg', rating: 4, date: '2024-01-10', comment: 'Great location and value for money.', helpful: 12 }],
    rating: { overall: 4.6, cleanliness: 4.5, location: 4.8, value: 4.9, communication: 4.7, accuracy: 4.6, totalReviews: 89 },
    availability: { availableFrom: '2024-03-15', minimumStay: '6 months', maximumStay: '12 months', instantBook: false },
    houseRules: ['No smoking', 'No pets', 'Respect roommate privacy', 'Clean up after using kitchen', 'No loud music after 11 PM'],
    features: ['Shared Living Space', 'Fully Equipped Kitchen', 'In-unit Laundry', 'Close to Campus'],
    verified: true,
    featured: true,
    views: 892,
    saved: 67,
  },
  {
    id: 'prop3',
    title: 'Happy Boys Hostel - Bhanwar Kua',
    type: 'hostel',
    description: 'Join a community of students in this vibrant hostel. Choose from private or shared rooms, all with access to top-notch shared facilities including a modern kitchen, study lounges, game room, and rooftop terrace.',
    shortDescription: 'Vibrant student hostel with private rooms, shared facilities, and great community.',
    location: { address: 'Bhanwar Kua Square', city: 'Indore', state: 'Madhya Pradesh', zipCode: '452001', country: 'India', coordinates: { lat: 22.6567, lng: 75.8234 }, nearUniversity: 'Renaissance University', distanceToUniversity: '1.5 km', nearbyPlaces: [{ name: 'Renaissance University', distance: '1.5 km', type: 'academic' }, { name: 'IIM Indore', distance: '3.0 km', type: 'academic' }, { name: 'Bhawarkua Chauraha', distance: '1.0 km', type: 'transport' }] },
    images: ['/images/room-hostel.jpg', '/images/properties/prop3-2.jpg', '/images/properties/prop3-3.jpg', '/images/properties/prop3-4.jpg'],
    mainImage: '/images/room-hostel.jpg',
    price: { min: 6000, max: 9000, currency: '₹', period: 'month', deposit: 12000, utilities: 'included' },
    amenities: [{ name: 'WiFi', icon: 'Wifi', category: 'connectivity' }, { name: 'Air Conditioning', icon: 'Wind', category: 'comfort' }, { name: 'Kitchen', icon: 'ChefHat', category: 'kitchen' }, { name: 'Shared Bathroom', icon: 'Bath', category: 'bathroom' }, { name: '24/7 Security', icon: 'Shield', category: 'safety' }, { name: 'CCTV', icon: 'Video', category: 'safety' }, { name: 'Study Desk', icon: 'BookOpen', category: 'comfort' }, { name: 'Gym', icon: 'Dumbbell', category: 'comfort' }],
    rooms: [{ id: 'room3-1', name: 'Private Room', price: 9000, pricePeriod: 'month', size: '10 sqm', bedType: 'Single Bed', maxOccupancy: 1, available: true, images: ['/images/room-hostel.jpg'], description: 'Private room with shared bathroom access' }, { id: 'room3-2', name: 'Shared Room (4 beds)', price: 6000, pricePeriod: 'month', size: '20 sqm', bedType: 'Bunk Bed', maxOccupancy: 1, available: true, images: ['/images/room-hostel.jpg'], description: 'Shared room with 3 other students' }],
    owner: { id: 'owner3', name: 'Ananya Patel', avatar: '/images/owners/owner3.jpg', phone: '+91 98765 43212', email: 'ananya@campushomes.in', verified: true, responseTime: 'Within 30 minutes', memberSince: '2018', totalListings: 15, rating: 4.7, reviews: 203 },
    reviews: [{ id: 'rev1', author: 'Arjun Mehta', avatar: '/images/reviews/reviewer1.jpg', rating: 5, date: '2024-02-15', comment: 'Amazing place! Super clean and great location.', helpful: 24 }, { id: 'rev4', author: 'Kavya Iyer', avatar: '/images/reviews/reviewer4.jpg', rating: 5, date: '2023-12-20', comment: 'Love this place! Close to campus, grocery stores nearby.', helpful: 31 }],
    rating: { overall: 4.7, cleanliness: 4.6, location: 4.9, value: 4.8, communication: 4.7, accuracy: 4.7, totalReviews: 203 },
    availability: { availableFrom: '2024-03-01', minimumStay: '1 month', maximumStay: '12 months', instantBook: true },
    houseRules: ['No smoking in rooms', 'No alcohol in common areas', 'Respect quiet hours 11 PM - 7 AM', 'No overnight guests without permission', 'Participate in cleaning roster'],
    features: ['Community Events', 'Rooftop Terrace', 'Game Room', 'Study Lounges', 'Cleaning Service'],
    verified: true,
    featured: false,
    views: 2134,
    saved: 156,
  },
  {
    id: 'prop4',
    title: 'GetSetHome-Niwaas Unisex PG - MR 10',
    type: 'apartment',
    description: 'Experience independent living in this premium studio apartment on MR 10 Road. The open-plan space includes a comfortable sleeping area, fully-equipped kitchenette with appliances, and a modern private bathroom.',
    shortDescription: 'Fully-equipped studio with kitchenette, private bathroom, and premium amenities.',
    location: { address: 'MR 10 Road, Super Corridor', city: 'Indore', state: 'Madhya Pradesh', zipCode: '452010', country: 'India', coordinates: { lat: 22.6841, lng: 75.8012 }, nearUniversity: 'NMIMS Indore', distanceToUniversity: '1.0 km', nearbyPlaces: [{ name: 'NMIMS Indore', distance: '1.0 km', type: 'academic' }, { name: 'Aurbindo Hospital', distance: '0.5 km', type: 'health' }, { name: 'Phoenix Citadel Mall', distance: '3.0 km', type: 'shopping' }] },
    images: ['/images/room-apartment.jpg', '/images/properties/prop4-2.jpg', '/images/properties/prop4-3.jpg'],
    mainImage: '/images/room-apartment.jpg',
    price: { min: 25000, max: 25000, currency: '₹', period: 'month', deposit: 50000, utilities: 'included' },
    amenities: [{ name: 'WiFi', icon: 'Wifi', category: 'connectivity' }, { name: 'Air Conditioning', icon: 'Wind', category: 'comfort' }, { name: 'Kitchen', icon: 'ChefHat', category: 'kitchen' }, { name: 'Private Bathroom', icon: 'Bath', category: 'bathroom' }, { name: '24/7 Security', icon: 'Shield', category: 'safety' }, { name: 'Study Desk', icon: 'BookOpen', category: 'comfort' }, { name: 'Gym', icon: 'Dumbbell', category: 'comfort' }, { name: 'Balcony', icon: 'Square', category: 'comfort' }],
    rooms: [{ id: 'room4-1', name: 'Deluxe Studio', price: 25000, pricePeriod: 'month', size: '30 sqm', bedType: 'Double Bed', maxOccupancy: 2, available: true, images: ['/images/room-apartment.jpg'], description: 'Spacious studio with city views and balcony access' }],
    owner: { id: 'owner5', name: 'Deepika Reddy', avatar: '/images/owners/owner5.jpg', phone: '+91 98765 43214', email: 'deepika@modernstudent.in', verified: true, responseTime: 'Within 1 hour', memberSince: '2021', totalListings: 9, rating: 4.9, reviews: 112 },
    reviews: [{ id: 'rev3', author: 'Rahul Verma', avatar: '/images/reviews/reviewer3.jpg', rating: 4, date: '2024-01-10', comment: 'Great location and value for money.', helpful: 12 }, { id: 'rev5', author: 'Aditya Joshi', avatar: '/images/reviews/reviewer5.jpg', rating: 4, date: '2023-12-05', comment: 'Good experience overall. Clean room, all amenities working.', helpful: 8 }],
    rating: { overall: 4.9, cleanliness: 5.0, location: 4.8, value: 4.6, communication: 4.9, accuracy: 4.9, totalReviews: 112 },
    availability: { availableFrom: '2024-04-15', minimumStay: '6 months', maximumStay: '12 months', instantBook: true },
    houseRules: ['No smoking', 'Small pets allowed with deposit', 'No parties without prior approval', 'Maintain cleanliness', 'Report maintenance issues promptly'],
    features: ['Kitchenette', 'Private Bathroom', 'City Views', 'Balcony', 'Building Gym', 'All Inclusive'],
    verified: true,
    featured: true,
    views: 1567,
    saved: 234,
  },
  {
    id: 'prop5',
    title: 'Stanza Living Riga House - Mahalaxmi Nagar',
    type: 'shared',
    description: 'Join a friendly household in this charming 4-bedroom student house in Mahalaxmi Nagar. The room is furnished with a comfortable bed, desk, and wardrobe. Share a modern kitchen, two bathrooms, and a lovely garden.',
    shortDescription: 'Affordable room in a 4-bedroom student house with shared kitchen and garden.',
    location: { address: 'Mahalaxmi Nagar', city: 'Indore', state: 'Madhya Pradesh', zipCode: '452010', country: 'India', coordinates: { lat: 22.7340, lng: 75.8640 }, nearUniversity: 'Medicaps University', distanceToUniversity: '2.0 km', nearbyPlaces: [{ name: 'Medicaps University', distance: '2.0 km', type: 'academic' }, { name: 'Mangal City Mall', distance: '0.5 km', type: 'shopping' }, { name: 'Indore Airport (IDR)', distance: '2.5 km', type: 'transport' }] },
    images: ['/images/properties/prop5-1.jpg', '/images/properties/prop5-2.jpg', '/images/properties/prop5-3.jpg'],
    mainImage: '/images/properties/prop5-1.jpg',
    price: { min: 7000, max: 7000, currency: '₹', period: 'month', deposit: 14000, utilities: 'included' },
    amenities: [{ name: 'WiFi', icon: 'Wifi', category: 'connectivity' }, { name: 'Kitchen', icon: 'ChefHat', category: 'kitchen' }, { name: 'Shared Bathroom', icon: 'Bath', category: 'bathroom' }, { name: 'Secure Entry', icon: 'Lock', category: 'safety' }, { name: 'Study Desk', icon: 'BookOpen', category: 'comfort' }, { name: 'Wardrobe', icon: 'Shirt', category: 'comfort' }],
    rooms: [{ id: 'room5-1', name: 'Garden View Room', price: 7000, pricePeriod: 'month', size: '14 sqm', bedType: 'Single Bed', maxOccupancy: 1, available: true, images: ['/images/properties/prop5-1.jpg'], description: 'Bright room overlooking the garden' }],
    owner: { id: 'owner4', name: 'Vikram Singh', avatar: '/images/owners/owner4.jpg', phone: '+91 98765 43213', email: 'vikram@Stutel.in', verified: false, responseTime: 'Within 4 hours', memberSince: '2022', totalListings: 5, rating: 4.5, reviews: 34 },
    reviews: [{ id: 'rev1', author: 'Arjun Mehta', avatar: '/images/reviews/reviewer1.jpg', rating: 5, date: '2024-02-15', comment: 'Amazing place! Super clean and great location.', helpful: 24 }],
    rating: { overall: 4.5, cleanliness: 4.4, location: 4.6, value: 4.8, communication: 4.5, accuracy: 4.5, totalReviews: 34 },
    availability: { availableFrom: '2024-03-20', minimumStay: '3 months', maximumStay: '12 months', instantBook: false },
    houseRules: ['No smoking indoors', 'No pets', 'Share cleaning duties', 'Respect housemates', 'Garden use until 9 PM'],
    features: ['Garden Access', 'Friendly Housemates', 'All Bills Included', 'Bike Storage'],
    verified: false,
    featured: false,
    views: 567,
    saved: 45,
  },
  {
    id: 'prop6',
    title: 'Apple Blossom Shelters - Scheme 78',
    type: 'hostel',
    description: 'Live in a purpose-built student residence designed for academic success. Each room has its own private bathroom, while premium facilities include multiple study rooms, a cinema room, gym, and regular social events.',
    shortDescription: 'Purpose-built student residence with en-suite rooms and excellent facilities.',
    location: { address: 'Scheme No 78, Vijay Nagar', city: 'Indore', state: 'Madhya Pradesh', zipCode: '452010', country: 'India', coordinates: { lat: 22.5975, lng: 75.5741 }, nearUniversity: 'Holkar Science College', distanceToUniversity: '1.0 km', nearbyPlaces: [{ name: 'Holkar Science College', distance: '1.0 km', type: 'academic' }, { name: 'New Digamber Public School', distance: '0.5 km', type: 'academic' }, { name: 'Scheme 78 Market', distance: '0.3 km', type: 'shopping' }] },
    images: ['/images/properties/prop6-1.jpg', '/images/properties/prop6-2.jpg', '/images/properties/prop6-3.jpg'],
    mainImage: '/images/properties/prop6-1.jpg',
    price: { min: 10000, max: 16000, currency: '₹', period: 'month', deposit: 20000, utilities: 'included' },
    amenities: [{ name: 'WiFi', icon: 'Wifi', category: 'connectivity' }, { name: 'Air Conditioning', icon: 'Wind', category: 'comfort' }, { name: 'Kitchen', icon: 'ChefHat', category: 'kitchen' }, { name: 'Private Bathroom', icon: 'Bath', category: 'bathroom' }, { name: '24/7 Security', icon: 'Shield', category: 'safety' }, { name: 'CCTV', icon: 'Video', category: 'safety' }, { name: 'Study Desk', icon: 'BookOpen', category: 'comfort' }, { name: 'Gym', icon: 'Dumbbell', category: 'comfort' }, { name: 'Elevator', icon: 'ArrowUpDown', category: 'comfort' }],
    rooms: [{ id: 'room6-1', name: 'Classic En-Suite', price: 10000, pricePeriod: 'month', size: '12 sqm', bedType: 'Single Bed', maxOccupancy: 1, available: true, images: ['/images/properties/prop6-1.jpg'], description: 'Comfortable room with private bathroom' }, { id: 'room6-2', name: 'Premium En-Suite', price: 16000, pricePeriod: 'month', size: '18 sqm', bedType: 'Double Bed', maxOccupancy: 2, available: true, images: ['/images/properties/prop6-1.jpg'], description: 'Spacious premium room with study nook and private bathroom' }],
    owner: { id: 'owner6', name: 'Arun Nair', avatar: '/images/owners/owner6.jpg', phone: '+91 98765 43215', email: 'arun@premiumstudent.in', verified: true, responseTime: 'Within 2 hours', memberSince: '2020', totalListings: 7, rating: 4.6, reviews: 78 },
    reviews: [{ id: 'rev4', author: 'Kavya Iyer', avatar: '/images/reviews/reviewer4.jpg', rating: 5, date: '2023-12-20', comment: 'Love this place! Close to campus, grocery stores nearby.', helpful: 31 }, { id: 'rev5', author: 'Aditya Joshi', avatar: '/images/reviews/reviewer5.jpg', rating: 4, date: '2023-12-05', comment: 'Good experience overall. Clean room, all amenities working.', helpful: 8 }],
    rating: { overall: 4.6, cleanliness: 4.7, location: 4.5, value: 4.4, communication: 4.6, accuracy: 4.7, totalReviews: 78 },
    availability: { availableFrom: '2024-04-01', minimumStay: '3 months', maximumStay: '12 months', instantBook: true },
    houseRules: ['No smoking', 'No pets', 'Quiet hours 10 PM - 8 AM', 'Guest registration required', 'Common area cleaning schedule'],
    features: ['En-Suite Bathroom', 'Study Rooms', 'Cinema Room', 'Gym', 'Social Events', 'On-site Maintenance'],
    verified: true,
    featured: false,
    views: 890,
    saved: 67,
  },
];

// ─── Run Seed ────────────────────────────────────────────────────────────────

console.log('🌱 Seeding database...\n');

// Use INSERT OR IGNORE to add seed properties ONLY if they don't already exist.
// This preserves any ingested or user-submitted properties in the database.
const insertStmt = db.prepare(`
  INSERT OR IGNORE INTO properties (
    id, title, type, description, short_description,
    location_json, images_json, main_image, price_json,
    amenities_json, rooms_json, owner_json, reviews_json,
    rating_json, availability_json, house_rules_json,
    features_json, verified, featured, views, saved
  ) VALUES (
    ?, ?, ?, ?, ?,
    ?, ?, ?, ?,
    ?, ?, ?, ?,
    ?, ?, ?,
    ?, ?, ?, ?, ?
  )
`);

let seededCount = 0;
const insertMany = db.transaction((props: typeof properties) => {
  for (const p of props) {
    const result = insertStmt.run(
      p.id, p.title, p.type, p.description, p.shortDescription,
      JSON.stringify(p.location), JSON.stringify(p.images), p.mainImage, JSON.stringify(p.price),
      JSON.stringify(p.amenities), JSON.stringify(p.rooms), JSON.stringify(p.owner), JSON.stringify(p.reviews),
      JSON.stringify(p.rating), JSON.stringify(p.availability), JSON.stringify(p.houseRules),
      JSON.stringify(p.features), p.verified ? 1 : 0, p.featured ? 1 : 0, p.views, p.saved
    );
    if (result.changes > 0) {
      console.log(`  ✅ Seeded: ${p.title}`);
      seededCount++;
    } else {
      console.log(`  ⏭️  Already exists: ${p.title}`);
    }
  }
});

insertMany(properties);

console.log(`\n🎉 Seeded ${seededCount} new properties (${properties.length - seededCount} already existed).\n`);
