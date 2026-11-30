const pool = require('../config/database');

// Middleware to check if user is logged in as admin
function requireAdmin(req, res, next) {
  if (req.session && req.session.admin && req.session.admin.id) {
    return next();
  }
  return res.status(401).json({
    success: false,
    message: 'अनधिकृत प्रवेश (Unauthorized). कृपया पहले लॉगिन करें।'
  });
}

// Helper to record admin activity in database
async function logAdminActivity(req, action, entityType, entityId, details) {
  try {
    const adminId = req.session && req.session.admin ? req.session.admin.id : null;
    const adminUsername = req.session && req.session.admin ? req.session.admin.username : 'System';
    const ipAddress = req.ip || req.headers['x-forwarded-for'] || req.socket.remoteAddress || '';

    await pool.query(
      `INSERT INTO admin_activity_logs (admin_id, admin_username, action, entity_type, entity_id, details, ip_address) 
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [adminId, adminUsername, action, entityType, String(entityId || ''), String(details || ''), ipAddress]
    );
  } catch (error) {
    console.error('Error logging admin activity:', error.message);
  }
}

module.exports = {
  requireAdmin,
  logAdminActivity
};
