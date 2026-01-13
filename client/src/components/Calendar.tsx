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

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const days = [];

  for (let i = 0; i < firstDay; i++) {
    days.push({ day: 0, date: "", isCurrentMonth: false, isToday: false });
  }

  for (let d = 1; d <= daysInMonth; d++) {
    const date = new Date(year, month, d);
    date.setHours(0, 0, 0, 0);

    days.push({
      day: d,
      date: date.toISOString().split("T")[0],
      isCurrentMonth: true,
      isToday: date.getTime() === today.getTime(),
    });
  }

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

      {/* Grid */}
      <div className="grid grid-cols-7 gap-2">
        {days.map((d, i) => {
          const tracking = dayTrackings.find((t) => t.date === d.date);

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
    <div className="w-full lg:w-40 border border-white p-4 text-sm space-y-2 rounded">
      <p className="flex justify-between">
        <span>Completed</span>
        <span>{dayTrackings.filter((t) => t.status === "tick").length}</span>
      </p>
      <p className="flex justify-between">
        <span>Not completed</span>
        <span>{dayTrackings.filter((t) => t.status === "cross").length}</span>
      </p>
      <p className="flex justify-between opacity-60">
        <span>Total</span>
        <span>{dayTrackings.length}</span>
      </p>
    </div>
  </div>
</div>

  );
}
