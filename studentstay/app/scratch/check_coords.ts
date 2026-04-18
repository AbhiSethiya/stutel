import pg from 'pg';
const { Pool } = pg;

const connectionString = "postgresql://postgres.faukjcjyrcpziazsdsog:REDACTED_DB_PASSWORD@aws-1-ap-southeast-2.pooler.supabase.com:6543/postgres";

async function checkCoordinates() {
  const pool = new Pool({
    connectionString,
    ssl: { rejectUnauthorized: false }
  });

  try {
    const res = await pool.query("SELECT id, title, location_json FROM properties LIMIT 5");
    res.rows.forEach(p => {
        console.log(`Property: ${p.title}`);
        console.log(`Location JSON: ${JSON.stringify(p.location_json)}`);
    });
  } catch (err: any) {
    console.error('Error checking coords:', err.message);
  } finally {
    await pool.end();
  }
}

checkCoordinates();
