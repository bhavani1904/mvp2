import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">

      {/* Logo Section */}
      <div className="logo">
        <img
          src="/logo.png"
          alt="MVP2 Logo"
          className="logo-img"
        />
      </div>

      {/* Navigation Links */}
      <ul className="nav-links">
        <li>
          <a href="/">Home</a>
        </li>

        <li>
          <a href="/about">About</a>
        </li>

        <li>
          <a href="/courses">Courses</a>
        </li>

        <li>
          <a href="/placements">Placements</a>
        </li>

        <li>
          <a href="/reviews">Reviews</a>
        </li>

        <li>
          <a href="/contact">Contact</a>
        </li>
      </ul>

      {/* Buttons */}
      <div className="nav-buttons">

        <button className="login-btn">
          Login
        </button>

        <button className="enroll-btn">
          Enroll Now →
        </button>

      </div>

    </nav>
  );
}

export default Navbar;