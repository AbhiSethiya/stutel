import pg from 'pg';
const { Pool } = pg;

const connectionString = "postgresql://postgres.faukjcjyrcpziazsdsog:REDACTED_DB_PASSWORD@aws-1-ap-southeast-2.pooler.supabase.com:6543/postgres";

async function checkAdmin() {
  const pool = new Pool({
    connectionString,
    ssl: { rejectUnauthorized: false }
  });

  try {
    const res = await pool.query("SELECT id, name, email, role FROM users WHERE role = 'admin'");
    console.log('Admin users found:', res.rows);
    if (res.rows.length === 0) {
        console.log('No admin users found!');
    }
  } catch (err) {
    console.error('Error checking admin:', err.message);
  } finally {
    await pool.end();
  }
}

checkAdmin();
