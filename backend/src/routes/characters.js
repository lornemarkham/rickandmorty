const express = require('express');
const db = require('../db');

const router = express.Router();

// GET /characters — returns all characters
router.get('/', (req, res) => {
  const rows = db.prepare('SELECT * FROM characters').all();
  res.json(rows);
});

// GET /characters/:id — returns a single character by ID
// BUG #2: .all() is used instead of .get(), so it always returns an array
// instead of a single object, and missing characters are never 404'd.
router.get('/:id', (req, res) => {
  const row = db.prepare('SELECT * FROM characters WHERE id = ?').all(req.params.id);
  res.json(row);
});

// POST /characters — creates a new character
// BUG #3: the INSERT statement has 3 columns but 4 ? placeholders (origin is
// listed as a placeholder but not in the column list), causing a runtime error.
router.post('/', (req, res, next) => {
  const { name, status, species, origin } = req.body;

  if (!name || !status || !species || !origin) {
    return res.status(400).json({ error: 'name, status, species, and origin are required' });
  }

  try {
    const stmt = db.prepare('INSERT INTO characters (name, status, species) VALUES (?, ?, ?, ?)');
    const result = stmt.run(name, status, species, origin);

    const created = db.prepare('SELECT * FROM characters WHERE id = ?').get(result.lastInsertRowid);
    res.status(201).json(created);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
