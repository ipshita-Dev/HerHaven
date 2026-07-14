import { db } from "./firebase";

import {
  collection,
  getDocs,
} from "firebase/firestore";

import { useState, useEffect } from "react";
import { useAuth } from "./context/AuthContext";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import HelplineSection from "./components/HelplineSection";
import PeriodTrackerPreview from "./components/PeriodTrackerPreview";
import MoodTracker from "./components/MoodTracker";
import DoctorFinder from "./components/DoctorFinder";
import SOSButton from "./components/SOSButton";
import Dashboard from "./components/Dashboard";
import Notes from "./components/Notes";
import Footer from "./components/Footer";

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [showLoginPopup, setShowLoginPopup] = useState(false);

const [showDashboard, setShowDashboard] = useState(false);
const [dashboardShown, setDashboardShown] = useState(false);
const { user, login, logout } = useAuth();
const [dashboardData, setDashboardData] = useState({
  lastMood: null,
  nextPeriod: null,
  moodCount: 0,
  cycleCount: 0,
});

const quotes = [
  "Your body deserves kindness. 🌸",
  "Small progress is still progress. 💖",
  "Take one day at a time.",
  "Rest is productive too.",
  "You are stronger than you know.",
  "Every cycle is part of your journey.",
  "Your health matters every day.",
  "Be kind to yourself today.",
  "Celebrate every little win.",
  "Progress over perfection.",
];

const tips = [
  "💧 Drink enough water today.",
  "🚶 Take a short walk.",
  "🥗 Eat one healthy meal.",
  "😴 Try to sleep for 8 hours.",
  "🧘 Take five deep breaths.",
  "🌸 Spend a few minutes relaxing.",
  "🍎 Eat a fruit today.",
];

  function requireLogin() {
    if (!user) {
      setShowLoginPopup(true);
      return false;
    }

    return true;
  }

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark-theme");
    } else {
      document.body.classList.remove("dark-theme");
    }
  }, [darkMode]);

  useEffect(() => {
  if (user && !dashboardShown) {
    setShowDashboard(true);
    setDashboardShown(true);
  }

  if (!user) {
    setDashboardShown(false);
  }
}, [user]);

useEffect(() => {
  async function loadDashboard() {
    if (!user) return;

    const moodSnapshot = await getDocs(
      collection(db, "users", user.uid, "moods")
    );

    const periodSnapshot = await getDocs(
      collection(db, "users", user.uid, "periods")
    );

    const moods = moodSnapshot.docs.map(doc => doc.data());
    const periods = periodSnapshot.docs.map(doc => doc.data());

    setDashboardData({
      lastMood:
        moods.length > 0
          ? moods[moods.length - 1].mood
          : null,

      nextPeriod:
        periods.length > 0
          ? periods[periods.length - 1].nextPeriod
          : null,

      moodCount: moods.length,

      cycleCount: periods.length,
    });
  }

  loadDashboard();
}, [user]);

  return (
    <div>
      <Navbar
  darkMode={darkMode}
  setDarkMode={setDarkMode}
  user={user}
  handleLogin={login}
  handleLogout={logout}
  openDashboard={() => setShowDashboard(true)}
/>

      <Hero />

      <HelplineSection />

      <PeriodTrackerPreview requireLogin={requireLogin} />

      <MoodTracker requireLogin={requireLogin} />

      <Notes requireLogin={requireLogin} />

      <DoctorFinder requireLogin={requireLogin} />

      <SOSButton />

      {showDashboard && (
  <Dashboard
  user={user}
  lastMood={dashboardData.lastMood}
  nextPeriod={dashboardData.nextPeriod}
  moodCount={dashboardData.moodCount}
  cycleCount={dashboardData.cycleCount}
  quote={quotes[Math.floor(Math.random() * quotes.length)]}
  tip={tips[Math.floor(Math.random() * tips.length)]}
  onClose={() => setShowDashboard(false)}
/>
)}

      {showLoginPopup && (
        <div className="popup-overlay">
          <div className="popup">
            <h2>🔒 Login Required</h2>

            <p>
              Please sign in with Google to continue using HerHaven.
            </p>

            <button
              onClick={() => {
                setShowLoginPopup(false);
                login();
              }}
            >
              Sign in with Google
            </button>

            <button
              onClick={() => setShowLoginPopup(false)}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
      <Footer />
    </div>
  );
}

export default App;