// Shri Manas Peeth - Unified Node.js Server for Localhost & Hostinger Deployment
// Integrates Express.js Backend APIs and Next.js Frontend into a single deployable process

const http = require('http');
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

const PORT = process.env.PORT || 3000;
const dev = process.env.NODE_ENV === 'development';

// Initialize Next.js app targeting frontend directory
const app = next({
  dev,
  dir: path.join(__dirname, 'frontend')
});
const handle = app.getRequestHandler();

let expressApp = null;
let initError = null;

const readyPromise = app.prepare().then(() => {
  // Import the Express app with all API routes, database pool, multer, and sessions
  const mountedApp = require('./frontend/api-core/server');

  // Serve static audio and documents with full HTTP Range request support
  mountedApp.use('/audio', express.static(path.join(__dirname, 'frontend/public/audio')));
  mountedApp.use('/documents', express.static(path.join(__dirname, 'frontend/public/documents')));

  // Next.js catch-all route for all web pages
  mountedApp.all('*', (req, res) => {
    return handle(req, res);
  });

  expressApp = mountedApp;
}).catch(err => {
  initError = err;
  console.error('Unified Server Initialization Error:', err);
});

// Bind HTTP server synchronously at startup for Hostinger Phusion Passenger compatibility
const server = http.createServer(async (req, res) => {
  try {
    await readyPromise;
    if (initError || !expressApp) {
      res.statusCode = 500;
      res.setHeader('Content-Type', 'text/plain; charset=utf-8');
      return res.end('Server initialization failed.');
    }
    return expressApp(req, res);
  } catch (err) {
    console.error('Request handling error:', err);
    if (!res.headersSent) {
      res.statusCode = 500;
      res.setHeader('Content-Type', 'text/plain; charset=utf-8');
      res.end('Internal Server Error');
    }
  }
});

server.listen(PORT, (err) => {
  if (err) {
    console.error('Unified Server Listen Error:', err);
    process.exit(1);
  }
  console.log(`====================================================`);
  console.log(`🌸 श्री मानस पीठ (Shri Manas Peeth) Unified Server`);
  console.log(`🚀 Ready on port ${PORT}`);
  console.log(`====================================================`);
});
