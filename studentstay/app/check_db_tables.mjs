import pg from 'pg';
const { Pool } = pg;

const pool = new Pool({
  connectionString: 'postgresql://postgres.faukjcjyrcpziazsdsog:Nothing%409770552161@aws-1-ap-southeast-2.pooler.supabase.com:6543/postgres'
});

async function main() {
  try {
    const res = await pool.query('SELECT tablename FROM pg_tables WHERE schemaname=\'public\'');
    console.log(res.rows.map(r => r.tablename));
  } catch(e) {
    console.error(e.message);
  }
  process.exit(0);
}
main();
