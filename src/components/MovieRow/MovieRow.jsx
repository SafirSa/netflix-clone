import { useEffect, useState } from 'react'
import MovieCard from '../MovieCard/MovieCard'
import MovieModal from '../MovieModal/MovieModal'
import './MovieRow.css'

const POSTER_BASE_URL = 'https://image.tmdb.org/t/p/w500'

function MovieRow({
  title,
  fetchFunction,
  movies: movieList,
  isLoading = false,
  error = '',
  myList = [],
  showLoadMore = true,
  isLoadingMore = false,
  onLoadMore,
  onAddToMyList,
  onRemoveFromMyList,
}) {
  const [fetchedMovies, setFetchedMovies] = useState([])
  const [isRowLoading, setIsRowLoading] = useState(Boolean(fetchFunction))
  const [isRowLoadingMore, setIsRowLoadingMore] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)
  const [rowError, setRowError] = useState('')
  const [selectedMovie, setSelectedMovie] = useState(null)

  useEffect(() => {
    if (!fetchFunction) {
      return
    }

    async function loadMovies() {
      try {
        setIsRowLoading(true)
        setRowError('')
        setCurrentPage(1)
        const movieData = await fetchFunction(1)
        setFetchedMovies(movieData)
      } catch {
        setRowError('Failed to load movies.')
      } finally {
        setIsRowLoading(false)
      }
    }

    loadMovies()
  }, [fetchFunction])

  async function handleLoadMore() {
    if (onLoadMore) {
      onLoadMore()
      return
    }

    try {
      setIsRowLoadingMore(true)
      setRowError('')
      const nextPage = currentPage + 1
      const movieData = await fetchFunction(nextPage)

      setFetchedMovies((currentMovies) => [...currentMovies, ...movieData])
      setCurrentPage(nextPage)
    } catch {
      setRowError('Failed to load movies.')
    } finally {
      setIsRowLoadingMore(false)
    }
  }

  const movies = fetchFunction ? fetchedMovies : movieList || []
  const moviesWithPosters = movies.filter((movie) => movie.poster_path)
  const selectedMovieIsSaved = myList.some((movie) => movie.id === selectedMovie?.id)
  const rowIsLoadingMore = isLoading || isLoadingMore || isRowLoadingMore
  const shouldShowLoadMore = showLoadMore && moviesWithPosters.length > 0 && !isLoading && !isRowLoading

  return (
    <section className="movie-row">
      <h2 className="movie-row-title">{title}</h2>

      {(isLoading || isRowLoading) && <p className="movie-row-message">Loading movies...</p>}
      {(error || rowError) && <p className="movie-row-message">{error || rowError}</p>}

      <div className="movie-row-list">
        {moviesWithPosters.map((movie) => {
          const posterUrl = `${POSTER_BASE_URL}${movie.poster_path}`

          return (
            <MovieCard
              key={movie.id}
              title={movie.title}
              image={posterUrl}
              movie={movie}
              onMovieClick={setSelectedMovie}
            />
          )
        })}
      </div>

      {shouldShowLoadMore && (
        <button
          className="load-more-button"
          type="button"
          disabled={rowIsLoadingMore}
          onClick={handleLoadMore}
        >
          {rowIsLoadingMore ? 'Loading more...' : 'Load More'}
        </button>
      )}

      <MovieModal
        movie={selectedMovie}
        isInMyList={selectedMovieIsSaved}
        onAddToMyList={onAddToMyList}
        onRemoveFromMyList={onRemoveFromMyList}
        onClose={() => setSelectedMovie(null)}
      />
    </section>
  )
}

export default MovieRow
