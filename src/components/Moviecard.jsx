import { Link } from "react-router";

function MovieCard({ movie, toggleFavorite, isFavorite }) {

  const favorited = isFavorite ? isFavorite(movie.id) : false;

  function handleFavorite(e) {
    e.preventDefault();

    if (toggleFavorite) {
      toggleFavorite(movie);
    }
  }

  return (
    <Link to={`/movie/${movie.id}`} className="card">

      <img
        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
        alt={movie.title}
      />

      <h3>{movie.title}</h3>

      <p>⭐ {movie.vote_average}</p>

      <button onClick={handleFavorite}>
        {favorited ? "❤️ Saved" : "🤍 Save"}
      </button>

    </Link>
  );
}

export default MovieCard;