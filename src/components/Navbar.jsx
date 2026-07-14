import { useState } from "react";
import ThemeToggle from "./ThemeToggle";
import { SITE_NAME } from "../config/siteConfig";
import "../styles/Navbar.css";

function Navbar({
  darkMode,
  setDarkMode,
  user,
  handleLogin,
  handleLogout,
}) {
  const [showMenu, setShowMenu] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);

  function closeMobileMenu() {
    setShowMenu(false);
  }

  return (
    <nav className="navbar">
      <a href="#home" className="logo-link">
        <div className="logo">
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
            {SITE_NAME}
          </span>
        </div>
      </a>

      <button
        className="menu-btn"
        onClick={() => setShowMenu(!showMenu)}
      >
        ☰
      </button>

      <div
        className={`nav-links ${
          showMenu ? "open" : ""
        }`}
      >
        <a
          href="#home"
          onClick={closeMobileMenu}
        >
          Home
        </a>

        <a
          href="#tracker"
          onClick={closeMobileMenu}
        >
          Tracker
        </a>

        <a
          href="#mood"
          onClick={closeMobileMenu}
        >
          Mood
        </a>

        <a
          href="#helplines"
          onClick={closeMobileMenu}
        >
          Helplines
        </a>

        <a
          href="#doctors"
          onClick={closeMobileMenu}
        >
          Doctors
        </a>

        {user ? (
          <div className="profile-menu">
            <span
              className="user-name"
              onClick={() =>
                setShowDropdown(!showDropdown)
              }
            >
              Hi,{" "}
              {user.displayName.split(" ")[0]} ▼
            </span>

            {showDropdown && (
              <div className="dropdown">
                <button
                  onClick={() => {
                    setShowDropdown(false);
                    closeMobileMenu();
                  }}
                >
                  My Dashboard
                </button>

                <button
                  onClick={() => {
                    setShowDropdown(false);
                    closeMobileMenu();
                  }}
                >
                  Profile
                </button>

                <button
                  onClick={() => {
                    handleLogout();
                    setShowDropdown(false);
                    closeMobileMenu();
                  }}
                >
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
              closeMobileMenu();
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