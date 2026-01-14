import { create } from "zustand";
import API from "../services/api";
import type { Goal, GoalStore, DayTracking } from "../types";

export const useGoalStore = create<GoalStore>((set, get) => ({
  goals: [],
  currentGoal: null,
  dayTrackings: [],
  // inside your store
quote: "", 
isQuoteLoading: false,

fetchQuote: async (goalName: string) => {
  set({ isQuoteLoading: true });
  try {
    // adding _t=${Date.now()} makes the URL unique every single millisecond
    const { data } = await API.get<{ quote: string }>(
      `/goals/quote?goalName=${goalName}&_t=${Date.now()}`
    );
    set({ quote: data.quote, isQuoteLoading: false });
  } catch (error) {
    set({ quote: "The best time to act is now.", isQuoteLoading: false });
  }
},

  fetchGoals: async () => {
    const { data } = await API.get<Goal[]>("/goals");
    set({ goals: data });
  },

  // Call this on your main Goal List page load!
  fetchAllTrackings: async () => {
    try {
      const { data } = await API.get<DayTracking[]>("/tracking");
      set({ dayTrackings: data });
    } catch (error) {
      console.error("Error fetching all trackings:", error);
    }
  },

  createGoal: async (goalName: string) => {
    const { data } = await API.post<Goal>("/goals", { goalName });
    set((state) => ({
      goals: [...state.goals, data],
      currentGoal: data,
    }));
    return data._id;
  },

  setCurrentGoal: async (goalId: string) => {
    const goal = get().goals.find((g) => g._id === goalId) || null;
    set({ currentGoal: goal });

    if (goal) {
      const { data } = await API.get<DayTracking[]>(`/tracking/${goalId}`);
      
      set((state) => {
        // FIX 1: Don't delete everything! 
        // Keep tracking data for OTHER goals, remove old data for THIS goal only.
        const otherGoalsData = state.dayTrackings.filter(
          (t) => String(t.goalId) !== String(goalId)
        );
        
        // Merge the preserved data with the new data for this goal
        return { dayTrackings: [...otherGoalsData, ...data] };
      });
    }
  },

  updateDayStatus: async (date: string, status: string) => {
    const { currentGoal } = get();
    if (!currentGoal) return;

    try {
      const { data } = await API.post("/tracking", {
        goalId: currentGoal._id,
        date: date, // Make sure this is "YYYY-MM-DD"
        status: status
      });

      // FIX 2: Specific Update Logic
      set((state) => {
        // Check if we are updating an existing entry or adding a new one
        const exists = state.dayTrackings.some(
          (t) => t.date === date && String(t.goalId) === String(currentGoal._id)
        );

        if (exists) {
          // If it exists, map through and replace ONLY that specific item
          return {
            dayTrackings: state.dayTrackings.map((t) =>
              (t.date === date && String(t.goalId) === String(currentGoal._id)) 
                ? data 
                : t
            )
          };
        } else {
          // If it doesn't exist, append it to the list
          return {
            dayTrackings: [...state.dayTrackings, data]
          };
        }
      });
    } catch (e) {
      console.error("Save failed", e);
    }
  },

  getTodayStatusByGoalId: (goalId: string) => {
    const today = new Date().toLocaleDateString('en-CA'); 
    const trackings = get().dayTrackings;

    // Debugging (Optional)
    // if (trackings.length > 0) {
    //    console.log("Searching for:", goalId, "on", today);
    // }

    const tracking = trackings.find((t) => {
      // Force string conversion for safe ID comparison
      return String(t.goalId) === String(goalId) && t.date === today;
    });

    return tracking?.status ?? null;
  },
}));