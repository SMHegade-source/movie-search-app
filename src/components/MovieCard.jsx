function MovieCard({ movie, onClick }) {
  const posterUrl = movie.poster_path 
    ? `https://image.tmdb.org/t/p/w200${movie.poster_path}`
    : 'https://via.placeholder.com/200x300?text=No+Image'
  
  const year = movie.release_date ? new Date(movie.release_date).getFullYear() : 'N/A'
  const title = movie.title || movie.name || 'Unknown'

  return (
    <div className="movie-card" onClick={onClick}>
      <img
        src={posterUrl}
        alt={title}
        className="movie-poster"
      />
      <div className="movie-info">
        <h3 className="movie-title">{title}</h3>
        <p className="movie-year">{year}</p>
      </div>
    </div>
  )
}

export default MovieCard
