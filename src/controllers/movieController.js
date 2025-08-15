const path = require('path');
const fs = require('fs');
const prisma = require('../prisma');

// Add Movie
const addMovie = async (req, res) => {
    try {
        const { title, description } = req.body;
        const poster = req.files.poster[0].filename;
        const video = req.files.video[0].filename;

        const movie = await prisma.movie.create({
            data: {
                title,
                description,
                posterUrl: `/uploads/posters/${poster}`,
                videoUrl: `/uploads/videos/${video}`
            }
        });

        res.json({ message: 'Movie added successfully', movie });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to add movie' });
    }
};

// Get all movies
const getAllMovies = async (req, res) => {
    try {
        const movies = await prisma.movie.findMany();
        res.json({ movies });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch movies' });
    }
};

// Get single movie by ID
const getMovie = async (req, res) => {
    try {
        const { id } = req.params;
        const movie = await prisma.movie.findUnique({ where: { id: parseInt(id) } });

        if (!movie) return res.status(404).json({ error: 'Movie not found' });
        res.json({ movie });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch movie' });
    }
};

// Stream movie video
const streamMovie = async (req, res) => {
    try {
        const { id } = req.params;
        const movie = await prisma.movie.findUnique({ where: { id: parseInt(id) } });

        if (!movie) return res.status(404).json({ error: 'Movie not found' });

        const videoPath = path.join(__dirname, '../uploads/videos', path.basename(movie.videoUrl));
        const stat = fs.statSync(videoPath);
        const fileSize = stat.size;
        const range = req.headers.range;

        if (range) {
            const parts = range.replace(/bytes=/, '').split('-');
            const start = parseInt(parts[0], 10);
            const end = parts[1] ? parseInt(parts[1], 10) : fileSize - 1;
            const chunkSize = end - start + 1;

            const file = fs.createReadStream(videoPath, { start, end });
            const head = {
                'Content-Range': `bytes ${start}-${end}/${fileSize}`,
                'Accept-Ranges': 'bytes',
                'Content-Length': chunkSize,
                'Content-Type': 'video/mp4',
            };

            res.writeHead(206, head);
            file.pipe(res);
        } else {
            const head = {
                'Content-Length': fileSize,
                'Content-Type': 'video/mp4',
            };
            res.writeHead(200, head);
            fs.createReadStream(videoPath).pipe(res);
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to stream movie' });
    }
};

module.exports = { addMovie, getAllMovies, getMovie, streamMovie };
