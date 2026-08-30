import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "./services/api";

function MovieDetails() {
  const { id } = useParams();

  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [isFavorite, setIsFavorite] = useState(false);
  const [isWatchlisted, setIsWatchlisted] = useState(false);

  // ❤️ Toggle Favorite
  const toggleFavorite = async () => {
    try {
      if (isFavorite) {
        await api.delete(`/users/favorites/${id}`);
        setIsFavorite(false);
      } else {
        await api.post(`/users/favorites/${id}`);
        setIsFavorite(true);
      }
    } catch (error) {
      console.error(error);
    }
  };

  // 🔖 Toggle Watchlist
  const toggleWatchlist = async () => {
    try {
      if (isWatchlisted) {
        await api.delete(`/users/watchlist/${id}`);
        setIsWatchlisted(false);
      } else {
        await api.post(`/users/watchlist/${id}`);
        setIsWatchlisted(true);
      }
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        // Get movie
        const response = await api.get(`/movies/${id}`);

        setMovie(response.data);

        // Only fetch user lists if logged in
        if (localStorage.getItem("token")) {
          const favoritesResponse = await api.get("/users/favorites");
          const watchlistResponse = await api.get("/users/watchlist");

          setIsFavorite(
            favoritesResponse.data.some(
              (item) => item._id === id
            )
          );

          setIsWatchlisted(
            watchlistResponse.data.some(
              (item) => item._id === id
            )
          );
        }

      } catch (error) {
        console.error(error);
        setError("Movie not found");
      } finally {
        setLoading(false);
      }
    };

    fetchMovie();
  }, [id]);

  if (loading) {
    return <h2>Loading movie...</h2>;
  }

  if (error) {
    return (
      <div>
        <h2>{error}</h2>

        <Link to="/" className="back-button">
          ← Back to Movies
        </Link>
      </div>
    );
  }

  return (
    <div className="movie-details">

      <Link to="/" className="back-button">
        ← Back to Movies
      </Link>

      {/* Admin controls */}
      {localStorage.getItem("role") === "admin" && (
        <>
          <Link
            to={`/movie/${movie._id}/edit`}
            className="back-button"
          >
            ✏️ Edit Movie
          </Link>

          <Link
            to="/add-movie"
            className="back-button"
          >
            ➕ Add Movie
          </Link>
        </>
      )}

      <h1>{movie.name}</h1>

      <p>⭐ Rating: {movie.rating}</p>

      <p>🎭 Genre: {movie.genre}</p>

      {/* User controls */}
      {localStorage.getItem("token") && (
        <div className="movie-actions">

          <button
            onClick={toggleFavorite}
            className={isFavorite ? "active-action" : ""}
          >
            {isFavorite
              ? "❤️ Remove Favorite"
              : "🤍 Add to Favorites"}
          </button>

          <button
            onClick={toggleWatchlist}
            className={isWatchlisted ? "active-action" : ""}
          >
            {isWatchlisted
              ? "🔖 Remove from Watchlist"
              : "🔖 Add to Watchlist"}
          </button>

        </div>
      )}

    </div>
  );
}

export default MovieDetails;