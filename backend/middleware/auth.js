const crypto = require('crypto');
const pool = require('../config/database');

const TOKEN_COOKIE_NAME = 'shri_manas_token';
const TOKEN_TTL_MS = 7 * 24 * 60 * 60 * 1000;

function getTokenSecret() {
  return process.env.SESSION_SECRET || 'shri_manas_peeth_divine_key_2026';
}

function signAdminToken(admin) {
  const payload = {
    id: admin.id,
    username: admin.username,
    email: admin.email,
    full_name: admin.full_name,
    role: admin.role,
    exp: Date.now() + TOKEN_TTL_MS
  };
  const encoded = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const sig = crypto.createHmac('sha256', getTokenSecret()).update(encoded).digest('base64url');
  return `${encoded}.${sig}`;
}

function parseCookies(cookieHeader) {
  const cookies = {};
  if (!cookieHeader) return cookies;
  for (const part of cookieHeader.split(';')) {
    const idx = part.indexOf('=');
    if (idx > 0) {
      const key = part.slice(0, idx).trim();
      const val = part.slice(idx + 1).trim();
      try {
        cookies[key] = decodeURIComponent(val);
      } catch (_) {
        cookies[key] = val;
      }
    }
  }
  return cookies;
}

function verifyAdminTokenFromReq(req) {
  try {
    const cookies = parseCookies(req.headers?.cookie);
    const token = cookies[TOKEN_COOKIE_NAME];
    if (!token || !token.includes('.')) return null;

    const [encoded, sig] = token.split('.');
    if (!encoded || !sig) return null;

    const expectedSig = crypto.createHmac('sha256', getTokenSecret()).update(encoded).digest('base64url');
    const sigBuf = Buffer.from(sig);
    const expBuf = Buffer.from(expectedSig);
    if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
      return null;
    }

    const payload = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8'));
    if (!payload || !payload.id || !payload.exp || Date.now() > payload.exp) {
      return null;
    }
    return {
      id: payload.id,
      username: payload.username,
      email: payload.email,
      full_name: payload.full_name,
      role: payload.role
    };
  } catch (_) {
    return null;
  }
}

function getAuthenticatedAdmin(req) {
  if (req.session && req.session.admin && req.session.admin.id) {
    return req.session.admin;
  }
  const tokenAdmin = verifyAdminTokenFromReq(req);
  if (tokenAdmin && req.session) {
    req.session.admin = tokenAdmin;
  }
  return tokenAdmin;
}

// Middleware to check if user is logged in as admin
function requireAdmin(req, res, next) {
  const admin = getAuthenticatedAdmin(req);
  if (admin && admin.id) {
    req.admin = admin;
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
    const admin = req.admin || getAuthenticatedAdmin(req);
    const adminId = admin ? admin.id : null;
    const adminUsername = admin ? admin.username : 'System';
    const ipAddress = req.ip || req.headers['x-forwarded-for'] || req.socket?.remoteAddress || '';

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
  TOKEN_COOKIE_NAME,
  TOKEN_TTL_MS,
  signAdminToken,
  getAuthenticatedAdmin,
  requireAdmin,
  logAdminActivity
};
