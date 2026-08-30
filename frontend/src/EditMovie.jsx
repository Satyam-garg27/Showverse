import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getMovie, updateMovie } from "./services/movieService";

function EditMovie() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [rating, setRating] = useState("");
  const [genre, setGenre] = useState("");

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        const response = await getMovie(id);

        setName(response.data.name);
        setRating(response.data.rating);
        setGenre(response.data.genre);
      } catch (error) {
        console.error(error);
      }
    };

    fetchMovie();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await updateMovie(id, {
        name,
        rating: Number(rating),
        genre
      });

      navigate(`/movie/${id}`);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="form-page">
      <h1>Edit Movie</h1>

      <form onSubmit={handleSubmit}>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="number"
          step="0.1"
          value={rating}
          onChange={(e) => setRating(e.target.value)}
          required
        />

        <input
          value={genre}
          onChange={(e) => setGenre(e.target.value)}
          required
        />

        <button type="submit">Save Changes</button>
      </form>
    </div>
  );
}

export default EditMovie;