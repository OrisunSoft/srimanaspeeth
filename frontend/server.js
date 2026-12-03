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
const PORT = parseInt(process.env.PORT || '3000', 10);
const dev = process.env.NODE_ENV === 'development';

const app = next({
  dev,
  dir: __dirname
});
const handle = app.getRequestHandler();

let expressApp = null;
const readyPromise = app.prepare().then(() => {
  expressApp = require('./api-core/server');
  expressApp.use('/audio', express.static(path.join(__dirname, 'public/audio')));
  expressApp.use('/documents', express.static(path.join(__dirname, 'public/documents')));
  expressApp.all('*', (req, res) => handle(req, res));
}).catch((err) => {
  console.error('Frontend Server Initialization Error:', err);
  process.exit(1);
});

// Bind port synchronously for Hostinger Phusion Passenger compatibility
const server = http.createServer(async (req, res) => {
  await readyPromise;
  return expressApp(req, res);
});

server.listen(PORT, () => {
  console.log(`🌸 Shri Manas Peeth Frontend Server ready on port ${PORT}`);
});
