const express = require('express');
const router = express.Router();
const { addMovie, getAllMovies, getMovie, streamMovie } = require('../controllers/movieController');

// Routes
router.post('/add', addMovie);
router.get('/', getAllMovies);
router.get('/:id', getMovie);
router.get('/stream/:id', streamMovie);

module.exports = router;
