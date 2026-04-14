import pg from 'pg';
const { Pool } = pg;
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
const __filename = fileURLToPath(import.meta.url);
const __dirnameSafe = path.dirname(__filename);
// Load env vars from the parent directory
dotenv.config({ path: path.join(__dirnameSafe, '..', '.env') });
const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: process.env.DATABASE_URL?.includes('supabase') ? { rejectUnauthorized: false } : false
});
// Helper for single queries
export const query = (text, params) => {
    return pool.query(text, params);
};
export default {
    query,
    pool,
};
//# sourceMappingURL=db.js.map