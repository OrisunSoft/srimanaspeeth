const bcrypt = require('bcryptjs');
const pool = require('../config/database');
const {
  TOKEN_COOKIE_NAME,
  TOKEN_TTL_MS,
  signAdminToken,
  getAuthenticatedAdmin,
  logAdminActivity
} = require('../middleware/auth');

function isHttpsRequest(req) {
  return Boolean(req.secure || req.headers?.['x-forwarded-proto'] === 'https');
}

// Admin Login
async function login(req, res) {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({
        success: false,
        message: 'उपयोगकर्ता नाम और पासवर्ड अनिवार्य हैं।'
      });
    }

    const [rows] = await pool.query(
      `SELECT * FROM admins WHERE (username = ? OR email = ?) AND is_active = 1 LIMIT 1`,
      [username.trim(), username.trim()]
    );

    if (rows.length === 0) {
      return res.status(401).json({
        success: false,
        message: 'गलत उपयोगकर्ता नाम या पासवर्ड।'
      });
    }

    const admin = rows[0];
    const isMatch = await bcrypt.compare(password, admin.password_hash);

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'गलत उपयोगकर्ता नाम या पासवर्ड।'
      });
    }

    const adminData = {
      id: admin.id,
      username: admin.username,
      email: admin.email,
      full_name: admin.full_name,
      role: admin.role
    };

    // Set both in-memory session and signed HMAC persistent cookie
    req.admin = adminData;
    if (req.session) {
      req.session.admin = adminData;
    }

    const token = signAdminToken(adminData);
    res.cookie(TOKEN_COOKIE_NAME, token, {
      httpOnly: true,
      secure: isHttpsRequest(req),
      sameSite: 'lax',
      path: '/',
      maxAge: TOKEN_TTL_MS
    });

    // Update last login
    await pool.query(`UPDATE admins SET last_login = NOW() WHERE id = ?`, [admin.id]);

    await logAdminActivity(req, 'LOGIN', 'admins', admin.id, `सफलतापूर्वक लॉगिन किया: ${admin.username}`);

    return res.json({
      success: true,
      message: 'लॉगिन सफल रहा। श्री मानस पीठ एडमिन में आपका स्वागत है।',
      admin: adminData
    });
  } catch (error) {
    console.error('Login error:', error);
    return res.status(500).json({
      success: false,
      message: 'सर्वर त्रुटि। कृपया पुनः प्रयास करें।'
    });
  }
}

// Admin Logout
async function logout(req, res) {
  try {
    const admin = getAuthenticatedAdmin(req);
    const cookieOpts = {
      httpOnly: true,
      secure: isHttpsRequest(req),
      sameSite: 'lax',
      path: '/'
    };
    res.clearCookie(TOKEN_COOKIE_NAME, cookieOpts);
    res.clearCookie('shri_manas_session', cookieOpts);

    if (admin) {
      await logAdminActivity(req, 'LOGOUT', 'admins', admin.id, 'एडमिन सत्र समाप्त हुआ');
    }
    if (req.session) {
      return req.session.destroy(() => {
        return res.json({ success: true, message: 'सफलतापूर्वक लॉगआउट किया गया।' });
      });
    }
    return res.json({ success: true, message: 'सफलतापूर्वक लॉगआउट किया गया।' });
  } catch (error) {
    console.error('Logout error:', error);
    return res.status(500).json({ success: false, message: 'लॉगआउट त्रुटि' });
  }
}

// Current Session Info
async function me(req, res) {
  const admin = getAuthenticatedAdmin(req);
  if (admin && admin.id) {
    return res.json({
      success: true,
      authenticated: true,
      admin
    });
  }
  return res.json({
    success: true,
    authenticated: false,
    admin: null
  });
}

// Update Admin Password
async function updatePassword(req, res) {
  try {
    const { currentPassword, newPassword } = req.body;
    const admin = req.admin || getAuthenticatedAdmin(req);
    const adminId = admin.id;

    if (!currentPassword || !newPassword || newPassword.length < 6) {
      return res.status(400).json({
        success: false,
        message: 'नया पासवर्ड कम से कम 6 अक्षरों का होना चाहिए।'
      });
    }

    const [rows] = await pool.query(`SELECT password_hash FROM admins WHERE id = ?`, [adminId]);
    if (rows.length === 0) {
      return res.status(404).json({ success: false, message: 'एडमिन नहीं मिला।' });
    }

    const isMatch = await bcrypt.compare(currentPassword, rows[0].password_hash);
    if (!isMatch) {
      return res.status(400).json({ success: false, message: 'वर्तमान पासवर्ड गलत है।' });
    }

    const newHash = await bcrypt.hash(newPassword, 10);
    await pool.query(`UPDATE admins SET password_hash = ? WHERE id = ?`, [newHash, adminId]);

    await logAdminActivity(req, 'PASSWORD_CHANGE', 'admins', adminId, 'पासवर्ड सफलतापूर्वक बदला गया');

    return res.json({
      success: true,
      message: 'पासवर्ड सफलतापूर्वक अपडेट कर दिया गया है।'
    });
  } catch (error) {
    console.error('Update password error:', error);
    return res.status(500).json({ success: false, message: 'पासवर्ड अपडेट करने में त्रुटि।' });
  }
}

module.exports = {
  login,
  logout,
  me,
  updatePassword
};
