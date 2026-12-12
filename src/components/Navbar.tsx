function Navbar() {
  return (
    <nav className="navbar">
      <a className="logo" href="#home">
        HARU<span>.</span>
      </a>


    <div className="nav-links">
      <a href="#home">Home</a>
      <a href="#menu">Menu</a>
      <a href="#about">About</a>
      <a href="#reservation">Reserve</a>
      <a href="#contact">Contact</a>
    </div>

    <a className="nav-button" href="#visit">
      Visit Us
    </a>

    </nav>
  );
}

export default Navbar;