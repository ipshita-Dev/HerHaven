import "../styles/Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <h2>🌸 HerHaven</h2>

      <p className="footer-tagline">
        Empowering women's health, one day at a time.
      </p>

      <div className="footer-links">

        <a href="#tracker">Period Tracker</a>

        <a href="#helplines">Helplines</a>

        <a href="#mood">Mood Tracker</a>

        <a href="#doctors">Doctors</a>

      </div>

      <p className="footer-copy">
        Made with ❤️ by Ipshita Nayan
      </p>

      <p className="footer-copy">
        © 2026 HerHaven. All rights reserved.
      </p>

    </footer>
  );
}

export default Footer;