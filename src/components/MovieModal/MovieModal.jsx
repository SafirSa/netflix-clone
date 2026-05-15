import { useState } from 'react'
import { getMovieVideos } from '../../api/tmdb'
import './MovieModal.css'

const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500'

function MovieModal({ movie, isInMyList, onAddToMyList, onRemoveFromMyList, onClose }) {
  const [trailerMessage, setTrailerMessage] = useState({ movieId: null, text: '' })

  if (!movie) {
    return null
  }

  const imagePath = movie.backdrop_path || movie.poster_path
  const imageUrl = `${IMAGE_BASE_URL}${imagePath}`
  const currentTrailerMessage = trailerMessage.movieId === movie.id ? trailerMessage.text : ''

  async function handleWatchTrailer() {
    try {
      const videos = await getMovieVideos(movie.id)
      const trailer = videos.find((video) => video.site === 'YouTube' && video.type === 'Trailer')

      if (trailer) {
        window.open(`https://www.youtube.com/watch?v=${trailer.key}`, '_blank')
        setTrailerMessage({ movieId: movie.id, text: '' })
      } else {
        setTrailerMessage({ movieId: movie.id, text: 'Trailer not available' })
      }
    } catch {
      setTrailerMessage({ movieId: movie.id, text: 'Trailer not available' })
    }
  }

  return (
    <div className="modal-overlay">
      <div className="movie-modal">
        <button className="modal-close-button" type="button" onClick={onClose}>
          Close
        </button>

        <img className="modal-image" src={imageUrl} alt={movie.title} />

        <div className="modal-content">
          <h2>{movie.title}</h2>
          <p className="modal-overview">{movie.overview}</p>
          <p>
            <strong>Release Date:</strong> {movie.release_date}
          </p>
          <p>
            <strong>Rating:</strong> {movie.vote_average}
          </p>

          <div className="modal-actions">
            <button className="trailer-button" type="button" onClick={handleWatchTrailer}>
              Watch Trailer
            </button>

            {isInMyList ? (
              <button
                className="my-list-button"
                type="button"
                onClick={() => onRemoveFromMyList(movie)}
              >
                Remove from My List
              </button>
            ) : (
              <button
                className="my-list-button"
                type="button"
                onClick={() => onAddToMyList(movie)}
              >
                Add to My List
              </button>
            )}
          </div>

          {currentTrailerMessage && <p className="trailer-message">{currentTrailerMessage}</p>}
        </div>
      </div>
    </div>
  )
}

export default MovieModal
