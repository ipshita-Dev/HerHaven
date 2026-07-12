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
import "../styles/MoodTracker.css";

function MoodTracker({ requireLogin }) {
  const { user } = useAuth();

  const [mood, setMood] = useState("");
  const [moods, setMoods] = useState([]);

  useEffect(() => {
    if (!user) {
      setMood("");
      setMoods([]);
    }
  }, [user]);

  useEffect(() => {
    async function loadMoods() {
      if (!user) return;

      const snapshot = await getDocs(
        collection(db, "users", user.uid, "moods")
      );

      const moodList = snapshot.docs.map((document) => ({
        id: document.id,
        ...document.data(),
      }));

      setMoods(moodList.reverse());
    }

    loadMoods();
  }, [user]);

  function getTip(selectedMood) {
    switch (selectedMood) {
      case "😊 Happy":
        return "Keep your momentum going! Try a short workout or write down three things you're grateful for.";

      case "😌 Calm":
        return "This is a great time to meditate, read a book, or enjoy some quiet time.";

      case "😴 Tired":
        return "Drink plenty of water, take breaks, and try to get a full night's sleep.";

      case "😢 Sad":
        return "Be kind to yourself today. Talk to someone you trust or spend time doing something comforting.";

      case "😡 Stressed":
        return "Take a 5-minute breathing break, stretch, and avoid multitasking for a while.";

      default:
        return "";
    }
  }

  async function saveMood() {
    if (!requireLogin()) return;
    if (!mood) return;

    const moodEntry = {
      date: new Date().toLocaleDateString("en-IN"),
      mood,
      tip: getTip(mood),
    };

    try {
      const docRef = await addDoc(
        collection(db, "users", user.uid, "moods"),
        moodEntry
      );

      setMoods((previous) => [
        {
          id: docRef.id,
          ...moodEntry,
        },
        ...previous,
      ]);

      setMood("");
    } catch (error) {
      console.error(error);
    }
  }

  async function deleteMood(id) {

  try {
    await deleteDoc(
      doc(db, "users", user.uid, "moods", id)
    );

    setMoods((previous) =>
      previous.filter((entry) => entry.id !== id)
    );
  } catch (error) {
    console.error(error);
  }
}
  return (
<section id="mood" className="mood-section">
      <h2>Daily Mood Tracker</h2>

      <p>How are you feeling today?</p>

      <select
        value={mood}
        onChange={(e) => setMood(e.target.value)}
      >
        <option value="">Select Mood</option>
        <option value="😊 Happy">😊 Happy</option>
        <option value="😌 Calm">😌 Calm</option>
        <option value="😴 Tired">😴 Tired</option>
        <option value="😢 Sad">😢 Sad</option>
        <option value="😡 Stressed">😡 Stressed</option>
      </select>

      <button onClick={saveMood}>
        Save Mood
      </button>

      {moods.length > 0 && (
        <>
          <h3 style={{ marginTop: "40px" }}>
            Mood History
          </h3>

          {moods.map((entry) => (
            <div className="mood-card" key={entry.id}>
              <div className="mood-top">
    <h3>{entry.mood}</h3>

    <span>{entry.date}</span>
</div>

<div className="tip-box">
    💡 {entry.tip}
</div>

<button
className="delete-btn"
onClick={()=>deleteMood(entry.id)}
>
🗑 Delete
</button>

</div>
 ))}
</>
 )}
</section>
);
}

export default MoodTracker;