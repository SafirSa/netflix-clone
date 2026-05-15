import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './Navbar.css'

function Navbar({ onSearch, onLogout }) {
  const [searchText, setSearchText] = useState('')
  const navigate = useNavigate()

  function handleSubmit(event) {
    event.preventDefault()

    navigate('/')
    if (onSearch) {
      onSearch(searchText)
    }
  }

  return (
    <nav className="navbar">
      <h2 className="logo">NETFLIX</h2>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <a href="#shows">TV Shows</a>
        <a href="#movies">Movies</a>
        <a href="#list">My List</a>
        <Link to="/profile">Profile</Link>
      </div>

      <form className="search-form" onSubmit={handleSubmit}>
        <input
          className="search-input"
          type="text"
          name="search"
          placeholder="Search movies"
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
        />
        <button className="search-button" type="submit">
          Search
        </button>
      </form>

      <button className="logout-button" type="button" onClick={onLogout}>
        Logout
      </button>
    </nav>
  )
}

export default Navbar
