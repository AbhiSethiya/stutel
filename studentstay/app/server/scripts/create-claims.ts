import pg from 'pg';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirnameSafe = path.dirname(__filename);
dotenv.config({ path: path.join(__dirnameSafe, '..', '..', '.env') });

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL, ssl: { rejectUnauthorized: false } });

async function run() {
  const query = `
    CREATE TABLE IF NOT EXISTS property_claims (
        id SERIAL PRIMARY KEY,
        property_id TEXT REFERENCES properties(id) ON DELETE CASCADE,
        user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
        status TEXT DEFAULT 'pending' CHECK(status IN ('pending', 'approved', 'rejected')),
        created_at TIMESTAMPTZ DEFAULT NOW(),
        updated_at TIMESTAMPTZ DEFAULT NOW()
    );

    DROP TRIGGER IF EXISTS update_property_claims_updated_at ON property_claims;
    CREATE TRIGGER update_property_claims_updated_at BEFORE UPDATE ON property_claims FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();
  `;
  try {
    await pool.query(query);
    console.log("property_claims table created successfully!");
  } catch (err) {
    console.error("Error:", err);
  } finally {
    await pool.end();
  }
}
run();
