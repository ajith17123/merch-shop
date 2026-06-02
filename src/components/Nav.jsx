import '../assets/style/Nav.css';
import { Link } from 'react-router-dom';
import { NavHashLink } from 'react-router-hash-link';
import "aos/dist/aos.css";
import AOS from 'aos';

function Nav () {

    return (

<>

<section className='nav-sec'>
   <nav className="navbar navbar-expand-lg">
  <div className="container-fluid">
    <Link className="navbar-brand" to="/">Epic Vibe</Link>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav ms-auto">
        <li className="nav-item">
          <Link className="nav-link" to="/">Home</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/product">Shop Merch</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/product">Limited Drops</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/about">Our Story</Link>
        </li>
        <li className="nav-item">
          <NavHashLink className="nav-link" to="/about#cont">Contact Us</NavHashLink>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/login">Login</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/">Cart</Link>
        </li>
      </ul>
      <form className="d-flex" role="search">
        <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search"/>
        <button className="btn btn-nav" type="submit">Search</button>
      </form>
    </div>
  </div>
</nav>
</section>

</>

    )
}

export default Nav;