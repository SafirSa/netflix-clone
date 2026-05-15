import './MovieCard.css'

function MovieCard({ title, image, movie, onMovieClick }) {
  return (
    <button className="movie-card" type="button" onClick={() => onMovieClick(movie)}>
      <img className="movie-card-image" src={image} alt={title} />
      <h3 className="movie-card-title">{title}</h3>
    </button>
  )
}

export default MovieCard
