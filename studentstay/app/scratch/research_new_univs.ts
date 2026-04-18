
import dotenv from 'dotenv';
dotenv.config();

const universities = [
  "IPS Academy Indore",
  "Sage University Indore",
  "Symbiosis University of Applied Sciences Indore",
  "Oriental University Indore",
  "IIST Indore"
];

const apiKey = process.env.VITE_GOOGLE_MAPS_API_KEY;

async function findCoords() {
  if (!apiKey) {
    console.error("No API key found in .env");
    return;
  }

  for (const name of universities) {
    try {
      const res = await fetch(`https://places.googleapis.com/v1/places:searchText`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Goog-Api-Key': apiKey,
          'X-Goog-FieldMask': 'places.displayName,places.location'
        },
        body: JSON.stringify({ textQuery: name, maxResultCount: 1 })
      });
      const data = await res.json();
      const place = data.places?.[0];
      if (place) {
        console.log(`\nUniversity: ${place.displayName.text}`);
        console.log(`Coords: { lat: ${place.location.latitude}, lng: ${place.location.longitude} }`);
      }
    } catch (e) {
      console.error(`Error finding ${name}:`, e);
    }
  }
}

findCoords();
