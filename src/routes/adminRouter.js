// src/routes/adminRouter.js
const express = require('express');
const router = express.Router();
const { updateMovie, deleteMovie } = require('../controllers/movieController');
const adminAuth = require('../middlewares/adminAuth');


// All routes below require admin access
router.use(adminAuth);

// Update a movie by ID
router.put('/movies/:id', updateMovie);

// Delete a movie by ID
router.delete('/movies/:id', deleteMovie);

module.exports = router;
