const Database = require('better-sqlite3');
const path = require('path');

const DB_PATH = path.join(__dirname, '..', 'db', 'rickandmorty.db');

const db = new Database(DB_PATH);

db.exec(`
  CREATE TABLE IF NOT EXISTS characters (
    id      INTEGER PRIMARY KEY,
    name    TEXT    NOT NULL,
    status  TEXT    NOT NULL,
    species TEXT    NOT NULL,
    origin  TEXT    NOT NULL
  )
`);

module.exports = db;
