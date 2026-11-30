const pool = require('../config/database');
const { logAdminActivity } = require('../middleware/auth');

// Get all pages (for admin or navigation)
async function getAllPages(req, res) {
  try {
    const [rows] = await pool.query(`SELECT id, slug, title_hi, title_en, subtitle_hi, subtitle_en, is_published, updated_at FROM pages ORDER BY id ASC`);
    return res.json({ success: true, data: rows });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'पृष्ठ लोड करने में त्रुटि।' });
  }
}

// Get single page by slug
async function getPageBySlug(req, res) {
  try {
    const { slug } = req.params;
    const [rows] = await pool.query(`SELECT * FROM pages WHERE slug = ? LIMIT 1`, [slug]);
    if (rows.length === 0) {
      return res.status(404).json({ success: false, message: 'पृष्ठ नहीं मिला।' });
    }
    return res.json({ success: true, data: rows[0] });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'त्रुटि।' });
  }
}

// Update page
async function updatePage(req, res) {
  try {
    const { slug } = req.params;
    const {
      title_hi,
      title_en,
      subtitle_hi,
      subtitle_en,
      content_hi,
      content_en,
      meta_title,
      meta_description,
      is_published
    } = req.body;

    let updateFields = `
      title_hi = ?, title_en = ?, subtitle_hi = ?, subtitle_en = ?,
      content_hi = ?, content_en = ?, meta_title = ?, meta_description = ?, is_published = ?
    `;

    const params = [
      title_hi,
      title_en,
      subtitle_hi || '',
      subtitle_en || '',
      content_hi,
      content_en,
      meta_title || '',
      meta_description || '',
      is_published === '0' || is_published === false ? 0 : 1
    ];

    if (req.file) {
      updateFields += `, featured_image = ?`;
      params.push(`/uploads/images/${req.file.filename}`);
    }

    params.push(slug);

    await pool.query(`UPDATE pages SET ${updateFields} WHERE slug = ?`, params);
    await logAdminActivity(req, 'UPDATE_PAGE', 'pages', slug, `पृष्ठ अद्यतन किया गया: ${slug}`);

    return res.json({ success: true, message: 'पृष्ठ सामग्री सफलतापूर्वक अपडेट कर दी गई।' });
  } catch (error) {
    console.error('updatePage error:', error);
    return res.status(500).json({ success: false, message: 'पृष्ठ सामग्री अपडेट करने में त्रुटि।' });
  }
}

module.exports = {
  getAllPages,
  getPageBySlug,
  updatePage
};
