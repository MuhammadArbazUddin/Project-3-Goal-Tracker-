import { useEffect } from "react";
import { useGoalStore } from "../store/goalStore";
import { useNavigate } from "react-router-dom";

export const GoalList = () => {
  const {
    goals,
    fetchGoals,
    fetchAllTrackings,
    getTodayStatusByGoalId,
    setCurrentGoal,
    quote,            // Added from store
    isQuoteLoading,   // Added from store
    fetchQuote        // Added from store
  } = useGoalStore();

  const navigate = useNavigate();

  useEffect(() => {
    const loadData = async () => {
      await fetchGoals();
      await fetchAllTrackings();
      // Fetch the quote once when the app loads
      // We pass "discipline" or "general" since we aren't inside a specific goal yet
      fetchQuote("discipline and consistency");
    };
    loadData();
  }, [fetchGoals, fetchAllTrackings, fetchQuote]);

  return (
    <div className="text-white bg-black min-h-screen font-mono p-4">
      <h1 className="text-2xl mb-5 font-bold border-b border-white pb-2">GOAL LIST</h1>

      {/* AI QUOTE SECTION */}
      <div className="mb-6 p-4 border border-blue-500 bg-blue-900/10 min-h-25 flex flex-col justify-center">
        <p className="text-[10px] text-blue-400 uppercase mb-2 font-bold tracking-widest">AI Insights</p>

        {isQuoteLoading ? (
          /* 1. While loading, THIS is the only thing that exists */
          <p className="text-sm italic animate-pulse text-gray-500">
            &gt; Accessing neural network...
          </p>
        ) : (
          /* 2. When NOT loading, check if we have a quote that isn't empty */
          quote && quote.trim() !== "" && (
            <p className="text-sm md:text-base italic text-white leading-relaxed">
              "{quote}"
            </p>
          )
        )}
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
              className="p-4 border border-white hover:bg-white hover:text-black cursor-pointer transition-all group"
            >
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-[10px] opacity-50 group-hover:text-black">ID: {goal._id}</p>
                  <p className="text-lg font-bold uppercase">{goal.goalName}</p>
                </div>

                <div className="text-right">
                  <p className="text-[10px] opacity-50 group-hover:text-black">TODAY:</p>
                  <p className={`font-black ${status === 'tick' ? 'text-green-500' : 'text-red-500'}`}>
                    {status ? status.toUpperCase() : "PENDING"}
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