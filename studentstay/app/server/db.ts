import pg from 'pg';
const { Pool } = pg;
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirnameSafe = path.dirname(__filename);

// Load env vars from the parent directory
dotenv.config({ path: path.join(__dirnameSafe, '..', '.env') });

const connectionString = process.env.DATABASE_URL;

if (connectionString) {
  try {
    const url = new URL(connectionString);
    console.log(`🔌 [STARTUP] Attempting DB connection to: ${url.hostname}`);
  } catch (e) {
    console.error('❌ [STARTUP] DATABASE_URL is not a valid URL format!');
  }
}

const pool = new Pool({
  connectionString: connectionString,
  ssl: connectionString?.includes('supabase') ? { rejectUnauthorized: false } : false
});

// Immediate Connection Test
pool.query('SELECT NOW()', (err: any, res) => {
  if (err) {
    console.error('❌ [STARTUP] Database connection FAILED:', err.message);
    console.error('   Details:', err.detail || 'No detail provided');
  } else {
    console.log('✅ [STARTUP] Database connection SUCCESSFUL at:', res.rows[0].now);
  }
});

// Helper for single queries
export const query = async (text: string, params?: any[]) => {
  try {
    return await pool.query(text, params);
  } catch (err: any) {
    console.error('❌ [RUNTIME] Query Error:', err.message);
    throw err;
  }
};

export default {
  query,
  pool,
};
