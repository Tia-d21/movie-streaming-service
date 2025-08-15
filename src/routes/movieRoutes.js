const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const { addMovie, getAllMovies, getMovie, streamMovie } = require('../controllers/movieController');

// Multer storage
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        if (file.fieldname === 'poster') cb(null, 'src/uploads/posters/');
        else if (file.fieldname === 'video') cb(null, 'src/uploads/videos/');
    },
    filename: function (req, file, cb) {
        const ext = path.extname(file.originalname);
        cb(null, Date.now() + ext);
    }
});

const upload = multer({ storage: storage });

// Routes
router.post('/add', upload.fields([{ name: 'poster', maxCount: 1 }, { name: 'video', maxCount: 1 }]), addMovie);
router.get('/', getAllMovies);
router.get('/:id', getMovie);
router.get('/stream/:id', streamMovie);

module.exports = router;
