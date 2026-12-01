const pool = require('../config/database');
const { logAdminActivity } = require('../middleware/auth');

// Get banners
async function getBanners(req, res) {
  try {
    const isAdmin = req.session && req.session.admin;
    let query = `SELECT * FROM hero_banners`;
    if (!isAdmin) {
      query += ` WHERE is_active = 1`;
    }
    query += ` ORDER BY display_order ASC, id ASC`;

    const [banners] = await pool.query(query);
    return res.json({ success: true, data: banners });
  } catch (error) {
    console.error('getBanners error:', error);
    return res.status(500).json({ success: false, message: 'बैनर लोड करने में त्रुटि।' });
  }
}

// Create banner
async function createBanner(req, res) {
  try {
    const { title_hi, title_en, subtitle_hi, subtitle_en, button_text_hi, button_text_en, button_link, display_order, is_active } = req.body;

    if (!title_hi) {
      return res.status(400).json({ success: false, message: 'बैनर का मुख्य शीर्षक अनिवार्य है।' });
    }

    let imageUrl = '/images/hero-maharaj-banner.jpg';
    if (req.file) {
      imageUrl = `/uploads/images/${req.file.filename}`;
    }

    const [result] = await pool.query(
      `INSERT INTO hero_banners (title_hi, title_en, subtitle_hi, subtitle_en, button_text_hi, button_text_en, button_link, image_url, display_order, is_active)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        title_hi,
        title_en || title_hi,
        subtitle_hi || '',
        subtitle_en || '',
        button_text_hi || 'विस्तार से जानें',
        button_text_en || 'Learn More',
        button_link || '/bhagwat-katha',
        imageUrl,
        parseInt(display_order || '0', 10),
        is_active === '0' || is_active === false ? 0 : 1
      ]
    );

    await logAdminActivity(req, 'CREATE_BANNER', 'hero_banners', result.insertId, `नया बैनर: ${title_hi}`);

    return res.status(201).json({ success: true, message: 'बैनर सफलतापूर्वक जोड़ा गया।', id: result.insertId });
  } catch (error) {
    console.error('createBanner error:', error);
    return res.status(500).json({ success: false, message: 'बैनर सहेजने में त्रुटि।' });
  }
}

// Update banner
async function updateBanner(req, res) {
  try {
    const { id } = req.params;
    const { title_hi, title_en, subtitle_hi, subtitle_en, button_text_hi, button_text_en, button_link, display_order, is_active } = req.body;

    let updateFields = `
      title_hi = ?, title_en = ?, subtitle_hi = ?, subtitle_en = ?,
      button_text_hi = ?, button_text_en = ?, button_link = ?, display_order = ?, is_active = ?
    `;

    const params = [
      title_hi,
      title_en || title_hi,
      subtitle_hi || '',
      subtitle_en || '',
      button_text_hi || 'विस्तार से जानें',
      button_text_en || 'Learn More',
      button_link || '/bhagwat-katha',
      parseInt(display_order || '0', 10),
      is_active === '0' || is_active === false ? 0 : 1
    ];

    if (req.file) {
      updateFields += `, image_url = ?`;
      params.push(`/uploads/images/${req.file.filename}`);
    }

    params.push(id);

    await pool.query(`UPDATE hero_banners SET ${updateFields} WHERE id = ?`, params);
    await logAdminActivity(req, 'UPDATE_BANNER', 'hero_banners', id, `बैनर अपडेट किया (ID: ${id})`);

    return res.json({ success: true, message: 'बैनर सफलतापूर्वक अपडेट कर दिया गया।' });
  } catch (error) {
    console.error('updateBanner error:', error);
    return res.status(500).json({ success: false, message: 'बैनर अपडेट करने में त्रुटि।' });
  }
}

// Delete banner
async function deleteBanner(req, res) {
  try {
    const { id } = req.params;
    await pool.query(`DELETE FROM hero_banners WHERE id = ?`, [id]);
    await logAdminActivity(req, 'DELETE_BANNER', 'hero_banners', id, `बैनर हटाया गया (ID: ${id})`);
    return res.json({ success: true, message: 'बैनर हटा दिया गया।' });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'त्रुटि।' });
  }
}

module.exports = {
  getBanners,
  createBanner,
  updateBanner,
  deleteBanner
};
