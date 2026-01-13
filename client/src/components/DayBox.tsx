import { Check, X, Minus } from "lucide-react";
import type { DayTracking } from "../types";

interface DayBoxProps {
  day: number;
  date: string;
  tracking?: DayTracking;
  onStatusChange: (date: string, status: "tick" | "cross" | "empty") => void;
  isCurrentMonth: boolean;
  isToday: boolean;
}

export default function DayBox({
  day,
  date,
  tracking,
  onStatusChange,
  isCurrentMonth,
  isToday,
}: DayBoxProps) {
  const status = tracking?.status ?? "empty";

  const handleClick = () => {
    if (!isCurrentMonth || !isToday) return;
    const next =
      status === "empty" ? "tick" : status === "tick" ? "cross" : "empty";
    onStatusChange(date, next);
  };

  // Determine background color based on status
  const statusClasses =
    status === "tick"
      ? "bg-green-600 text-white border border-green-600"
      : status === "cross"
      ? "bg-red-600 text-white border border-red-600"
      : "text-white";

  return (
    <button
      onClick={handleClick}
      disabled={!isToday || !isCurrentMonth}
      className={`aspect-square flex flex-col items-center justify-center border  transition
        ${statusClasses}
        ${isToday && isCurrentMonth ? "hover:bg-white hover:text-black cursor-pointer" : "opacity-40 cursor-not-allowed"}
      `}
    >
      <span className="text-sm font-medium">{day}</span>
      {/* Optional: show icon based on status */}
    </button>
  );
}
