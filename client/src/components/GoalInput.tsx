import { useState } from "react";
import { Plus } from "lucide-react";
import { useGoalStore } from "../store/goalStore";

export default function GoalInput() {
  const [goalName, setGoalName] = useState("");
  const { createGoal } = useGoalStore();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!goalName.trim()) return;

    createGoal(goalName.trim());
    setGoalName("");
  };

  return (
    <section className="border border-white p-4">
      <h1 className="text-lg font-semibold mb-1">
        Goal Tracker
      </h1>

      <p className="text-sm text-gray-400 mb-4">
        Create a new goal
      </p>

      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-3"
      >
        <input
          type="text"
          value={goalName}
          onChange={(e) => setGoalName(e.target.value)}
          placeholder="e.g. Learn backend development"
          className="flex-1 bg-black border border-white px-3 py-2 outline-none placeholder:text-gray-500"
        />

        <button
          type="submit"
          disabled={!goalName.trim()}
          className="border border-white p-2 disabled:opacity-40 hover:bg-white hover:text-black transition cursor-pointer"
        >
          <Plus size={18} />
        </button>
      </form>
    </section>
  );
}
