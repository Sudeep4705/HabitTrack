import React, { useState } from "react";
import Calendar from "react-calendar";
import axios from "axios";
import "react-calendar/dist/Calendar.css";

export default function HabitCalendar({ habit }) {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleDateChange = (date) => {
    setSelectedDate(date);
    setMessage("");
  };

  const handleCheckIn = async () => {
    try {
      setLoading(true);
      setMessage("");

      // Convert Date object to YYYY-MM-DD
      const year = selectedDate.getFullYear();
      const month = String(selectedDate.getMonth() + 1).padStart(2, "0");
      const day = String(selectedDate.getDate()).padStart(2, "0");

      const localDate = `${year}-${month}-${day}`;

      console.log("Check-in date:", localDate);
      console.log("Habit ID:", habit.id);

      const res = await axios.post(
        `http://localhost:8181/habits/${habit.id}/check-ins`,
        {
          localDate: localDate,
        },
        {
          withCredentials: true,
        },
      );

      console.log("Check-in response:", res.data);

      setMessage("Check-in successful!");
    } catch (error) {
      console.log(error);

      if (error.response) {
        setMessage(error.response.data.message || "Could not check in");
      } else {
        setMessage("Something went wrong");
      }
    } finally {
      setLoading(false);
    }
  };

const isCheckedIn = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  const dateString = `${year}-${month}-${day}`;

  console.log("Calendar date:", dateString);
  console.log("Habit checkIns:", habit.checkIns);

  return (habit.checkIns || []).some((checkIn) => {
    console.log("Check-in:", checkIn.localDate);

    return checkIn.localDate.startsWith(dateString);
  });
};
  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-6">
      <div className="mb-5">
        <h2 className="text-xl font-semibold text-gray-900">{habit.name}</h2>

        <p className="text-sm text-gray-500 mt-1">Select a date to check in</p>
      </div>

   <Calendar
  onChange={handleDateChange}
  value={selectedDate}
  tileContent={({ date }) => {
    if (isCheckedIn(date)) {
      return (
        <div className="flex justify-center mt-1">
          <span className="w-2 h-2 bg-green-500 rounded-full"></span>
        </div>
      );
    }

    return null;
  }}
/>

      <div className="mt-5 p-4 bg-gray-50 rounded-lg">
        <p className="text-sm text-gray-500">Selected date</p>

        <p className="font-semibold text-gray-900 mt-1">
          {selectedDate.toLocaleDateString()}
        </p>
      </div>

      {message && (
        <p className="mt-4 text-sm font-medium text-gray-700">{message}</p>
      )}

      <button
        onClick={handleCheckIn}
        disabled={loading}
        className="w-full mt-5 bg-gray-900 text-white py-3 rounded-lg font-medium hover:bg-gray-800 disabled:opacity-50"
      >
        {loading ? "Checking in..." : "Check In"}
      </button>
    </div>
  );
}
