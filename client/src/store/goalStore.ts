import { create } from "zustand";
import type { Goal, DayTracking, GoalStore } from "../types";

export const useGoalStore = create<GoalStore>((set, get) => ({
  goals: [],
  currentGoal: null,
  dayTrackings: [],

  // CREATE GOAL
  createGoal: (goalName) => {
    const newGoal: Goal = {
      id: Date.now().toString(),
      goalName,
      createdAt: new Date().toISOString(),
    };

    set((state) => ({
      goals: [...state.goals, newGoal],
      currentGoal: newGoal,
    }));

    return newGoal.id;
  },

  // SET CURRENT GOAL
  setCurrentGoal: (goalId) => {
    const goal =
      get().goals.find((g) => g.id === goalId) || null;

    set({ currentGoal: goal });
  },

  // UPDATE DAY STATUS
  updateDayStatus: (date, status) => {
    const { currentGoal, dayTrackings } = get();
    if (!currentGoal) return;

    const index = dayTrackings.findIndex(
      (t) =>
        t.goalId === currentGoal.id &&
        t.date === date
    );

    const updated = [...dayTrackings];

    if (index >= 0) {
      updated[index] = {
        ...updated[index],
        status,
      };
    } else {
      const newTracking: DayTracking = {
        id: Date.now().toString(),
        goalId: currentGoal.id,
        date,
        status,
      };
      updated.push(newTracking);
    }

    set({ dayTrackings: updated });
  },

  // GET TODAY STATUS
  getTodayStatusByGoalId: (goalId) => {
    const today = new Date()
      .toISOString()
      .split("T")[0];

    const tracking = get().dayTrackings.find(
      (t) =>
        t.goalId === goalId &&
        t.date === today
    );

    return tracking?.status ?? null;
  },
}));
