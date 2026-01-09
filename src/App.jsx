import { useState, useEffect } from 'react'
import './App.css'
import SearchBar from './components/SearchBar'
import MovieCard from './components/MovieCard'
import MovieDetails from './components/MovieDetails'

function App() {
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [selectedMovie, setSelectedMovie] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')

  const API_KEY = 'a07e22bc18f5cb106bfe4cc1f83ad8ed' // TMDB free API key for demo
  const API_BASE_URL = 'https://api.themoviedb.org/3'

  // Fetch movies based on search term
  const searchMovies = async (query) => {
    if (!query.trim()) {
      setMovies([])
      setError('')
      return
    }

    setLoading(true)
    setError('')
    setSelectedMovie(null)

    try {
      const response = await fetch(
        `${API_BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`
      )
      const data = await response.json()

      if (data.results && data.results.length > 0) {
        setMovies(data.results || [])
      } else {
        setMovies([])
        setError('No movies found')
      }
    } catch (err) {
      setError('Failed to fetch movies. Please try again.')
      setMovies([])
    } finally {
      setLoading(false)
    }
  }

  // Fetch movie details
  const fetchMovieDetails = async (movieId) => {
    setLoading(true)
    setError('')

    try {
      const response = await fetch(
        `${API_BASE_URL}/movie/${movieId}?api_key=${API_KEY}`
      )
      const data = await response.json()

      if (data.id) {
        setSelectedMovie(data)
      } else {
        setError('Failed to load movie details')
      }
    } catch (err) {
      setError('Failed to fetch movie details. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = (query) => {
    setSearchTerm(query)
    searchMovies(query)
  }

  const handleSelectMovie = (movie) => {
    fetchMovieDetails(movie.imdbID)
  }

  const handleCloseDetails = () => {
    setSelectedMovie(null)
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>🎬 Movie Search App</h1>
        <p>Discover your favorite movies</p>
      </header>

      <main className="app-main">
        <SearchBar onSearch={handleSearch} />

        {error && <div className="error-message">{error}</div>}

        {loading && <div className="loading">Loading...</div>}

        {selectedMovie ? (
          <MovieDetails movie={selectedMovie} onClose={handleCloseDetails} />
        ) : (
          <>
            {movies.length > 0 && (
              <div className="results-info">
                Found {movies.length} movies
              </div>
            )}
            <div className="movies-grid">
              {movies.map((movie) => (
                <MovieCard
                  key={movie.id}
                  movie={movie}
                  onClick={() => handleSelectMovie(movie)}
                />
              ))}
            </div>
          </>
        )}

        {!loading && movies.length === 0 && !error && searchTerm && (
          <div className="no-results">
            No movies found for "{searchTerm}"
          </div>
        )}
      </main>
    </div>
  )
}

export default App
