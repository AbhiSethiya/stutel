
import dotenv from 'dotenv';
dotenv.config();

const universities = [
  "Medicaps University Indore",
  "SGSITS Indore",
  "DAVV Takshashila Campus Indore",
  "NMIMS Indore"
];

const apiKey = process.env.VITE_GOOGLE_MAPS_API_KEY;

async function findPlaceIds() {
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
          'X-Goog-FieldMask': 'places.id,places.displayName,places.photos'
        },
        body: JSON.stringify({ textQuery: name, maxResultCount: 1 })
      });
      const data = await res.json();
      const place = data.places?.[0];
      if (place) {
        console.log(`\nUniversity: ${name}`);
        console.log(`Place ID: ${place.id}`);
        console.log(`Photos: ${JSON.stringify(place.photos?.slice(0,1))}`);
      }
    } catch (e) {
      console.error(`Error finding ${name}:`, e);
    }
  }
}

findPlaceIds();
