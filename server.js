const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
const PORT = 3000;

const db = new sqlite3.Database('./data/recipes.db');

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Get all recipes
app.get('/api/recipes', (req, res) => {
  db.all('SELECT * FROM recipes', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// Add recipe
app.post('/api/recipes', (req, res) => {
  const { title, category, ingredients, instructions } = req.body;

  const sql = `
    INSERT INTO recipes (title, category, ingredients, instructions)
    VALUES (?, ?, ?, ?)
  `;

  db.run(sql, [title, category, ingredients, instructions], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ id: this.lastID });
  });
});

app.put('/api/recipes/:id', (req, res) => {
  const { title, category, ingredients, instructions } = req.body;

  const sql = `
    UPDATE recipes
    SET title = ?, category = ?, ingredients = ?, instructions = ?
    WHERE id = ?
  `;

  db.run(sql, [title, category, ingredients, instructions, req.params.id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ updated: this.changes });
  });
});

// Delete recipe
app.delete('/api/recipes/:id', (req, res) => {
  db.run('DELETE FROM recipes WHERE id = ?', [req.params.id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ deleted: this.changes });
  });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
