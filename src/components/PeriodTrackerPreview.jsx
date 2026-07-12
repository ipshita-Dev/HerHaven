import PeriodCalendar from "./PeriodCalendar";
import { db } from "../firebase";

import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
} from "firebase/firestore";

import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import "../styles/PeriodTracker.css";

function PeriodTrackerPreview({ requireLogin }) {
  const { user } = useAuth();

  const [lastPeriod, setLastPeriod] = useState("");
  const [cycleLength, setCycleLength] = useState(28);

  const [cycleDay, setCycleDay] = useState(null);
  const [nextPeriod, setNextPeriod] = useState(null);
  const [ovulationDate, setOvulationDate] = useState(null);

  const [fertileWindow, setFertileWindow] = useState({
    start: null,
    end: null,
  });

  const [periodHistory, setPeriodHistory] = useState([]);

  const [error, setError] = useState("");

  useEffect(() => {
    if (!user) {
      setLastPeriod("");
      setCycleLength(28);
      setCycleDay(null);
      setNextPeriod(null);
      setOvulationDate(null);

      setFertileWindow({
        start: null,
        end: null,
      });

      setPeriodHistory([]);
      setError("");
    }
  }, [user]);

  useEffect(() => {
    async function loadPeriods() {
      if (!user) return;

      const snapshot = await getDocs(
        collection(db, "users", user.uid, "periods")
      );

      const history = snapshot.docs.map((document) => ({
        id: document.id,
        ...document.data(),
      }));

      setPeriodHistory(history.reverse());
    }

    loadPeriods();
  }, [user]);

  function formatDate(date) {
    return date.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  }

  function formatShortDate(date) {
    return date.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
    });
  }

  async function calculateCycleDay() {
    if (!requireLogin()) return;

    if (!lastPeriod) {
      setError("Please select your last period date.");
      return;
    }

    setError("");

    const today = new Date();
    const lastPeriodDate = new Date(lastPeriod);

    const days = Math.floor(
      (today - lastPeriodDate) /
        (1000 * 60 * 60 * 24)
    );

    const currentCycleDay = days + 1;

    const nextPeriodDate = new Date(lastPeriodDate);
    nextPeriodDate.setDate(
      nextPeriodDate.getDate() + cycleLength
    );

    const ovulation = new Date(nextPeriodDate);
    ovulation.setDate(ovulation.getDate() - 14);

    const fertileStart = new Date(ovulation);
    fertileStart.setDate(
      fertileStart.getDate() - 5
    );

    const fertileEnd = new Date(ovulation);

    const historyEntry = {
      lastPeriod,
      cycleLength,
      cycleDay: currentCycleDay,
      nextPeriod: formatDate(nextPeriodDate),
      ovulation: formatDate(ovulation),
      fertileStart: formatShortDate(fertileStart),
      fertileEnd: formatShortDate(fertileEnd),
    };

    try {
      const docRef = await addDoc(
        collection(db, "users", user.uid, "periods"),
        historyEntry
      );

      setPeriodHistory((previous) => [
        {
          id: docRef.id,
          ...historyEntry,
        },
        ...previous,
      ]);
    } catch (error) {
      console.error(error);
    }

    setCycleDay(currentCycleDay);
    setNextPeriod(nextPeriodDate);
    setOvulationDate(ovulation);

    setFertileWindow({
      start: fertileStart,
      end: fertileEnd,
    });
  }

  async function deletePeriod(id) {
    try {
      await deleteDoc(
        doc(db, "users", user.uid, "periods", id)
      );

      setPeriodHistory((previous) =>
        previous.filter((entry) => entry.id !== id)
      );
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <section
      id="tracker"
      className="tracker-section"
    >
      <h2>Period Tracker</h2>

      <div className="tracker-card">
        <label>Last Period Date</label>

        <input
          type="date"
          value={lastPeriod}
          onChange={(event) =>
            setLastPeriod(event.target.value)
          }
        />

        <label>Average Cycle Length</label>

        <input
          type="number"
          value={cycleLength}
          min="21"
          max="45"
          onChange={(event) =>
            setCycleLength(Number(event.target.value))
          }
        />

        <button onClick={calculateCycleDay}>
          Calculate Cycle
        </button>

        {error && (
          <p className="error-message">
            {error}
          </p>
        )}

        {cycleDay !== null && (
          <div className="results-card">
            <h3>Your Cycle Summary</h3>

            <p>
              <strong>Current Cycle Day:</strong>{" "}
              {cycleDay}
            </p>

            <p>
              <strong>Next Period:</strong>{" "}
              {nextPeriod && formatDate(nextPeriod)}
            </p>

            <p>
              <strong>Estimated Ovulation:</strong>{" "}
              {ovulationDate &&
                formatDate(ovulationDate)}
            </p>

            <p>
              <strong>Fertile Window:</strong>{" "}
              {fertileWindow.start &&
                fertileWindow.end &&
                `${formatShortDate(
                  fertileWindow.start
                )} - ${formatShortDate(
                  fertileWindow.end
                )}`}
            </p>
          </div>
        )}
      </div>

      {periodHistory.length > 0 && (
  <>
    <h3 style={{ marginTop: "40px" }}>
      Period Calendar
    </h3>

    <PeriodCalendar
      history={periodHistory}
      onDelete={deletePeriod}
    />
  </>
)}
    </section>
  );
}

export default PeriodTrackerPreview;