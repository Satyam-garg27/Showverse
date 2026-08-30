require("dotenv").config();

const mongoose = require("mongoose");
const Movie = require("./models/Movie");

const movies = [
  { name: "Interstellar", rating: 8.7, genre: "Sci-Fi" },
  { name: "Inception", rating: 8.8, genre: "Sci-Fi" },
  { name: "The Dark Knight", rating: 9.0, genre: "Action" },
  { name: "Avengers: Endgame", rating: 8.4, genre: "Action" },
  { name: "Iron Man", rating: 7.9, genre: "Action" },
  { name: "The Matrix", rating: 8.7, genre: "Sci-Fi" },
  { name: "Dune", rating: 8.0, genre: "Sci-Fi" },
  { name: "Dune: Part Two", rating: 8.5, genre: "Sci-Fi" },

  { name: "The Shawshank Redemption", rating: 9.3, genre: "Drama" },
  { name: "Forrest Gump", rating: 8.8, genre: "Drama" },
  { name: "The Green Mile", rating: 8.6, genre: "Drama" },
  { name: "Fight Club", rating: 8.8, genre: "Drama" },
  { name: "Whiplash", rating: 8.5, genre: "Drama" },
  { name: "The Social Network", rating: 7.8, genre: "Drama" },

  { name: "The Hangover", rating: 7.7, genre: "Comedy" },
  { name: "Superbad", rating: 7.6, genre: "Comedy" },
  { name: "Home Alone", rating: 7.7, genre: "Comedy" },
  { name: "3 Idiots", rating: 8.4, genre: "Comedy" },
  { name: "Deadpool", rating: 8.0, genre: "Comedy" },

  { name: "The Conjuring", rating: 7.5, genre: "Horror" },
  { name: "Hereditary", rating: 7.3, genre: "Horror" },
  { name: "A Quiet Place", rating: 7.5, genre: "Horror" },
  { name: "It", rating: 7.3, genre: "Horror" },

  { name: "John Wick", rating: 7.4, genre: "Action" },
  { name: "Gladiator", rating: 8.5, genre: "Action" },
  { name: "Mad Max: Fury Road", rating: 8.1, genre: "Action" },
  { name: "Top Gun: Maverick", rating: 8.2, genre: "Action" },

  { name: "The Prestige", rating: 8.5, genre: "Drama" },
  { name: "Parasite", rating: 8.5, genre: "Drama" },
  { name: "Oppenheimer", rating: 8.6, genre: "Drama" }
];

const seedMovies = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    await Movie.deleteMany();

    await Movie.insertMany(movies);

    console.log(`${movies.length} movies added successfully`);

    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedMovies();