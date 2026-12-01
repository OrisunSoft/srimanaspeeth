// Compatibility shim so standalone `cd backend && npm start` uses the unified api-core
const app = require('../frontend/api-core/server');
const PORT = process.env.PORT || 5000;

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`===============================================`);
    console.log(`🌸 श्री मानस पीठ (Shri Manas Peeth) Backend API`);
    console.log(`🚀 Server running on port ${PORT}`);
    console.log(`🌐 URL: http://localhost:${PORT}`);
    console.log(`===============================================`);
  });
}

module.exports = app;
