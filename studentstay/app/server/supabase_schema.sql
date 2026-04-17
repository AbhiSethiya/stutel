-- Stutel Supabase Schema
-- Run this in the Supabase SQL Editor

-- 1. Users Table
CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    phone TEXT DEFAULT '',
    password TEXT,
    avatar TEXT DEFAULT '',
    role TEXT DEFAULT 'student' CHECK(role IN ('student', 'landlord', 'admin')),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Properties Table
CREATE TABLE IF NOT EXISTS properties (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    type TEXT NOT NULL CHECK(type IN ('single', 'shared', 'hostel', 'apartment')),
    description TEXT NOT NULL,
    short_description TEXT NOT NULL,
    location_json JSONB NOT NULL,
    images_json JSONB NOT NULL,
    main_image TEXT NOT NULL,
    price_json JSONB NOT NULL,
    amenities_json JSONB NOT NULL,
    rooms_json JSONB NOT NULL,
    owner_json JSONB NOT NULL,
    reviews_json JSONB NOT NULL DEFAULT '[]',
    rating_json JSONB NOT NULL DEFAULT '{"overall": 0, "totalReviews": 0}',
    availability_json JSONB NOT NULL DEFAULT '{}',
    house_rules_json JSONB NOT NULL DEFAULT '[]',
    features_json JSONB NOT NULL DEFAULT '[]',
    verified BOOLEAN DEFAULT FALSE,
    featured BOOLEAN DEFAULT FALSE,
    views INTEGER DEFAULT 0,
    saved INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Bookings Table
CREATE TABLE IF NOT EXISTS bookings (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    property_id TEXT REFERENCES properties(id) ON DELETE CASCADE,
    room_id TEXT NOT NULL,
    move_in_date TEXT NOT NULL,
    duration INTEGER NOT NULL,
    special_requests TEXT DEFAULT '',
    status TEXT DEFAULT 'pending' CHECK(status IN ('pending', 'confirmed', 'cancelled', 'completed')),
    total_amount NUMERIC DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. Contacts Table
CREATE TABLE IF NOT EXISTS contacts (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT DEFAULT '',
    message TEXT NOT NULL,
    room_type_interest TEXT DEFAULT '',
    preferred_date TEXT DEFAULT '',
    status TEXT DEFAULT 'new' CHECK(status IN ('new', 'read', 'replied')),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Apply updated_at triggers
DROP TRIGGER IF EXISTS update_users_updated_at ON users;
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();

DROP TRIGGER IF EXISTS update_bookings_updated_at ON bookings;
CREATE TRIGGER update_bookings_updated_at BEFORE UPDATE ON bookings FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();

-- 5. Property Claims Table
CREATE TABLE IF NOT EXISTS property_claims (
    id SERIAL PRIMARY KEY,
    property_id TEXT REFERENCES properties(id) ON DELETE CASCADE,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    status TEXT DEFAULT 'pending' CHECK(status IN ('pending', 'approved', 'rejected')),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Apply updated_at trigger for claims
DROP TRIGGER IF EXISTS update_property_claims_updated_at ON property_claims;
CREATE TRIGGER update_property_claims_updated_at BEFORE UPDATE ON property_claims FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();
