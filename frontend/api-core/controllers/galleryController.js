const pool = require('../config/database');
const { logAdminActivity } = require('../middleware/auth');

function slugify(text) {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w\u0900-\u097F-]+/g, '') || 'category-' + Date.now();
}

// Get categories
async function getCategories(req, res) {
  try {
    const [categories] = await pool.query(
      `SELECT c.*, COUNT(g.id) AS image_count 
       FROM gallery_categories c 
       LEFT JOIN gallery_images g ON c.id = g.category_id 
       GROUP BY c.id 
       ORDER BY c.display_order ASC, c.id ASC`
    );
    return res.json({ success: true, data: categories });
  } catch (error) {
    console.error('getCategories error:', error);
    return res.status(500).json({ success: false, message: 'गैलरी श्रेणियां लोड करने में त्रुटि।' });
  }
}

// Create category
async function createCategory(req, res) {
  try {
    const { name_hi, name_en, description_hi, description_en, display_order } = req.body;
    if (!name_hi) {
      return res.status(400).json({ success: false, message: 'श्रेणी का नाम अनिवार्य है।' });
    }

    const slug = slugify(name_en || name_hi);
    const [result] = await pool.query(
      `INSERT INTO gallery_categories (name_hi, name_en, slug, description_hi, description_en, display_order)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [name_hi, name_en || name_hi, slug, description_hi || '', description_en || '', parseInt(display_order || '0', 10)]
    );

    await logAdminActivity(req, 'CREATE_GALLERY_CATEGORY', 'gallery_categories', result.insertId, `नई श्रेणी: ${name_hi}`);

    return res.status(201).json({ success: true, message: 'श्रेणी सफलतापूर्वक बनाई गई।', id: result.insertId });
  } catch (error) {
    console.error('createCategory error:', error);
    return res.status(500).json({ success: false, message: 'श्रेणी सहेजने में त्रुटि।' });
  }
}

// Delete category
async function deleteCategory(req, res) {
  try {
    const { id } = req.params;
    await pool.query(`DELETE FROM gallery_categories WHERE id = ?`, [id]);
    await logAdminActivity(req, 'DELETE_GALLERY_CATEGORY', 'gallery_categories', id, `श्रेणी हटाई गई (ID: ${id})`);
    return res.json({ success: true, message: 'श्रेणी हटा दी गई।' });
  } catch (error) {
    console.error('deleteCategory error:', error);
    return res.status(500).json({ success: false, message: 'श्रेणी हटाने में त्रुटि।' });
  }
}

// Get images
async function getImages(req, res) {
  try {
    const { category_id, featured, limit } = req.query;
    let query = `
      SELECT g.*, c.name_hi AS category_name_hi, c.name_en AS category_name_en, c.slug AS category_slug
      FROM gallery_images g
      LEFT JOIN gallery_categories c ON g.category_id = c.id
      WHERE 1=1
    `;
    const params = [];

    if (category_id && category_id !== 'all') {
      query += ` AND g.category_id = ?`;
      params.push(category_id);
    }

    if (featured === '1' || featured === 'true') {
      query += ` AND g.is_featured = 1`;
    }

    query += ` ORDER BY g.display_order ASC, g.id DESC`;

    if (limit) {
      query += ` LIMIT ?`;
      params.push(parseInt(limit, 10));
    }

    const [images] = await pool.query(query, params);
    return res.json({ success: true, count: images.length, data: images });
  } catch (error) {
    console.error('getImages error:', error);
    return res.status(500).json({ success: false, message: 'तस्वीरें लोड करने में त्रुटि।' });
  }
}

// Upload image(s)
async function uploadImages(req, res) {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ success: false, message: 'कृपया कम से कम एक फोटो चुनें।' });
    }

    const { category_id, title_hi, title_en, caption_hi, caption_en, is_featured } = req.body;
    const catId = category_id && category_id !== '' ? parseInt(category_id, 10) : null;
    const featuredFlag = is_featured === '1' || is_featured === true ? 1 : 0;

    const insertedIds = [];

    for (let i = 0; i < req.files.length; i++) {
      const file = req.files[i];
      const imageUrl = `/uploads/images/${file.filename}`;
      const defaultTitleHi = (title_hi || '').trim();
      const defaultTitleEn = (title_en || title_hi || '').trim();

      const [result] = await pool.query(
        `INSERT INTO gallery_images (
          category_id, title_hi, title_en, caption_hi, caption_en, image_url, is_featured, display_order
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          catId,
          defaultTitleHi,
          defaultTitleEn,
          caption_hi || '',
          caption_en || '',
          imageUrl,
          featuredFlag,
          i
        ]
      );
      insertedIds.push(result.insertId);
    }

    await logAdminActivity(req, 'UPLOAD_GALLERY_IMAGES', 'gallery_images', insertedIds.join(','), `${req.files.length} फोटो अपलोड की गईं`);

    return res.status(201).json({
      success: true,
      message: `${req.files.length} फोटो सफलतापूर्वक अपलोड की गईं।`,
      ids: insertedIds
    });
  } catch (error) {
    console.error('uploadImages error:', error);
    return res.status(500).json({ success: false, message: 'फोटो अपलोड करने में त्रुटि।' });
  }
}

// Update image details
async function updateImage(req, res) {
  try {
    const { id } = req.params;
    const { category_id, title_hi, title_en, caption_hi, caption_en, is_featured, display_order } = req.body;

    await pool.query(
      `UPDATE gallery_images SET 
        category_id = ?, title_hi = ?, title_en = ?, caption_hi = ?, caption_en = ?, 
        is_featured = ?, display_order = ?
       WHERE id = ?`,
      [
        category_id ? parseInt(category_id, 10) : null,
        title_hi,
        title_en,
        caption_hi,
        caption_en,
        is_featured === '1' || is_featured === true ? 1 : 0,
        parseInt(display_order || '0', 10),
        id
      ]
    );

    await logAdminActivity(req, 'UPDATE_GALLERY_IMAGE', 'gallery_images', id, `फोटो विवरण अपडेट किया (ID: ${id})`);

    return res.json({ success: true, message: 'फोटो विवरण अपडेट कर दिया गया।' });
  } catch (error) {
    console.error('updateImage error:', error);
    return res.status(500).json({ success: false, message: 'फोटो अपडेट करने में त्रुटि।' });
  }
}

// Delete image
async function deleteImage(req, res) {
  try {
    const { id } = req.params;
    const [rows] = await pool.query(`SELECT image_url FROM gallery_images WHERE id = ? LIMIT 1`, [id]);
    await pool.query(`DELETE FROM gallery_images WHERE id = ?`, [id]);
    if (rows.length > 0 && rows[0].image_url) {
      const { deleteUploadedFile } = require('../middleware/upload');
      await deleteUploadedFile(rows[0].image_url);
    }
    await logAdminActivity(req, 'DELETE_GALLERY_IMAGE', 'gallery_images', id, `फोटो हटाई गई (ID: ${id})`);
    return res.json({ success: true, message: 'फोटो हटा दी गई।' });
  } catch (error) {
    console.error('deleteImage error:', error);
    return res.status(500).json({ success: false, message: 'फोटो हटाने में त्रुटि।' });
  }
}

module.exports = {
  getCategories,
  createCategory,
  deleteCategory,
  getImages,
  uploadImages,
  updateImage,
  deleteImage
};
