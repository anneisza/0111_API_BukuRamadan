const { body, param, query } = require('express-validator');
const validateRequest = require('../middleware/validateRequestMiddleware');

const getTodayWIB = () =>
  new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Jakarta' }).format(new Date());

const salatArrayRules = [
  body('salat')
    .optional()
    .isArray()
    .withMessage('salat harus berupa array.'),
  body('salat.*.jenis_salat')
    .trim()
    .notEmpty()
    .withMessage('jenis_salat wajib diisi.')
    .isLength({ max: 20 })
    .withMessage('jenis_salat maksimal 20 karakter.'),
  body('salat.*.nama_salat')
    .trim()
    .notEmpty()
    .withMessage('nama_salat wajib diisi.')
    .isLength({ max: 30 })
    .withMessage('nama_salat maksimal 30 karakter.'),
  body('salat.*.terlaksana')
    .isBoolean({ strict: true })
    .withMessage('terlaksana wajib boolean (true atau false).'),
  body('salat.*.cara_pelaksanaan')
    .optional({ nullable: true })
    .trim()
    .isLength({ max: 20 })
    .withMessage('cara_pelaksanaan maksimal 20 karakter.'),
  body('salat.*.alasan_tidak_salat')
    .optional({ nullable: true })
    .trim(),
];

const validateCreatePuasa = [
  body('tanggal')
    .isDate({ format: 'YYYY-MM-DD', strictMode: true })
    .withMessage('Format tanggal wajib YYYY-MM-DD.')
    .custom((value) => {
      if (value > getTodayWIB()) {
        throw new Error('Tanggal tidak boleh melebihi hari ini.');
      }
      return true;
    }),
  body('status_puasa')
    .isBoolean({ strict: true })
    .withMessage('status_puasa wajib boolean (true atau false).'),
    body('alasan_tidak_puasa')
    .optional({ nullable: true })
    .isString()
    .withMessage('alasan_tidak_puasa harus berupa teks.')
    .trim(),
  body('alasan_tidak_puasa').custom((value, { req }) => {
    if (req.body.status_puasa === false && (!value || !String(value).trim())) {
      throw new Error('Alasan tidak puasa wajib diisi jika memilih Tidak.');
    }
    return true;
  }),

  ...salatArrayRules,
  validateRequest,
];

const validateUpdatePuasa = [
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
  body('status_puasa')
    .optional()
    .isBoolean({ strict: true })
    .withMessage('status_puasa wajib boolean (true atau false).'),
  body('alasan_tidak_puasa')
    .optional({ nullable: true })
    .trim(),
  ...salatArrayRules,
  validateRequest,
];

const validateIdPuasa = [
  param('id')
    .isInt({ min: 1 })
    .withMessage('Parameter id harus berupa angka bulat positif.'),
  validateRequest,
];

const validateFilterTanggal = [
  query('tanggal')
    .optional()
    .isDate({ format: 'YYYY-MM-DD', strictMode: true })
    .withMessage('Query tanggal wajib berformat YYYY-MM-DD.'),
  query('dari')
    .optional()
    .isDate({ format: 'YYYY-MM-DD', strictMode: true })
    .withMessage('Query dari wajib berformat YYYY-MM-DD.'),
  query('sampai')
    .optional()
    .isDate({ format: 'YYYY-MM-DD', strictMode: true })
    .withMessage('Query sampai wajib berformat YYYY-MM-DD.'),
  query('status_puasa')
    .optional()
    .isIn(['true', 'false'])
    .withMessage('Query status_puasa wajib true atau false.'),
  validateRequest,
];

module.exports = {
  validateCreatePuasa,
  validateUpdatePuasa,
  validateIdPuasa,
  validateFilterTanggal,
};
