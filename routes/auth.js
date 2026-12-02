const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const db = require('../config/db');
const router = express.Router();

function signAccess(user) {
  return jwt.sign({ id: user.id, email: user.email },
    process.env.JWT_ACCESS_SECRET, { expiresIn: process.env.ACCESS_TOKEN_TTL });
}

function signRefresh(user) {
  return jwt.sign({ id: user.id },
    process.env.JWT_REFRESH_SECRET,
    { expiresIn: `${process.env.REFRESH_TOKEN_TTL_DAYS}d` });
}

function hashToken(t) {
  return crypto.createHash('sha256').update(t).digest('hex');
}

router.post('/register', async (req, res) => {
  const { nama, email, password } = req.body;
  if (!nama || !email || !password || password.length < 8) {
    return res.status(400).json({ message: 'Data tidak valid' });
  }
  try {
    const hash = await bcrypt.hash(password, 10);
    // Gunakan RETURNING id untuk mendapatkan ID baru di PostgreSQL
    const result = await db.query(
      'INSERT INTO users (nama, email, password_hash) VALUES ($1, $2, $3) RETURNING id, nama, email',
      [nama, email, hash]
    );
    // Ambil data user baru dari result.rows[0]
    res.status(201).json(result.rows[0]);
  } catch (e) {
    // 23505 adalah kode error unique violation di PostgreSQL
    if (e.code === '23505') return res.status(400).json({ message: 'Email sudah dipakai' });
    res.status(500).json({ message: 'Server error' });
  }
});

router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  const result = await db.query('SELECT * FROM users WHERE email = $1', [email]);
  const user = result.rows[0];
  if (!user) return res.status(401).json({ message: 'Email atau password salah' });
  
  const ok = await bcrypt.compare(password, user.password_hash);
  if (!ok) return res.status(401).json({ message: 'Email atau password salah' });

  const access = signAccess(user);
  const refresh = signRefresh(user);
  const exp = new Date(Date.now() + Number(process.env.REFRESH_TOKEN_TTL_DAYS) * 86400000);
  
  await db.query(
    'INSERT INTO refresh_tokens (user_id, token_hash, expires_at) VALUES ($1, $2, $3)',
    [user.id, hashToken(refresh), exp]
  );
  
  res.json({ access_token: access, refresh_token: refresh });
});

router.post('/refresh', async (req, res) => {
  const { refresh_token } = req.body;
  if (!refresh_token) return res.status(401).json({ message: 'Refresh token tidak ada' });
  
  try {
    const payload = jwt.verify(refresh_token, process.env.JWT_REFRESH_SECRET);
    const result = await db.query(
      'SELECT * FROM refresh_tokens WHERE user_id = $1 AND token_hash = $2 AND revoked = false AND expires_at > NOW()',
      [payload.id, hashToken(refresh_token)]
    );
    
    if (result.rows.length === 0) return res.status(401).json({ message: 'Refresh token tidak valid' });
    
    const user = { id: payload.id };
    res.json({ access_token: signAccess(user) });
  } catch (e) {
    res.status(401).json({ message: 'Refresh token tidak valid' });
  }
});

router.post('/logout', async (req, res) => {
  const { refresh_token } = req.body;
  if (refresh_token) {
    await db.query('UPDATE refresh_tokens SET revoked = true WHERE token_hash = $1',
      [hashToken(refresh_token)]);
  }
  res.json({ message: 'Logout' });
});

module.exports = router;