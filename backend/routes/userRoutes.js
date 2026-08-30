const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");


const {
  addFavorite,
  removeFavorite,
  getFavorites,
  addToWatchlist,
  removeFromWatchlist,
  getWatchlist
} = require("../controllers/userController");

router.post(
  "/watchlist/:movieId",
  protect,
  addToWatchlist
);

router.delete(
  "/watchlist/:movieId",
  protect,
  removeFromWatchlist
);

router.get(
  "/watchlist",
  protect,
  getWatchlist
);

router.post(
  "/favorites/:movieId",
  protect,
  addFavorite
);


router.delete(
  "/favorites/:movieId",
  protect,
  removeFavorite
);


router.get(
  "/favorites",
  protect,
  getFavorites
);


module.exports = router;