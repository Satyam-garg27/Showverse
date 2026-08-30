import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import MovieDetails from "./movieDetails.jsx";
import { Link } from "react-router-dom";
import AddMovie from "./AddMovie";
import EditMovie from "./EditMovie";
import Register from "./Register";
import Login from "./Login";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import Profile from "./Profile";

import axios from "axios";
import "./App.css";

function App() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

const fetchMovies = async (
  searchTerm = search,
  genreTerm = genre,
  pageNumber = page
) => {
  try {
    setLoading(true);
    setError("");

    const response = await axios.get(
      `http://localhost:5000/api/movies?search=${searchTerm}&genre=${genreTerm}&page=${pageNumber}&limit=8`
    );

    setMovies(response.data.movies);
    setTotalPages(response.data.totalPages);
  } catch (error) {
    setError("Unable to load movies");
  } finally {
    setLoading(false);
  }
};

  useEffect(() => {
    fetchMovies();
  }, []);

  const deleteMovie = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/movies/${id}`);

      fetchMovies();
    } catch (error) {
      console.error(error);
    }
  };

return (
  <>
    <Navbar />

    <Routes>
    <Route
      path="/"
      element={
        <div className="app">
          <section className="hero">
  <div className="hero-content">
    <h1>
      Discover Your Next <span>Favorite</span> Movie.
    </h1>

    <p>
      Explore movies, save your favorites,
      build your watchlist and discover
      something worth watching.
    </p>
  </div>
</section>

          <main>
            <div className="search-box">
              <input
                type="text"
                placeholder="Search movies..."
                value={search}
                onChange={(e) => {
                  const value = e.target.value;
                  setSearch(value);
                  setPage(1);
                  fetchMovies(value, genre, 1);
                }}
              />
            </div>

            <select
              value={genre}
              onChange={(e) => {
                const value = e.target.value;
                setGenre(value);
                setPage(1);
                fetchMovies(search, value, 1);
              }}
            >
              <option value="">All Genres</option>
              <option value="Action">Action</option>
              <option value="Sci-Fi">Sci-Fi</option>
              <option value="Drama">Drama</option>
              <option value="Comedy">Comedy</option>
              <option value="Horror">Horror</option>
            </select>

            <h2>Movies</h2>

            {loading && <p>Loading movies...</p>}

{error && <p>{error}</p>}

{!loading && !error && movies.length === 0 && (
  <p>No movies found.</p>
)}

            <div className="movie-grid">
              {movies.map((movie) => (
                <div className="movie-card" key={movie._id}>
                  <Link to={`/movie/${movie._id}`}>
                    <h3>{movie.name}</h3>
                  </Link>

                  <p>⭐ {movie.rating}</p>
                  <p>{movie.genre}</p>

                  {localStorage.getItem("role") === "admin" && (
  <button onClick={() => deleteMovie(movie._id)}>
    Delete
  </button>
)}
                </div>
              ))}
            </div>

            <div className="pagination">
              <button
                disabled={page === 1}
                onClick={() => {
                  const newPage = page - 1;
                  setPage(newPage);
                  fetchMovies(search, genre, newPage);
                }}
              >
                Previous
              </button>

              <span>
                Page {page} of {totalPages}
              </span>

              <button
                disabled={page === totalPages}
                onClick={() => {
                  const newPage = page + 1;
                  setPage(newPage);
                  fetchMovies(search, genre, newPage);
                }}
              >
                Next
              </button>
            </div>
          </main>
        </div>
      }
    />

    <Route
      path="/movie/:id"
      element={<MovieDetails />}
    />
    <Route
  path="/add-movie"
  element={
    <ProtectedRoute>
      <AddMovie />
    </ProtectedRoute>
  }
/>
<Route
  path="/movie/:id/edit"
  element={
    <ProtectedRoute>
      <EditMovie />
    </ProtectedRoute>
  }
/>

<Route
  path="/register"
  element={<Register />}
/>

<Route
  path="/login"
  element={<Login />}
/>
<Route
  path="/profile"
  element={
    <ProtectedRoute>
      <Profile />
    </ProtectedRoute>
  }
/>
  </Routes>
  </>
);
}

export default App;
