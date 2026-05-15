import './GenreFilter.css'

function GenreFilter({ genres, selectedGenre, onSelectGenre, onShowAll }) {
  return (
    <section className="genre-filter">
      <button
        className={!selectedGenre ? 'genre-button genre-button-active' : 'genre-button'}
        type="button"
        onClick={onShowAll}
      >
        All
      </button>

      {genres.map((genre) => (
        <button
          className={
            selectedGenre?.id === genre.id ? 'genre-button genre-button-active' : 'genre-button'
          }
          key={genre.id}
          type="button"
          onClick={() => onSelectGenre(genre)}
        >
          {genre.name}
        </button>
      ))}
    </section>
  )
}

export default GenreFilter
