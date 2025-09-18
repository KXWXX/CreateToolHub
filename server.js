const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const app = express();
const port = 3000;

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Create or connect to SQLite database
const db = new sqlite3.Database('app.db', (err) => {
  if (err) {
    console.error('Error opening database:', err.message);
  } else {
    console.log('Connected to the SQLite database.');
    // Create tables if they don't exist
    db.run(`CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE,
      email TEXT UNIQUE,
      password TEXT
    )`);
    db.run(`CREATE TABLE IF NOT EXISTS comments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      category TEXT,
      comment TEXT,
      username TEXT,
      timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);
  }
});

// API for Sign Up
app.post('/api/signup', (req, res) => {
  const { username, email, password } = req.body;
  if (!username || !email || !password) {
    return res.status(400).json({ error: 'Username, email, and password are required.' });
  }

  db.run(`INSERT INTO users (username, email, password) VALUES (?, ?, ?)`, [username, email, password], function (err) {
    if (err) {
      if (err.message.includes('UNIQUE constraint failed: users.email')) {
        return res.status(409).json({ error: 'Email already exists.' });
      }
      if (err.message.includes('UNIQUE constraint failed: users.username')) {
        return res.status(409).json({ error: 'Username already exists.' });
      }
      return res.status(500).json({ error: 'Failed to create user.' });
    }
    res.status(201).json({ message: 'User created successfully.', userId: this.lastID });
  });
});

// API for Login
app.post('/api/login', (req, res) => {
  const { email, password } = req.body;
  db.get(`SELECT * FROM users WHERE email = ? AND password = ?`, [email, password], (err, row) => {
    if (err || !row) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }
    res.status(200).json({ message: 'Login successful.', user: { id: row.id, username: row.username, email: row.email } });
  });
});

// API to get comments
app.get('/api/comments/:category', (req, res) => {
  const category = req.params.category;
  db.all(`SELECT * FROM comments WHERE category = ? ORDER BY id DESC`, [category], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: 'Failed to get comments.' });
    }
    res.status(200).json(rows);
  });
});

// API to add a new comment
app.post('/api/comments', (req, res) => {
  const { category, comment, username } = req.body;
  if (!category || !comment || !username) {
    return res.status(400).json({ error: 'Category, comment, and username are required.' });
  }

  db.run(`INSERT INTO comments (category, comment, username) VALUES (?, ?, ?)`, [category, comment, username], function (err) {
    if (err) {
      return res.status(500).json({ error: 'Failed to add comment.' });
    }
    res.status(201).json({ message: 'Comment added successfully.', commentId: this.lastID });
  });
});

// Serve static files from the "public" directory
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', req.url === '/' ? 'index.html' : req.url));
});

// Start the server
app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});