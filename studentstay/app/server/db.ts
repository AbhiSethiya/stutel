import Database from 'better-sqlite3';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirnameSafe = path.dirname(__filename);

// In Render production, we use a persistent disk mounted at /data
// In local dev, we use a 'data' folder next to the code
const IS_RENDER = process.env.RENDER === 'true';
const DATA_DIR = IS_RENDER ? '/data' : path.join(__dirnameSafe, 'data');

// Ensure data directory exists (only if not on Render, as /data is pre-mounted there)
if (!IS_RENDER && !fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

const dbPath = path.join(DATA_DIR, 'stutel.db');
const db = new Database(dbPath);

// Enable WAL mode for better concurrent read performance
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

// ─── Schema ────────────────────────────────────────────────────────────────────

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    phone TEXT NOT NULL,
    password TEXT NOT NULL,
    avatar TEXT DEFAULT '',
    role TEXT DEFAULT 'student' CHECK(role IN ('student', 'landlord', 'admin')),
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS properties (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    type TEXT NOT NULL CHECK(type IN ('single', 'shared', 'hostel', 'apartment')),
    description TEXT NOT NULL,
    short_description TEXT NOT NULL,
    location_json TEXT NOT NULL,
    images_json TEXT NOT NULL,
    main_image TEXT NOT NULL,
    price_json TEXT NOT NULL,
    amenities_json TEXT NOT NULL,
    rooms_json TEXT NOT NULL,
    owner_json TEXT NOT NULL,
    reviews_json TEXT NOT NULL,
    rating_json TEXT NOT NULL,
    availability_json TEXT NOT NULL,
    house_rules_json TEXT NOT NULL,
    features_json TEXT NOT NULL,
    verified INTEGER DEFAULT 0,
    featured INTEGER DEFAULT 0,
    views INTEGER DEFAULT 0,
    saved INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS bookings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    property_id TEXT NOT NULL,
    room_id TEXT NOT NULL,
    move_in_date TEXT NOT NULL,
    duration INTEGER NOT NULL,
    special_requests TEXT DEFAULT '',
    status TEXT DEFAULT 'pending' CHECK(status IN ('pending', 'confirmed', 'cancelled', 'completed')),
    total_amount REAL DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (property_id) REFERENCES properties(id)
  );

  CREATE TABLE IF NOT EXISTS contacts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT DEFAULT '',
    message TEXT NOT NULL,
    room_type_interest TEXT DEFAULT '',
    preferred_date TEXT DEFAULT '',
    status TEXT DEFAULT 'new' CHECK(status IN ('new', 'read', 'replied')),
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`);

export default db;
