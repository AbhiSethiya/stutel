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
  const start = connectionString.substring(0, 15);
  const end = connectionString.substring(connectionString.length - 10);
  console.log(`🔍 DEBUG: DATABASE_URL starts with "${start}..." and ends with "...${end}"`);
  
  try {
    const url = new URL(connectionString);
    console.log(`🔌 Database attempting to connect to host: "${url.hostname}" on port: "${url.port}"`);
  } catch (e) {
    console.error('❌ Failed to parse DATABASE_URL. Raw value might be corrupted.');
  }
} else {
  console.warn('⚠️ DATABASE_URL is EMPTY in Render environment variables!');
}

const pool = new Pool({
  connectionString: connectionString,
  ssl: connectionString?.includes('supabase') ? { rejectUnauthorized: false } : false
});

// Helper for single queries
export const query = async (text: string, params?: any[]) => {
  try {
    const start = Date.now();
    const res = await pool.query(text, params);
    const duration = Date.now() - start;
    // console.log('Executed query', { text, duration, rows: res.rowCount });
    return res;
  } catch (err: any) {
    console.error('❌ Database Query Error:', {
      message: err.message,
      code: err.code,
      detail: err.detail,
      stack: err.stack,
      query: text
    });
    throw err;
  }
};

export default {
  query,
  pool,
};
