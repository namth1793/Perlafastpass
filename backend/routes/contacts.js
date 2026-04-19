const express = require('express');
const router = express.Router();
const db = require('../db/database');

router.post('/', (req, res) => {
  const { full_name, email, phone, subject, message } = req.body;
  if (!full_name || !email || !message) {
    return res.status(400).json({ error: 'Vui lòng điền đầy đủ thông tin bắt buộc.' });
  }
  const result = db.prepare(
    'INSERT INTO contacts (full_name, email, phone, subject, message) VALUES (?, ?, ?, ?, ?)'
  ).run(full_name, email, phone || null, subject || null, message);
  res.json({ success: true, id: result.lastInsertRowid, message: 'Cảm ơn bạn đã liên hệ! Chúng tôi sẽ phản hồi sớm nhất.' });
});

router.get('/', (req, res) => {
  const contacts = db.prepare('SELECT * FROM contacts ORDER BY created_at DESC').all();
  res.json(contacts);
});

router.post('/subscribe', (req, res) => {
  const { email } = req.body;
  if (!email) return res.status(400).json({ error: 'Email không hợp lệ.' });
  try {
    db.prepare('INSERT INTO subscribers (email) VALUES (?)').run(email);
    res.json({ success: true, message: 'Đăng ký nhận tin thành công!' });
  } catch {
    res.status(400).json({ error: 'Email đã đăng ký.' });
  }
});

module.exports = router;
