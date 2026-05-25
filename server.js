const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('SMP Backend Running Successfully');
});

// LOGIN
app.post('/login', (req, res) => {
  const { username, password } = req.body;
  const sql = 'SELECT * FROM users WHERE username=? AND password=?';

  db.query(sql, [username, password], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.length > 0) {
      res.json({ success: true, user: result[0] });
    } else {
      res.json({ success: false, message: 'Invalid Login' });
    }
  });
});

// ADD MARKS CARD
app.post('/marks', (req, res) => {
  const { student_name, reg_no, semester, passed_year, department, rack_no, shelf_no, status } = req.body;
  const sql = `INSERT INTO marks_cards (student_name, reg_no, semester, passed_year, department, rack_no, shelf_no, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;

  db.query(sql, [student_name, reg_no, semester, passed_year, department, rack_no, shelf_no, status], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Marks Card Added' });
  });
});

// GET ALL MARKS
app.get('/marks', (req, res) => {
  db.query('SELECT * FROM marks_cards', (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(result);
  });
});

// SEARCH
app.get('/search/:regno', (req, res) => {
  const regno = req.params.regno;
  db.query('SELECT * FROM marks_cards WHERE reg_no=?', [regno], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(result);
  });
});

// EDIT
app.put('/marks/:id', (req, res) => {
  const id = req.params.id;
  const { student_name, reg_no, semester, passed_year, department, rack_no, shelf_no, status } = req.body;
  const sql = `UPDATE marks_cards SET student_name=?, reg_no=?, semester=?, passed_year=?, department=?, rack_no=?, shelf_no=?, status=? WHERE id=?`;

  db.query(sql, [student_name, reg_no, semester, passed_year, department, rack_no, shelf_no, status, id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Updated Successfully' });
  });
});

// DELETE
app.delete('/marks/:id', (req, res) => {
  const id = req.params.id;
  db.query('DELETE FROM marks_cards WHERE id=?', [id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Deleted Successfully' });
  });
});

// ISSUE MARKS CARD
app.post('/issue', (req, res) => {
  const { reg_no, issued_to, issue_date, return_date, status } = req.body;
  const sql = `INSERT INTO issued_cards (reg_no, issued_to, issue_date, return_date, status) VALUES (?, ?, ?, ?, ?)`;

  db.query(sql, [reg_no, issued_to, issue_date, return_date, status], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Marks Card Issued' });
  });
});

// REPORTS
app.get('/reports', (req, res) => {
  db.query('SELECT * FROM issued_cards', (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(result);
  });
});

// Use Render's environment port or default to 5000 locally
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server Running on Port ${PORT}`);
});