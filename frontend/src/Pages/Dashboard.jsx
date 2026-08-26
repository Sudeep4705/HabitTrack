import React from "react";
import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import HabitCalendar from "../Components/HabitCalendar";
import { toast } from "react-toastify";

export default function Dashboard() {
  const [habits, setHabits] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [habitName, setHabitName] = useState("");
  const [selectedHabit, setSelectedHabit] = useState(null);

  const navigate = useNavigate();
  useEffect(() => {
    const getHabits = async () => {
      try {
        const res = await axios.get("http://localhost:8181/habit/", {
          withCredentials: true,
        });
        setHabits(res.data.habits);
      } catch (error) {
        console.log(error);
        toast.error("Failed to load habits");
      }
    };

    getHabits();
  }, []);

  const handlelogout = async () => {
    try {
      const res = await axios.post(
        "http://localhost:8181/user/logout",
        {},
        {
          withCredentials: true,
        }
      );

      toast.success(res.data.message || "Logged out successfully");

      navigate("/");
    } catch (error) {
      console.log(error);
      toast.error("Logout failed");
    }
  };

  const createHabit = async () => {
    if (!habitName.trim()) {
      toast.error("Please enter a habit name");
      return;
    }
    try {
      const res = await axios.post(
        "http://localhost:8181/habit/",
        {
          name: habitName,
        },
        {
          withCredentials: true,
        }
      );

      setHabits((prev) => [
        ...prev,
        {
          ...res.data,
          checkIns: [],
          currentStreak: 0,
          longestStreak: 0,
        },
      ]);

      setHabitName("");
      setShowForm(false);

      toast.success("Habit created successfully");
    } catch (error) {
      console.log(error);

      toast.error(
        error.response?.data?.message || "Failed to create habit"
      );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="border-b border-gray-200 bg-white">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-xl font-bold text-gray-900">
            HabitTrack
          </h1>

          <button
            className="text-sm font-medium text-gray-600 hover:text-gray-900"
            onClick={handlelogout}
          >
            Logout
          </button>
        </div>
      </nav>

      {/* Create Habit Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center px-4">
          <div className="bg-white w-full max-w-md rounded-2xl p-6 shadow-xl">
            <h2 className="text-xl font-semibold text-gray-900">
              Create a new habit
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              What habit do you want to track?
            </p>

            <input
              type="text"
              value={habitName}
              onChange={(e) => setHabitName(e.target.value)}
              placeholder="e.g. Study DSA"
              className="w-full mt-5 border border-gray-300 rounded-lg px-4 py-3 text-sm outline-none focus:border-gray-900"
            />

            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => {
                  setShowForm(false);
                  setHabitName("");
                }}
                className="px-4 py-2.5 rounded-lg border border-gray-300 text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>

              <button
                onClick={createHabit}
                className="px-4 py-2.5 rounded-lg bg-gray-900 text-white text-sm font-medium hover:bg-gray-800"
              >
                Create Habit
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main */}
      <main className="max-w-6xl mx-auto px-6 py-10">

        {/* Welcome */}
        <div className="mb-10">
          <p className="text-sm text-gray-500 mb-2">
            Welcome back 👋
          </p>

          <h2 className="text-3xl font-bold text-gray-900">
            Your Habits
          </h2>

          <p className="text-gray-500 mt-2">
            Stay consistent and build better habits every day.
          </p>
        </div>

        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-lg font-semibold text-gray-900">
            My Habits
          </h3>

          <button
            onClick={() => setShowForm(true)}
            className="bg-gray-900 text-white px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-gray-800 transition"
          >
            + Add Habit
          </button>
        </div>

        {/* Habit Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {habits.map((habit) => (
            <div
              key={habit.id}
              className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition"
            >
              <h4 className="text-xl font-semibold text-gray-900">
                {habit.name}
              </h4>

              <p className="text-sm text-gray-500 mt-1">
                Keep your streak alive!
              </p>

              {/* Streaks */}
              <div className="grid grid-cols-2 gap-3 mt-6">
                <div className="bg-orange-50 rounded-xl p-4">
                  <p className="text-xs text-gray-500">
                    Current streak
                  </p>

                  <p className="text-2xl font-bold text-gray-900 mt-1">
                    {habit.currentStreak}
                    <span className="text-base ml-1">
                      🔥
                    </span>
                  </p>

                  <p className="text-xs text-gray-500 mt-1">
                    days
                  </p>
                </div>

                <div className="bg-gray-50 rounded-xl p-4">
                  <p className="text-xs text-gray-500">
                    Best streak
                  </p>

                  <p className="text-2xl font-bold text-gray-900 mt-1">
                    {habit.longestStreak}
                  </p>

                  <p className="text-xs text-gray-500 mt-1">
                    days
                  </p>
                </div>
              </div>

              {/* Calendar */}
              <button
                onClick={() => setSelectedHabit(habit)}
                className="w-full mt-5 border border-gray-300 rounded-lg py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 transition"
              >
                View Calendar
              </button>
            </div>
          ))}
        </div>

        {/* Calendar */}
        {selectedHabit && (
          <div className="mt-8">
            <HabitCalendar habit={selectedHabit} />
          </div>
        )}

        {/* Empty State */}
        {habits.length === 0 && (
          <div className="bg-white border border-dashed border-gray-300 rounded-2xl p-12 text-center">
            <h3 className="text-lg font-semibold text-gray-900">
              No habits yet
            </h3>

            <p className="text-sm text-gray-500 mt-2">
              Create your first habit to start tracking.
            </p>

            <button
              onClick={() => setShowForm(true)}
              className="mt-5 bg-gray-900 text-white px-5 py-2.5 rounded-lg text-sm font-medium"
            >
              + Create Habit
            </button>
          </div>
        )}
      </main>
    </div>
  );
}