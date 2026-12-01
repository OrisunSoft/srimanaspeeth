// Shri Manas Peeth - Unified Node.js Server for Localhost & Hostinger Deployment
// Integrates Express.js Backend APIs and Next.js Frontend into a single deployable process

const path = require('path');

// Ensure frontend and backend node_modules are resolvable
const extraPaths = [
  path.join(__dirname, 'frontend/node_modules'),
  path.join(__dirname, 'backend/node_modules')
];
process.env.NODE_PATH = extraPaths.join(path.delimiter) + (process.env.NODE_PATH ? path.delimiter + process.env.NODE_PATH : '');
require('module').Module._initPaths();

require('dotenv').config({ path: path.resolve(__dirname, '.env') });
const express = require('express');
const next = require('next');

const PORT = parseInt(process.env.PORT || '3000', 10);
const dev = process.env.NODE_ENV === 'development';

// Initialize Next.js app targeting frontend directory
const app = next({
  dev,
  dir: path.join(__dirname, 'frontend')
});
const handle = app.getRequestHandler();

app.prepare().then(() => {
  // Import the Express app with all API routes, database pool, multer, and sessions
  const expressApp = require('./frontend/api-core/server');

  // Serve static audio and documents with full HTTP Range request support
  expressApp.use('/audio', express.static(path.join(__dirname, 'frontend/public/audio')));
  expressApp.use('/documents', express.static(path.join(__dirname, 'frontend/public/documents')));

  // Next.js catch-all route for all web pages
  expressApp.all('*', (req, res) => {
    return handle(req, res);
  });

  expressApp.listen(PORT, '0.0.0.0', (err) => {
    if (err) throw err;
    console.log(`====================================================`);
    console.log(`🌸 श्री मानस पीठ (Shri Manas Peeth) Unified Server`);
    console.log(`🚀 Ready on http://localhost:${PORT}`);
    console.log(`🌐 Public Website: http://localhost:${PORT}`);
    console.log(`⚙️  Admin Panel:    http://localhost:${PORT}/admin/login`);
    console.log(`📁 API Health:     http://localhost:${PORT}/api/health`);
    console.log(`====================================================`);
  });
}).catch(err => {
  console.error('Unified Server Initialization Error:', err);
  process.exit(1);
});
