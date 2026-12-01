const express = require('express');
const cors = require('cors');
const session = require('express-session');
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });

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
const publicUploadsDir = path.join(__dirname, '../frontend/public/uploads');
const cwdPublicUploadsDir = path.join(process.cwd(), 'public/uploads');
const uploadsDir = path.join(__dirname, 'uploads');
app.use('/uploads', express.static(cwdPublicUploadsDir));
app.use('/uploads', express.static(publicUploadsDir));
app.use('/uploads', express.static(uploadsDir));
app.use('/api/serve-upload', express.static(cwdPublicUploadsDir));
app.use('/api/serve-upload', express.static(publicUploadsDir));
app.use('/api/serve-upload', express.static(uploadsDir));

// Also serve public images if requested
const publicImagesDir = path.join(__dirname, '../frontend/public/images');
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
    console.log(`📁 Uploads served from: ${uploadsDir}`);
    console.log(`===============================================`);
  });
}

module.exports = app;
