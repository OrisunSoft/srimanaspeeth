// Shri Manas Peeth - Frontend Root Entry Server for Hostinger (Entry file: server.js)
const http = require('http');
const path = require('path');
const fs = require('fs');
const dotenv = require('dotenv');

for (const envPath of [
  path.resolve(__dirname, '.env'),
  path.resolve(__dirname, '../.env')
]) {
  if (fs.existsSync(envPath)) {
    dotenv.config({ path: envPath });
  }
}

const express = require('express');
const next = require('next');
const PORT = process.env.PORT || 3000;
const dev = process.env.NODE_ENV === 'development';

const app = next({
  dev,
  dir: __dirname
});
const handle = app.getRequestHandler();

let expressApp = null;
let initError = null;
const readyPromise = app.prepare().then(() => {
  const mountedApp = require('./api-core/server');
  mountedApp.use('/audio', express.static(path.join(__dirname, 'public/audio')));
  mountedApp.use('/documents', express.static(path.join(__dirname, 'public/documents')));
  mountedApp.all('*', (req, res) => handle(req, res));
  expressApp = mountedApp;
}).catch((err) => {
  initError = err;
  console.error('Frontend Server Initialization Error:', err);
});

// Bind port synchronously for Hostinger Phusion Passenger compatibility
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
    console.error('Frontend Server Listen Error:', err);
    process.exit(1);
  }
  console.log(`🌸 Shri Manas Peeth Frontend Server ready on port ${PORT}`);
});
