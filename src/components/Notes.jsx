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
import "../styles/Notes.css";

function Notes({ requireLogin }) {
  const { user } = useAuth();

  const [note, setNote] = useState("");
  const [notes, setNotes] = useState([]);

  useEffect(() => {
    if (!user) {
      setNote("");
      setNotes([]);
      return;
    }

    loadNotes();
  }, [user]);

  async function loadNotes() {
    const snapshot = await getDocs(
      collection(db, "users", user.uid, "notes")
    );

    const noteList = snapshot.docs.map((document) => ({
      id: document.id,
      ...document.data(),
    }));

    setNotes(noteList.reverse());
  }

  async function saveNote() {
    if (!requireLogin()) return;

    if (!note.trim()) return;

    const noteEntry = {
      text: note,
      date: new Date().toLocaleDateString("en-IN"),
    };

    const docRef = await addDoc(
      collection(db, "users", user.uid, "notes"),
      noteEntry
    );

    setNotes((previous) => [
      {
        id: docRef.id,
        ...noteEntry,
      },
      ...previous,
    ]);

    setNote("");
  }

  async function deleteNote(id) {
    await deleteDoc(
      doc(db, "users", user.uid, "notes", id)
    );

    setNotes((previous) =>
      previous.filter((entry) => entry.id !== id)
    );
  }

  return (
    <section
  id="notes"
  className="notes-section"
>

      <h2>📝 Personal Notes</h2>

      <textarea
        placeholder="Write anything here..."
        value={note}
        onChange={(e) => setNote(e.target.value)}
      />

      <button onClick={saveNote}>
        Save Note
      </button>

      {notes.length > 0 && (
        <>
          <h3>Your Notes</h3>

          {notes.map((entry) => (
            <div
              className="note-card"
              key={entry.id}
            >
              <p>{entry.text}</p>

              <small>{entry.date}</small>

              <button
                className="delete-btn"
                onClick={() =>
                  deleteNote(entry.id)
                }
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

export default Notes;