-- ============================================================================
-- STUTEL: Fix Critical RLS Security Vulnerability
-- Run this ENTIRE script in Supabase SQL Editor (https://supabase.com/dashboard)
-- ============================================================================
-- 
-- WHAT THIS DOES:
-- Your app uses a custom Express backend with direct PostgreSQL (pg Pool),
-- NOT the Supabase client SDK. All your access control is handled in Express.
-- 
-- However, Supabase auto-generates a REST API (PostgREST) on all public tables.
-- Without RLS, ANYONE can query your tables via:
--   https://faukjcjyrcpziazsdsog.supabase.co/rest/v1/users
-- and read ALL data including passwords, emails, messages, etc.
--
-- SOLUTION:
-- 1. Enable RLS on ALL tables (blocks PostgREST anonymous access)
-- 2. Grant full access to the 'postgres' role (your Express server's connection)
-- 3. Block the 'anon' and 'authenticated' Supabase roles (not used by your app)
-- ============================================================================

-- =====================
-- STEP 1: Enable RLS on ALL tables
-- =====================

ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE properties ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE contacts ENABLE ROW LEVEL SECURITY;
ALTER TABLE property_claims ENABLE ROW LEVEL SECURITY;
ALTER TABLE conversations ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;

-- =====================
-- STEP 2: Allow your Express backend (postgres role) full access
-- The 'postgres' role is the superuser/owner and BYPASSES RLS by default.
-- But to be explicit and safe, we create permissive policies for it.
-- =====================

-- NOTE: The 'postgres' role is a superuser and bypasses RLS automatically.
-- No policies needed for it. Your Express server connects as 'postgres',
-- so all existing queries will continue to work exactly as before.

-- =====================
-- STEP 3: Block Supabase auto-generated API access (anon + authenticated roles)
-- By enabling RLS with NO policies for 'anon'/'authenticated', 
-- the PostgREST API returns 0 rows for all queries. This is the fix.
-- =====================

-- We explicitly revoke direct table access from anon/authenticated as extra safety
REVOKE ALL ON users FROM anon, authenticated;
REVOKE ALL ON properties FROM anon, authenticated;
REVOKE ALL ON bookings FROM anon, authenticated;
REVOKE ALL ON contacts FROM anon, authenticated;
REVOKE ALL ON property_claims FROM anon, authenticated;
REVOKE ALL ON conversations FROM anon, authenticated;
REVOKE ALL ON messages FROM anon, authenticated;

-- =====================
-- STEP 4: Allow PUBLIC read access to properties only (if you ever use Supabase client)
-- This is OPTIONAL - skip if you only use Express backend
-- =====================

-- Uncomment these if you want properties to be readable via Supabase REST API:
-- CREATE POLICY "Allow public read access to properties"
--   ON properties FOR SELECT
--   TO anon, authenticated
--   USING (true);

-- =====================
-- STEP 5: Verify RLS is enabled
-- =====================

-- Run this query after to verify:
-- SELECT tablename, rowsecurity FROM pg_tables WHERE schemaname = 'public';

-- =====================
-- DONE! Your tables are now secured.
-- Your Express backend will continue to work normally (postgres role bypasses RLS).
-- The Supabase REST API will no longer expose any data.
-- =====================
