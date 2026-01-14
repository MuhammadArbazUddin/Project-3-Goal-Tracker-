import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Calendar from './components/Calendar';
import Home from './pages/Home';
import { useEffect } from 'react';
import { useGoalStore } from './store/goalStore';

function App() {
  
useEffect(() => {
  useGoalStore.getState().fetchGoals();
}, []);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/calendar/:goalId" element={<Calendar />} />
      </Routes>
    </Router>
  );
}

export default App;