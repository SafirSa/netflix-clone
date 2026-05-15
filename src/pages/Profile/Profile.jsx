import { Link } from 'react-router-dom'
import './Profile.css'

function Profile({ user, myListCount, onLogout }) {
  return (
    <main className="profile-page">
      <section className="profile-card">
        <p className="profile-label">Account</p>
        <h1>Profile</h1>

        <div className="profile-detail">
          <span>Email</span>
          <strong>{user.email}</strong>
        </div>

        <div className="profile-detail">
          <span>User ID</span>
          <strong>{user.uid}</strong>
        </div>

        <div className="profile-detail">
          <span>Movies in My List</span>
          <strong>{myListCount}</strong>
        </div>

        <div className="profile-actions">
          <Link to="/">
            Home
          </Link>
          <button className="profile-logout-button" type="button" onClick={onLogout}>
            Logout
          </button>
        </div>
      </section>
    </main>
  )
}

export default Profile
