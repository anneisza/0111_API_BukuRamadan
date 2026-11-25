const express = require('express');
const cors = require('cors');
require('dotenv').config();
const authRouter = require('./routes/auth');
const authMiddleware = require('./middleware/auth');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/auth', authRouter);
app.get('/me', authMiddleware, async (req, res) => {
  const db = require('./config/db');
  const [rows] = await db.query('SELECT id, nama, email FROM users WHERE id = ?', [req.user.id]);
  res.json(rows[0]);
});

app.listen(process.env.PORT || 3000, () => {
  console.log(`API jalan di port ${process.env.PORT || 3000}`);
});