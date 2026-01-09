function MovieDetails({ movie, onClose }) {
  const posterUrl = movie.poster_path 
    ? `https://image.tmdb.org/t/p/w600${movie.poster_path}`
    : 'https://via.placeholder.com/600x300?text=No+Image'
  
  const title = movie.title || movie.name || 'Unknown'
  const year = movie.release_date ? new Date(movie.release_date).getFullYear() : 'N/A'
  const rating = movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A'
  const runtime = movie.runtime ? `${movie.runtime} min` : 'N/A'
  const genres = movie.genres?.map(g => g.name).join(', ') || 'N/A'

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <img
            src={posterUrl}
            alt={title}
            className="modal-poster"
          />
          <button className="modal-close-btn" onClick={onClose}>
            ✕
          </button>
        </div>

        <div className="modal-body">
          <h2 className="modal-title">{title}</h2>

          <div className="modal-meta">
            <span>📅 {year}</span>
            <span>⏱️ {runtime}</span>
            {movie.adult && <span>⚠️ 18+</span>}
          </div>

          {rating !== 'N/A' && (
            <div className="modal-rating">
              <div className="modal-rating-value">
                {rating}
                <span style={{ fontSize: '0.6em' }}>/10</span>
              </div>
              <div className="modal-rating-label">Vote Average</div>
            </div>
          )}

          {movie.overview && (
            <div className="modal-section">
              <div className="modal-section-title">Overview</div>
              <div className="modal-section-content">{movie.overview}</div>
            </div>
          )}

          {genres !== 'N/A' && (
            <div className="modal-section">
              <div className="modal-section-title">Genres</div>
              <div className="modal-section-content">{genres}</div>
            </div>
          )}

          {movie.production_companies && movie.production_companies.length > 0 && (
            <div className="modal-section">
              <div className="modal-section-title">Production</div>
              <div className="modal-section-content">
                {movie.production_companies.map(c => c.name).join(', ')}
              </div>
            </div>
          )}

          {movie.budget > 0 && (
            <div className="modal-section">
              <div className="modal-section-title">Budget</div>
              <div className="modal-section-content">
                ${(movie.budget / 1000000).toFixed(2)}M
              </div>
            </div>
          )}

          {movie.revenue > 0 && (
            <div className="modal-section">
              <div className="modal-section-title">Revenue</div>
              <div className="modal-section-content">
                ${(movie.revenue / 1000000).toFixed(2)}M
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default MovieDetails
