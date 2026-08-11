const Character = require('../models/character');

function getAll(req, res) {
  const characters = Character.findAll();
  res.json(characters);
}

function getOne(req, res) {
  const character = Character.findById(req.params.id);
  res.json(character);
}

function create(req, res, next) {
  const { name, status, species, origin } = req.body;

  if (!name || !status || !species || !origin) {
    return res.status(400).json({ error: 'name, status, species, and origin are required' });
  }

  try {
    const character = Character.create({ name, status, species, origin });
    res.status(201).json(character);
  } catch (err) {
    next(err);
  }
}

module.exports = { getAll, getOne, create };
