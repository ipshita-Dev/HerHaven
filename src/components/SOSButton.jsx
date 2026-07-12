import { useState } from "react";
import "../styles/SOSButton.css";

function SOSButton() {
  const [showSOS, setShowSOS] = useState(false);
  const [location, setLocation] = useState(null);

  function getLocation() {
  if (!navigator.geolocation) {
    alert("Geolocation is not supported.");
    return;
  }

  navigator.geolocation.getCurrentPosition((position) => {
    const lat = position.coords.latitude;
    const lon = position.coords.longitude;

    setLocation({
      lat,
      lon,
      mapsLink: `https://www.google.com/maps?q=${lat},${lon}`,
    });
  });
}
  return (
    <>
      <button
        className="sos-floating-btn"
        onClick={() => setShowSOS(true)}
      >
        🆘
      </button>

      {showSOS && (
        <div className="sos-overlay">
          <div className="sos-popup">

            <h2>🚨 Emergency SOS</h2>

            <a href="tel:112">
              <button>📞 Emergency (112)</button>
            </a>

            <a href="tel:181">
              <button>👩 Women's Helpline (181)</button>
            </a>

            <a href="tel:100">
              <button>🚓 Police (100)</button>
            </a>

            <a href="tel:108">
              <button>🚑 Ambulance (108)</button>
            </a>

            <button onClick={getLocation}>
              📍 Get My Location
            </button>

           {location && (
  <>
    <a
      href={location.mapsLink}
      target="_blank"
      rel="noreferrer"
    >
      <button>
        📍 Open My Location
      </button>
    </a>

    <button
      onClick={() => {
        navigator.clipboard.writeText(location.mapsLink);
        alert("Location copied to clipboard!");
      }}
    >
      📋 Copy My Location
    </button>
  </>
)}

            <button
              className="close-btn"
              onClick={() => setShowSOS(false)}
            >
              Close
            </button>

          </div>
        </div>
      )}
    </>
  );
}

export default SOSButton;