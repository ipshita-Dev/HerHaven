import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import "../styles/DoctorFinder.css";

function DoctorFinder({
  requireLogin,
}) {
    const { user } = useAuth();
  const [location, setLocation] = useState(null);
 useEffect(() => {
  if (!user) {
    setLocation(null);
  }
}, [user]);
  function findDoctors() {
    if (!requireLogin()) return;

    if (!navigator.geolocation) {
      alert("Geolocation is not supported.");
      return;
    }

    navigator.geolocation.getCurrentPosition((position) => {
      setLocation({
        lat: position.coords.latitude,
        lon: position.coords.longitude,
      });
    });
  }

  return (
    <section id="doctors" className="doctor-section">
      <h2>Nearby Gynecologists</h2>

      <button onClick={findDoctors}>
        📍 Find Doctors Near Me
      </button>

      {location && (
        <div className="doctor-card">
          <p>
            <strong>Your Location</strong>
          </p>

          <p>
            Latitude: {location.lat.toFixed(5)}
          </p>

          <p>
            Longitude: {location.lon.toFixed(5)}
          </p>

          <a
            href={`https://www.google.com/maps/search/gynecologists+near+me/@${location.lat},${location.lon},14z`}
            target="_blank"
            rel="noreferrer"
          >
            <button style={{ marginTop: "15px" }}>
              Open Nearby Gynecologists
            </button>
          </a>
        </div>
      )}
    </section>
  );
}

export default DoctorFinder;