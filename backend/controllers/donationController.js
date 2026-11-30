const pool = require('../config/database');
const { logAdminActivity } = require('../middleware/auth');

// Get donation details (public or admin)
async function getDonationDetails(req, res) {
  try {
    const [rows] = await pool.query(`SELECT * FROM donation_settings WHERE id = 1 LIMIT 1`);
    if (rows.length === 0) {
      return res.status(404).json({ success: false, message: 'दान विवरण उपलब्ध नहीं है।' });
    }
    return res.json({ success: true, data: rows[0] });
  } catch (error) {
    console.error('getDonationDetails error:', error);
    return res.status(500).json({ success: false, message: 'दान विवरण लोड करने में त्रुटि।' });
  }
}

// Update donation details (admin only, logged to history)
async function updateDonationDetails(req, res) {
  try {
    const {
      account_name,
      bank_name,
      account_number,
      ifsc_code,
      branch_name,
      upi_id,
      instructions_hi,
      instructions_en,
      is_bank_active,
      is_upi_active,
      is_qr_active,
      confirmed // must be confirmed explicitly
    } = req.body;

    if (!confirmed) {
      return res.status(400).json({
        success: false,
        message: 'दान विवरण बदलने हेतु पुष्टि (Confirmation) आवश्यक है।'
      });
    }

    // Fetch existing details for audit history
    const [existingRows] = await pool.query(`SELECT * FROM donation_settings WHERE id = 1`);
    const previousDetails = existingRows.length > 0 ? existingRows[0] : {};

    let qrCodeUrl = previousDetails.qr_code_url;
    if (req.file) {
      qrCodeUrl = `/uploads/images/${req.file.filename}`;
    }

    const newDetails = {
      account_name: account_name || previousDetails.account_name,
      bank_name: bank_name || previousDetails.bank_name,
      account_number: account_number || previousDetails.account_number,
      ifsc_code: ifsc_code || previousDetails.ifsc_code,
      branch_name: branch_name || previousDetails.branch_name,
      upi_id: upi_id || previousDetails.upi_id,
      qr_code_url: qrCodeUrl,
      instructions_hi: instructions_hi !== undefined ? instructions_hi : previousDetails.instructions_hi,
      instructions_en: instructions_en !== undefined ? instructions_en : previousDetails.instructions_en,
      is_bank_active: is_bank_active === '1' || is_bank_active === true ? 1 : 0,
      is_upi_active: is_upi_active === '1' || is_upi_active === true ? 1 : 0,
      is_qr_active: is_qr_active === '1' || is_qr_active === true ? 1 : 0
    };

    // Update settings
    await pool.query(
      `UPDATE donation_settings SET
        account_name = ?, bank_name = ?, account_number = ?, ifsc_code = ?, branch_name = ?,
        upi_id = ?, qr_code_url = ?, instructions_hi = ?, instructions_en = ?,
        is_bank_active = ?, is_upi_active = ?, is_qr_active = ?
       WHERE id = 1`,
      [
        newDetails.account_name,
        newDetails.bank_name,
        newDetails.account_number,
        newDetails.ifsc_code,
        newDetails.branch_name,
        newDetails.upi_id,
        newDetails.qr_code_url,
        newDetails.instructions_hi,
        newDetails.instructions_en,
        newDetails.is_bank_active,
        newDetails.is_upi_active,
        newDetails.is_qr_active
      ]
    );

    // Save history audit log
    const adminId = req.session && req.session.admin ? req.session.admin.id : null;
    const adminUsername = req.session && req.session.admin ? req.session.admin.username : 'admin';
    const ip = req.ip || req.headers['x-forwarded-for'] || '';

    await pool.query(
      `INSERT INTO donation_settings_history 
        (admin_id, admin_username, previous_details, new_details, change_summary, ip_address)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [
        adminId,
        adminUsername,
        JSON.stringify(previousDetails),
        JSON.stringify(newDetails),
        `दान बैंक खाता एवं UPI विवरण अद्यतन किया गया`,
        ip
      ]
    );

    await logAdminActivity(req, 'UPDATE_DONATION_SETTINGS', 'donation_settings', 1, 'दान विवरण सफलतापूर्वक अपडेट किया गया');

    return res.json({
      success: true,
      message: 'दान खाता एवं UPI विवरण सफलतापूर्वक अपडेट कर दिया गया।'
    });
  } catch (error) {
    console.error('updateDonationDetails error:', error);
    return res.status(500).json({ success: false, message: 'दान विवरण अपडेट करने में त्रुटि।' });
  }
}

// Get donation settings history
async function getDonationHistory(req, res) {
  try {
    const [history] = await pool.query(
      `SELECT * FROM donation_settings_history ORDER BY id DESC LIMIT 50`
    );
    return res.json({ success: true, data: history });
  } catch (error) {
    console.error('getDonationHistory error:', error);
    return res.status(500).json({ success: false, message: 'दान इतिहास लोड करने में त्रुटि।' });
  }
}

module.exports = {
  getDonationDetails,
  updateDonationDetails,
  getDonationHistory
};
