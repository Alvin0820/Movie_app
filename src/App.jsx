import { Routes, Route } from "react-router";
import { useState } from "react";
import Home from "./pages/home";
import MovieDetail from "./pages/MovieDetail";
import Favorites from "./pages/Favorites";
import Navbar from "./components/Navbar";

function App() {
  const [favorites, setFavorites] = useState([]);

  function toggleFavorite(movie) {
    const alreadyFavorite = favorites.some(
      (fav) => fav.id === movie.id
    );

    if (alreadyFavorite) {
      setFavorites(
        favorites.filter((fav) => fav.id !== movie.id)
      );
    } else {
      setFavorites([...favorites, movie]);
    }
  }

  function isFavorite(id) {
    return favorites.some(
      (movie) => movie.id === id
    );
  }

  return (
    <>
      <Navbar favoriteCount={favorites.length} />

      <Routes>
        <Route
          path="/"
          element={
            <Home
              toggleFavorite={toggleFavorite}
              isFavorite={isFavorite}
            />
          }
        />

        <Route
          path="/movie/:id"
          element={
            <MovieDetail
              favorites={favorites}
              setFavorites={setFavorites}
            />
          }
        />

        <Route
          path="/favorites"
          element={
            <Favorites
              favorites={favorites}
              toggleFavorite={toggleFavorite}
              isFavorite={isFavorite}
            />
          }
        />
      </Routes>
    </>
  );
}

export default App;