import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "./services/api";

function Profile() {
  const [favorites, setFavorites] = useState([]);
  const [watchlist, setWatchlist] = useState([]);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const favoritesResponse = await api.get("/users/favorites");
        const watchlistResponse = await api.get("/users/watchlist");

        setFavorites(favoritesResponse.data);
        setWatchlist(watchlistResponse.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchProfile();
  }, []);

  return (
    <div className="profile-page">

      <div className="profile-header">
        <div className="avatar">
          👤
        </div>

        <div>
          <h1>My Profile</h1>
          <p>Welcome back!</p>
        </div>
      </div>


      <section>
        <h2>❤️ Favorites</h2>

        {favorites.length === 0 ? (
          <p className="empty-text">
            No favorite movies yet.
          </p>
        ) : (
          <div className="movie-grid">
            {favorites.map((movie) => (
              <Link
                to={`/movie/${movie._id}`}
                className="movie-card"
                key={movie._id}
              >
                <h3>{movie.name}</h3>
                <p>⭐ {movie.rating}</p>
                <p>🎭 {movie.genre}</p>
              </Link>
            ))}
          </div>
        )}
      </section>


      <section>
        <h2>🔖 Watchlist</h2>

        {watchlist.length === 0 ? (
          <p className="empty-text">
            Your watchlist is empty.
          </p>
        ) : (
          <div className="movie-grid">
            {watchlist.map((movie) => (
              <Link
                to={`/movie/${movie._id}`}
                className="movie-card"
                key={movie._id}
              >
                <h3>{movie.name}</h3>
                <p>⭐ {movie.rating}</p>
                <p>🎭 {movie.genre}</p>
              </Link>
            ))}
          </div>
        )}
      </section>

    </div>
  );
}

export default Profile;