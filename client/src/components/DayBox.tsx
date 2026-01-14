import { Check, X, Clock } from "lucide-react";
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
  className={`relative aspect-square border transition p-1
    ${statusClasses}
    ${isToday && isCurrentMonth ? " cursor-pointer" : "opacity-40 cursor-not-allowed"}
  `}
>
  {/* Day Number: Top Left */}
  <span className="absolute -top-1.5 left-1 text-[30px] font-medium">
    {day}
  </span>

  {/* Icon: Perfectly Centered */}
  <div className="flex items-center justify-center h-full w-full">
    {status === "tick" && <Check size={40} strokeWidth={3} />}
    {status === "cross" && <X size={40} strokeWidth={3} />}
    {status === "empty" && isToday && isCurrentMonth && (
      <Clock size={40} className="opacity-50" />
    )}
  </div>
</button>
  );
}
