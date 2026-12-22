
import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Navbar() {

  const [open, setOpen] = useState(false)

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">

        <Link className="navbar-brand" to="/" onClick={() => setOpen(false)}>
          MyWebsite
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className={`collapse navbar-collapse ${open ? 'show' : ''}`}>
          <div className="navbar-nav ms-auto">

            <Link className="nav-link" to="/" onClick={() => setOpen(false)}>Home</Link>
            <Link className="nav-link" to="/login" onClick={() => setOpen(false)}>Login</Link>
            <Link className="nav-link" to="/register" onClick={() => setOpen(false)}>Register</Link>
            <Link className="nav-link" to="/patients" onClick={() => setOpen(false)}>Patients</Link>
            <Link className="nav-link" to="/add-doctor" onClick={() => setOpen(false)}>Add Doctor</Link>

          </div>
        </div>

      </div>
    </nav>
  )
}
