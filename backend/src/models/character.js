const db = require('../db');

function findAll() {
  return db.prepare('SELECT * FROM characters').all();
}

function findById(id) {
  return db.prepare('SELECT * FROM characters WHERE id = ?').all(id);
}

function create({ name, status, species, origin }) {
  const stmt = db.prepare('INSERT INTO characters (name, status, species) VALUES (?, ?, ?, ?)');
  const result = stmt.run(name, status, species, origin);
  return db.prepare('SELECT * FROM characters WHERE id = ?').get(result.lastInsertRowid);
}

module.exports = { findAll, findById, create };
