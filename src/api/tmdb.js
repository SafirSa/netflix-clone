const API_KEY = import.meta.env.VITE_TMDB_API_KEY
const BASE_URL = 'https://api.themoviedb.org/3'

async function fetchMovies(endpoint, page = 1) {
  const response = await fetch(`${BASE_URL}${endpoint}?api_key=${API_KEY}&page=${page}`)

  if (!response.ok) {
    throw new Error('Failed to fetch movies')
  }

  const data = await response.json()

  return data.results
}

export function getPopularMovies(page = 1) {
  return fetchMovies('/movie/popular', page)
}

export function getTopRatedMovies(page = 1) {
  return fetchMovies('/movie/top_rated', page)
}

export function getNowPlayingMovies(page = 1) {
  return fetchMovies('/movie/now_playing', page)
}

export function getUpcomingMovies(page = 1) {
  return fetchMovies('/movie/upcoming', page)
}

export async function getGenres() {
  const response = await fetch(`${BASE_URL}/genre/movie/list?api_key=${API_KEY}`)

  if (!response.ok) {
    throw new Error('Failed to fetch genres')
  }

  const data = await response.json()

  return data.genres
}

export async function getMoviesByGenre(genreId, page = 1) {
  const response = await fetch(
    `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=${genreId}&page=${page}`,
  )

  if (!response.ok) {
    throw new Error('Failed to fetch genre movies')
  }

  const data = await response.json()

  return data.results
}

export async function searchMovies(query, page = 1) {
  const response = await fetch(
    `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}&page=${page}`,
  )

  if (!response.ok) {
    throw new Error('Failed to search movies')
  }

  const data = await response.json()

  return data.results
}

export async function getMovieVideos(movieId) {
  const response = await fetch(`${BASE_URL}/movie/${movieId}/videos?api_key=${API_KEY}`)

  if (!response.ok) {
    throw new Error('Failed to fetch movie videos')
  }

  const data = await response.json()

  return data.results
}
