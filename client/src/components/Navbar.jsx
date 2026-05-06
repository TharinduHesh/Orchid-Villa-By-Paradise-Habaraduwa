import { Link, NavLink } from 'react-router-dom'
import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { BOOKING_URL } from '../constants/externalLinks'

function navClass({ isActive }) {
  return isActive ? 'nav-link active' : 'nav-link'
}

export default function Navbar() {
  const { user, logout } = useAuth()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const closeMenus = () => {
    setIsMobileMenuOpen(false)
  }

  const handleBookNowClick = () => {
    window.location.href = BOOKING_URL
  }

  return (
    <header className="site-header">
      <div className="container nav-wrap">
        <div className="brand-wrap">
          <Link to="/" className="brand" aria-label="Orchid Villa home">
            <img src="/images/logo.png" alt="Orchid Villa logo" className="brand-logo" />
          </Link>
        </div>
        <button
          type="button"
          className={`menu-icon mobile-only ${isMobileMenuOpen ? 'open' : ''}`}
          aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isMobileMenuOpen}
          onClick={() => setIsMobileMenuOpen((current) => !current)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <nav className="main-nav" aria-label="Primary">
          <NavLink to="/" className={navClass} onClick={closeMenus}>
            Overview
          </NavLink>
          <Link to="/#about" className="nav-link" onClick={closeMenus}>
            About Us
          </Link>
          <NavLink to="/rooms" className={navClass} onClick={closeMenus}>
            Accommodation
          </NavLink>
          <Link to="/#offers" className="nav-link" onClick={closeMenus}>
            Special Offers
          </Link>
          <Link to="/#experiences" className="nav-link" onClick={closeMenus}>
            Experiences
          </Link>
          <Link to="/#gallery" className="nav-link" onClick={closeMenus}>
            Gallery
          </Link>
          <NavLink to="/contact" className={navClass} onClick={closeMenus}>
            Location
          </NavLink>
          {user?.role === 'admin' && (
            <NavLink to="/admin" className={navClass} onClick={closeMenus}>
              Admin
            </NavLink>
          )}
        </nav>

        <div className="auth-actions">
          <button type="button" className="btn btn-solid square" onClick={handleBookNowClick}>
            Book Now
          </button>
          {user && (
            <>
              <span className="welcome-text">{user.name}</span>
              <button type="button" className="tiny-link button-link" onClick={() => {
                closeMenus()
                logout()
              }}>
                Logout
              </button>
            </>
          )}
        </div>
      </div>
      <div className={`mobile-menu-panel ${isMobileMenuOpen ? 'open' : ''}`}>
        <nav className="mobile-nav" aria-label="Mobile primary">
          <NavLink to="/" className={navClass} onClick={closeMenus}>
            Overview
          </NavLink>
          <NavLink to="/rooms" className={navClass} onClick={closeMenus}>
            Accommodation
          </NavLink>
          <Link to="/#offers" className="nav-link" onClick={closeMenus}>
            Special Offers
          </Link>
          <Link to="/#experiences" className="nav-link" onClick={closeMenus}>
            Experiences
          </Link>
          <Link to="/#gallery" className="nav-link" onClick={closeMenus}>
            Gallery
          </Link>
          <NavLink to="/contact" className={navClass} onClick={closeMenus}>
            Location
          </NavLink>
          {user?.role === 'admin' && (
            <NavLink to="/admin" className={navClass} onClick={closeMenus}>
              Admin
            </NavLink>
          )}
        </nav>
        <div className="mobile-auth">
          <button type="button" className="btn btn-solid square" onClick={handleBookNowClick}>
            Book Now
          </button>
        </div>
      </div>
    </header>
  )
}
