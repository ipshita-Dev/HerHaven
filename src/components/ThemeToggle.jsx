import "../styles/ThemeToggle.css";

function ThemeToggle({ darkMode, setDarkMode }) {
  return (
    <button
      className={`toggle ${darkMode ? "dark" : ""}`}
      onClick={() => setDarkMode(!darkMode)}
    >
      <div className="toggle-circle"></div>
    </button>
  );
}

export default ThemeToggle;