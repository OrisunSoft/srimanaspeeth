const mysql = require('mysql2/promise');
const path = require('path');
const fs = require('fs');
const dotenv = require('dotenv');
const { runAutoMigrations } = require('./autoMigrate');

for (const envPath of [
  path.resolve(process.cwd(), '.env'),
  path.resolve(process.cwd(), '../.env'),
  path.resolve(__dirname, '../../../.env'),
  path.resolve(__dirname, '../../.env')
]) {
  if (fs.existsSync(envPath)) {
    dotenv.config({ path: envPath });
  }
}

const dbHost = process.env.DB_HOST || '127.0.0.1';
const isLocalDb = ['127.0.0.1', 'localhost', '::1'].includes(dbHost);

const pool = mysql.createPool({
  host: dbHost,
  port: parseInt(process.env.DB_PORT || '3306', 10),
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD ?? 'root1234',
  database: process.env.DB_NAME || 'shri_manas_peeth',
  allowPublicKeyRetrieval: isLocalDb || process.env.DB_ALLOW_PUBLIC_KEY_RETRIEVAL === 'true',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  enableKeepAlive: true,
  keepAliveInitialDelay: 10000,
  charset: 'utf8mb4',
  timezone: '+05:30' // Indian Standard Time
});

// Test connection and apply idempotent runtime migrations (skip during Next.js static build phase)
if (process.env.NEXT_PHASE !== 'phase-production-build') {
  (async () => {
    try {
      const connection = await pool.getConnection();
      console.log('✅ Connected to MySQL database:', process.env.DB_NAME || 'shri_manas_peeth');
      connection.release();
      await runAutoMigrations(pool);
    } catch (error) {
      console.error('❌ MySQL Connection Error:', error.message);
    }
  })();
}

module.exports = pool;
