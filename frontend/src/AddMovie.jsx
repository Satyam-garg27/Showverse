import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createMovie } from "./services/movieService";


function AddMovie() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [rating, setRating] = useState("");
  const [genre, setGenre] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await createMovie({
        name,
        rating: Number(rating),
        genre
      });

      navigate("/");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="form-page">
      <h1>Add Movie</h1>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Movie name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="number"
          step="0.1"
          placeholder="Rating"
          value={rating}
          onChange={(e) => setRating(e.target.value)}
          required
        />

        <input
          placeholder="Genre"
          value={genre}
          onChange={(e) => setGenre(e.target.value)}
          required
        />

        <button type="submit">Add Movie</button>
      </form>
    </div>
  );
}

export default AddMovie;