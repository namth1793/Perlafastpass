const express = require('express');
const router = express.Router();
const db = require('../db/database');

router.get('/', (req, res) => {
  const { limit = 8, offset = 0 } = req.query;
  const total = db.prepare('SELECT COUNT(*) as count FROM testimonials').get().count;
  const items = db.prepare('SELECT * FROM testimonials ORDER BY id DESC LIMIT ? OFFSET ?').all(parseInt(limit), parseInt(offset));
  res.json({ testimonials: items, total });
});

module.exports = router;
