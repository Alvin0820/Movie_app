import { useEffect, useState } from "react";
import MovieCard from "../components/MovieCard";

const API_KEY = import.meta.env.VITE_TMDB_KEY;

function Home({toggleFavorite, isFavorite }) {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    async function fetchMovies() {
      const response = await fetch(
        `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}`
      );

      const data = await response.json();

      setMovies(data.results);
    }

    fetchMovies();
  }, []);

  return (
    <>
      <h1 style={{ padding: 16 }}>Popular Movies</h1>

      <div className="grid">
        {movies.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
            toggleFavorite={toggleFavorite}
            isFavorite={isFavorite}
          />
        ))}
      </div>
    </>
  );
}

export default Home;