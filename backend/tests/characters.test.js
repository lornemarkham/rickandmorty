const request = require('supertest');

// jest.mock is hoisted before imports, so we set up the DB inside the factory.
jest.mock('../src/db', () => {
  const Database = require('better-sqlite3');
  const db = new Database(':memory:');

  db.exec(`
    CREATE TABLE characters (
      id      INTEGER PRIMARY KEY AUTOINCREMENT,
      name    TEXT NOT NULL,
      status  TEXT NOT NULL,
      species TEXT NOT NULL,
      origin  TEXT NOT NULL
    )
  `);

  const seed = db.prepare(
    'INSERT INTO characters (name, status, species, origin) VALUES (?, ?, ?, ?)'
  );

  db.transaction(() => {
    seed.run('Rick Sanchez',  'Alive',   'Human', 'Earth (C-137)');
    seed.run('Morty Smith',   'Alive',   'Human', 'unknown');
    seed.run('Alien Googah',  'Dead',    'Alien', 'unknown');
    seed.run('Alien Morty',   'unknown', 'Alien', 'unknown');
    seed.run('Antenna Morty', 'Alive',   'Human', 'unknown');
  })();

  return db;
});

const app = require('../src/app');

// ---------------------------------------------------------------------------
// Bug #1 — JSON body parsing
// ---------------------------------------------------------------------------
describe('Bug #1 — JSON body parsing', () => {
  test('POST /characters parses a JSON body and returns 201', async () => {
    const res = await request(app)
      .post('/characters')
      .send({ name: 'Evil Morty', status: 'Alive', species: 'Human', origin: 'unknown' });

    expect(res.status).toBe(201);
    expect(res.body).toMatchObject({ name: 'Evil Morty', status: 'Alive' });
  });

  test('POST /characters returns 400 when body fields are missing', async () => {
    const res = await request(app)
      .post('/characters')
      .send({ name: 'Incomplete' });

    expect(res.status).toBe(400);
  });
});

// ---------------------------------------------------------------------------
// Bug #2 — GET /characters/:id response shape and 404 handling
// ---------------------------------------------------------------------------
describe('Bug #2 — GET /characters/:id', () => {
  test('returns a single object, not an array', async () => {
    const res = await request(app).get('/characters/1');

    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(false);
    expect(res.body).toHaveProperty('id', 1);
    expect(res.body).toHaveProperty('name');
  });

  test('returns 404 for an ID that does not exist', async () => {
    const res = await request(app).get('/characters/999');

    expect(res.status).toBe(404);
  });
});

// ---------------------------------------------------------------------------
// Bug #3 — POST /characters INSERT statement
// ---------------------------------------------------------------------------
describe('Bug #3 — POST /characters persists all fields', () => {
  test('created character includes origin in the response', async () => {
    const res = await request(app)
      .post('/characters')
      .send({ name: 'Bird Person', status: 'Dead', species: 'Alien', origin: 'Bird World' });

    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty('origin', 'Bird World');
  });

  test('created character can be retrieved by ID', async () => {
    const create = await request(app)
      .post('/characters')
      .send({ name: 'Mr. Meeseeks', status: 'Alive', species: 'Humanoid', origin: 'Meeseeks Box' });

    expect(create.status).toBe(201);

    const get = await request(app).get(`/characters/${create.body.id}`);
    expect(get.status).toBe(200);
    expect(get.body).toMatchObject({ name: 'Mr. Meeseeks', origin: 'Meeseeks Box' });
  });
});

// ---------------------------------------------------------------------------
// Part 2 — Filtering
// ---------------------------------------------------------------------------
describe('Part 2 — GET /characters filtering', () => {
  test('returns all characters when no query params are provided', async () => {
    const res = await request(app).get('/characters');

    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
  });

  test('?name= filters by partial, case-insensitive name match', async () => {
    const res = await request(app).get('/characters?name=rick');

    expect(res.status).toBe(200);
    expect(res.body.length).toBeGreaterThan(0);
    res.body.forEach((c) => {
      expect(c.name.toLowerCase()).toContain('rick');
    });
  });

  test('?status= filters by exact status match', async () => {
    const res = await request(app).get('/characters?status=Alive');

    expect(res.status).toBe(200);
    expect(res.body.length).toBeGreaterThan(0);
    res.body.forEach((c) => {
      expect(c.status).toBe('Alive');
    });
  });

  test('?name= and ?status= can be combined', async () => {
    const res = await request(app).get('/characters?name=morty&status=Alive');

    expect(res.status).toBe(200);
    expect(res.body.length).toBeGreaterThan(0);
    res.body.forEach((c) => {
      expect(c.name.toLowerCase()).toContain('morty');
      expect(c.status).toBe('Alive');
    });
  });

  test('returns an empty array (not 404) when no characters match', async () => {
    const res = await request(app).get('/characters?name=zzznotacharacter');

    expect(res.status).toBe(200);
    expect(res.body).toEqual([]);
  });
});
