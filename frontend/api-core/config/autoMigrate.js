const fs = require('fs');
const path = require('path');

const MIGRATION_KEY = '2026_12_03_naimisharanya_seva_qr_branding_sync';
const NAME_FIX_MIGRATION_KEY = '2026_12_03_fix_maharaj_title_order';

const SEEDED_UPLOADS = [
  { filename: 'maharaj-prasad-darshan.jpg', mimeType: 'image/jpeg' },
  { filename: 'naimisharanya-katha-dec-2026.jpg', mimeType: 'image/jpeg' },
  { filename: 'gauseva-gud-seva.jpg', mimeType: 'image/jpeg' },
  { filename: 'gauseva-daliya-seva.jpg', mimeType: 'image/jpeg' },
  { filename: 'donation-phonepe-qr.png', mimeType: 'image/png' },
  { filename: 'gauseva-1796060575307-559673.jpeg', mimeType: 'image/jpeg' }
];

function resolveUploadImagesDir() {
  const candidates = [
    path.join(process.cwd(), 'public/uploads/images'),
    path.join(process.cwd(), 'frontend/public/uploads/images'),
    path.join(__dirname, '../../public/uploads/images')
  ];
  return candidates.find((dir) => fs.existsSync(dir)) || candidates[2];
}

async function tableExists(pool, tableName) {
  const [rows] = await pool.query('SHOW TABLES LIKE ?', [tableName]);
  return rows.length > 0;
}

/**
 * Ensures required runtime tables exist and applies one-time data updates
 * safely on Hostinger / production boot without overwriting existing user data.
 */
async function runAutoMigrations(pool) {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS schema_migrations (
      migration_key VARCHAR(120) PRIMARY KEY,
      applied_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS uploaded_files (
      id INT AUTO_INCREMENT PRIMARY KEY,
      filename VARCHAR(255) NOT NULL UNIQUE,
      mime_type VARCHAR(120) NOT NULL,
      data LONGBLOB NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  `);

  // Ensure base tables exist before migrating records
  if (!(await tableExists(pool, 'site_settings'))) {
    console.warn('⚠️ Base tables not found; skipping data migration until schema.sql is imported.');
    return;
  }

  const [applied] = await pool.query(
    'SELECT migration_key FROM schema_migrations WHERE migration_key = ? LIMIT 1',
    [MIGRATION_KEY]
  );
  if (applied.length === 0) {

  // 1. Sync image blobs from frontend/public/uploads/images into uploaded_files
  const imagesDir = resolveUploadImagesDir();
  for (const item of SEEDED_UPLOADS) {
    const filePath = path.join(imagesDir, item.filename);
    if (fs.existsSync(filePath)) {
      const buf = fs.readFileSync(filePath);
      await pool.query(
        `INSERT INTO uploaded_files (filename, mime_type, data)
         VALUES (?, ?, ?)
         ON DUPLICATE KEY UPDATE mime_type = VALUES(mime_type), data = VALUES(data)`,
        [item.filename, item.mimeType, buf]
      );
    }
  }

  // 2. Update site_settings branding, phones, Maihar address & notice
  await pool.query(
    `UPDATE site_settings
     SET tagline_hi = ?,
         tagline_en = ?,
         phone_1 = ?,
         phone_2 = ?,
         whatsapp_number = ?,
         email_1 = ?,
         email_2 = ?,
         address_hi = ?,
         address_en = ?,
         header_notice_hi = ?,
         header_notice_en = ?,
         meta_title_hi = ?
     WHERE id = 1`,
    [
      'सनातन धर्म, अध्यात्म एवं दिव्य कथाओं का पावन केंद्र',
      'Sacred Center of Sanatan Dharma, Spirituality & Divine Kathas',
      '+91 96912 90133',
      '+91 99813 96782',
      '+919691290133',
      'jagadgurushriramanandacharya@gmail.com',
      'jagadgurushriramanandacharya@gmail.com',
      'श्री मानस पीठ, खजुरीताल, जिला मैहर (मध्य प्रदेश) – 485775, भारत',
      'Shri Manas Peeth Khajurital, District Maihar, Madhya Pradesh – 485775, India',
      '|| जय श्री सीताराम || देवभूमि नैमिषारण्य में श्रीमद्भागवत कथा (17 से 23 दिसम्बर 2026) — परम पूज्य जगद्गुरु श्री रामानंदाचार्य स्वामी श्री रामललाचार्य जी महाराज',
      '|| Jai Shri Sitaram || Shrimad Bhagwat Katha at Devbhoomi Naimisharanya (17–23 Dec 2026) — Param Pujya Jagadguru Shri Ramanandacharya Swami Shri Ramlalacharya Ji Maharaj',
      'श्री मानस पीठ | परम पूज्य जगद्गुरु श्री रामानंदाचार्य स्वामी श्री रामललाचार्य जी महाराज'
    ]
  );

  // 3. Update donation_settings with PhonePe scanner & Trust details
  if (await tableExists(pool, 'donation_settings')) {
    await pool.query(
      `UPDATE donation_settings
       SET account_name = ?,
           upi_id = ?,
           qr_code_url = ?,
           instructions_hi = ?,
           instructions_en = ?,
           is_qr_active = 1,
           is_upi_active = 1
       WHERE id = 1`,
      [
        'श्री मानस पीठ मानव सेवा चैरिटेबल ट्रस्ट',
        '9584303150',
        '/uploads/images/donation-phonepe-qr.png',
        'PhonePe / Google Pay / Paytm / BHIM से ऊपर दिए गए QR कोड को स्कैन करें या PhonePe/UPI नंबर 9584303150 पर सहयोग राशि प्रेषित करें। गौशाला सेवा (गुड़/दलिया: 5kg ₹501, 10kg ₹1100, 20kg ₹2100) व रसीद हेतु संपर्क करें: 9691290133, 9981396782, 9617537440, 8878101990।',
        'Scan the PhonePe / UPI QR code or send contributions to UPI Mobile 9584303150 (Shri Manas Peeth Manav Seva Charitable Trust). For Gaushala Seva or receipt, contact: +91 96912 90133, +91 99813 96782, +91 96175 37440, +91 88781 01990.'
      ]
    );
  }

  // 4. Update existing events katha_vachak titles & insert Naimisharanya Dec 2026 event if absent
  if (await tableExists(pool, 'events')) {
    await pool.query(
      `UPDATE events
       SET katha_vachak_hi = ?,
           katha_vachak_en = ?`,
      [
        'परम पूज्य जगद्गुरु श्री रामानंदाचार्य स्वामी श्री रामललाचार्य जी महाराज',
        'Param Pujya Jagadguru Shri Ramanandacharya Swami Shri Ramlalacharya Ji Maharaj'
      ]
    );

    const [existingEvt] = await pool.query(
      'SELECT id FROM events WHERE slug = ? LIMIT 1',
      ['naimisharanya-bhagwat-katha-dec-2026']
    );
    if (existingEvt.length === 0) {
      await pool.query(
        `INSERT INTO events
         (title_hi, title_en, slug, description_hi, description_en, katha_vachak_hi, katha_vachak_en,
          start_date, end_date, daily_timing_hi, daily_timing_en, venue_hi, venue_en,
          city_hi, city_en, state_hi, state_en, address_hi, address_en,
          contact_person, contact_phone, poster_image, is_featured, is_published)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, 1)`,
        [
          'तीर्थों में श्रीमद्भागवत कथा — देवभूमि नैमिषारण्य',
          'Shrimad Bhagwat Katha — Devbhoomi Naimisharanya',
          'naimisharanya-bhagwat-katha-dec-2026',
          `<p><strong>|| जय श्री सीताराम || सस्नेह निमंत्रण</strong></p>
    <p><strong>परम पूज्य जगद्गुरु श्री रामानंदाचार्य स्वामी श्री रामललाचार्य जी महाराज</strong> (श्री मानसपीठ, खजुरीताल, जिला मैहर) के पावन श्रीमुख से <strong>तीर्थों में श्रीमद्भागवत कथा ज्ञान महायज्ञ</strong> का भव्य आयोजन पावन तीर्थ <strong>देवभूमि नैमिषारण्य</strong> में किया जा रहा है।</p>
    <ul>
      <li><strong>कथा तिथि:</strong> 17 दिसम्बर से 23 दिसम्बर 2026 (सप्तदिवसीय ज्ञान यज्ञ)</li>
      <li><strong>कथा समय:</strong> प्रतिदिन दोपहर 02:00 बजे से</li>
      <li><strong>कथा स्थल:</strong> देवभूमि नैमिषारण्य (उत्तर प्रदेश)</li>
      <li><strong>कथा व्यास:</strong> परम पूज्य जगद्गुरु श्री रामानंदाचार्य स्वामी श्री रामललाचार्य जी महाराज (श्री मानसपीठ, खजुरीताल, जिला मैहर)</li>
      <li><strong>आयोजक:</strong> तीर्थ सेवा समिति, खजुरीताल, जिला- मैहर (म.प्र.)</li>
      <li><strong>संपर्क सूत्र:</strong> 9617537440, 8269185669, 9691290133, 8878101990</li>
    </ul>
    <p>समस्त धर्मप्रेमी भक्तजन सपरिवार पधारकर श्रीमद्भागवत कथा अमृत पान कर जीवन को धन्य बनाएं।</p>`,
          `<p><strong>|| Jai Shri Sitaram || Cordial Invitation</strong></p>
    <p>A sacred seven-day <strong>Shrimad Bhagwat Katha Gyan Mahayagya</strong> will be graced by the divine discourse of <strong>Param Pujya Jagadguru Shri Ramanandacharya Swami Shri Ramlalacharya Ji Maharaj</strong> (Shri Manas Peeth, Khajuritaal, Dist. Maihar) at the holy pilgrimage of <strong>Devbhoomi Naimisharanya</strong>.</p>
    <ul>
      <li><strong>Dates:</strong> 17 December to 23 December 2026</li>
      <li><strong>Daily Timing:</strong> 02:00 PM Onwards</li>
      <li><strong>Venue:</strong> Devbhoomi Naimisharanya, Uttar Pradesh</li>
      <li><strong>Organizer:</strong> Teerth Seva Samiti, Khajuritaal, District Maihar (M.P.)</li>
      <li><strong>Contact Numbers:</strong> +91 96175 37440, +91 82691 85669, +91 96912 90133, +91 88781 01990</li>
    </ul>`,
          'परम पूज्य जगद्गुरु श्री रामानंदाचार्य स्वामी श्री रामललाचार्य जी महाराज',
          'Param Pujya Jagadguru Shri Ramanandacharya Swami Shri Ramlalacharya Ji Maharaj',
          '2026-12-17',
          '2026-12-23',
          'दोपहर 02:00 बजे से',
          '02:00 PM Onwards',
          'कथा स्थल — देवभूमि नैमिषारण्य',
          'Katha Sthal — Devbhoomi Naimisharanya',
          'नैमिषारण्य',
          'Naimisharanya',
          'उत्तर प्रदेश',
          'Uttar Pradesh',
          'तीर्थ सेवा समिति, खजुरीताल, जिला- मैहर (म.प्र.) | कथा स्थल: देवभूमि नैमिषारण्य (उ.प्र.)',
          'Teerth Seva Samiti, Khajuritaal, Dist. Maihar (M.P.) | Venue: Devbhoomi Naimisharanya, U.P.',
          'तीर्थ सेवा समिति, खजुरीताल, जिला- मैहर (म.प्र.)',
          '9617537440, 8269185669, 9691290133, 8878101990',
          '/uploads/images/naimisharanya-katha-dec-2026.jpg'
        ]
      );
    }
  }

  // 5. Insert Maharaj Prasad Darshan photo in gallery_images if absent
  if (await tableExists(pool, 'gallery_images')) {
    const [existingPhoto] = await pool.query(
      'SELECT id FROM gallery_images WHERE image_url = ? LIMIT 1',
      ['/uploads/images/maharaj-prasad-darshan.jpg']
    );
    if (existingPhoto.length === 0) {
      let categoryId = null;
      if (await tableExists(pool, 'gallery_categories')) {
        const [cats] = await pool.query(
          "SELECT id FROM gallery_categories WHERE slug = 'maharaj-darshan' LIMIT 1"
        );
        if (cats.length > 0) categoryId = cats[0].id;
      }
      await pool.query(
        `INSERT INTO gallery_images
         (category_id, title_hi, title_en, caption_hi, caption_en, image_url, is_featured, display_order)
         VALUES (?, ?, ?, ?, ?, ?, 1, 0)`,
        [
          categoryId,
          'परम पूज्य जगद्गुरु श्री रामानंदाचार्य स्वामी श्री रामललाचार्य जी महाराज — प्रसाद दर्शन',
          'Param Pujya Jagadguru Shri Ramanandacharya Swami Shri Ramlalacharya Ji Maharaj — Prasad Darshan',
          'आश्रम दर्शन एवं प्रसाद ग्रहण करते हुए परम पूज्य महाराज श्री',
          'Param Pujya Maharaj Shri during Ashram Prasad Darshan',
          '/uploads/images/maharaj-prasad-darshan.jpg'
        ]
      );
    }
  }

  // 6. Insert Gau Seva Gud & Daliya cards if absent
  if (await tableExists(pool, 'seva_requirements')) {
    const sevaSeeds = [
      {
        titleHi: 'श्रीमानसपीठ गौशाला गुड़ सेवा (5 kg ₹501 | 10 kg ₹1100 | 20 kg ₹2100)',
        titleEn: 'Shri Manas Peeth Gaushala Gud (Jaggery) Seva (5kg ₹501 / 10kg ₹1100 / 20kg ₹2100)',
        descHi: 'गौ सेवा, धर्म सेवा और मानव सेवा ही सच्ची भक्ति है। गौशाला के लिए गुड़ का दान करें: 5 kg गुड़ — ₹501/-, 10 kg गुड़ — ₹1,100/-, 20 kg गुड़ — ₹2,100/-। (श्री मानस पीठ मानव सेवा चैरिटेबल ट्रस्ट, खजुरीताल, जिला मैहर | PhonePe/UPI: 9584303150)',
        descEn: 'Support Shri Manas Peeth Gaushala Jaggery (Gud) Seva: 5 kg Gud — ₹501, 10 kg Gud — ₹1,100, 20 kg Gud — ₹2,100. PhonePe / UPI: 9584303150.',
        imageUrl: '/uploads/images/gauseva-gud-seva.jpg'
      },
      {
        titleHi: 'श्रीमानसपीठ गौशाला दलिया सेवा (5 kg ₹501 | 10 kg ₹1100 | 20 kg ₹2100)',
        titleEn: 'Shri Manas Peeth Gaushala Daliya Seva (5kg ₹501 / 10kg ₹1100 / 20kg ₹2100)',
        descHi: 'गौमाताओं के दैनिक पोषण हेतु दलिया दान सेवा: 5 kg दलिया — ₹501/-, 10 kg दलिया — ₹1,100/-, 20 kg दलिया — ₹2,100/-। (श्री मानस पीठ मानव सेवा चैरिटेबल ट्रस्ट, खजुरीताल, जिला मैहर | PhonePe/UPI: 9584303150)',
        descEn: 'Support Shri Manas Peeth Gaushala Daliya Seva: 5 kg Daliya — ₹501, 10 kg Daliya — ₹1,100, 20 kg Daliya — ₹2,100. PhonePe / UPI: 9584303150.',
        imageUrl: '/uploads/images/gauseva-daliya-seva.jpg'
      }
    ];
    for (const s of sevaSeeds) {
      const [existingSeva] = await pool.query(
        'SELECT id FROM seva_requirements WHERE image_url = ? LIMIT 1',
        [s.imageUrl]
      );
      if (existingSeva.length === 0) {
        await pool.query(
          `INSERT INTO seva_requirements
           (category, title_hi, title_en, description_hi, description_en, image_url, status, is_published, display_order)
           VALUES ('gauseva', ?, ?, ?, ?, ?, 'urgent', 1, 0)`,
          [s.titleHi, s.titleEn, s.descHi, s.descEn, s.imageUrl]
        );
      }
    }
  }

  // 7. Insert Naimisharanya Dec 2026 announcement if absent
  if (await tableExists(pool, 'notifications')) {
    const [existingNotif] = await pool.query(
      'SELECT id FROM notifications WHERE external_link = ? LIMIT 1',
      ['/events/naimisharanya-bhagwat-katha-dec-2026']
    );
    if (existingNotif.length === 0) {
      await pool.query(
        `INSERT INTO notifications
         (title_hi, title_en, description_hi, description_en, external_link, is_important, priority, expiry_date, is_published)
         VALUES (?, ?, ?, ?, ?, 1, 1, '2026-12-24', 1)`,
        [
          'देवभूमि नैमिषारण्य में श्रीमद्भागवत कथा (17 से 23 दिसम्बर 2026) — परम पूज्य जगद्गुरु श्री रामानंदाचार्य स्वामी श्री रामललाचार्य जी महाराज',
          'Shrimad Bhagwat Katha at Devbhoomi Naimisharanya (17–23 Dec 2026) — Param Pujya Jagadguru Shri Ramanandacharya Swami Shri Ramlalacharya Ji Maharaj',
          'दोपहर 02:00 बजे से प्रतिदिन देवभूमि नैमिषारण्य में श्रीमद्भागवत कथा ज्ञान महायज्ञ। आयोजक: तीर्थ सेवा समिति, खजुरीताल, जिला मैहर (म.प्र.)। संपर्क: 9617537440, 8269185669, 9691290133, 8878101990।',
          'Daily from 02:00 PM onwards at Devbhoomi Naimisharanya. Organizers: Teerth Seva Samiti, Khajurital, District Maihar (M.P.). Contact: 9617537440, 8269185669, 9691290133, 8878101990.',
          '/events/naimisharanya-bhagwat-katha-dec-2026'
        ]
      );
    }
  }

    await pool.query(
      'INSERT IGNORE INTO schema_migrations (migration_key) VALUES (?)',
      [MIGRATION_KEY]
    );
    console.log(`✅ Auto-migration applied: ${MIGRATION_KEY}`);
  }

  const [nameFixApplied] = await pool.query(
    'SELECT migration_key FROM schema_migrations WHERE migration_key = ? LIMIT 1',
    [NAME_FIX_MIGRATION_KEY]
  );
  if (nameFixApplied.length === 0) {
    const oldHi = 'परम पूज्य जगद्गुरु श्री रामललाचार्य श्री रामानंदाचार्य जी महाराज';
    const newHi = 'परम पूज्य जगद्गुरु श्री रामानंदाचार्य स्वामी श्री रामललाचार्य जी महाराज';
    const oldEn = 'Param Pujya Jagadguru Shri Ramlalacharya Shri Ramanandacharya Ji Maharaj';
    const newEn = 'Param Pujya Jagadguru Shri Ramanandacharya Swami Shri Ramlalacharya Ji Maharaj';

    const updates = [
      { table: 'site_settings', cols: ['tagline_hi', 'header_notice_hi', 'meta_title_hi', 'meta_description_hi'], oldVal: oldHi, newVal: newHi },
      { table: 'site_settings', cols: ['tagline_en', 'header_notice_en', 'meta_title_en', 'meta_description_en'], oldVal: oldEn, newVal: newEn },
      { table: 'events', cols: ['title_hi', 'description_hi', 'katha_vachak_hi'], oldVal: oldHi, newVal: newHi },
      { table: 'events', cols: ['title_en', 'description_en', 'katha_vachak_en'], oldVal: oldEn, newVal: newEn },
      { table: 'gallery_images', cols: ['title_hi', 'caption_hi'], oldVal: oldHi, newVal: newHi },
      { table: 'gallery_images', cols: ['title_en', 'caption_en'], oldVal: oldEn, newVal: newEn },
      { table: 'notifications', cols: ['title_hi', 'description_hi'], oldVal: oldHi, newVal: newHi },
      { table: 'notifications', cols: ['title_en', 'description_en'], oldVal: oldEn, newVal: newEn },
      { table: 'seva_requirements', cols: ['title_hi', 'description_hi'], oldVal: oldHi, newVal: newHi },
      { table: 'seva_requirements', cols: ['title_en', 'description_en'], oldVal: oldEn, newVal: newEn },
      { table: 'hero_banners', cols: ['title_hi', 'subtitle_hi'], oldVal: oldHi, newVal: newHi },
      { table: 'hero_banners', cols: ['title_en', 'subtitle_en'], oldVal: oldEn, newVal: newEn },
      { table: 'pages', cols: ['title_hi', 'subtitle_hi', 'content_hi', 'meta_title', 'meta_description'], oldVal: oldHi, newVal: newHi },
      { table: 'pages', cols: ['title_en', 'subtitle_en', 'content_en', 'meta_title', 'meta_description'], oldVal: oldEn, newVal: newEn },
      { table: 'youtube_videos', cols: ['title_hi', 'description_hi'], oldVal: oldHi, newVal: newHi },
      { table: 'youtube_videos', cols: ['title_en', 'description_en'], oldVal: oldEn, newVal: newEn }
    ];

    for (const u of updates) {
      if (await tableExists(pool, u.table)) {
        const setClause = u.cols.map((c) => `${c} = CASE WHEN ${c} IS NULL THEN NULL ELSE REPLACE(${c}, ?, ?) END`).join(', ');
        const params = [];
        for (let i = 0; i < u.cols.length; i++) {
          params.push(u.oldVal, u.newVal);
        }
        await pool.query(`UPDATE ${u.table} SET ${setClause}`, params);
      }
    }

    await pool.query(
      'INSERT IGNORE INTO schema_migrations (migration_key) VALUES (?)',
      [NAME_FIX_MIGRATION_KEY]
    );
    console.log(`✅ Auto-migration applied: ${NAME_FIX_MIGRATION_KEY}`);
  }
}

module.exports = { runAutoMigrations };
