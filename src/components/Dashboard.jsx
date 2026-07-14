import "../styles/Dashboard.css";

function Dashboard({
  user,
  lastMood,
  nextPeriod,
  quote,
  tip,
  moodCount,
  cycleCount,
  onClose,
}) {
  const isFirstTime =
    moodCount === 0 && cycleCount === 0;

  function moodColor(mood) {
    if (!mood) return "#999";

    if (mood.includes("Happy")) return "#4CAF50";
    if (mood.includes("Calm")) return "#4FC3F7";
    if (mood.includes("Tired")) return "#9575CD";
    if (mood.includes("Sad")) return "#64B5F6";
    if (mood.includes("Stressed")) return "#EF5350";

    return "#999";
  }

  return (
    <div className="dashboard-overlay">
      <div className="dashboard-card">

        <div className="dashboard-icon">
          🌸
        </div>

        {isFirstTime ? (
          <>
            <h1>
              Welcome to HerHaven,
              <br />
              {user.displayName.split(" ")[0]}!
            </h1>

            <p className="welcome-text">
            Track your wellness, build healthy habits, and take care of yourself—one day at a time.
           </p>

            <div className="dashboard-item">
              <p>🩸 Track your menstrual cycle</p>
              <p>😊 Record your daily mood</p>
              <p>👩‍⚕️ Find nearby gynecologists</p>
              <p>🚨 Access emergency helplines</p>
            </div>

            <div className="dashboard-item">
              <h3>💖 Quote of the Day</h3>

              <p className="quote">
                "{quote}"
              </p>
            </div>

            <div className="dashboard-item">
              <h3>🌿 Today's Wellness Tip</h3>

              <p>{tip}</p>
            </div>

            <button
              className="continue-btn"
              onClick={onClose}
            >
              Start Your Wellness Journey →
            </button>
          </>
        ) : (
          <>
            <h1>
              Welcome back,
              <br />
              {user.displayName.split(" ")[0]}!
            </h1>

            <p className="welcome-text">
              Here's your wellness summary for today.
            </p>

            <div className="dashboard-item">
              <h3>🩸 Next Period</h3>

              <p>
                {nextPeriod ||
                  "Start tracking your cycle"}
              </p>
            </div>

            <div className="dashboard-item">
              <h3>😊 Last Mood</h3>

              <span
                className="mood-badge"
                style={{
                  background: moodColor(lastMood),
                }}
              >
                {lastMood ||
                  "No mood recorded"}
              </span>
            </div>

            <div className="dashboard-item">

             <h3>📈 Your Activity</h3>

             <div className="stats">

             <div className="stat-card">
             <h2>{moodCount}</h2>
             <p>Mood Entries</p>
            </div>

            <div className="stat-card">
            <h2>{cycleCount}</h2>
            <p>Cycle Records</p>
            </div>

            </div>

            </div>

            <div className="dashboard-item">
              <h3>💖 Quote of the Day</h3>

              <p className="quote">
                "{quote}"
              </p>
            </div>

            <div className="dashboard-item">
              <h3>🌿 Today's Wellness Tip</h3>

              <p>{tip}</p>
            </div>

            <button
              className="continue-btn"
              onClick={onClose}
            >
              Continue to HerHaven →
            </button>
          </>
        )}

      </div>
    </div>
  );
}

export default Dashboard;