const pool = require('../config/database');

async function getDashboardStats(req, res) {
  try {
    const [[totalEvents]] = await pool.query(`SELECT COUNT(*) as count FROM events`);
    const [[upcomingEvents]] = await pool.query(`SELECT COUNT(*) as count FROM events WHERE end_date >= CURDATE() AND is_published = 1`);
    const [[pastEvents]] = await pool.query(`SELECT COUNT(*) as count FROM events WHERE end_date < CURDATE()`);
    const [[activeNotifications]] = await pool.query(`SELECT COUNT(*) as count FROM notifications WHERE is_published = 1 AND (expiry_date IS NULL OR expiry_date >= CURDATE())`);
    const [[galleryImages]] = await pool.query(`SELECT COUNT(*) as count FROM gallery_images`);
    const [[youtubeVideos]] = await pool.query(`SELECT COUNT(*) as count FROM youtube_videos WHERE is_published = 1`);
    const [[activeSeva]] = await pool.query(`SELECT COUNT(*) as count FROM seva_requirements WHERE is_published = 1 AND status = 'active'`);
    const [[unreadMessages]] = await pool.query(`SELECT COUNT(*) as count FROM contact_messages WHERE is_read = 0`);
    const [[newVolunteers]] = await pool.query(`SELECT COUNT(*) as count FROM volunteer_requests WHERE status = 'new'`);

    // Fetch recent 5 events
    const [recentEvents] = await pool.query(`SELECT id, title_hi, start_date, end_date, city_hi, is_published FROM events ORDER BY id DESC LIMIT 5`);

    // Fetch recent 5 contact messages
    const [recentMessages] = await pool.query(`SELECT id, name, phone, email, subject, created_at, is_read FROM contact_messages ORDER BY id DESC LIMIT 5`);

    // Fetch recent 5 activities
    const [recentLogs] = await pool.query(`SELECT * FROM admin_activity_logs ORDER BY id DESC LIMIT 8`);

    return res.json({
      success: true,
      stats: {
        total_events: totalEvents.count,
        upcoming_events: upcomingEvents.count,
        past_events: pastEvents.count,
        active_notifications: activeNotifications.count,
        gallery_images: galleryImages.count,
        youtube_videos: youtubeVideos.count,
        active_seva: activeSeva.count,
        unread_messages: unreadMessages.count,
        new_volunteers: newVolunteers.count
      },
      recentEvents,
      recentMessages,
      recentLogs
    });
  } catch (error) {
    console.error('getDashboardStats error:', error);
    return res.status(500).json({ success: false, message: 'डैशबोर्ड आंकड़े लोड करने में त्रुटि।' });
  }
}

async function getActivityLogs(req, res) {
  try {
    const { limit = 50 } = req.query;
    const [logs] = await pool.query(
      `SELECT * FROM admin_activity_logs ORDER BY id DESC LIMIT ?`,
      [parseInt(limit, 10)]
    );
    return res.json({ success: true, count: logs.length, data: logs });
  } catch (error) {
    console.error('getActivityLogs error:', error);
    return res.status(500).json({ success: false, message: 'गतिविधि लॉग लोड करने में त्रुटि।' });
  }
}

module.exports = {
  getDashboardStats,
  getActivityLogs
};
