import pg from 'pg';
const { Pool } = pg;

const connectionString = "postgresql://postgres.faukjcjyrcpziazsdsog:REDACTED_DB_PASSWORD@aws-1-ap-southeast-2.pooler.supabase.com:6543/postgres";

async function checkDatabase() {
  const pool = new Pool({
    connectionString,
    ssl: { rejectUnauthorized: false }
  });

  try {
    const userCount = await pool.query("SELECT COUNT(*) FROM users");
    const propertyCount = await pool.query("SELECT COUNT(*) FROM properties");
    console.log(`Users: ${userCount.rows[0].count}, Properties: ${propertyCount.rows[0].count}`);
    
    const users = await pool.query("SELECT email, role FROM users LIMIT 10");
    console.log('Sample Users:', users.rows);
  } catch (err: any) {
    console.error('Error checking DB:', err.message);
  } finally {
    await pool.end();
  }
}

checkDatabase();
