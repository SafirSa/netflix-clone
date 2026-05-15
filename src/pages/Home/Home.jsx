import { useEffect, useState } from 'react'
import {
  getGenres,
  getMoviesByGenre,
  getNowPlayingMovies,
  getPopularMovies,
  getTopRatedMovies,
  getUpcomingMovies,
  searchMovies,
} from '../../api/tmdb'
import GenreFilter from '../../components/GenreFilter/GenreFilter'
import Hero from '../../components/Hero/Hero'
import MovieRow from '../../components/MovieRow/MovieRow'
import Navbar from '../../components/Navbar/Navbar'
import './Home.css'

function Home({ myList, onAddToMyList, onRemoveFromMyList, onLogout }) {
  const [searchResults, setSearchResults] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [isSearching, setIsSearching] = useState(false)
  const [isLoadingMoreSearchResults, setIsLoadingMoreSearchResults] = useState(false)
  const [searchPage, setSearchPage] = useState(1)
  const [searchError, setSearchError] = useState('')
  const [genres, setGenres] = useState([])
  const [selectedGenre, setSelectedGenre] = useState(null)
  const [genreMovies, setGenreMovies] = useState([])
  const [isLoadingGenreMovies, setIsLoadingGenreMovies] = useState(false)
  const [isLoadingMoreGenreMovies, setIsLoadingMoreGenreMovies] = useState(false)
  const [genrePage, setGenrePage] = useState(1)
  const [genreError, setGenreError] = useState('')

  useEffect(() => {
    async function loadGenres() {
      try {
        const genreData = await getGenres()
        setGenres(genreData)
      } catch {
        setGenres([])
      }
    }

    loadGenres()
  }, [])

  async function handleSearch(query) {
    const trimmedQuery = query.trim()

    setSearchTerm(trimmedQuery)
    setSearchError('')
    setSearchPage(1)

    if (!trimmedQuery) {
      setSearchResults([])
      return
    }

    try {
      setIsSearching(true)
      const results = await searchMovies(trimmedQuery, 1)
      setSearchResults(results)
    } catch {
      setSearchResults([])
      setSearchError('Failed to load movies.')
    } finally {
      setIsSearching(false)
    }
  }

  async function handleLoadMoreSearchResults() {
    try {
      setIsLoadingMoreSearchResults(true)
      const nextPage = searchPage + 1
      const results = await searchMovies(searchTerm, nextPage)

      setSearchResults((currentResults) => [...currentResults, ...results])
      setSearchPage(nextPage)
    } catch {
      setSearchError('Failed to load movies.')
    } finally {
      setIsLoadingMoreSearchResults(false)
    }
  }

  async function handleSelectGenre(genre) {
    setSelectedGenre(genre)
    setGenreError('')
    setGenrePage(1)

    try {
      setIsLoadingGenreMovies(true)
      const movies = await getMoviesByGenre(genre.id, 1)
      setGenreMovies(movies)
    } catch {
      setGenreMovies([])
      setGenreError('Failed to load movies.')
    } finally {
      setIsLoadingGenreMovies(false)
    }
  }

  async function handleLoadMoreGenreMovies() {
    try {
      setIsLoadingMoreGenreMovies(true)
      const nextPage = genrePage + 1
      const movies = await getMoviesByGenre(selectedGenre.id, nextPage)

      setGenreMovies((currentMovies) => [...currentMovies, ...movies])
      setGenrePage(nextPage)
    } catch {
      setGenreError('Failed to load movies.')
    } finally {
      setIsLoadingMoreGenreMovies(false)
    }
  }

  function handleShowAllGenres() {
    setSelectedGenre(null)
    setGenreMovies([])
    setGenreError('')
    setGenrePage(1)
  }

  const searchPageContent = (
    <>
      <MovieRow
        title="Search Results"
        movies={searchResults}
        isLoading={isSearching}
        isLoadingMore={isLoadingMoreSearchResults}
        error={searchError}
        myList={myList}
        onLoadMore={handleLoadMoreSearchResults}
        onAddToMyList={onAddToMyList}
        onRemoveFromMyList={onRemoveFromMyList}
      />
      <MovieRow
        title="My List"
        movies={myList}
        myList={myList}
        showLoadMore={false}
        onAddToMyList={onAddToMyList}
        onRemoveFromMyList={onRemoveFromMyList}
      />
    </>
  )

  const homePageContent = (
    <>
      <Hero />
      <GenreFilter
        genres={genres}
        selectedGenre={selectedGenre}
        onSelectGenre={handleSelectGenre}
        onShowAll={handleShowAllGenres}
      />

      {selectedGenre ? (
        <MovieRow
          title={selectedGenre.name}
          movies={genreMovies}
          isLoading={isLoadingGenreMovies}
          isLoadingMore={isLoadingMoreGenreMovies}
          error={genreError}
          myList={myList}
          onLoadMore={handleLoadMoreGenreMovies}
          onAddToMyList={onAddToMyList}
          onRemoveFromMyList={onRemoveFromMyList}
        />
      ) : (
        <>
          <MovieRow
            title="My List"
            movies={myList}
            myList={myList}
            showLoadMore={false}
            onAddToMyList={onAddToMyList}
            onRemoveFromMyList={onRemoveFromMyList}
          />
          <MovieRow
            title="Popular Movies"
            fetchFunction={getPopularMovies}
            myList={myList}
            onAddToMyList={onAddToMyList}
            onRemoveFromMyList={onRemoveFromMyList}
          />
          <MovieRow
            title="Top Rated"
            fetchFunction={getTopRatedMovies}
            myList={myList}
            onAddToMyList={onAddToMyList}
            onRemoveFromMyList={onRemoveFromMyList}
          />
          <MovieRow
            title="Now Playing"
            fetchFunction={getNowPlayingMovies}
            myList={myList}
            onAddToMyList={onAddToMyList}
            onRemoveFromMyList={onRemoveFromMyList}
          />
          <MovieRow
            title="Upcoming"
            fetchFunction={getUpcomingMovies}
            myList={myList}
            onAddToMyList={onAddToMyList}
            onRemoveFromMyList={onRemoveFromMyList}
          />
        </>
      )}
    </>
  )

  return (
    <div className="app home-page">
      <Navbar onSearch={handleSearch} onLogout={onLogout} />
      {searchTerm ? searchPageContent : homePageContent}
    </div>
  )
}

export default Home
