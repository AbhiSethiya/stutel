import db from '../db.js';
import bcrypt from 'bcryptjs';

async function createAdmin() {
  try {
    console.log('🚀 Checking for admin user...');
    
    const adminEmail = 'admin@stutel.in';
    const existingAdmin = await db.query('SELECT id FROM users WHERE email = $1', [adminEmail]);

    if (existingAdmin.rows.length > 0) {
      console.log('✅ Admin user already exists.');
    } else {
      console.log('🌱 Creating admin user...');
      const salt = bcrypt.genSaltSync(10);
      const hashedPassword = bcrypt.hashSync('admin123', salt);

      await db.query(
        'INSERT INTO users (name, email, phone, password, role) VALUES ($1, $2, $3, $4, $5)',
        ['Admin User', adminEmail, '0000000000', hashedPassword, 'admin']
      );
      console.log('✅ Admin user created successfully!');
    }

    process.exit(0);
  } catch (err) {
    console.error('❌ Failed to create admin:', err);
    process.exit(1);
  }
}

createAdmin();
