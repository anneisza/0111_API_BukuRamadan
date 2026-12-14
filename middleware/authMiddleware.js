const jwt = require('jsonwebtoken');

const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization || '';

  if (!authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      message: 'Authorization token tidak ditemukan atau format harus Bearer <token>.',
    });
  }

  const token = authHeader.slice(7).trim();

  if (!token) {
    return res.status(401).json({
      message: 'Token tidak boleh kosong.',
    });
  }

  try {
    req.user = jwt.verify(token, process.env.JWT_ACCESS_SECRET);
    return next();
  } catch (error) {
    return res.status(401).json({
      message: 'Token tidak valid atau telah kedaluwarsa.',
    });
  }

};

module.exports = authMiddleware;
