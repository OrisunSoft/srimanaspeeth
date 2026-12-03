const fs = require('fs');
const path = require('path');

const MIGRATION_KEY = '2026_12_03_naimisharanya_seva_qr_branding_sync';
const NAME_FIX_MIGRATION_KEY = '2026_12_03_fix_maharaj_title_order';
const HERITAGE_CONTENT_MIGRATION_KEY = '2026_12_03_khajurital_history_aarti_contacts_sync';

const SEEDED_UPLOADS = [
  { filename: 'maharaj-prasad-darshan.jpg', mimeType: 'image/jpeg' },
  { filename: 'naimisharanya-katha-dec-2026.jpg', mimeType: 'image/jpeg' },
  { filename: 'gauseva-gud-seva.jpg', mimeType: 'image/jpeg' },
  { filename: 'gauseva-daliya-seva.jpg', mimeType: 'image/jpeg' },
  { filename: 'donation-phonepe-qr.png', mimeType: 'image/png' },
  { filename: 'gauseva-1796060575307-559673.jpeg', mimeType: 'image/jpeg' },
  { filename: 'shri-hari-mangal-gaan.jpg', mimeType: 'image/jpeg' },
  { filename: 'manaspeeth-contact-directory.jpg', mimeType: 'image/jpeg' },
  { filename: 'sadgurudev-bhagwan-aarti.jpg', mimeType: 'image/jpeg' },
  { filename: 'adarsh-ramleela-rashtrapati-puraskar.jpg', mimeType: 'image/jpeg' },
  { filename: 'manaspeeth-khajurital-parichay.jpg', mimeType: 'image/jpeg' }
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

  const [heritageApplied] = await pool.query(
    'SELECT migration_key FROM schema_migrations WHERE migration_key = ? LIMIT 1',
    [HERITAGE_CONTENT_MIGRATION_KEY]
  );
  if (heritageApplied.length === 0) {
    const imagesDir = resolveUploadImagesDir();
    const newUploads = [
      { filename: 'shri-hari-mangal-gaan.jpg', mimeType: 'image/jpeg' },
      { filename: 'manaspeeth-contact-directory.jpg', mimeType: 'image/jpeg' },
      { filename: 'sadgurudev-bhagwan-aarti.jpg', mimeType: 'image/jpeg' },
      { filename: 'adarsh-ramleela-rashtrapati-puraskar.jpg', mimeType: 'image/jpeg' },
      { filename: 'manaspeeth-khajurital-parichay.jpg', mimeType: 'image/jpeg' }
    ];
    for (const item of newUploads) {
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

    // Update About & Maharaj pages in DB with authentic Khajurital history & lineage
    if (await tableExists(pool, 'pages')) {
      await pool.query(
        `UPDATE pages
         SET content_hi = ?,
             content_en = ?,
             featured_image = '/images/krishna-conch.png'
         WHERE slug = 'about'`,
        [
          `<h2>श्री मानसपीठ, खजुरीताल का पावन इतिहास एवं परिचय</h2><p>सगुण एवं निर्गुण भक्ति का पावन केन्द्र <b>श्री रामानन्दाचार्य मानसपीठ, खजुरीताल</b> (जिला मैहर, म.प्र.) श्रीमद् वाल्मीकीय रामायण में वर्णित महामुनि सुदर्शन जी की तपोस्थली है, जहाँ वनवास काल में भगवान श्रीराम ने एक रात्रि विश्राम किया।</p><h3>पावन गुरु परम्परा (सन् 1918 से निरंतर)</h3><ul><li><b>सन् 1918 — स्वामी 1008 श्री पुरुषोत्तम दास जी महाराज:</b> श्री जानकी घाट अयोध्या के अधिकारी एवं स्वामी 1008 श्री रामवल्लभा शरण जी महाराज के प्रधान शिष्य श्री हनुमान जी की आज्ञा से खजुरीताल पधारे और खजुरिया तालाब में प्रत्यक्ष दर्शन पाकर यहीं आश्रम की स्थापना की।</li><li><b>सन् 1935 — स्वामी श्री रामभूषण दास जी महाराज:</b> आधुनिक तुलसी मानस मर्मज्ञ पूज्य गुरुदेव ने शिक्षण, औषधालय व डाकघर के माध्यम से समाज सेवा की, भगवान श्री सीताराम जी, राधा-कृष्ण एवं श्री खजुरीनाथ हनुमान जी के भव्य मंदिर की स्थापना की और देशभर में कथा व रामलीला का प्रचार किया।</li><li><b>सन् 1953 एवं 1970 राष्ट्रपति पुरस्कार:</b> खजुरीताल की 71 वर्ष पुरानी आदर्श रामलीला मंडली को सन् 1970 में पूर्व प्रधानमंत्री श्रीमती इंदिरा गांधी द्वारा राष्ट्रपति पुरस्कार से सम्मानित किया गया।</li><li><b>संत परम्परा:</b> स्वामी श्री रामप्रिय दास जी महाराज, स्वामी श्री रामरतन दास जी, स्वामी श्री जगन्नाथ दास जी, स्वामी श्री रामविलास वेदान्ती जी, स्वामी श्री रामलखन दास जी, स्वामी श्री मिथिला बिहारी दास जी एवं स्वामी श्री कौशल किशोर दास जी।</li></ul><p>वर्तमान में श्री मानस पीठाधीश्वर <b>परम पूज्य जगद्गुरु श्री रामानंदाचार्य स्वामी श्री रामललाचार्य जी महाराज</b> "सर्वे प्रपत्तेरधिकारिणोंमताः" एवं रामभक्ति के दिव्य आदर्शों का प्रचार-प्रसार कर रहे हैं।</p>`,
          `<h2>Sacred Heritage of Shri Manas Peeth, Khajurital</h2><p>Situated in Khajurital (District Maihar, M.P.), <b>Shri Ramanandacharya Manas Peeth</b> stands on the ancient hermitage of Mahamuni Sudarshan mentioned in Valmiki Ramayana, where Lord Shri Ram rested during His forest journey.</p><h3>Sacred Lineage & Milestones (Since 1918)</h3><ul><li><b>1918 CE — Swami 1008 Shri Purushottam Das Ji Maharaj:</b> From Janki Ghat Ayodhya, arrived upon Shri Hanuman Ji's command and established the Peeth after receiving darshan at Khajuriya Pond.</li><li><b>1935 CE — Swami Shri Rambhushan Das Ji Maharaj:</b> Established schools, a dispensary, a post office, the grand temple of Shri Sitaram Ji, Radha-Krishna & Shri Khajurinath Hanuman Ji, and spread Ramleela & Katha across India.</li><li><b>1953 & 1970 President's Award:</b> The historic Adarsh Ramleela Mandali founded in 1953 was honored with the President's Award in 1970 by former PM Indira Gandhi.</li><li><b>Present Peethadheeshwar:</b> Led by <b>Param Pujya Jagadguru Shri Ramanandacharya Swami Shri Ramlalacharya Ji Maharaj</b>, spreading universal Ram Bhakti and Sanatan values nationwide.</li></ul>`
        ]
      );

      await pool.query(
        `UPDATE pages
         SET title_hi = 'परम पूज्य जगद्गुरु श्री रामानंदाचार्य स्वामी श्री रामललाचार्य जी महाराज',
             title_en = 'Param Pujya Jagadguru Shri Ramanandacharya Swami Shri Ramlalacharya Ji Maharaj',
             content_hi = ?,
             content_en = ?
         WHERE slug = 'maharaj'`,
        [
          `<h2>परम पूज्य जगद्गुरु श्री रामानंदाचार्य स्वामी श्री रामललाचार्य जी महाराज</h2><p>श्री मानसपीठ खजुरीताल (जिला मैहर, म.प्र.) के पीठाधीश्वर <b>परम पूज्य जगद्गुरु श्री रामानंदाचार्य स्वामी श्री रामललाचार्य जी महाराज</b> सनातन वैदिक परम्परा, जगद्गुरु श्री रामानन्दाचार्य भगवान के दासतव सिद्धान्त (<i>"सर्वे प्रपत्तेरधिकारिणोंमताः"</i>) तथा श्रीमद्भागवत एवं श्रीरामचरितमानस के प्रकाण्ड विद्वान हैं।</p><p>महाराज श्री ने मात्र 8 वर्ष की आयु से खजुरीताल की 71 वर्ष पुरानी ऐतिहासिक <b>आदर्श रामलीला मंडली</b> में भगवान श्रीराम के पावन स्वरूप का मंचन प्रारंभ किया। सन् 1970 में पूर्व प्रधानमंत्री श्रीमती इंदिरा गांधी द्वारा मंडली को <b>राष्ट्रपति पुरस्कार</b> से सम्मानित किया गया।</p><h3>प्रमुख आध्यात्मिक संदेश</h3><ul><li><b>रामानन्द सिद्धान्त:</b> "जाति पाति पूंछे नहि कोई, हरि को भजे सो हरि का होई।"</li><li><b>गौ, संत एवं गुरुकुल सेवा:</b> श्री मानस पीठ मानव सेवा चैरिटेबल ट्रस्ट के माध्यम से गौशाला, अन्नक्षेत्र एवं वैदिक शिक्षा का संचालन।</li><li><b>नित्य वंदना एवं आरती:</b> श्री हरि मंगल गान एवं श्री सद्गुरुदेव भगवान की आरती द्वारा भक्तगण नित्य साधना लाभ प्राप्त करते हैं।</li></ul>`,
          `<h2>Param Pujya Jagadguru Shri Ramanandacharya Swami Shri Ramlalacharya Ji Maharaj</h2><p>As the Peethadheeshwar of Shri Manas Peeth Khajurital (District Maihar, M.P.), <b>Param Pujya Jagadguru Shri Ramanandacharya Swami Shri Ramlalacharya Ji Maharaj</b> is a renowned scholar of Shrimad Bhagwat Mahapuran, Shri Ramcharitmanas, and the Ramananda Vaishnava lineage.</p><p>From the age of 8, Maharaj Shri performed the sacred role of Lord Shri Ram in Khajurital's historic <b>Adarsh Ramleela Mandali</b> (established 1953), which was honored with the <b>President's Award in 1970</b>.</p>`
        ]
      );
    }

    // Add 5 gallery items if absent
    if (await tableExists(pool, 'gallery_images')) {
      let maharajCatId = null;
      let kathaCatId = null;
      if (await tableExists(pool, 'gallery_categories')) {
        const [mCat] = await pool.query("SELECT id FROM gallery_categories WHERE slug = 'maharaj-darshan' LIMIT 1");
        const [kCat] = await pool.query("SELECT id FROM gallery_categories WHERE slug = 'bhagwat-katha' LIMIT 1");
        if (mCat.length > 0) maharajCatId = mCat[0].id;
        if (kCat.length > 0) kathaCatId = kCat[0].id;
      }

      const gallerySeeds = [
        {
          catId: maharajCatId,
          titleHi: 'श्री मानसपीठ, खजुरीताल — संक्षिप्त परिचय एवं गुरु परम्परा',
          titleEn: 'Shri Manas Peeth, Khajurital — Sacred Introduction & Lineage',
          capHi: 'सन् 1918 व 1935 से स्थापित श्री रामानन्दाचार्य मानसपीठ खजुरीताल का पावन इतिहास एवं संतों की गुरु परम्परा',
          capEn: 'Historic introduction and sacred lineage of Shri Ramanandacharya Manas Peeth Khajurital',
          url: '/uploads/images/manaspeeth-khajurital-parichay.jpg'
        },
        {
          catId: kathaCatId,
          titleHi: 'आदर्श रामलीला खजुरीताल — राष्ट्रपति पुरस्कार (1970) पत्रिका सम्मान',
          titleEn: 'Adarsh Ramleela Khajurital — 1970 President Award Feature',
          capHi: 'मैहर की 71 साल पुरानी आदर्श रामलीला मंडली व 1970 राष्ट्रपति पुरस्कार पर प्रकाशित समाचार लेख',
          capEn: 'Newspaper feature on Khajurital historic Adarsh Ramleela and 1970 President Award',
          url: '/uploads/images/adarsh-ramleela-rashtrapati-puraskar.jpg'
        },
        {
          catId: maharajCatId,
          titleHi: 'श्री हरि मंगल गान — श्री मानसपीठ वंदना',
          titleEn: 'Shri Hari Mangal Gaan — Sacred Chants',
          capHi: 'ओम मंगलम् ओंकार मंगलम् — परम पूज्य महाराज श्री के पावन सानिध्य में श्री हरि मंगल गान',
          capEn: 'Om Mangalam Onkar Mangalam — Sacred Shri Hari Mangal Gaan chant',
          url: '/uploads/images/shri-hari-mangal-gaan.jpg'
        },
        {
          catId: maharajCatId,
          titleHi: 'श्री सद्गुरुदेव भगवान की आरती',
          titleEn: 'Shri Sadgurudev Bhagwan Ki Aarti',
          capHi: 'ओम जय सद्गुरु देवा, स्वामी जय गुरुवर देवा — मानसपीठ अधीश्वर आरती',
          capEn: 'Daily devotional Aarti of Shri Sadgurudev Bhagwan at Shri Manas Peeth',
          url: '/uploads/images/sadgurudev-bhagwan-aarti.jpg'
        },
        {
          catId: kathaCatId,
          titleHi: 'श्री मानसपीठ कार्यालय के आवश्यक सम्पर्क सूत्र — विशेष सूचना',
          titleEn: 'Shri Manas Peeth Office Contact Directory — Special Notice',
          capHi: 'श्री मानस पीठ मानव सेवा चैरिटेबल ट्रस्ट, खजुरीताल के सभी अधिकृत सम्पर्क सूत्र एवं व्हाट्सएप नम्बर',
          capEn: 'Authorized Ashram coordinator contact numbers and WhatsApp helpline',
          url: '/uploads/images/manaspeeth-contact-directory.jpg'
        }
      ];

      for (const g of gallerySeeds) {
        const [exists] = await pool.query('SELECT id FROM gallery_images WHERE image_url = ? LIMIT 1', [g.url]);
        if (exists.length === 0) {
          await pool.query(
            `INSERT INTO gallery_images (category_id, title_hi, title_en, caption_hi, caption_en, image_url, is_featured, display_order)
             VALUES (?, ?, ?, ?, ?, ?, 1, 0)`,
            [g.catId, g.titleHi, g.titleEn, g.capHi, g.capEn, g.url]
          );
        }
      }
    }

    // Add Special Notice for Official Office Contact Directory
    if (await tableExists(pool, 'notifications')) {
      const [existsNotif] = await pool.query(
        "SELECT id FROM notifications WHERE title_hi LIKE '%कार्यालय के आवश्यक सम्पर्क सूत्र%' LIMIT 1"
      );
      if (existsNotif.length === 0) {
        await pool.query(
          `INSERT INTO notifications (title_hi, title_en, description_hi, description_en, external_link, is_important, priority, expiry_date, is_published)
           VALUES (?, ?, ?, ?, '/contact', 1, 1, '2027-12-31', 1)`,
          [
            'विशेष सूचना: श्री मानसपीठ कार्यालय एवं महाराज श्री से सम्पर्क हेतु आवश्यक सम्पर्क सूत्र',
            'Special Notice: Essential Office Contact Numbers for Shri Manas Peeth Ashram',
            'पूज्य महाराज श्री अथवा आश्रम कार्यालय में सम्पर्क हेतु अधिकृत नम्बर: पुरुषोत्तम शर्मा (9617537440), राजकुमार सोनी (8319957027), दिव्य प्रकाश शर्मा (8269185669), शिवम सिंह चौहान (8878101990), बृजेश शुक्ला (9098973528), सूरज पाण्डेय (9691290133), बालकृष्ण तिवारी (6263807603), आश्रम व्हाट्सएप नं. (9981396782)।',
            'Authorized coordinators for Maharaj Shri and Ashram office contact: Purushottam Sharma (9617537440), Rajkumar Soni (8319957027), Divya Prakash Sharma (8269185669), Shivam Singh Chauhan (8878101990), Brijesh Shukla (9098973528), Suraj Pandey (9691290133), Balkrishna Tiwari (6263807603), Ashram WhatsApp (9981396782).'
          ]
        );
      }
    }

    await pool.query(
      'INSERT IGNORE INTO schema_migrations (migration_key) VALUES (?)',
      [HERITAGE_CONTENT_MIGRATION_KEY]
    );
    console.log(`✅ Auto-migration applied: ${HERITAGE_CONTENT_MIGRATION_KEY}`);
  }

  const ABOUT_IMG_RESTORE_KEY = '2026_12_03_restore_about_featured_img';
  const [aboutRestoreApplied] = await pool.query(
    'SELECT migration_key FROM schema_migrations WHERE migration_key = ? LIMIT 1',
    [ABOUT_IMG_RESTORE_KEY]
  );
  if (aboutRestoreApplied.length === 0) {
    if (await tableExists(pool, 'pages')) {
      await pool.query("UPDATE pages SET featured_image = '/images/krishna-conch.png' WHERE slug = 'about'");
    }
    await pool.query('INSERT IGNORE INTO schema_migrations (migration_key) VALUES (?)', [ABOUT_IMG_RESTORE_KEY]);
  }
}

module.exports = { runAutoMigrations };
