const pool = require('../config/database');
const { logAdminActivity } = require('../middleware/auth');

// Get notifications
async function getNotifications(req, res) {
  try {
    const { marquee, important, limit } = req.query;
    const isAdmin = req.session && req.session.admin;

    let query = `SELECT * FROM notifications WHERE 1=1`;
    const params = [];

    if (!isAdmin) {
      query += ` AND is_published = 1 AND (expiry_date IS NULL OR expiry_date >= CURDATE())`;
    }

    if (marquee === '1' || marquee === 'true') {
      query += ` AND is_important = 1`;
    } else if (important === '1') {
      query += ` AND is_important = 1`;
    }

    query += ` ORDER BY priority ASC, created_at DESC`;

    if (limit) {
      query += ` LIMIT ?`;
      params.push(parseInt(limit, 10));
    }

    const [rows] = await pool.query(query, params);
    return res.json({ success: true, count: rows.length, data: rows });
  } catch (error) {
    console.error('getNotifications error:', error);
    return res.status(500).json({ success: false, message: 'सूचनाएं लोड करने में त्रुटि।' });
  }
}

// Create notification
async function createNotification(req, res) {
  try {
    const {
      title_hi,
      title_en,
      description_hi,
      description_en,
      external_link,
      is_important,
      priority,
      expiry_date,
      is_published
    } = req.body;

    if (!title_hi) {
      return res.status(400).json({ success: false, message: 'सूचना का शीर्षक अनिवार्य है।' });
    }

    let attachmentPdf = null;
    if (req.file) {
      attachmentPdf = `/uploads/documents/${req.file.filename}`;
    }

    const [result] = await pool.query(
      `INSERT INTO notifications (
        title_hi, title_en, description_hi, description_en, external_link,
        attachment_pdf, is_important, priority, expiry_date, is_published
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        title_hi,
        title_en || title_hi,
        description_hi || '',
        description_en || '',
        external_link || null,
        attachmentPdf,
        is_important === '1' || is_important === true ? 1 : 0,
        parseInt(priority || '1', 10),
        expiry_date || null,
        is_published === '0' || is_published === false ? 0 : 1
      ]
    );

    await logAdminActivity(req, 'CREATE_NOTIFICATION', 'notifications', result.insertId, `नई सूचना प्रकाशित की: ${title_hi}`);

    return res.status(201).json({
      success: true,
      message: 'सूचना सफलतापूर्वक प्रकाशित कर दी गई।',
      id: result.insertId
    });
  } catch (error) {
    console.error('createNotification error:', error);
    return res.status(500).json({ success: false, message: 'सूचना सहेजने में त्रुटि।' });
  }
}

// Update notification
async function updateNotification(req, res) {
  try {
    const { id } = req.params;
    const {
      title_hi,
      title_en,
      description_hi,
      description_en,
      external_link,
      is_important,
      priority,
      expiry_date,
      is_published
    } = req.body;

    let updateFields = `
      title_hi = ?, title_en = ?, description_hi = ?, description_en = ?,
      external_link = ?, is_important = ?, priority = ?, expiry_date = ?, is_published = ?
    `;

    const params = [
      title_hi,
      title_en || title_hi,
      description_hi || '',
      description_en || '',
      external_link || null,
      is_important === '1' || is_important === true ? 1 : 0,
      parseInt(priority || '1', 10),
      expiry_date || null,
      is_published === '0' || is_published === false ? 0 : 1
    ];

    if (req.file) {
      updateFields += `, attachment_pdf = ?`;
      params.push(`/uploads/documents/${req.file.filename}`);
    }

    params.push(id);

    await pool.query(`UPDATE notifications SET ${updateFields} WHERE id = ?`, params);
    await logAdminActivity(req, 'UPDATE_NOTIFICATION', 'notifications', id, `सूचना अपडेट की: ${title_hi}`);

    return res.json({ success: true, message: 'सूचना सफलतापूर्वक अपडेट कर दी गई।' });
  } catch (error) {
    console.error('updateNotification error:', error);
    return res.status(500).json({ success: false, message: 'सूचना अपडेट करने में त्रुटि।' });
  }
}

// Delete notification
async function deleteNotification(req, res) {
  try {
    const { id } = req.params;
    const [rows] = await pool.query(`SELECT title_hi FROM notifications WHERE id = ?`, [id]);
    const title = rows.length ? rows[0].title_hi : id;

    await pool.query(`DELETE FROM notifications WHERE id = ?`, [id]);
    await logAdminActivity(req, 'DELETE_NOTIFICATION', 'notifications', id, `सूचना हटाई गई: ${title}`);

    return res.json({ success: true, message: 'सूचना हटा दी गई।' });
  } catch (error) {
    console.error('deleteNotification error:', error);
    return res.status(500).json({ success: false, message: 'सूचना हटाने में त्रुटि।' });
  }
}

module.exports = {
  getNotifications,
  createNotification,
  updateNotification,
  deleteNotification
};
