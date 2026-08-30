const Movie = require("../models/Movie");

const getMovies = async (req, res) => {
  try {
    const { search, genre, page = 1, limit = 8 } = req.query;

    const filter = {};

    if (search) {
      filter.name = { $regex: search, $options: "i" };
    }

    if (genre) {
      filter.genre = genre;
    }

    const skip = (page - 1) * limit;

    const movies = await Movie.find(filter)
      .sort({ rating: -1 })
      .skip(skip)
      .limit(Number(limit));

    const totalMovies = await Movie.countDocuments(filter);

    res.status(200).json({
      movies,
      currentPage: Number(page),
      totalPages: Math.ceil(totalMovies / limit),
      totalMovies
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
const getMovie = async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);

    if (!movie) {
      return res.status(404).json({ message: "Movie not found" });
    }

    res.status(200).json(movie);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createMovie = async (req, res) => {
  try {
    const movie = await Movie.create(req.body);
    res.status(201).json(movie);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateMovie = async (req, res) => {
  try {
    const movie = await Movie.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!movie) {
      return res.status(404).json({ message: "Movie not found" });
    }

    res.status(200).json(movie);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteMovie = async (req, res) => {
  try {
    const movie = await Movie.findByIdAndDelete(req.params.id);

    if (!movie) {
      return res.status(404).json({ message: "Movie not found" });
    }

    res.status(200).json({ message: "Movie deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getMovies,
  getMovie,
  createMovie,
  updateMovie,
  deleteMovie
};