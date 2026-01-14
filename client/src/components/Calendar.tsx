import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useGoalStore } from "../store/goalStore";
import DayBox from "./DayBox";

export default function Calendar() {
  const navigate = useNavigate();
  const { currentGoal, dayTrackings, updateDayStatus } = useGoalStore();
  const [currentDate, setCurrentDate] = useState(new Date());

  useEffect(() => {
    if (!currentGoal) navigate("/");
  }, [currentGoal, navigate]);

  if (!currentGoal) return null;

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  // FIX 1: Correctly calculate empty slots for a Monday-start calendar
  // getDay() returns 0 for Sunday. We want Monday (1) to be index 0.
  const firstDayIndex = new Date(year, month, 1).getDay();
  const emptySlots = firstDayIndex === 0 ? 6 : firstDayIndex - 1;

  const daysInMonth = new Date(year, month + 1, 0).getDate();

  // Helper to compare dates without time/timezone issues
  const toLocalISO = (d: Date) => {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  };

  const todayStr = toLocalISO(new Date());

  const days = [];

  // Add the corrected number of empty slots
  for (let i = 0; i < emptySlots; i++) {
    days.push({ day: 0, date: "", isCurrentMonth: false, isToday: false });
  }

  // Generate days
  for (let d = 1; d <= daysInMonth; d++) {
    // FIX 2: Manually construct the date string "YYYY-MM-DD"
    // This prevents timezone shifts caused by .toISOString()
    const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;

    days.push({
      day: d,
      date: dateStr, 
      isCurrentMonth: true,
      isToday: dateStr === todayStr,
    });
  }

  // FIX 3: Filter stats for THIS GOAL only
  const currentGoalStats = dayTrackings.filter(t => String(t.goalId) === String(currentGoal._id));

  return (
    <div className="bg-black mt-6 text-white p-6 sm:p-4 md:p-6 lg:p-8 border border-white rounded-lg max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6">
        <div>
          <h1 className="text-lg sm:text-xl font-semibold">{currentGoal.goalName}</h1>
          <p className="text-xs sm:text-sm text-gray-400 mt-1">Daily progress</p>
        </div>

        <button
          onClick={() => navigate("/")}
          className="mt-3 sm:mt-0 border cursor-pointer border-white px-3 py-1 text-sm hover:bg-white hover:text-black transition rounded"
        >
          Back
        </button>
      </div>

      {/* Calendar + Stats */}
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Calendar */}
        <div className="flex-1">
          {/* Month Nav */}
          <div className="flex items-center justify-between mb-4">
            <button
              onClick={() => setCurrentDate(new Date(year, month - 1))}
              className="p-2 border cursor-pointer border-white hover:bg-white hover:text-black transition rounded"
            >
              <ChevronLeft size={18} />
            </button>

            <span className="text-sm sm:text-base font-medium">
              {currentDate.toLocaleString("default", { month: "long", year: "numeric" })}
            </span>

            <button
              onClick={() => setCurrentDate(new Date(year, month + 1))}
              className="p-2 cursor-pointer border border-white hover:bg-white hover:text-black transition rounded"
            >
              <ChevronRight size={18} />
            </button>
          </div>

          {/* Grid Headers (Optional but recommended for clarity) */}
          <div className="grid grid-cols-7 mb-2 text-center text-gray-500 text-xs">
            <div>Mon</div><div>Tue</div><div>Wed</div><div>Thu</div><div>Fri</div><div>Sat</div><div>Sun</div>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-7 gap-2">
            {days.map((d, i) => {
              // FIX 4: Ensure we only find tracking for THIS goal
              const tracking = dayTrackings.find(
                (t) => t.date === d.date && String(t.goalId) === String(currentGoal._id)
              );

              return (
                <DayBox
                  key={i}
                  day={d.day}
                  date={d.date}
                  tracking={tracking}
                  onStatusChange={updateDayStatus}
                  isCurrentMonth={d.isCurrentMonth}
                  isToday={d.isToday}
                />
              );
            })}
          </div>
        </div>

        {/* Stats */}
        <div className="w-full lg:w-40 border border-white p-4 text-sm space-y-2 rounded h-fit">
          <p className="flex justify-between">
            <span>Completed</span>
            <span>{currentGoalStats.filter((t) => t.status === "tick").length}</span>
          </p>
          <p className="flex justify-between">
            <span>Not completed</span>
            <span>{currentGoalStats.filter((t) => t.status === "cross").length}</span>
          </p>
          <p className="flex justify-between opacity-60">
            <span>Total</span>
            <span>{currentGoalStats.length}</span>
          </p>
        </div>
      </div>
    </div>
  );
}