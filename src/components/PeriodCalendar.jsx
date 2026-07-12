import { useState } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import "../styles/PeriodCalendar.css";

function PeriodCalendar({ history, onDelete }) {
  const [selectedEntry, setSelectedEntry] = useState(null);

  function tileContent({ date, view }) {
    if (view !== "month") return null;

    const formatted =
      date.getFullYear() +
      "-" +
      String(date.getMonth() + 1).padStart(2, "0") +
      "-" +
      String(date.getDate()).padStart(2, "0");

    const entry = history.find(
      (item) => item.lastPeriod === formatted
    );

    if (entry) {
      return (
        <div className="period-dot">
          🩸
        </div>
      );
    }

    return null;
  }

  function openDetails(value) {
    const formatted =
      value.getFullYear() +
      "-" +
      String(value.getMonth() + 1).padStart(2, "0") +
      "-" +
      String(value.getDate()).padStart(2, "0");

    const entry = history.find(
      (item) => item.lastPeriod === formatted
    );

    setSelectedEntry(entry || null);
  }

  return (
    <>
      <Calendar
        onClickDay={openDetails}
        tileContent={tileContent}
      />

      {selectedEntry && (
        <div className="calendar-popup">
          <h3>🩸 Cycle Details</h3>

          <p>
            <strong>Last Period:</strong>{" "}
            {selectedEntry.lastPeriod}
          </p>

          <p>
            <strong>Cycle Length:</strong>{" "}
            {selectedEntry.cycleLength} Days
          </p>

          <p>
            <strong>Cycle Day:</strong>{" "}
            {selectedEntry.cycleDay}
          </p>

          <p>
            <strong>Next Period:</strong>{" "}
            {selectedEntry.nextPeriod}
          </p>

          <p>
            <strong>Ovulation:</strong>{" "}
            {selectedEntry.ovulation}
          </p>

          <button
            className="delete-btn"
            onClick={() => {
              onDelete(selectedEntry.id);
              setSelectedEntry(null);
            }}
          >
            🗑 Delete
          </button>
        </div>
      )}
    </>
  );
}

export default PeriodCalendar;