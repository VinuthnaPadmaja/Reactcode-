import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <div>
        <Link>Home</Link>
        <Link>login</Link>
        <Link>Register</Link>
        <Link to="/patients">Patients</Link>
        <Link to="/add-docotr">Add Docotr</Link>  
    </div>
  )
}
