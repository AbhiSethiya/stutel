import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import db from '../db.js';

const __filename = fileURLToPath(import.meta.url);
const __dirnameSafe = path.dirname(__filename);
dotenv.config({ path: path.join(__dirnameSafe, '..', '..', '.env') });

const API_KEY = process.env.VITE_GOOGLE_MAPS_API_KEY;

// Seed properties based on results
const MOCK_UNIVERSITIES = ['DAVV Takshashila Campus', 'SGSITS College', 'Prestige Institute', 'IIM Indore', 'IIT Indore'];
const LOCALITIES = ['Vijay Nagar', 'Bhawarkua', 'Palasia', 'Geeta Bhawan', 'Bhanwarkuan'];

function getRandomInt(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Multiple diverse queries to fetch different results each time
const INGEST_QUERIES = [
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
];

export async function ingestProperties(query?: string) {
  // If a specific query is passed, use just that. Otherwise cycle through all queries.
  const queries = query ? [query] : INGEST_QUERIES;
  
  if (!API_KEY || API_KEY === 'YOUR_API_KEY_HERE') {
    console.warn('Invalid API Key detected. Using Mock Mode generator.');
    return generateMockProperties(50);
  }

  const url = `https://places.googleapis.com/v1/places:searchText`;
  
  const stmt = db.prepare(`
    INSERT OR REPLACE INTO properties (
      id, title, type, description, short_description, location_json, images_json,
      main_image, price_json, amenities_json, rooms_json, owner_json, reviews_json,
      rating_json, availability_json, house_rules_json, features_json,
      verified, featured, views, saved
    ) VALUES (
      ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?
    )
  `);

  let totalNew = 0;
  let totalUpdated = 0;
  let totalErrors = 0;

  for (const q of queries) {
    console.log(`\n📍 Searching: "${q}"...`);
    
    const body = {
      textQuery: q,
      languageCode: 'en',
      maxResultCount: 20
    };

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Goog-Api-Key': API_KEY,
          'X-Goog-FieldMask': 'places.id,places.displayName,places.formattedAddress,places.location,places.rating,places.userRatingCount,places.photos'
        },
        body: JSON.stringify(body)
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error(`  ❌ Google API Error for "${q}": ${response.status}`, errorText);
        totalErrors++;
        continue;
      }

      const data = await response.json();
      const places = data.places || [];
      
      if (places.length === 0) {
        console.log(`  ⚠️  No results for "${q}"`);
        continue;
      }

      console.log(`  ✅ Found ${places.length} places`);
      
      const insertTransaction = db.transaction((placesList: any[]) => {
        for (const place of placesList) {
          const propId = `gplace_${place.id || Date.now() + Math.random()}`;
          
          // Check if this property already exists
          const existing = db.prepare('SELECT id FROM properties WHERE id = ?').get(propId);
          
          const propertyType = Math.random() > 0.5 ? 'hostel' : 'shared';
          const minPrice = getRandomInt(4000, 10000);
          const maxPrice = minPrice + getRandomInt(0, 3000);
          const university = MOCK_UNIVERSITIES[getRandomInt(0, MOCK_UNIVERSITIES.length - 1)];
          const title = place.displayName?.text || 'Student Accommodation';
          
          let imageUrl = '/images/room-hostel.jpg';
          const images = [imageUrl, '/images/room-shared.jpg'];
          
          if (place.photos && place.photos.length > 0) {
            const photoRes = place.photos[0].name;
            imageUrl = `https://places.googleapis.com/v1/${photoRes}/media?maxHeightPx=400&maxWidthPx=400&key=${API_KEY}`;
            images[0] = imageUrl;
          }

          stmt.run(
            propId,
            title,
            propertyType,
            `Premium student accommodation offering a comfortable stay near ${university}. Features strict security.`,
            `Comfortable student stay near ${university}.`,
            JSON.stringify({
              address: place.formattedAddress || 'Indore',
              city: 'Indore', state: 'Madhya Pradesh', zipCode: '452001', country: 'India',
              coordinates: { lat: place.location?.latitude || 22.7196, lng: place.location?.longitude || 75.8577 },
              nearUniversity: university,
              distanceToUniversity: `${(Math.random() * 3).toFixed(1)} km`,
              nearbyPlaces: []
            }),
            JSON.stringify(images),
            images[0],
            JSON.stringify({
              min: minPrice, max: maxPrice, currency: '₹', period: 'month', deposit: minPrice * 2, utilities: 'partial'
            }),
            JSON.stringify([
              { name: 'WiFi', icon: 'Wifi', category: 'connectivity' },
              { name: '24/7 Security', icon: 'Shield', category: 'safety' }
            ]),
            JSON.stringify([]),
            JSON.stringify({ id: 'admin', name: 'Stutel Automated', verified: true }),
            JSON.stringify([]),
            JSON.stringify({
              overall: place.rating || 4.0, cleanliness: 4.0, location: 4.5, value: 4.0, communication: 4.0, accuracy: 4.0, totalReviews: place.userRatingCount || 0
            }),
            JSON.stringify({ availableFrom: new Date().toISOString().split('T')[0], minimumStay: '1 month', maximumStay: '12 months', instantBook: true }),
            JSON.stringify(['No smoking', 'Quiet hours after 10PM']),
            JSON.stringify(['WiFi Included', 'Furnished']),
            1, 0, getRandomInt(10, 500), getRandomInt(0, 50)
          );
          
          if (existing) {
            totalUpdated++;
          } else {
            totalNew++;
          }
        }
      });

      insertTransaction(places);

    } catch (err: any) {
      console.error(`  ❌ Error for "${q}":`, err.message);
      totalErrors++;
    }
  }

  console.log(`\n📊 Ingestion complete: ${totalNew} new, ${totalUpdated} updated, ${totalErrors} query errors`);
  return { success: true, count: totalNew + totalUpdated, newCount: totalNew, updatedCount: totalUpdated };
}

// MOCK FLAG FALLBACK OR IF GOOGLE MAPS FAILS
function generateMockProperties(amount: number) {
    console.log(`Generating ${amount} mock properties instead...`);
    const stmt = db.prepare(`
        INSERT OR REPLACE INTO properties (
          id, title, type, description, short_description, location_json, images_json,
          main_image, price_json, amenities_json, rooms_json, owner_json, reviews_json,
          rating_json, availability_json, house_rules_json, features_json,
          verified, featured, views, saved
        ) VALUES (
          ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?
        )
      `);
  
      let count = 0;
      // Clear previous mock properties before re-generating to prevent stale duplicates
      db.prepare("DELETE FROM properties WHERE id LIKE 'mock_prop_%'").run();

      const insertTransaction = db.transaction(() => {
        for (let i = 0; i < amount; i++) {
          const type = ['single', 'shared', 'hostel', 'apartment'][getRandomInt(0, 3)];
          const minPrice = getRandomInt(4000, 15000);
          const unviersity = MOCK_UNIVERSITIES[getRandomInt(0, MOCK_UNIVERSITIES.length - 1)];
          const locality = LOCALITIES[getRandomInt(0, LOCALITIES.length - 1)];
          // Use a stable deterministic ID so re-running doesn't create duplicates
          const stableId = `mock_prop_${locality.toLowerCase().replace(/\s+/g, '_')}_${type}_${i}`;

          stmt.run(
            stableId,
            `${locality} Premium ${type.charAt(0).toUpperCase() + type.slice(1)}`,
            type, 
            `Premium student accommodation offering a comfortable stay in ${locality}. Features top notch security and strict hygiene protocols.`,
            `Comfortable student stay near ${unviersity}.`, 
            JSON.stringify({ 
              address: `${locality}, Indore`,
              city: 'Indore', state: 'Madhya Pradesh', zipCode: '452001', country: 'India',
              // Add slight random offsets around Indore center 22.7196, 75.8577
              coordinates: { lat: 22.7196 + (Math.random() * 0.05 - 0.025), lng: 75.8577 + (Math.random() * 0.05 - 0.025) },
              nearUniversity: unviersity, distanceToUniversity: `${(Math.random() * 3).toFixed(1)} km`,
              nearbyPlaces: []
            }),
            JSON.stringify(['/images/room-hostel.jpg', '/images/room-shared.jpg']), 
            `/images/room-${type === 'shared' ? 'shared' : type === 'single' ? 'single' : 'hostel'}.jpg`,
            JSON.stringify({ min: minPrice, max: minPrice + 2000, currency: '₹', period: 'month', deposit: minPrice * 2, utilities: 'included' }),
            JSON.stringify([
              { name: 'WiFi', icon: 'Wifi', category: 'connectivity' },
              { name: 'Air Conditioning', icon: 'Wind', category: 'comfort' }
            ]),
            JSON.stringify([]), 
            JSON.stringify({ id: 'admin', name: 'Stutel Automated', verified: true }),
            JSON.stringify([]), 
            JSON.stringify({ overall: 4.0 + Math.random(), cleanliness: 4.5, location: 4.5, value: 4.0, communication: 4.0, accuracy: 4.0, totalReviews: getRandomInt(1, 100) }),
            JSON.stringify({ availableFrom: new Date().toISOString().split('T')[0], minimumStay: '1 month', maximumStay: '12 months', instantBook: true }),
            JSON.stringify(['No smoking', 'Quiet hours after 10PM']),
            JSON.stringify(['WiFi Included', 'Furnished']),
            1, (i < 5 ? 1 : 0), getRandomInt(10, 500), getRandomInt(0, 50) 
          );
          count++;
        }
      });
  
      insertTransaction();
      console.log(`Generated ${count} mock properties.`);
      return { success: true, count, isMock: true };
}

// If run directly from terminal
if (process.argv[1] === __filename) {
    ingestProperties().then(() => process.exit(0));
}
