const { body, query } = require('express-validator');
const validateRequest = require('../middleware/validateRequestMiddleware');

const validateTahunQuery = [
  query('tahun')
    .optional()
    .isInt({ min: 2020, max: 2100 })
    .withMessage('Query tahun wajib angka tahun yang valid (contoh: 2026).'),
  validateRequest,
];

const validateUploadFotoLaporan = [
  body('tahun_ramadan')
    .optional()
    .isInt({ min: 2020, max: 2100 })
    .withMessage('tahun_ramadan wajib angka tahun yang valid (contoh: 2026).'),
  validateRequest,
];

const validateEksporLaporan = [
  body('tahun_ramadan')
    .optional()
    .isInt({ min: 2020, max: 2100 })
    .withMessage('tahun_ramadan wajib angka tahun yang valid (contoh: 2026).'),
  validateRequest,
];

module.exports = {
  validateTahunQuery,
  validateUploadFotoLaporan,
  validateEksporLaporan,
};
