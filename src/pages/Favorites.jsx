function Favorites({ favorites }) {
    return (
      <div>
        <h1>Favorites</h1>
  
        {favorites.length === 0 ? (
          <p>No favorites yet.</p>
        ) : (
          favorites.map((movie) => (
            <h3 key={movie.id}>{movie.title}</h3>
          ))
        )}
      </div>
    );
  }
  
  export default Favorites;