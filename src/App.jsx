import React, { useState, useEffect } from "react";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { Doughnut } from "react-chartjs-2";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { openDB } from "idb";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function App() {
  const [habits, setHabits] = useState([]);
  const [newHabit, setNewHabit] = useState("");

  useEffect(() => {
    initDB();
    loadHabits();
  }, []);

  // ✅ Initialize IndexedDB
  async function initDB() {
    const db = await openDB("habitDB", 1, {
      upgrade(db) {
        if (!db.objectStoreNames.contains("habits")) {
          db.createObjectStore("habits", { keyPath: "id", autoIncrement: true });
        }
      },
    });
    return db;
  }

  // ✅ Load Habits
  async function loadHabits() {
    const db = await initDB();
    const all = await db.getAll("habits");
    setHabits(all);

    // 🔔 Simple notification logic
    const today = new Date().toDateString();
    const hasCheckedIn = all.some(h => h.lastCheckIn === today);
    if (!hasCheckedIn) {
      toast.info("Don't forget to complete your habits today!", {
        position: "top-center",
        autoClose: 4000,
      });
    }
  }

  // ✅ Add Habit
  async function addHabit() {
    if (!newHabit.trim()) return;
    const db = await initDB();
    const habit = { name: newHabit, streak: 0, lastCheckIn: null };
    await db.add("habits", habit);
    setNewHabit("");
    loadHabits();
  }

  // ✅ Mark as Done
  async function markDone(id) {
    const db = await initDB();
    const habit = await db.get("habits", id);
    const today = new Date().toDateString();
    if (habit.lastCheckIn !== today) {
      habit.streak++;
      habit.lastCheckIn = today;
      await db.put("habits", habit);
      loadHabits();
    }
  }

  // ✅ Chart Data
  const data = {
    labels: habits.map((h) => h.name),
    datasets: [
      {
        label: "Streaks",
        data: habits.map((h) => h.streak),
        backgroundColor: ["#36A2EB", "#FF6384", "#FFCE56", "#4BC0C0"],
      },
    ],
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-6">
      <h1 className="text-3xl font-bold mb-4">Habit Tracker (PWA)</h1>

      <div className="flex gap-2 mb-4">
        <input
          className="border p-2 rounded"
          placeholder="New habit..."
          value={newHabit}
          onChange={(e) => setNewHabit(e.target.value)}
        />
        <button
          onClick={addHabit}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Add
        </button>
      </div>

      <ul className="mb-6 w-full max-w-sm">
        {habits.map((habit) => (
          <li
            key={habit.id}
            className="flex justify-between items-center bg-white shadow p-2 mb-2 rounded"
          >
            <span>
              {habit.name} — <b>{habit.streak}</b>🔥
            </span>
            <button
              onClick={() => markDone(habit.id)}
              className="bg-green-500 text-white px-3 py-1 rounded"
            >
              Done
            </button>
          </li>
        ))}
      </ul>

      <div className="w-64">
        <Doughnut data={data} />
      </div>

      {/* ✅ Toast container */}
      <ToastContainer />
    </div>
  );
}
