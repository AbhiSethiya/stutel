import db from '../db.js';

// Curated high-quality Unsplash images for Student Housing / PGs / Hostels
const stockImages = [
  "https://images.unsplash.com/photo-1555854816-802f188095e4", // Modern Hostel Living
  "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf", // Minimalist Bedroom
  "https://images.unsplash.com/photo-1626500155551-5ee4f8203598", // Study Space / Desk
  "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af", // Clean Single Room
  "https://images.unsplash.com/photo-1505691938895-1758d7eaa511", // Shared Bunk Beds
  "https://images.unsplash.com/photo-1631679706909-1844bbd07221", // Contemporary PG Room
  "https://images.unsplash.com/photo-1493809842364-78817add7ffb", // Student Apartment Exterior/Interior
  "https://images.unsplash.com/photo-1512917774080-9991f1c4c750", // Modern Flat
  "https://images.unsplash.com/photo-1497366216548-37526070297c", // Coworking / Library
  "https://images.unsplash.com/photo-1554995207-c18c20360a59", // Cozy Bedroom
  "https://images.unsplash.com/photo-1586023492125-27b2c045efd7", // Modern Interior Design
  "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6", // Premium Room Vibe
  "https://images.unsplash.com/photo-1617104424032-b9bd6972d0e4", // Student Lounge
  "https://images.unsplash.com/photo-1519710164239-da123dc03ef4", // High-end Student Stay
  "https://images.unsplash.com/photo-1527359443443-84a48abc7df0"  // Balcony/View
];

async function updatePropertyImages() {
  try {
    console.log('🔍 Fetching all properties...');
    const result = await db.query('SELECT id, title FROM properties');
    const properties = result.rows;
    console.log(`✅ Found ${properties.length} properties.`);

    for (const property of properties) {
      // Shuffle stock images and take 5 for this property
      const shuffled = [...stockImages].sort(() => 0.5 - Math.random());
      const selectedImages = shuffled.slice(0, 5).map(url => `${url}?auto=format&fit=crop&q=80&w=1200`);
      
      const mainImage = selectedImages[0];
      
      console.log(`Updating property: ${property.title} (${property.id})`);
      
      await db.query(`
        UPDATE properties 
        SET main_image = $1, 
            images_json = $2 
        WHERE id = $3
      `, [mainImage, JSON.stringify(selectedImages), property.id]);
    }

    console.log('\n✨ Database successfully updated with high-quality stock images!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Failed to update property images:', error);
    process.exit(1);
  }
}

updatePropertyImages();
