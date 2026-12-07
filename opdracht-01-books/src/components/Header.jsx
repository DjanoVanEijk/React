
import Navigation from './Navigation.jsx'
import '../App.css'
import { NavLink } from 'react-router'
import { Outlet } from 'react-router'

const Header = () => {
  return (
    <>
      <header>
        <NavLink className="brand" to="/">Home</NavLink>
        <Navigation />
      </header>
      <Outlet />
    </>
  )
}

export default Header