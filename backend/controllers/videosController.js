const pool = require('../config/database');
const { logAdminActivity } = require('../middleware/auth');

function extractYouTubeId(urlOrId) {
  if (!urlOrId) return '';
  const trimmed = urlOrId.trim();
  // If already an 11-char ID
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) {
    return trimmed;
  }
  // Standard or short regex
  const regex = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/|youtube\.com\/shorts\/)([^"&?\/\s]{11})/;
  const match = trimmed.match(regex);
  return match ? match[1] : trimmed;
}

// Get videos
async function getVideos(req, res) {
  try {
    const { featured, limit } = req.query;
    const isAdmin = req.session && req.session.admin;

    let query = `SELECT * FROM youtube_videos WHERE 1=1`;
    const params = [];

    if (!isAdmin) {
      query += ` AND is_published = 1`;
    }

    if (featured === '1' || featured === 'true') {
      query += ` AND is_featured = 1`;
    }

    query += ` ORDER BY is_featured DESC, display_order ASC, id DESC`;

    if (limit) {
      query += ` LIMIT ?`;
      params.push(parseInt(limit, 10));
    }

    const [videos] = await pool.query(query, params);
    return res.json({ success: true, count: videos.length, data: videos });
  } catch (error) {
    console.error('getVideos error:', error);
    return res.status(500).json({ success: false, message: 'वीडियो लोड करने में त्रुटि।' });
  }
}

// Create video
async function createVideo(req, res) {
  try {
    const { title_hi, title_en, description_hi, description_en, youtube_url, is_featured, display_order, is_published } = req.body;

    if (!title_hi || !youtube_url) {
      return res.status(400).json({ success: false, message: 'वीडियो शीर्षक और YouTube URL अनिवार्य हैं।' });
    }

    const videoId = extractYouTubeId(youtube_url);
    if (!videoId) {
      return res.status(400).json({ success: false, message: 'मान्य YouTube लिंक दर्ज करें।' });
    }

    const standardUrl = `https://www.youtube.com/watch?v=${videoId}`;
    const thumbnailUrl = `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;

    const [result] = await pool.query(
      `INSERT INTO youtube_videos (
        title_hi, title_en, description_hi, description_en, youtube_url,
        video_id, thumbnail_url, is_featured, display_order, is_published
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        title_hi,
        title_en || title_hi,
        description_hi || '',
        description_en || '',
        standardUrl,
        videoId,
        thumbnailUrl,
        is_featured === '1' || is_featured === true ? 1 : 0,
        parseInt(display_order || '0', 10),
        is_published === '0' || is_published === false ? 0 : 1
      ]
    );

    await logAdminActivity(req, 'CREATE_VIDEO', 'youtube_videos', result.insertId, `नया वीडियो जोड़ा: ${title_hi}`);

    return res.status(201).json({
      success: true,
      message: 'वीडियो सफलतापूर्वक जोड़ा गया।',
      id: result.insertId
    });
  } catch (error) {
    console.error('createVideo error:', error);
    return res.status(500).json({ success: false, message: 'वीडियो सहेजने में त्रुटि।' });
  }
}

// Update video
async function updateVideo(req, res) {
  try {
    const { id } = req.params;
    const { title_hi, title_en, description_hi, description_en, youtube_url, is_featured, display_order, is_published } = req.body;

    let videoId = null;
    let standardUrl = null;
    let thumbnailUrl = null;

    if (youtube_url) {
      videoId = extractYouTubeId(youtube_url);
      standardUrl = `https://www.youtube.com/watch?v=${videoId}`;
      thumbnailUrl = `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
    }

    await pool.query(
      `UPDATE youtube_videos SET 
        title_hi = ?, title_en = ?, description_hi = ?, description_en = ?,
        youtube_url = COALESCE(?, youtube_url),
        video_id = COALESCE(?, video_id),
        thumbnail_url = COALESCE(?, thumbnail_url),
        is_featured = ?, display_order = ?, is_published = ?
       WHERE id = ?`,
      [
        title_hi,
        title_en || title_hi,
        description_hi || '',
        description_en || '',
        standardUrl,
        videoId,
        thumbnailUrl,
        is_featured === '1' || is_featured === true ? 1 : 0,
        parseInt(display_order || '0', 10),
        is_published === '0' || is_published === false ? 0 : 1,
        id
      ]
    );

    await logAdminActivity(req, 'UPDATE_VIDEO', 'youtube_videos', id, `वीडियो अपडेट किया: ${title_hi}`);

    return res.json({ success: true, message: 'वीडियो सफलतापूर्वक अपडेट कर दिया गया।' });
  } catch (error) {
    console.error('updateVideo error:', error);
    return res.status(500).json({ success: false, message: 'वीडियो अपडेट करने में त्रुटि।' });
  }
}

// Delete video
async function deleteVideo(req, res) {
  try {
    const { id } = req.params;
    await pool.query(`DELETE FROM youtube_videos WHERE id = ?`, [id]);
    await logAdminActivity(req, 'DELETE_VIDEO', 'youtube_videos', id, `वीडियो हटाया गया (ID: ${id})`);
    return res.json({ success: true, message: 'वीडियो हटा दिया गया।' });
  } catch (error) {
    console.error('deleteVideo error:', error);
    return res.status(500).json({ success: false, message: 'वीडियो हटाने में त्रुटि।' });
  }
}

module.exports = {
  getVideos,
  createVideo,
  updateVideo,
  deleteVideo
};
