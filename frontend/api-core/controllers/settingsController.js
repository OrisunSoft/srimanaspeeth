const pool = require('../config/database');
const { logAdminActivity } = require('../middleware/auth');

// Get site settings
async function getSettings(req, res) {
  try {
    const [rows] = await pool.query(`SELECT * FROM site_settings WHERE id = 1 LIMIT 1`);
    if (rows.length === 0) {
      return res.status(404).json({ success: false, message: 'सेटिंग्स नहीं मिलीं।' });
    }
    return res.json({ success: true, data: rows[0] });
  } catch (error) {
    console.error('getSettings error:', error);
    return res.status(500).json({ success: false, message: 'सेटिंग्स लोड करने में त्रुटि।' });
  }
}

// Update site settings
async function updateSettings(req, res) {
  try {
    const {
      org_name_hi,
      org_name_en,
      tagline_hi,
      tagline_en,
      phone_1,
      phone_2,
      email_1,
      email_2,
      address_hi,
      address_en,
      header_notice_hi,
      header_notice_en,
      facebook_url,
      youtube_url,
      instagram_url,
      twitter_url,
      whatsapp_number,
      meta_title_hi,
      meta_title_en,
      meta_description_hi,
      meta_description_en
    } = req.body;

    let updateFields = `
      org_name_hi = ?, org_name_en = ?, tagline_hi = ?, tagline_en = ?,
      phone_1 = ?, phone_2 = ?, email_1 = ?, email_2 = ?,
      address_hi = ?, address_en = ?, header_notice_hi = ?, header_notice_en = ?,
      facebook_url = ?, youtube_url = ?, instagram_url = ?, twitter_url = ?, whatsapp_number = ?,
      meta_title_hi = ?, meta_title_en = ?, meta_description_hi = ?, meta_description_en = ?
    `;

    const params = [
      org_name_hi,
      org_name_en,
      tagline_hi,
      tagline_en,
      phone_1,
      phone_2,
      email_1,
      email_2,
      address_hi,
      address_en,
      header_notice_hi,
      header_notice_en,
      facebook_url,
      youtube_url,
      instagram_url,
      twitter_url,
      whatsapp_number,
      meta_title_hi,
      meta_title_en,
      meta_description_hi,
      meta_description_en
    ];

    if (req.file) {
      updateFields += `, logo_url = ?`;
      params.push(`/uploads/images/${req.file.filename}`);
    }

    await pool.query(`UPDATE site_settings SET ${updateFields} WHERE id = 1`, params);
    await logAdminActivity(req, 'UPDATE_SETTINGS', 'site_settings', 1, 'वेबसाइट सेटिंग्स अपडेट की गईं');

    return res.json({ success: true, message: 'वेबसाइट सेटिंग्स सफलतापूर्वक अपडेट कर दी गईं।' });
  } catch (error) {
    console.error('updateSettings error:', error);
    return res.status(500).json({ success: false, message: 'सेटिंग्स अपडेट करने में त्रुटि।' });
  }
}

module.exports = {
  getSettings,
  updateSettings
};
