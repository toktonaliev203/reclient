"use client";

import { useEffect, useState } from "react";

import {
  getNotes,
  createNote,
  deleteNote,
} from "../services/noteService";

import { Note } from "../types/note";

export default function ClientNotes({
  clientId,
}: {
  clientId: number;
}) {
  const [notes, setNotes] =
    useState<Note[]>([]);

  const [newNote, setNewNote] =
    useState("");

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    loadNotes();
  }, [clientId]);

  const loadNotes = async () => {
    try {
      const data =
        await getNotes(clientId);

      setNotes(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddNote =
    async () => {
      if (!newNote.trim()) return;

      try {
        await createNote(
          clientId,
          newNote
        );

        setNewNote("");

        await loadNotes();
      } catch (error) {
        console.error(error);

        alert(
          "Ошибка при создании заметки"
        );
      }
    };

  const handleDeleteNote =
    async (id: number) => {
      try {
        await deleteNote(id);

        await loadNotes();
      } catch (error) {
        console.error(error);

        alert(
          "Ошибка при удалении заметки"
        );
      }
    };

  if (loading) {
    return (
      <div className="mt-8 bg-white rounded-3xl p-8 border border-gray-100">
        Загрузка заметок...
      </div>
    );
  }

  return (
    <div className="mt-8 bg-white rounded-3xl p-8 border border-gray-100">
      <h2 className="text-2xl font-bold mb-6">
        📝 Заметки
      </h2>

      <div className="flex gap-3 mb-6">
        <input
          value={newNote}
          onChange={(e) =>
            setNewNote(
              e.target.value
            )
          }
          placeholder="Новая заметка..."
          className="flex-1 border border-gray-200 rounded-2xl p-3"
        />

        <button
          onClick={
            handleAddNote
          }
          className="bg-[#8FD3B6] text-white px-5 rounded-2xl"
        >
          Добавить
        </button>
      </div>

      <div className="space-y-3">

        {notes.length === 0 && (
          <p className="text-gray-400">
            Пока нет заметок
          </p>
        )}

        {notes.map((note) => (
          <div
            key={note.id}
            className="bg-[#F8FAF8] p-4 rounded-2xl flex justify-between items-start gap-4"
          >
            <div>
              <p>{note.text}</p>

              <p className="text-xs text-gray-400 mt-2">
                {new Date(
                  note.created_at
                ).toLocaleString()}
              </p>
            </div>

            <button
              onClick={() =>
                handleDeleteNote(
                  note.id
                )
              }
              className="bg-red-100 text-red-600 px-3 py-2 rounded-xl"
            >
              🗑
            </button>
          </div>
        ))}

      </div>
    </div>
  );
}