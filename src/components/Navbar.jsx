import { useState } from "react";
import ThemeToggle from "./ThemeToggle";
import "../styles/Navbar.css";

function Navbar({
  darkMode,
  setDarkMode,
  user,
  handleLogin,
  handleLogout,
}) {
  const [showMenu, setShowMenu] = useState(false);

  return (
    <nav className="navbar">
      <div className="logo">
  <a href="#home" className="logo-link">
    <img
      src={
        darkMode
          ? "/herhaven.darkmode.png"
          : "/herhaven.lightmode.png"
      }
      alt="HerHaven"
      className="logo-image"
    />

    <span className="logo-text">
      HerHaven
    </span>
  </a>
</div>

      <div className="nav-links">
        <a href="#home">Home</a>
        <a href="#tracker">Tracker</a>
        <a href="#helplines">Helplines</a>
        <a href="#doctors">Doctors</a>

        {user ? (
          <div className="profile-menu">
            <span
              className="user-name"
              onClick={() => setShowMenu(!showMenu)}
            >
              Hi, {user.displayName.split(" ")[0]} ▼
            </span>

            {showMenu && (
              <div className="dropdown">
                <button>My Dashboard</button>

                <button>Profile</button>

                <button onClick={handleLogout}>
                  Logout
                </button>
              </div>
            )}
          </div>
        ) : (
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              handleLogin();
            }}
          >
            Login
          </a>
        )}

        <ThemeToggle
          darkMode={darkMode}
          setDarkMode={setDarkMode}
        />
      </div>
    </nav>
  );
}

export default Navbar;