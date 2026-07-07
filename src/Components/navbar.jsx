import { Link } from "react-router-dom";

function Navbar({ isDark, toggleTheme }) {
  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        backgroundColor: "#4F46E5",
        color: "white",
        padding: "15px",
        margin: "10px",
        borderRadius: "8px",
      }}
    >
      <h2>My Website</h2>

      <div style={{ display: "flex", gap: "20px" }}>
        <Link
          to="/"
          style={{ color: "white", textDecoration: "none" }}
        >
          Home
        </Link>

        <Link
          to="/about"
          style={{ color: "white", textDecoration: "none" }}
        >
          About
        </Link>
        <Link
          to="/contact"
          style={{ color: "white", textDecoration: "none" }}
        >
          Contact
        </Link>
        <Link
          to="/dashboard"
          style={{ color: "white", textDecoration: "none" }}
        >
          dashboard
        </Link>
        
      </div>

      <button
        onClick={toggleTheme}
        style={{
          padding: "8px 15px",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        {isDark ? "Light Theme" : "Dark Theme"}
      </button>
    </nav>
  );
}

export default Navbar;