export interface Goal {
  id: string;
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

  // functions
  createGoal: (name: string) => string;
  setCurrentGoal: (id: string) => void;
  updateDayStatus: (date: string, status: DayTracking["status"]) => void;
  getTodayStatusByGoalId: (goalId: string) => DayTracking["status"] | null;
}
