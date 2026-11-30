const pool = require('../config/database');
const { logAdminActivity } = require('../middleware/auth');

// Public: Submit contact message
async function submitContact(req, res) {
  try {
    const { name, email, phone, subject, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: 'नाम, ईमेल और संदेश अनिवार्य हैं।'
      });
    }

    const [result] = await pool.query(
      `INSERT INTO contact_messages (name, email, phone, subject, message) VALUES (?, ?, ?, ?, ?)`,
      [name, email, phone || '', subject || 'वेबसाइट से संदेश', message]
    );

    return res.status(201).json({
      success: true,
      message: 'आपका संदेश सफलतापूर्वक प्राप्त हुआ। श्री मानस पीठ परिवार आपसे शीघ्र संपर्क करेगा।'
    });
  } catch (error) {
    console.error('submitContact error:', error);
    return res.status(500).json({ success: false, message: 'संदेश भेजने में त्रुटि।' });
  }
}

// Admin: Get all messages
async function getMessages(req, res) {
  try {
    const [rows] = await pool.query(`SELECT * FROM contact_messages ORDER BY is_read ASC, id DESC`);
    return res.json({ success: true, count: rows.length, data: rows });
  } catch (error) {
    console.error('getMessages error:', error);
    return res.status(500).json({ success: false, message: 'संदेश लोड करने में त्रुटि।' });
  }
}

// Admin: Mark message as read
async function markRead(req, res) {
  try {
    const { id } = req.params;
    const { is_read, reply_notes } = req.body;

    await pool.query(
      `UPDATE contact_messages SET is_read = ?, reply_notes = COALESCE(?, reply_notes) WHERE id = ?`,
      [is_read ? 1 : 0, reply_notes || null, id]
    );

    return res.json({ success: true, message: 'संदेश स्थिति अद्यतन की गई।' });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'त्रुटि।' });
  }
}

// Admin: Delete message
async function deleteMessage(req, res) {
  try {
    const { id } = req.params;
    await pool.query(`DELETE FROM contact_messages WHERE id = ?`, [id]);
    await logAdminActivity(req, 'DELETE_MESSAGE', 'contact_messages', id, `संदेश हटाया गया (ID: ${id})`);
    return res.json({ success: true, message: 'संदेश हटा दिया गया।' });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'त्रुटि।' });
  }
}

module.exports = {
  submitContact,
  getMessages,
  markRead,
  deleteMessage
};
