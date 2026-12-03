// Shri Manas Peeth - Frontend Root Entry Server for Hostinger (Entry file: server.js)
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

app.prepare().then(() => {
  const expressApp = require('./api-core/server');

  expressApp.use('/audio', express.static(path.join(__dirname, 'public/audio')));
  expressApp.use('/documents', express.static(path.join(__dirname, 'public/documents')));

  expressApp.all('*', (req, res) => {
    return handle(req, res);
  });

  expressApp.listen(PORT, '0.0.0.0', (err) => {
    if (err) throw err;
    console.log(`🌸 Shri Manas Peeth Frontend Server ready on port ${PORT}`);
  });
}).catch((err) => {
  console.error('Frontend Server Initialization Error:', err);
  process.exit(1);
});
