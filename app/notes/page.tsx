
"use client";

import { useState, useEffect } from "react";

interface Note {
  _id: string;
  title: string;
  content: string;
}

export default function NotesPage() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [notes, setNotes] = useState<Note[]>([]);

  async function loadNotes() {
    try {
      const res = await fetch("/api/notes");

      if (!res.ok) return;

      const data = await res.json();
      setNotes(data);
    } catch (error) {
      console.error("Error loading notes:", error);
    }
  }

  async function createNote() {
    if (!title.trim() || !content.trim()) {
      alert("Please enter a title and content.");
      return;
    }

    const res = await fetch("/api/notes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, content }),
    });

    if (!res.ok) {
      alert("Failed to create note.");
      return;
    }

    setTitle("");
    setContent("");
    loadNotes();
  }

  async function updateNote(
    note: Note,
    field: "title" | "content",
    value: string
  ) {
    const res = await fetch(`/api/notes/${note._id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: field === "title" ? value : note.title,
        content: field === "content" ? value : note.content,
      }),
    });

    if (!res.ok) {
      alert("Failed to update note.");
      return;
    }

    loadNotes();
  }

  async function editTitle(note: Note) {
    const newTitle = prompt("Edit note title:", note.title);

    if (newTitle === null) return;

    await updateNote(note, "title", newTitle);
  }

  async function deleteTitle(note: Note) {
    if (!confirm("Are you sure you want to delete this title?")) return;

    await updateNote(note, "title", "");
  }

  async function editContent(note: Note) {
    const newContent = prompt("Edit note description:", note.content);

    if (newContent === null) return;

    await updateNote(note, "content", newContent);
  }

  async function deleteContent(note: Note) {
    if (!confirm("Are you sure you want to delete this description?")) return;

    await updateNote(note, "content", "");
  }

  async function deleteNote(id: string) {
    if (!confirm("Are you sure you want to delete this entire note?")) return;

    const res = await fetch(`/api/notes/${id}`, {
      method: "DELETE",
    });

    if (!res.ok) {
      alert("Failed to delete note.");
      return;
    }

    loadNotes();
  }

  useEffect(() => {
    loadNotes();
  }, []);

  const buttonFocus =
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700";

  return (
    <main className="p-6 max-w-3xl mx-auto text-gray-900 dark:text-gray-100">
      <h1 className="text-2xl font-bold">My Notes</h1>

      {/* Create Note */}
      <div className="mt-6 border border-gray-300 dark:border-gray-600 rounded p-4 shadow">
        <input
          className="border border-gray-400 dark:border-gray-500 p-2 w-full rounded bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-600 dark:placeholder-gray-300"
          placeholder="Title"
          aria-label="Note title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          className="border border-gray-400 dark:border-gray-500 p-2 w-full rounded mt-3 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-600 dark:placeholder-gray-300"
          placeholder="Content"
          aria-label="Note content"
          rows={4}
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />

        <button
          className={`bg-blue-700 text-white px-4 py-2 rounded mt-3 hover:bg-blue-800 ${buttonFocus}`}
          onClick={createNote}
        >
          Add Note
        </button>
      </div>

      {/* Notes List */}
      <div className="mt-8">
        {notes.length === 0 ? (
          <p className="text-gray-700 dark:text-gray-200">
            You have no notes yet.
          </p>
        ) : (
          notes.map((note) => (
            <div
              key={note._id}
              className="border border-gray-300 dark:border-gray-600 rounded p-4 mb-4 shadow"
            >
              {/* Note Title */}
              <h2 className="text-lg font-bold text-gray-900 dark:text-white">
                {note.title || "No title"}
              </h2>

              <div className="flex gap-3 mt-2">
                <button
                  onClick={() => editTitle(note)}
                  className={`bg-amber-700 text-white px-4 py-2 rounded hover:bg-amber-800 ${buttonFocus}`}
                >
                  Edit
                </button>

                <button
                  onClick={() => deleteTitle(note)}
                  className={`bg-red-700 text-white px-4 py-2 rounded hover:bg-red-800 ${buttonFocus}`}
                >
                  Delete
                </button>
              </div>

              {/* Note Description */}
              <p className="mt-4 text-gray-900 dark:text-gray-100">
                {note.content || "No description"}
              </p>

              <div className="flex gap-3 mt-2">
                <button
                  onClick={() => editContent(note)}
                  className={`bg-amber-700 text-white px-4 py-2 rounded hover:bg-amber-800 ${buttonFocus}`}
                >
                  Edit
                </button>

                <button
                  onClick={() => deleteContent(note)}
                  className={`bg-red-700 text-white px-4 py-2 rounded hover:bg-red-800 ${buttonFocus}`}
                >
                  Delete
                </button>
              </div>

              {/* Delete Entire Note */}
              <div className="border-t border-gray-300 dark:border-gray-600 mt-4 pt-3">
                <button
                  onClick={() => deleteNote(note._id)}
                  className={`bg-red-800 text-white px-4 py-2 rounded hover:bg-red-900 ${buttonFocus}`}
                >
                  Delete Entire Note
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </main>
  );
}
