const bcrypt = require('bcryptjs');
const pool = require('../config/database');
const { logAdminActivity } = require('../middleware/auth');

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

    // Set session
    req.session.admin = {
      id: admin.id,
      username: admin.username,
      email: admin.email,
      full_name: admin.full_name,
      role: admin.role
    };

    // Update last login
    await pool.query(`UPDATE admins SET last_login = NOW() WHERE id = ?`, [admin.id]);

    await logAdminActivity(req, 'LOGIN', 'admins', admin.id, `सफलतापूर्वक लॉगिन किया: ${admin.username}`);

    return res.json({
      success: true,
      message: 'लॉगिन सफल रहा। श्री मानस पीठ एडमिन में आपका स्वागत है।',
      admin: req.session.admin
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
    if (req.session && req.session.admin) {
      await logAdminActivity(req, 'LOGOUT', 'admins', req.session.admin.id, 'एडमिन सत्र समाप्त हुआ');
      req.session.destroy((err) => {
        if (err) {
          return res.status(500).json({ success: false, message: 'लॉगआउट विफल रहा।' });
        }
        res.clearCookie('connect.sid');
        return res.json({ success: true, message: 'सफलतापूर्वक लॉगआउट किया गया।' });
      });
    } else {
      return res.json({ success: true, message: 'पहले से लॉगआउट है।' });
    }
  } catch (error) {
    console.error('Logout error:', error);
    return res.status(500).json({ success: false, message: 'लॉगआउट त्रुटि' });
  }
}

// Current Session Info
async function me(req, res) {
  if (req.session && req.session.admin) {
    return res.json({
      success: true,
      authenticated: true,
      admin: req.session.admin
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
    const adminId = req.session.admin.id;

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
