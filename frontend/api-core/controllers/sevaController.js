const pool = require('../config/database');
const { logAdminActivity } = require('../middleware/auth');

// Get Seva Requirements
async function getRequirements(req, res) {
  try {
    const { category, status } = req.query;
    const isAdmin = req.session && req.session.admin;

    let query = `SELECT * FROM seva_requirements WHERE 1=1`;
    const params = [];

    if (!isAdmin) {
      query += ` AND is_published = 1`;
    }

    if (category && category !== 'all') {
      query += ` AND category = ?`;
      params.push(category);
    }

    if (status && status !== 'all') {
      query += ` AND status = ?`;
      params.push(status);
    }

    query += ` ORDER BY display_order ASC, id DESC`;

    const [rows] = await pool.query(query, params);
    return res.json({ success: true, count: rows.length, data: rows });
  } catch (error) {
    console.error('getRequirements error:', error);
    return res.status(500).json({ success: false, message: 'सेवा आवश्यकताएं लोड करने में त्रुटि।' });
  }
}

// Create Seva Requirement
async function createRequirement(req, res) {
  try {
    const {
      category,
      title_hi,
      title_en,
      description_hi,
      description_en,
      estimated_budget,
      target_amount,
      raised_amount,
      status,
      is_published,
      display_order
    } = req.body;

    if (!category || !title_hi) {
      return res.status(400).json({ success: false, message: 'श्रेणी और शीर्षक अनिवार्य हैं।' });
    }

    let imageUrl = null;
    if (req.file) {
      imageUrl = `/uploads/images/${req.file.filename}`;
    }

    const [result] = await pool.query(
      `INSERT INTO seva_requirements (
        category, title_hi, title_en, description_hi, description_en, image_url,
        estimated_budget, target_amount, raised_amount, status, is_published, display_order
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        category,
        title_hi,
        title_en || title_hi,
        description_hi || '',
        description_en || '',
        imageUrl,
        estimated_budget ? parseFloat(estimated_budget) : null,
        target_amount ? parseFloat(target_amount) : null,
        raised_amount ? parseFloat(raised_amount) : 0,
        status || 'active',
        is_published === '0' || is_published === false ? 0 : 1,
        parseInt(display_order || '0', 10)
      ]
    );

    await logAdminActivity(req, 'CREATE_SEVA', 'seva_requirements', result.insertId, `नई सेवा आवश्यकता: ${title_hi}`);

    return res.status(201).json({
      success: true,
      message: 'सेवा आवश्यकता सफलतापूर्वक जोड़ी गई।',
      id: result.insertId
    });
  } catch (error) {
    console.error('createRequirement error:', error);
    return res.status(500).json({ success: false, message: 'सेवा सहेजने में त्रुटि।' });
  }
}

// Update Seva Requirement
async function updateRequirement(req, res) {
  try {
    const { id } = req.params;
    const {
      category,
      title_hi,
      title_en,
      description_hi,
      description_en,
      estimated_budget,
      target_amount,
      raised_amount,
      status,
      is_published,
      display_order
    } = req.body;

    let updateFields = `
      category = ?, title_hi = ?, title_en = ?, description_hi = ?, description_en = ?,
      estimated_budget = ?, target_amount = ?, raised_amount = ?, status = ?,
      is_published = ?, display_order = ?
    `;

    const params = [
      category,
      title_hi,
      title_en || title_hi,
      description_hi || '',
      description_en || '',
      estimated_budget ? parseFloat(estimated_budget) : null,
      target_amount ? parseFloat(target_amount) : null,
      raised_amount ? parseFloat(raised_amount) : 0,
      status || 'active',
      is_published === '0' || is_published === false ? 0 : 1,
      parseInt(display_order || '0', 10)
    ];

    if (req.file) {
      updateFields += `, image_url = ?`;
      params.push(`/uploads/images/${req.file.filename}`);
    }

    params.push(id);

    await pool.query(`UPDATE seva_requirements SET ${updateFields} WHERE id = ?`, params);
    await logAdminActivity(req, 'UPDATE_SEVA', 'seva_requirements', id, `सेवा आवश्यकता अपडेट की: ${title_hi}`);

    return res.json({ success: true, message: 'सेवा आवश्यकता सफलतापूर्वक अपडेट कर दी गई।' });
  } catch (error) {
    console.error('updateRequirement error:', error);
    return res.status(500).json({ success: false, message: 'सेवा अपडेट करने में त्रुटि।' });
  }
}

// Delete Seva Requirement
async function deleteRequirement(req, res) {
  try {
    const { id } = req.params;
    await pool.query(`DELETE FROM seva_requirements WHERE id = ?`, [id]);
    await logAdminActivity(req, 'DELETE_SEVA', 'seva_requirements', id, `सेवा आवश्यकता हटाई गई (ID: ${id})`);
    return res.json({ success: true, message: 'सेवा आवश्यकता हटा दी गई।' });
  } catch (error) {
    console.error('deleteRequirement error:', error);
    return res.status(500).json({ success: false, message: 'हटाने में त्रुटि।' });
  }
}

// Public: Submit volunteer request
async function submitVolunteer(req, res) {
  try {
    const { full_name, phone, email, city, state, seva_interest, message } = req.body;

    if (!full_name || !phone) {
      return res.status(400).json({ success: false, message: 'कृपया नाम और फोन नंबर अवश्य भरें।' });
    }

    const [result] = await pool.query(
      `INSERT INTO volunteer_requests (full_name, phone, email, city, state, seva_interest, message)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [full_name, phone, email || '', city || '', state || '', seva_interest || '', message || '']
    );

    return res.status(201).json({
      success: true,
      message: 'आपका सेवा सहयोग अनुरोध प्राप्त हुआ। आश्रम प्रतिनिधि शीघ्र आपसे संपर्क करेंगे।'
    });
  } catch (error) {
    console.error('submitVolunteer error:', error);
    return res.status(500).json({ success: false, message: 'अनुरोध भेजने में त्रुटि।' });
  }
}

// Admin: Get volunteer requests
async function getVolunteers(req, res) {
  try {
    const [rows] = await pool.query(`SELECT * FROM volunteer_requests ORDER BY id DESC`);
    return res.json({ success: true, data: rows });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'लोड करने में त्रुटि।' });
  }
}

// Admin: Update volunteer status
async function updateVolunteerStatus(req, res) {
  try {
    const { id } = req.params;
    const { status } = req.body;
    await pool.query(`UPDATE volunteer_requests SET status = ? WHERE id = ?`, [status, id]);
    return res.json({ success: true, message: 'स्थिति अपडेट की गई।' });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'त्रुटि।' });
  }
}

module.exports = {
  getRequirements,
  createRequirement,
  updateRequirement,
  deleteRequirement,
  submitVolunteer,
  getVolunteers,
  updateVolunteerStatus
};
