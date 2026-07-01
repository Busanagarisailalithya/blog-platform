import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav
      style={{
        display: "flex",
        gap: "20px",
        padding: "15px",
        background: "#333",
      }}
    >
      <Link to="/" style={{ color: "white", textDecoration: "none" }}>
        Home
      </Link>

      <Link to="/login" style={{ color: "white", textDecoration: "none" }}>
        Login
      </Link>

      <Link to="/register" style={{ color: "white", textDecoration: "none" }}>
        Register
      </Link>

      <Link to="/create" style={{ color: "white", textDecoration: "none" }}>
        Create Blog
      </Link>
    </nav>
  );
}

export default Navbar;