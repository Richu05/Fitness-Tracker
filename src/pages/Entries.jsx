import React, { useState, useEffect } from "react";

export default function Entries() {
  const [entries, setEntries] = useState(() => {
    const saved = localStorage.getItem("entries");
    return saved
      ? JSON.parse(saved)
      : [
          { id: 1, date: "2025-08-25", steps: 5000, sleep: 7, mood: "😊" },
          { id: 2, date: "2025-08-26", steps: 8000, sleep: 6, mood: "😴" },
        ];
  });

  const [newEntry, setNewEntry] = useState({
    date: "",
    steps: "",
    sleep: "",
    mood: "",
  });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    localStorage.setItem("entries", JSON.stringify(entries));
  }, [entries]);

  const handleChange = (e) => {
    setNewEntry({ ...newEntry, [e.target.name]: e.target.value });
  };

  const addEntry = () => {
    if (!newEntry.date || !newEntry.steps || !newEntry.sleep || !newEntry.mood)
      return;
    setEntries([...entries, { ...newEntry, id: Date.now() }]);
    setNewEntry({ date: "", steps: "", sleep: "", mood: "" });
  };

  const deleteEntry = (id) => {
    setEntries(entries.filter((entry) => entry.id !== id));
  };

  const startEdit = (entry) => {
    setNewEntry(entry);
    setEditingId(entry.id);
  };

  const saveEdit = () => {
    setEntries(entries.map((e) => (e.id === editingId ? newEntry : e)));
    setNewEntry({ date: "", steps: "", sleep: "", mood: "" });
    setEditingId(null);
  };

  // --- 📊 Stats calculations ---
  const totalSteps = entries.reduce((sum, e) => sum + Number(e.steps), 0);
  const avgSleep =
    entries.length > 0
      ? (entries.reduce((sum, e) => sum + Number(e.sleep), 0) / entries.length).toFixed(1)
      : 0;
  const lastMood = entries.length > 0 ? entries[entries.length - 1].mood : "—";

  return (
    <div className="p-6 max-w-6xl mx-auto">
      {/* Title */}
      <h2 className="text-3xl font-bold mb-6 text-gray-800">
        Daily Health Entries
      </h2>

      {/* --- 📊 Stats Cards --- */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-6">
        <div className="bg-white shadow-md rounded-xl p-5 text-center hover:shadow-lg transition">
          <h3 className="text-sm text-gray-500">Total Steps</h3>
          <p className="text-2xl font-bold text-blue-600">{totalSteps}</p>
        </div>
        <div className="bg-white shadow-md rounded-xl p-5 text-center hover:shadow-lg transition">
          <h3 className="text-sm text-gray-500">Average Sleep</h3>
          <p className="text-2xl font-bold text-green-600">{avgSleep} hrs</p>
        </div>
        <div className="bg-white shadow-md rounded-xl p-5 text-center hover:shadow-lg transition">
          <h3 className="text-sm text-gray-500">Entries Logged</h3>
          <p className="text-2xl font-bold text-purple-600">{entries.length}</p>
        </div>
        <div className="bg-white shadow-md rounded-xl p-5 text-center hover:shadow-lg transition">
          <h3 className="text-sm text-gray-500">Last Mood</h3>
          <p className="text-2xl font-bold text-yellow-500">{lastMood}</p>
        </div>
      </div>

      {/* Entry Form */}
      <div className="bg-white shadow-md rounded-xl p-4 mb-6 grid grid-cols-2 md:grid-cols-5 gap-4">
        <input
          type="date"
          name="date"
          value={newEntry.date}
          onChange={handleChange}
          className="border p-2 rounded-lg focus:ring focus:ring-blue-300"
        />
        <input
          type="number"
          name="steps"
          placeholder="Steps"
          value={newEntry.steps}
          onChange={handleChange}
          className="border p-2 rounded-lg focus:ring focus:ring-blue-300"
        />
        <input
          type="number"
          name="sleep"
          placeholder="Sleep (hrs)"
          value={newEntry.sleep}
          onChange={handleChange}
          className="border p-2 rounded-lg focus:ring focus:ring-blue-300"
        />
        <input
          type="text"
          name="mood"
          placeholder="Mood (😊/😴)"
          value={newEntry.mood}
          onChange={handleChange}
          className="border p-2 rounded-lg focus:ring focus:ring-blue-300"
        />
        {editingId ? (
          <button
            onClick={saveEdit}
            className="bg-green-500 hover:bg-green-600 text-white px-3 py-2 rounded-lg"
          >
            Save
          </button>
        ) : (
          <button
            onClick={addEntry}
            className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-2 rounded-lg"
          >
            Add
          </button>
        )}
      </div>

      {/* Modern Table */}
      <div className="overflow-x-auto bg-white shadow-md rounded-xl">
        <table className="w-full text-left border-collapse">
          <thead className="bg-gradient-to-r from-blue-500 to-blue-600 text-white">
            <tr>
              <th className="p-3">Date</th>
              <th className="p-3">Steps</th>
              <th className="p-3">Sleep (hrs)</th>
              <th className="p-3">Mood</th>
              <th className="p-3 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {entries.map((entry, i) => (
              <tr
                key={entry.id}
                className={`${
                  i % 2 === 0 ? "bg-gray-50" : "bg-white"
                } hover:bg-blue-50 transition`}
              >
                <td className="p-3">{entry.date}</td>
                <td className="p-3">{entry.steps}</td>
                <td className="p-3">{entry.sleep}</td>
                <td className="p-3 text-lg">{entry.mood}</td>
                <td className="p-3 flex justify-center space-x-2">
                  <button
                    onClick={() => startEdit(entry)}
                    className="bg-yellow-400 hover:bg-yellow-500 text-white px-3 py-1 rounded-lg shadow-sm"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => deleteEntry(entry.id)}
                    className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg shadow-sm"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {entries.length === 0 && (
              <tr>
                <td
                  colSpan="5"
                  className="text-center py-6 text-gray-500 italic"
                >
                  No entries yet. Add your first one above 👆
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
