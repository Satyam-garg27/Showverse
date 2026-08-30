const express = require("express");
const protect = require("../middleware/authMiddleware");

const admin = require("../middleware/adminMiddleware");

const {
  getMovies,
  getMovie,
  createMovie,
  updateMovie,
  deleteMovie
} = require("../controllers/movieController");

const router = express.Router();

router.get("/", getMovies);

router.get("/:id", getMovie);

router.post("/", protect, admin, createMovie);

router.put("/:id", protect, admin, updateMovie);

router.delete("/:id", protect, admin, deleteMovie);



module.exports = router;