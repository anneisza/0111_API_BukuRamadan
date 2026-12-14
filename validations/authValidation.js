const { body } = require('express-validator');
const validateRequest = require('../middleware/validateRequestMiddleware');

const validateRegister = [
  body('nama')
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Nama wajib 2–100 karakter.'),
  body('username')
    .trim()
    .toLowerCase()
    .isLength({ min: 3, max: 50 })
    .withMessage('Username wajib 3–50 karakter.')
    .matches(/^\S+$/)
    .withMessage('Username tidak boleh mengandung spasi.'),
  body('email')
    .trim()
    .toLowerCase()
    .isEmail()
    .withMessage('Format email tidak valid.')
    .isLength({ max: 150 })
    .withMessage('Email maksimal 150 karakter.'),
  body('password')
    .isLength({ min: 6 })
    .withMessage('Password minimal 6 karakter.'),
  validateRequest,
];

const validateLogin = [
  body().custom((_, { req }) => {
    const loginKey = req.body?.identifier || req.body?.email || req.body?.username;
    if (typeof loginKey !== 'string' || loginKey.trim() === '') {
      throw new Error('Email atau username wajib diisi.');
    }
    req.body.loginKey = loginKey.trim().toLowerCase();
    return true;
  }),
  body('password').notEmpty().withMessage('Password wajib diisi.'),
  validateRequest,
];

module.exports = {
  validateRegister,
  validateLogin,
};
