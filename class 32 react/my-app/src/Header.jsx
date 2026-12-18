import { Link } from 'react-router';
import './App.css'

function Header(){
  return (
    <>
    <nav className="header">
      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/contact">Contact</Link></li>
        <li><Link to="/shop">Shop</Link></li>
      </ul>
    </nav>
    </>
  )
}

export default Header;
