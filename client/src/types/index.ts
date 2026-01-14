export interface Goal {
  _id: string; // MongoDB uses _id
  goalName: string;
  createdAt: string;
}

export interface DayTracking {
  id: string;
  goalId: string;
  date: string;
  status: "tick" | "cross" | "empty";
}

export interface GoalStore {
  goals: Goal[];
  currentGoal: Goal | null;
  dayTrackings: DayTracking[];
  quote: string | null;
  isQuoteLoading: boolean;

  fetchGoals: () => Promise<void>;
  createGoal: (name: string) => Promise<string | undefined>;
  setCurrentGoal: (id: string) => Promise<void>;
  
  // ADD THIS LINE HERE
  fetchAllTrackings: () => Promise<void>; 
  fetchQuote: (goalName: string) => Promise<void>
  updateDayStatus: (date: string, status: DayTracking["status"]) => Promise<void>;
  getTodayStatusByGoalId: (goalId: string) => DayTracking["status"] | null;
}