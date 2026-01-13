import { Check, X, Clock } from "lucide-react";
import { useGoalStore } from "../store/goalStore";
import { useNavigate } from "react-router-dom";

export const GoalList = () => {
  const { goals, setCurrentGoal, getTodayStatusByGoalId } = useGoalStore();
  const navigate = useNavigate();

  if (goals.length === 0) {
    return (
      <div className="border border-white p-4 text-gray-400">
        No goals created
      </div>
    );
  }

  return (
    <section className="border border-white">
      <h2 className="p-4 border-b border-white text-lg font-semibold text-white">Goals</h2>

      {goals.map((goal) => {
        const rawStatus = getTodayStatusByGoalId(goal.id);
        const status = rawStatus ?? "empty";

        return (
          <div
            key={goal.id}
            onClick={() => {
              setCurrentGoal(goal.id);
              navigate(`/calendar/${goal.id}`);
            }}
            // Added 'group' here
            className="group p-4 border-b border-white last:border-b-0 cursor-pointer transition hover:bg-white"
          >
            <div className="flex items-center justify-between">
              {/* Added group-hover:text-black */}
              <span className="font-medium text-white group-hover:text-black transition-colors">
                {goal.goalName}
              </span>

              {/* Status icon container with group-hover */}
              <div className="text-white group-hover:text-black transition-colors">
                <div className="flex items-center gap-2">
                  {status === "tick" && (
                    <>
                      <Check size={24} strokeWidth={2} />
                      <span className="text-sm">Completed</span>
                    </>
                  )}

                  {status === "cross" && (
                    <>
                      <X size={24} strokeWidth={2} />
                      <span className="text-sm">Not completed</span>
                    </>
                  )}

                  {status === "empty" && (
                    <>
                      <Clock size={24} strokeWidth={2} />
                      <span className="text-sm">Pending</span>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Added group-hover:text-black for the date */}
            <p className="text-xs opacity-60 mt-1 text-white group-hover:text-black transition-colors">
              Created {new Date(goal.createdAt).toLocaleDateString()}
            </p>
          </div>
        );
      })}
    </section>
  );
};