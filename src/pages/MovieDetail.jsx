import { useParams } from "react-router";
import { useEffect, useState } from "react";

const API_KEY = import.meta.env.VITE_TMDB_KEY;

function MovieDetail() {
  const { id } = useParams();

  const [movie, setMovie] = useState(null);

  useEffect(() => {
    async function fetchMovie() {
      const response = await fetch(
        `https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}`
      );

      const data = await response.json();

      setMovie(data);
    }

    fetchMovie();
  }, [id]);

  if (!movie) {
    return <h2>Loading...</h2>;
  }

  return (
    <div>
      <h1>{movie.title}</h1>

      <img
        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
        alt={movie.title}
      />

      <p>{movie.overview}</p>

      <p>⭐ {movie.vote_average}</p>
    </div>
  );
}

export default MovieDetail;