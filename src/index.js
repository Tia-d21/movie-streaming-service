// src/index.js
const express = require('express');
const cors = require('cors');

const movieRouter = require('./routes/movieRouter');
const adminRouter = require('./routes/adminRouter');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json()); // Parse JSON bodies

// Routes
app.use('/movies', movieRouter);
app.use('/admin', adminRouter); // admin actions: update/delete

// Health check route
app.get('/', (req, res) => {
  res.send('Movie Streaming Backend is running!');
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
