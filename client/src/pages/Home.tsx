import GoalInput from "../components/GoalInput";
import { GoalList } from "../components/GoalList";

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white flex justify-center p-6">
      <div className="w-full max-w-6xl flex flex-col md:flex-row gap-8 items-start">
        <div className="w-full md:w-1/3 sticky top-6">
          <GoalInput />
        </div>
        <div className="w-full md:w-2/3">
          <GoalList />
        </div>
      </div>
    </div>
  );
}