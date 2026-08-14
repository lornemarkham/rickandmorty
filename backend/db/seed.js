/**
 * seed.js — populates rickandmorty.db with sample characters.
 * Run with: npm run seed
 */

const Database = require('better-sqlite3');
const path = require('path');

const DB_PATH = path.join(__dirname, 'rickandmorty.db');
const db = new Database(DB_PATH);

db.exec(`
  CREATE TABLE IF NOT EXISTS characters (
    id      INTEGER PRIMARY KEY,
    name    TEXT NOT NULL,
    status  TEXT NOT NULL,
    species TEXT NOT NULL,
    origin  TEXT NOT NULL
  )
`);

// Wipe existing rows so the script is idempotent
db.exec('DELETE FROM characters');

const characters = [
  { id: 1,  name: 'Rick Sanchez',         status: 'Alive', species: 'Human',   origin: 'Earth (C-137)' },
  { id: 2,  name: 'Morty Smith',           status: 'Alive', species: 'Human',   origin: 'unknown' },
  { id: 3,  name: 'Summer Smith',          status: 'Alive', species: 'Human',   origin: 'Earth (Replacement Dimension)' },
  { id: 4,  name: 'Beth Smith',            status: 'Alive', species: 'Human',   origin: 'Earth (Replacement Dimension)' },
  { id: 5,  name: 'Jerry Smith',           status: 'Alive', species: 'Human',   origin: 'Earth (Replacement Dimension)' },
  { id: 6,  name: 'Abadango Cluster Princess', status: 'Alive', species: 'Alien', origin: 'Abadango' },
  { id: 7,  name: 'Abradolf Lincler',      status: 'unknown', species: 'Human', origin: 'Earth (Replacement Dimension)' },
  { id: 8,  name: 'Adjudicator Rick',      status: 'Dead',  species: 'Human',   origin: 'unknown' },
  { id: 9,  name: 'Agency Director',       status: 'Dead',  species: 'Human',   origin: 'Earth (Replacement Dimension)' },
  { id: 10, name: 'Alan Rails',            status: 'Dead',  species: 'Human',   origin: 'Earth (Replacement Dimension)' },
  { id: 11, name: 'Albert Einstein',       status: 'Dead',  species: 'Human',   origin: 'Earth (C-137)' },
  { id: 12, name: 'Alexander',             status: 'Dead',  species: 'Human',   origin: 'Earth (C-137)' },
  { id: 13, name: 'Alien Googah',          status: 'Dead',  species: 'Alien',   origin: 'unknown' },
  { id: 14, name: 'Alien Morty',           status: 'unknown', species: 'Alien', origin: 'unknown' },
  { id: 15, name: 'Alien Rick',            status: 'unknown', species: 'Alien', origin: 'unknown' },
  { id: 16, name: 'Amish Cyborg',          status: 'Dead',  species: 'Humanoid', origin: 'Earth (Replacement Dimension)' },
  { id: 17, name: 'Annie',                 status: 'Alive', species: 'Human',   origin: 'Earth (Replacement Dimension)' },
  { id: 18, name: 'Antenna Morty',         status: 'Alive', species: 'Human',   origin: 'unknown' },
  { id: 19, name: 'Antenna Rick',          status: 'unknown', species: 'Human', origin: 'unknown' },
  { id: 20, name: 'Ants in my Eyes Johnson', status: 'unknown', species: 'Human', origin: 'Earth (Replacement Dimension)' },
];

const insert = db.prepare(
  'INSERT INTO characters (id, name, status, species, origin) VALUES (?, ?, ?, ?, ?)'
);

const insertAll = db.transaction((rows) => {
  for (const c of rows) {
    insert.run(c.id, c.name, c.status, c.species, c.origin);
  }
});

insertAll(characters);

console.log(`Seeded ${characters.length} characters into ${DB_PATH}`);
db.close();
