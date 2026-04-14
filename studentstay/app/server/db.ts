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

const pool = new Pool({
  connectionString: connectionString,
  ssl: connectionString?.includes('supabase') ? { rejectUnauthorized: false } : false
});

// Helper for single queries
export const query = async (text: string, params?: any[]) => {
  try {
    return await pool.query(text, params);
  } catch (err: any) {
    console.error('❌ Database Query Error:', err.message);
    throw err;
  }
};

export default {
  query,
  pool,
};
