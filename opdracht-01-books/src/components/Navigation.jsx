import { NavLink } from 'react-router'

function Navigation() {
  return (
    <nav>
      <ul>
        <li><NavLink to="/books">Books</NavLink></li>
        <li><NavLink to="/about">Over ons</NavLink></li>
        <li><NavLink to="/contact">Contact</NavLink></li>
      </ul>
    </nav>
  )
}

export default Navigation
