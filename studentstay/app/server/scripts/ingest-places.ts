import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import db from '../db.js';

const __filename = fileURLToPath(import.meta.url);
const __dirnameSafe = path.dirname(__filename);
dotenv.config({ path: path.join(__dirnameSafe, '..', '..', '.env') });

const API_KEY = process.env.VITE_GOOGLE_MAPS_API_KEY;

// Seed data constants
const MOCK_UNIVERSITIES = ['DAVV Takshashila Campus', 'SGSITS College', 'Prestige Institute', 'IIM Indore', 'IIT Indore', 'Medicaps University', 'Bansal college Indore'];
const LOCALITIES = ['Vijay Nagar', 'Bhawarkua', 'Palasia', 'Geeta Bhawan', 'Bhanwarkuan', 'silicon city', 'rajendra nagar'];

function getRandomInt(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

const INGEST_QUERIES =
  [
    // --- Original Mixed Queries ---
    'hostel for students in indore',
    'paying guest PG accommodation indore',
    'boys hostel near DAVV indore',
    'girls hostel vijay nagar indore',
    'student accommodation near IIT indore',
    'PG near SGSITS indore',
    'student rooms bhawarkua indore',
    'hostel near prestige institute indore',
    'affordable PG palasia indore',
    'student housing MR 10 super corridor indore',
    'hostels and flats near medicaps university indore',

    // --- Core Areas (From your original list) ---
    'flats in silicon city indore',
    'hostels and pg in silicon city indore',
    'hostels and pg in rajendra nagar indore',
    'flats in rajendra nagar indore',
    'hostels and pg in palasia indore',
    'flats in palasia indore',
    'hostels and pg in geeta bhawan indore',
    'flats in geeta bhawan indore',
    'hostels and pg in bhawarkua indore',
    'flats in bhawarkua indore',
    'hostels and pg in vijay nagar indore',
    'flats in vijay nagar indore',

    // --- Universities ---
    'hostels and pg near symbiosis university indore',
    'flats near symbiosis university indore',
    'hostels and pg near NMIMS indore',
    'flats near NMIMS indore',
    'hostels and pg near SAGE university indore',
    'flats near SAGE university indore',
    'hostels and pg near oriental university indore',
    'flats near oriental university indore',
    'hostels and pg near SVVV indore',
    'flats near SVVV indore',
    'hostels and pg near renaissance university indore',
    'flats near renaissance university indore',
    'hostels and pg near abdul kalam university indore',
    'flats near abdul kalam university indore',
    'hostels and pg near malwanchal university indore',
    'flats near malwanchal university indore',

    // --- Newly Added Major Areas of Indore ---
    'hostels and pg in mahalaxmi nagar indore',
    'flats in mahalaxmi nagar indore',
    'hostels and pg in nipania indore',
    'flats in nipania indore',
    'hostels and pg in annapurna indore',
    'flats in annapurna indore',
    'hostels and pg in sudama nagar indore',
    'flats in sudama nagar indore',
    'hostels and pg in sapna sangeeta indore',
    'flats in sapna sangeeta indore',
    'hostels and pg in navlakha indore',
    'flats in navlakha indore',
    'hostels and pg in tukoganj indore',
    'flats in tukoganj indore',
    'hostels and pg in LIG colony indore',
    'flats in LIG colony indore',
    'hostels and pg in MIG colony indore',
    'flats in MIG colony indore',
    'hostels and pg in scheme no 54 indore',
    'flats in scheme no 54 indore',
    'hostels and pg in scheme no 78 indore',
    'flats in scheme no 78 indore',
    'hostels and pg in scheme no 114 indore',
    'flats in scheme no 114 indore',
    'hostels and pg in scheme no 140 indore',
    'flats in scheme no 140 indore',
    'hostels and pg in bengali square indore',
    'flats in bengali square indore',
    'hostels and pg in pipliyahana indore',
    'flats in pipliyahana indore',
    'hostels and pg in khajrana indore',
    'flats in khajrana indore',
    'hostels and pg in rau indore',
    'flats in rau indore'

  ];

export async function ingestProperties(query?: string) {
  const queries = query ? [query] : INGEST_QUERIES;

  if (!API_KEY || API_KEY === 'YOUR_API_KEY_HERE') {
    console.warn('Invalid API Key detected. Using Mock Mode generator.');
    return generateMockProperties(50);
  }

  const url = `https://places.googleapis.com/v1/places:searchText`;

  let totalNew = 0;
  let totalUpdated = 0;
  let totalErrors = 0;

  for (const q of queries) {
    console.log(`\n📍 Searching: "${q}"...`);

    try {
      const response = await fetch(url, {
        method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Referer': 'http://localhost:5173',
            'X-Goog-Api-Key': API_KEY,
            'X-Goog-FieldMask': 'places.id,places.displayName,places.formattedAddress,places.location,places.rating,places.userRatingCount,places.photos'
          },
        body: JSON.stringify({ textQuery: q, languageCode: 'en', maxResultCount: 20 })
      });

      if (!response.ok) {
        console.error(`  ❌ Google API Error for "${q}": ${response.status}`);
        totalErrors++;
        continue;
      }

      const data = await response.json();
      const places = data.places || [];

      if (places.length === 0) continue;

      for (const place of places) {
        const propId = `gplace_${place.id || Date.now() + Math.random()}`;

        // Postgres Upsert
        const propertyType = Math.random() > 0.5 ? 'hostel' : 'shared';
        const minPrice = getRandomInt(4000, 10000);
        const university = MOCK_UNIVERSITIES[getRandomInt(0, MOCK_UNIVERSITIES.length - 1)];

        let imageUrl = '/images/room-hostel.jpg';
        const images = [imageUrl, '/images/room-shared.jpg'];

        if (place.photos?.[0]?.name) {
          imageUrl = `https://places.googleapis.com/v1/${place.photos[0].name}/media?maxHeightPx=400&maxWidthPx=400&key=${API_KEY}`;
          images[0] = imageUrl;
        }

        const location = {
          address: place.formattedAddress || 'Indore',
          city: 'Indore', state: 'Madhya Pradesh', zipCode: '452001', country: 'India',
          coordinates: { lat: place.location?.latitude || 22.7196, lng: place.location?.longitude || 75.8577 },
          nearUniversity: university,
          distanceToUniversity: `${(Math.random() * 3).toFixed(1)} km`
        };

        const price = { min: minPrice, max: minPrice + getRandomInt(0, 3000), currency: '₹', period: 'month', deposit: minPrice * 2, utilities: 'partial' };

        await db.query(`
          INSERT INTO properties (
            id, title, type, description, short_description, location_json, images_json,
            main_image, price_json, amenities_json, rooms_json, owner_json, 
            rating_json, verified, featured, views, saved
          ) VALUES (
            $1, $2, $3, $4, $5, $6::jsonb, $7::jsonb, $8, $9::jsonb, $10::jsonb, 
            $11::jsonb, $12::jsonb, $13::jsonb, $14, $15, $16, $17
          )
          ON CONFLICT (id) DO UPDATE SET
            title = EXCLUDED.title,
            location_json = EXCLUDED.location_json,
            price_json = EXCLUDED.price_json,
            rating_json = EXCLUDED.rating_json
        `, [
          propId, place.displayName?.text || 'Student Accommodation', propertyType,
          `Premium student accommodation offering a comfortable stay near ${university}.`,
          `Comfortable student stay near ${university}.`,
          JSON.stringify(location), JSON.stringify(images), images[0], JSON.stringify(price),
          JSON.stringify([{ name: 'WiFi', icon: 'Wifi', category: 'connectivity' }, { name: 'Security', icon: 'Shield', category: 'safety' }]),
          JSON.stringify([]), JSON.stringify({ id: 'admin', name: 'Stutel Automated', verified: false }),
          JSON.stringify({ overall: place.rating || 4.0, totalReviews: place.userRatingCount || 0 }),
          false, false, getRandomInt(10, 500), getRandomInt(0, 50)
        ]);

        totalNew++; // Simplifying tracking for Postgres
      }
    } catch (err: any) {
      console.error(`  ❌ Error for "${q}":`, err.message);
      totalErrors++;
    }
  }

  return { success: true, count: totalNew, updatedCount: totalUpdated };
}

async function generateMockProperties(amount: number) {
  console.log(`Generating ${amount} mock properties...`);

  // Clear old mocks
  await db.query("DELETE FROM properties WHERE id LIKE 'mock_prop_%'");

  for (let i = 0; i < amount; i++) {
    const type = ['single', 'shared', 'hostel', 'apartment'][getRandomInt(0, 3)];
    const minPrice = getRandomInt(4000, 15000);
    const university = MOCK_UNIVERSITIES[getRandomInt(0, MOCK_UNIVERSITIES.length - 1)];
    const locality = LOCALITIES[getRandomInt(0, LOCALITIES.length - 1)];
    const stableId = `mock_prop_${locality.toLowerCase().replace(/\s+/g, '_')}_${type}_${i}`;

    const location = {
      address: `${locality}, Indore`,
      city: 'Indore', state: 'Madhya Pradesh', zipCode: '452001', country: 'India',
      coordinates: { lat: 22.7196 + (Math.random() * 0.05 - 0.025), lng: 75.8577 + (Math.random() * 0.05 - 0.025) },
      nearUniversity: university, distanceToUniversity: `${(Math.random() * 3).toFixed(1)} km`
    };

    const price = { min: minPrice, max: minPrice + 2000, currency: '₹', period: 'month', deposit: minPrice * 2, utilities: 'included' };

    await db.query(`
      INSERT INTO properties (
        id, title, type, description, short_description, location_json, images_json,
        main_image, price_json, amenities_json, rooms_json, owner_json, 
        rating_json, verified, featured, views, saved
      ) VALUES (
        $1, $2, $3, $4, $5, $6::jsonb, $7::jsonb, $8, $9::jsonb, $10::jsonb, 
        $11::jsonb, $12::jsonb, $13::jsonb, $14, $15, $16, $17
      )
      ON CONFLICT (id) DO NOTHING
    `, [
      stableId, `${locality} Premium ${type.charAt(0).toUpperCase() + type.slice(1)}`,
      type, `Premium student accommodation in ${locality}.`,
      `Comfortable student stay near ${university}.`, JSON.stringify(location),
      JSON.stringify(['/images/room-hostel.jpg', '/images/room-shared.jpg']),
      `/images/room-${type === 'shared' ? 'shared' : type === 'single' ? 'single' : 'hostel'}.jpg`,
      JSON.stringify(price),
      JSON.stringify([{ name: 'WiFi', icon: 'Wifi', category: 'connectivity' }, { name: 'AC', icon: 'Wind', category: 'comfort' }]),
      JSON.stringify([]), JSON.stringify({ id: 'admin', name: 'Stutel Automated', verified: false }),
      JSON.stringify({ overall: 4.0 + Math.random(), totalReviews: getRandomInt(1, 100) }),
      false, (i < 5 ? true : false), getRandomInt(10, 500), getRandomInt(0, 50)
    ]);
  }

  return { success: true, count: amount, isMock: true };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  ingestProperties().then(() => {
    console.log('✅ Ingestion complete');
    process.exit(0);
  }).catch(err => {
    console.error('❌ Ingestion failed:', err);
    process.exit(1);
  });
}
