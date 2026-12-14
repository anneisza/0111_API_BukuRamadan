const fs = require('fs');
const path = require('path');
const multer = require('multer');

const UPLOAD_DIR = path.join(__dirname, '..', 'uploads');
fs.mkdirSync(UPLOAD_DIR, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, UPLOAD_DIR);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const uniqueName = `${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`;
    cb(null, uniqueName);
  },
});

const fileFilter = (req, file, cb) => {
  const allowed = ['image/jpeg', 'image/png', 'image/webp'];
  if (!allowed.includes(file.mimetype)) {
    const err = new Error('Format foto wajib JPG, PNG, atau WEBP.');
    err.status = 400;
    return cb(err, false);
  }
  return cb(null, true);
};

const uploadFoto = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 },
});

const handleUploadSingle = (fieldName) => (req, res, next) => {
  uploadFoto.single(fieldName)(req, res, (err) => {
    if (err) {
      return res.status(err.status || 400).json({
        message: err.message || 'Gagal mengunggah foto.',
      });
    }
    return next();
  });
};

module.exports = {
  handleUploadSingle,
};
