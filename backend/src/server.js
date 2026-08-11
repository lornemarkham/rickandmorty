const express = require('express');
const charactersRouter = require('./routes/characters');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.urlencoded({ extended: true }));

app.use('/characters', charactersRouter);

// Generic error handler — returns JSON instead of HTML for API errors
app.use((err, req, res, next) => { // eslint-disable-line no-unused-vars
  console.error(err.message);
  res.status(500).json({ error: err.message });
});

app.listen(PORT, () => {
  console.log(`Rick & Morty API running on http://localhost:${PORT}`);
});
