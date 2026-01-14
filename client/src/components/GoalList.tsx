import { useEffect } from "react";
import { useGoalStore } from "../store/goalStore";
import { useNavigate } from "react-router-dom";

export const GoalList = () => {
  const { goals, dayTrackings, fetchGoals, fetchAllTrackings, getTodayStatusByGoalId, setCurrentGoal } = useGoalStore();
  const navigate = useNavigate();

  useEffect(() => {
    const loadData = async () => {
      await fetchGoals();
      await fetchAllTrackings();
    };
    loadData();
  }, [fetchGoals, fetchAllTrackings]);

  return (
    <div className="text-white bg-black min-h-screen font-mono">
      <h1 className="text-2xl mb-5 font-bold border-b border-white pb-2">GOAL LIST</h1>
      
      {/* DATA CHECKER */}
      <div className="mb-6 p-4 border border-blue-500 bg-blue-900/20">
        <p>Total Trackings Found: {dayTrackings.length}</p>
        <p>System Date (Today): {new Date().toLocaleDateString('en-CA')}</p>
      </div>

      <div className="space-y-2">
        {goals.map((goal) => {
          const status = getTodayStatusByGoalId(goal._id);

          return (
            <div 
              key={goal._id} 
              onClick={() => {
                setCurrentGoal(goal._id);
                navigate(`/calendar/${goal._id}`);
              }}
              className="p-4 border border-white hover:bg-white hover:text-black cursor-pointer transition-all"
            >
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-xs opacity-70">GOAL_ID: {goal._id}</p>
                  <p className="text-lg font-bold">{goal.goalName}</p>
                </div>
                
                <div className="text-right">
                  <p className="text-xs opacity-70">STATUS:</p>
                  <p className={`font-black ${status === 'tick' ? 'text-green-500' : 'text-red-500'}`}>
                    {status ? status.toUpperCase() : "EMPTY/PENDING"}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};