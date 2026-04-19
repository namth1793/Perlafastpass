const express = require('express');
const router = express.Router();
const db = require('../db/database');

router.get('/', (req, res) => {
  const { category, featured, search, limit = 12, offset = 0 } = req.query;
  let query = 'SELECT * FROM tours WHERE 1=1';
  const params = [];

  if (category && category !== 'all') {
    query += ' AND category = ?';
    params.push(category);
  }
  if (featured === '1') {
    query += ' AND featured = 1';
  }
  if (search) {
    query += ' AND (name LIKE ? OR location LIKE ?)';
    params.push(`%${search}%`, `%${search}%`);
  }

  const total = db.prepare(query.replace('SELECT *', 'SELECT COUNT(*) as count')).get(...params).count;
  query += ' ORDER BY featured DESC, id ASC LIMIT ? OFFSET ?';
  params.push(parseInt(limit), parseInt(offset));

  const tours = db.prepare(query).all(...params);
  res.json({ tours, total, limit: parseInt(limit), offset: parseInt(offset) });
});

router.get('/:id', (req, res) => {
  const tour = db.prepare('SELECT * FROM tours WHERE id = ?').get(req.params.id);
  if (!tour) return res.status(404).json({ error: 'Tour not found' });
  res.json(tour);
});

module.exports = router;
