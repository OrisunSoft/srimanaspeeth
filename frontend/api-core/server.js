const express = require('express');
const cors = require('cors');
const session = require('express-session');
const path = require('path');
const fs = require('fs');
const dotenv = require('dotenv');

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

const apiRoutes = require('./routes');
const pool = require('./config/database');

const app = express();
const PORT = process.env.PORT || 5000;

// Enable trust proxy for Hostinger / reverse proxies
app.set('trust proxy', 1);

// CORS configuration (allow credentials for session)
const allowedOrigins = [
  'http://localhost:3000',
  'http://127.0.0.1:3000',
  'http://localhost:5000',
  'http://127.0.0.1:5000'
];

app.use(cors({
  origin: function (origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(null, true); // Allow configured hosts in production
    }
  },
  credentials: true
}));

// Body parser
app.use(express.json({ limit: '20mb' }));
app.use(express.urlencoded({ extended: true, limit: '20mb' }));

// Express Session
app.use(session({
  name: 'shri_manas_session',
  secret: process.env.SESSION_SECRET || 'shri_manas_peeth_divine_key_2026',
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    secure: 'auto',
    sameSite: 'lax',
    maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
  }
}));

// Static files for uploaded images & documents
const cwdPublicUploadsDir = path.join(process.cwd(), 'public/uploads');
const rootFrontendUploadsDir = path.join(process.cwd(), 'frontend/public/uploads');
const localPublicUploadsDir = path.join(__dirname, '../public/uploads');
const legacyBackendUploadsDir = path.join(__dirname, '../../backend/uploads');

const uploadSearchDirs = [cwdPublicUploadsDir, rootFrontendUploadsDir, localPublicUploadsDir, legacyBackendUploadsDir];
for (const dir of uploadSearchDirs) {
  app.use('/uploads', express.static(dir));
  app.use('/api/serve-upload', express.static(dir));
}

// Fallback: serve uploaded files from MySQL if disk was wiped on container restart/redeploy
async function serveUploadFromDb(req, res, next) {
  try {
    const filename = path.basename(req.params.filename || '');
    if (!filename) return next();
    const [rows] = await pool.query(
      'SELECT mime_type, data FROM uploaded_files WHERE filename = ? LIMIT 1',
      [filename]
    );
    if (rows.length === 0) return next();
    const buf = Buffer.isBuffer(rows[0].data) ? rows[0].data : Buffer.from(rows[0].data);
    res.setHeader('Content-Type', rows[0].mime_type || 'application/octet-stream');
    res.setHeader('Content-Length', buf.length);
    res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
    return res.end(buf);
  } catch (_) {
    return next();
  }
}
app.get('/uploads/:folder/:filename', serveUploadFromDb);
app.get('/uploads/:filename', serveUploadFromDb);
app.get('/api/serve-upload/:folder/:filename', serveUploadFromDb);
app.get('/api/serve-upload/:filename', serveUploadFromDb);

// Also serve public images if requested
const publicImagesDir = fs.existsSync(path.join(process.cwd(), 'public/images'))
  ? path.join(process.cwd(), 'public/images')
  : path.join(process.cwd(), 'frontend/public/images');
app.use('/images', express.static(publicImagesDir));

// Mount API routes
app.use('/api', apiRoutes);

// Root health check (only when running standalone backend, not when mounted in unified server)
if (require.main === module) {
  app.get('/', (req, res) => {
    res.json({
      message: 'Shri Manas Peeth Backend API is running.',
      endpoints: '/api/health',
      timestamp: new Date().toISOString()
    });
  });
}

// Global error handler
app.use((err, req, res, next) => {
  console.error('Unhandled Server Error:', err);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'आंतरिक सर्वर त्रुटि (Internal Server Error)'
  });
});

// Start server if run directly
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`===============================================`);
    console.log(`🌸 श्री मानस पीठ (Shri Manas Peeth) Backend API`);
    console.log(`🚀 Server running on port ${PORT}`);
    console.log(`🌐 URL: http://localhost:${PORT}`);
    console.log(`📁 Uploads served from: ${uploadSearchDirs.join(', ')}`);
    console.log(`===============================================`);
  });
}

module.exports = app;
