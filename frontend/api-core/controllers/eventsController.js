const pool = require('../config/database');
const { logAdminActivity } = require('../middleware/auth');

function slugify(text) {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w\u0900-\u097F-]+/g, '')
    .replace(/--+/g, '-')
    .replace(/^-+/, '')
    .replace(/-+$/, '') || 'event-' + Date.now();
}

// Get all events with filters (public or admin)
async function getEvents(req, res) {
  try {
    const { status, limit } = req.query;
    const isAdmin = req.session && req.session.admin;

    let query = `SELECT * FROM events WHERE 1=1`;
    const params = [];

    if (!isAdmin) {
      query += ` AND is_published = 1`;
    }

    if (status === 'upcoming') {
      query += ` AND end_date >= CURDATE() ORDER BY is_featured DESC, start_date ASC`;
    } else if (status === 'past') {
      query += ` AND end_date < CURDATE() ORDER BY end_date DESC`;
    } else {
      query += ` ORDER BY is_featured DESC, start_date DESC`;
    }

    if (limit) {
      query += ` LIMIT ?`;
      params.push(parseInt(limit, 10));
    }

    const [events] = await pool.query(query, params);
    return res.json({ success: true, count: events.length, data: events });
  } catch (error) {
    console.error('getEvents error:', error);
    return res.status(500).json({ success: false, message: 'कार्यक्रम लोड करने में त्रुटि।' });
  }
}

// Get single event by slug or ID
async function getEventBySlug(req, res) {
  try {
    const { slug } = req.params;
    const [events] = await pool.query(
      `SELECT * FROM events WHERE slug = ? OR id = ? LIMIT 1`,
      [slug, slug]
    );

    if (events.length === 0) {
      return res.status(404).json({ success: false, message: 'कार्यक्रम नहीं मिला।' });
    }

    const event = events[0];

    // Fetch related images
    const [images] = await pool.query(
      `SELECT * FROM event_images WHERE event_id = ? ORDER BY display_order ASC, id ASC`,
      [event.id]
    );

    event.images = images;

    return res.json({ success: true, data: event });
  } catch (error) {
    console.error('getEventBySlug error:', error);
    return res.status(500).json({ success: false, message: 'कार्यक्रम विवरण लोड करने में त्रुटि।' });
  }
}

// Create new event
async function createEvent(req, res) {
  try {
    const {
      title_hi,
      title_en,
      slug,
      description_hi,
      description_en,
      katha_vachak_hi,
      katha_vachak_en,
      start_date,
      end_date,
      daily_timing_hi,
      daily_timing_en,
      venue_hi,
      venue_en,
      city_hi,
      city_en,
      state_hi,
      state_en,
      address_hi,
      address_en,
      google_maps_url,
      contact_person,
      contact_phone,
      is_featured,
      is_published
    } = req.body;

    if (!title_hi || !start_date || !end_date || !venue_hi || !city_hi) {
      return res.status(400).json({
        success: false,
        message: 'कृपया शीर्षक, आरंभ तिथि, समाप्ति तिथि, स्थल और नगर अनिवार्य रूप से भरें।'
      });
    }

    const eventSlug = slugify(slug || title_en || title_hi);
    let posterImage = null;
    if (req.file) {
      posterImage = `/uploads/images/${req.file.filename}`;
    }

    const [result] = await pool.query(
      `INSERT INTO events (
        title_hi, title_en, slug, description_hi, description_en,
        katha_vachak_hi, katha_vachak_en, start_date, end_date,
        daily_timing_hi, daily_timing_en, venue_hi, venue_en,
        city_hi, city_en, state_hi, state_en, address_hi, address_en,
        google_maps_url, contact_person, contact_phone, poster_image,
        is_featured, is_published
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        title_hi,
        title_en || title_hi,
        eventSlug,
        description_hi || '',
        description_en || '',
        katha_vachak_hi || 'परम पूज्य जगद्गुरु श्री रामानंदाचार्य स्वामी श्री रामललाचार्य जी महाराज',
        katha_vachak_en || 'Param Pujya Jagadguru Shri Ramanandacharya Swami Shri Ramlalacharya Ji Maharaj',
        start_date,
        end_date,
        daily_timing_hi || 'दोपहर 2:00 बजे से सायं 6:00 बजे तक',
        daily_timing_en || '2:00 PM to 6:00 PM',
        venue_hi,
        venue_en || venue_hi,
        city_hi,
        city_en || city_hi,
        state_hi || 'मध्य प्रदेश',
        state_en || 'Madhya Pradesh',
        address_hi || venue_hi,
        address_en || venue_en || venue_hi,
        google_maps_url || '',
        contact_person || '',
        contact_phone || '',
        posterImage,
        is_featured === '1' || is_featured === true ? 1 : 0,
        is_published === '0' || is_published === false ? 0 : 1
      ]
    );

    await logAdminActivity(req, 'CREATE_EVENT', 'events', result.insertId, `नया कार्यक्रम जोड़ा गया: ${title_hi}`);

    return res.status(201).json({
      success: true,
      message: 'कार्यक्रम सफलतापूर्वक जोड़ा गया।',
      id: result.insertId
    });
  } catch (error) {
    console.error('createEvent error:', error);
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(400).json({ success: false, message: 'इस नाम या स्लग का कार्यक्रम पहले से मौजूद है।' });
    }
    return res.status(500).json({ success: false, message: 'कार्यक्रम सहेजने में त्रुटि।' });
  }
}

// Update existing event
async function updateEvent(req, res) {
  try {
    const { id } = req.params;
    const {
      title_hi,
      title_en,
      slug,
      description_hi,
      description_en,
      katha_vachak_hi,
      katha_vachak_en,
      start_date,
      end_date,
      daily_timing_hi,
      daily_timing_en,
      venue_hi,
      venue_en,
      city_hi,
      city_en,
      state_hi,
      state_en,
      address_hi,
      address_en,
      google_maps_url,
      contact_person,
      contact_phone,
      is_featured,
      is_published
    } = req.body;

    let updateFields = `
      title_hi = ?, title_en = ?, slug = ?, description_hi = ?, description_en = ?,
      katha_vachak_hi = ?, katha_vachak_en = ?, start_date = ?, end_date = ?,
      daily_timing_hi = ?, daily_timing_en = ?, venue_hi = ?, venue_en = ?,
      city_hi = ?, city_en = ?, state_hi = ?, state_en = ?, address_hi = ?, address_en = ?,
      google_maps_url = ?, contact_person = ?, contact_phone = ?,
      is_featured = ?, is_published = ?
    `;

    const params = [
      title_hi,
      title_en,
      slugify(slug || title_hi),
      description_hi,
      description_en,
      katha_vachak_hi,
      katha_vachak_en,
      start_date,
      end_date,
      daily_timing_hi,
      daily_timing_en,
      venue_hi,
      venue_en,
      city_hi,
      city_en,
      state_hi,
      state_en,
      address_hi,
      address_en,
      google_maps_url,
      contact_person,
      contact_phone,
      is_featured === '1' || is_featured === true ? 1 : 0,
      is_published === '0' || is_published === false ? 0 : 1
    ];

    if (req.file) {
      updateFields += `, poster_image = ?`;
      params.push(`/uploads/images/${req.file.filename}`);
    }

    params.push(id);

    await pool.query(`UPDATE events SET ${updateFields} WHERE id = ?`, params);
    await logAdminActivity(req, 'UPDATE_EVENT', 'events', id, `कार्यक्रम अपडेट किया: ${title_hi}`);

    return res.json({ success: true, message: 'कार्यक्रम सफलतापूर्वक अपडेट कर दिया गया।' });
  } catch (error) {
    console.error('updateEvent error:', error);
    return res.status(500).json({ success: false, message: 'कार्यक्रम अपडेट करने में त्रुटि।' });
  }
}

// Delete event
async function deleteEvent(req, res) {
  try {
    const { id } = req.params;
    const [rows] = await pool.query(`SELECT title_hi FROM events WHERE id = ?`, [id]);
    const title = rows.length ? rows[0].title_hi : id;

    await pool.query(`DELETE FROM events WHERE id = ?`, [id]);
    await logAdminActivity(req, 'DELETE_EVENT', 'events', id, `कार्यक्रम हटाया गया: ${title}`);

    return res.json({ success: true, message: 'कार्यक्रम सफलतापूर्वक हटा दिया गया।' });
  } catch (error) {
    console.error('deleteEvent error:', error);
    return res.status(500).json({ success: false, message: 'कार्यक्रम हटाने में त्रुटि।' });
  }
}

// Add images to event
async function addEventImages(req, res) {
  try {
    const { id } = req.params;
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ success: false, message: 'कोई फोटो अपलोड नहीं की गई।' });
    }

    for (let i = 0; i < req.files.length; i++) {
      const file = req.files[i];
      const imageUrl = `/uploads/images/${file.filename}`;
      await pool.query(
        `INSERT INTO event_images (event_id, image_url, display_order) VALUES (?, ?, ?)`,
        [id, imageUrl, i]
      );
    }

    return res.json({ success: true, message: 'कार्यक्रम की फोटो सफलतापूर्वक अपलोड की गईं।' });
  } catch (error) {
    console.error('addEventImages error:', error);
    return res.status(500).json({ success: false, message: 'फोटो जोड़ने में त्रुटि।' });
  }
}

// Delete single event image
async function deleteEventImage(req, res) {
  try {
    const { imageId } = req.params;
    await pool.query(`DELETE FROM event_images WHERE id = ?`, [imageId]);
    return res.json({ success: true, message: 'फोटो हटा दी गई।' });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'फोटो हटाने में त्रुटि।' });
  }
}

module.exports = {
  getEvents,
  getEventBySlug,
  createEvent,
  updateEvent,
  deleteEvent,
  addEventImages,
  deleteEventImage
};
