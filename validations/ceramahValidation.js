const { body, param, query } = require('express-validator');
const validateRequest = require('../middleware/validateRequestMiddleware');

const ALLOWED_JENIS_CERAMAH = ['Ceramah Tarawih', 'Kultum Subuh'];

const getTodayWIB = () =>
  new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Jakarta' }).format(new Date());

const validateCreateCeramah = [
  body('tanggal')
    .isDate({ format: 'YYYY-MM-DD', strictMode: true })
    .withMessage('Format tanggal wajib YYYY-MM-DD.')
    .custom((value) => {
      if (value > getTodayWIB()) {
        throw new Error('Tanggal tidak boleh melebihi hari ini.');
      }
      return true;
    }),
  body('jenis_ceramah')
    .trim()
    .isIn(ALLOWED_JENIS_CERAMAH)
    .withMessage('jenis_ceramah wajib Ceramah Tarawih atau Kultum Subuh.'),
  body('nama_masjid')
    .optional({ values: 'falsy' })
    .trim()
    .isLength({ max: 150 })
    .withMessage('nama_masjid maksimal 150 karakter.'),
  body('nama_imam')
    .optional({ values: 'falsy' })
    .trim()
    .isLength({ max: 100 })
    .withMessage('nama_imam maksimal 100 karakter.'),
  body('nama_penceramah')
    .optional({ values: 'falsy' })
    .trim()
    .isLength({ max: 100 })
    .withMessage('nama_penceramah maksimal 100 karakter.'),
  body('judul')
    .trim()
    .notEmpty()
    .withMessage('judul wajib diisi.')
    .isLength({ max: 200 })
    .withMessage('judul maksimal 200 karakter.'),
  body('ringkasan')
    .optional({ values: 'falsy' })
    .isString()
    .withMessage('ringkasan harus berupa teks.')
    .trim(),
  validateRequest,
];

const validateUpdateCeramah = [
  param('id')
    .isInt({ min: 1 })
    .withMessage('Parameter id harus berupa angka bulat positif.'),
  body('tanggal')
    .optional()
    .isDate({ format: 'YYYY-MM-DD', strictMode: true })
    .withMessage('Format tanggal wajib YYYY-MM-DD.')
    .custom((value) => {
      if (value > getTodayWIB()) {
        throw new Error('Tanggal tidak boleh melebihi hari ini.');
      }
      return true;
    }),
  body('jenis_ceramah')
    .optional()
    .trim()
    .isIn(ALLOWED_JENIS_CERAMAH)
    .withMessage('jenis_ceramah wajib Ceramah Tarawih atau Kultum Subuh.'),
  body('nama_masjid')
    .optional({ values: 'falsy' })
    .trim()
    .isLength({ max: 150 })
    .withMessage('nama_masjid maksimal 150 karakter.'),
  body('nama_imam')
    .optional({ values: 'falsy' })
    .trim()
    .isLength({ max: 100 })
    .withMessage('nama_imam maksimal 100 karakter.'),
  body('nama_penceramah')
    .optional({ values: 'falsy' })
    .trim()
    .isLength({ max: 100 })
    .withMessage('nama_penceramah maksimal 100 karakter.'),
  body('judul')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('judul tidak boleh kosong.')
    .isLength({ max: 200 })
    .withMessage('judul maksimal 200 karakter.'),
  body('ringkasan')
    .optional({ values: 'falsy' })
    .isString()
    .withMessage('ringkasan harus berupa teks.')
    .trim(),
  validateRequest,
];

const validateIdCeramah = [
  param('id')
    .isInt({ min: 1 })
    .withMessage('Parameter id harus berupa angka bulat positif.'),
  validateRequest,
];

const validateFilterCeramah = [
  query('search')
    .optional()
    .trim()
    .isLength({ max: 200 })
    .withMessage('Query search maksimal 200 karakter.'),
  query('tanggal')
    .optional()
    .isDate({ format: 'YYYY-MM-DD', strictMode: true })
    .withMessage('Query tanggal wajib berformat YYYY-MM-DD.'),
  query('jenis_ceramah')
    .optional()
    .trim()
    .isIn(ALLOWED_JENIS_CERAMAH)
    .withMessage('Query jenis_ceramah wajib Ceramah Tarawih atau Kultum Subuh.'),
  validateRequest,
];

module.exports = {
  validateCreateCeramah,
  validateUpdateCeramah,
  validateIdCeramah,
  validateFilterCeramah,
};
