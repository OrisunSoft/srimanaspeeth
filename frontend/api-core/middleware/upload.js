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

// Ensure upload directories exist
[imageDir, docDir].forEach(dir => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
});

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    if (file.mimetype === 'application/pdf') {
      cb(null, docDir);
    } else {
      cb(null, imageDir);
    }
  },
  filename: function (req, file, cb) {
    const ext = path.extname(file.originalname).toLowerCase();
    const cleanName = path.basename(file.originalname, ext)
      .replace(/[^a-zA-Z0-9_-]/g, '_')
      .slice(0, 40);
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E6);
    cb(null, `${cleanName}-${uniqueSuffix}${ext}`);
  }
});

const fileFilter = function (req, file, cb) {
  const allowedImageMimes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/svg+xml'];
  const allowedDocMimes = ['application/pdf'];

  if (allowedImageMimes.includes(file.mimetype) || allowedDocMimes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('अमान्य फाइल प्रकार! केवल JPG, PNG, WEBP, GIF, SVG या PDF फाइलें ही स्वीकृत हैं।'), false);
  }
};

const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: {
    fileSize: 15 * 1024 * 1024 // 15MB limit
  }
});

module.exports = upload;
