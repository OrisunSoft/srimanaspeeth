const multer = require('multer');
const path = require('path');
const fs = require('fs');

function resolveUploadBasePath() {
  const frontendPublicFromCwd = path.join(process.cwd(), 'public', 'uploads');
  if (fs.existsSync(path.join(process.cwd(), 'public'))) {
    return frontendPublicFromCwd;
  }
  const frontendPublicFromRoot = path.join(process.cwd(), 'frontend', 'public', 'uploads');
  if (fs.existsSync(path.join(process.cwd(), 'frontend', 'public'))) {
    return frontendPublicFromRoot;
  }
  return path.join(__dirname, '../public/uploads');
}

const uploadBasePath = resolveUploadBasePath();
const imageDir = path.join(uploadBasePath, 'images');
const docDir = path.join(uploadBasePath, 'documents');

// Ensure upload directories exist (non-fatal on read-only host filesystems)
[imageDir, docDir].forEach(dir => {
  try {
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
  } catch (err) {
    console.warn('Upload directory init warning:', err.message);
  }
});

function buildSafeFilename(originalName) {
  const ext = path.extname(originalName || '').toLowerCase();
  const cleanName = path.basename(originalName || 'upload', ext)
    .replace(/[^a-zA-Z0-9_-]/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 40) || 'upload';
  const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E6);
  return `${cleanName}-${uniqueSuffix}${ext}`;
}

const fileFilter = function (req, file, cb) {
  const allowedImageMimes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/svg+xml'];
  const allowedDocMimes = ['application/pdf'];

  if (allowedImageMimes.includes(file.mimetype) || allowedDocMimes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('अमान्य फाइल प्रकार! केवल JPG, PNG, WEBP, GIF, SVG या PDF फाइलें ही स्वीकृत हैं।'), false);
  }
};

const pool = require('../config/database');

const rawUpload = multer({
  storage: multer.memoryStorage(),
  fileFilter: fileFilter,
  limits: {
    fileSize: 15 * 1024 * 1024 // 15MB limit
  }
});

let tableEnsured = false;
async function ensureUploadedFilesTable() {
  if (tableEnsured) return;
  await pool.query(`
    CREATE TABLE IF NOT EXISTS uploaded_files (
      id INT AUTO_INCREMENT PRIMARY KEY,
      filename VARCHAR(255) NOT NULL UNIQUE,
      folder VARCHAR(50) NOT NULL DEFAULT 'images',
      mime_type VARCHAR(100) NOT NULL,
      data LONGBLOB NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  `);
  tableEnsured = true;
}

async function persistUploadedFiles(req) {
  const files = [];
  if (req.file) files.push(req.file);
  if (Array.isArray(req.files)) files.push(...req.files);
  else if (req.files && typeof req.files === 'object') {
    for (const arr of Object.values(req.files)) {
      if (Array.isArray(arr)) files.push(...arr);
    }
  }
  if (files.length === 0) return;

  await ensureUploadedFilesTable();

  for (const f of files) {
    if (!f.buffer) continue;
    const folder = f.mimetype === 'application/pdf' ? 'documents' : 'images';
    const targetDir = folder === 'documents' ? docDir : imageDir;
    f.filename = f.filename || buildSafeFilename(f.originalname);
    f.destination = targetDir;
    f.path = path.join(targetDir, f.filename);

    await pool.query(
      `INSERT INTO uploaded_files (filename, folder, mime_type, data)
       VALUES (?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE mime_type = VALUES(mime_type), data = VALUES(data)`,
      [f.filename, folder, f.mimetype, f.buffer]
    );

    // Best-effort local disk cache write (non-fatal if container filesystem is read-only)
    try {
      if (!fs.existsSync(targetDir)) {
        fs.mkdirSync(targetDir, { recursive: true });
      }
      fs.writeFileSync(f.path, f.buffer);
    } catch (diskErr) {
      console.warn('Disk cache write warning:', diskErr.message);
    }
  }
}

function wrapMulter(mw) {
  return (req, res, next) => {
    mw(req, res, async (err) => {
      if (err) return next(err);
      try {
        await persistUploadedFiles(req);
        next();
      } catch (persistErr) {
        next(persistErr);
      }
    });
  };
}

async function deleteUploadedFile(fileUrl) {
  if (!fileUrl || !fileUrl.startsWith('/uploads/')) return;
  const filename = path.basename(fileUrl);
  const folder = fileUrl.includes('/documents/') ? 'documents' : 'images';
  const candidateDirs = [
    path.join(process.cwd(), 'public', 'uploads', folder),
    path.join(process.cwd(), 'frontend', 'public', 'uploads', folder),
    path.join(__dirname, '../public/uploads', folder),
    path.join(__dirname, '../../backend/uploads', folder)
  ];
  for (const dir of candidateDirs) {
    const target = path.join(dir, filename);
    if (fs.existsSync(target)) {
      try { fs.unlinkSync(target); } catch (_) {}
    }
  }
  try {
    await pool.query('DELETE FROM uploaded_files WHERE filename = ?', [filename]);
  } catch (_) {}
}

module.exports = {
  single: (field) => wrapMulter(rawUpload.single(field)),
  array: (field, maxCount) => wrapMulter(rawUpload.array(field, maxCount)),
  fields: (fields) => wrapMulter(rawUpload.fields(fields)),
  any: () => wrapMulter(rawUpload.any()),
  deleteUploadedFile
};
