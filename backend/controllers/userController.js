const User = require("../models/user");
const Movie = require("../models/Movie");

const addFavorite = async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.movieId);

    if (!movie) {
      return res.status(404).json({
        message: "Movie not found"
      });
    }

    const user = await User.findById(req.user.userId);

    if (user.favorites.includes(movie._id)) {
      return res.status(400).json({
        message: "Movie already in favorites"
      });
    }

    user.favorites.push(movie._id);

    await user.save();

    res.status(200).json({
      message: "Movie added to favorites",
      favorites: user.favorites
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

const addToWatchlist = async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.movieId);

    if (!movie) {
      return res.status(404).json({
        message: "Movie not found"
      });
    }

    const user = await User.findById(req.user.userId);

    if (user.watchlist.includes(movie._id)) {
      return res.status(400).json({
        message: "Movie already in watchlist"
      });
    }

    user.watchlist.push(movie._id);

    await user.save();

    res.status(200).json({
      message: "Movie added to watchlist",
      watchlist: user.watchlist
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};


const removeFromWatchlist = async (req, res) => {
  try {
    const user = await User.findById(req.user.userId);

    user.watchlist = user.watchlist.filter(
      (movieId) => movieId.toString() !== req.params.movieId
    );

    await user.save();

    res.status(200).json({
      message: "Movie removed from watchlist",
      watchlist: user.watchlist
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};


const getWatchlist = async (req, res) => {
  try {
    const user = await User.findById(req.user.userId)
      .populate("watchlist");

    res.status(200).json(user.watchlist);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};


const removeFavorite = async (req, res) => {
  try {
    const user = await User.findById(req.user.userId);

    user.favorites = user.favorites.filter(
      (movieId) => movieId.toString() !== req.params.movieId
    );

    await user.save();

    res.status(200).json({
      message: "Movie removed from favorites",
      favorites: user.favorites
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};


const getFavorites = async (req, res) => {
  try {
    const user = await User.findById(req.user.userId)
      .populate("favorites");

    res.status(200).json(user.favorites);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};


module.exports = {
  addFavorite,
  removeFavorite,
  getFavorites,
  addToWatchlist,
  removeFromWatchlist,
  getWatchlist
};