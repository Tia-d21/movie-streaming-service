const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// Add a movie (with cloud URLs)
const addMovie = async (req, res) => {
  try {
    const { title, description, posterUrl, videoUrl, genre, releaseDate, duration, rating } = req.body;

    const movie = await prisma.movie.create({
      data: {
        title,
        description,
        posterUrl,
        videoUrl,
        genre,
        releaseDate: new Date(releaseDate),
        duration: parseInt(duration),
        rating: rating ? parseFloat(rating) : null
      }
    });

    res.status(201).json(movie);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to add movie" });
  }
};

// Get all movies
const getAllMovies = async (req, res) => {
  try {
    const movies = await prisma.movie.findMany({
      orderBy: { createdAt: 'desc' }
    });
    res.json(movies);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch movies" });
  }
};

// Get single movie by ID
const getMovie = async (req, res) => {
  try {
    const { id } = req.params;
    const movie = await prisma.movie.findUnique({
      where: { id: parseInt(id) }
    });
    if (!movie) return res.status(404).json({ error: "Movie not found" });
    res.json(movie);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch movie" });
  }
};

// Stream movie from cloud URL
const streamMovie = async (req, res) => {
  try {
    const { id } = req.params;
    const movie = await prisma.movie.findUnique({
      where: { id: parseInt(id) }
    });

    if (!movie) return res.status(404).json({ error: "Movie not found" });

    // Cloud-hosted streaming: just redirect
    return res.redirect(movie.videoUrl);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to stream movie" });
  }
};

// ===================== Admin functions =====================

// Update movie metadata (admin only)
const updateMovie = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body; // send only the fields you want to update

    const movie = await prisma.movie.update({
      where: { id: parseInt(id) },
      data: updates
    });

    res.json(movie);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to update movie" });
  }
};

// Delete a movie (admin only)
const deleteMovie = async (req, res) => {
  try {
    const { id } = req.params;

    await prisma.movie.delete({
      where: { id: parseInt(id) }
    });

    res.json({ message: "Movie deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to delete movie" });
  }
};

module.exports = {
  addMovie,
  getAllMovies,
  getMovie,
  streamMovie,
  updateMovie,
  deleteMovie
};
