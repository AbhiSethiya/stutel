import db from '../server/db.js';

async function check() {
  try {
    const res = await db.query('SELECT * FROM users LIMIT 3');
    console.log(JSON.stringify(res.rows, null, 2));
  } catch (e: any) {
    console.error('Error:', e.message);
  }
  process.exit();
}

check();
