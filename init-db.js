const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./data/recipes.db');

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS recipes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      category TEXT NOT NULL,
      ingredients TEXT NOT NULL,
      instructions TEXT NOT NULL
    )
  `);

  console.log("Database initialized.");
});

db.close();
