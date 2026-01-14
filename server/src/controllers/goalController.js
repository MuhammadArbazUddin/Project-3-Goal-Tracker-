import Goal from "../models/Goal.js";
import DayTracking from "../models/DayTracking.js"; // Import this to clean up history

export const getGoals = async (req, res) => {
  try {
    const goals = await Goal.find();
    res.status(200).json(goals);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createGoal = async (req, res) => {
  try {
    const newGoal = new Goal({ goalName: req.body.goalName });
    const savedGoal = await newGoal.save();
    res.status(201).json(savedGoal);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// ADD THIS: The function to delete goal + its tracking data
export const deleteGoal = async (req, res) => {
  try {
    const { id } = req.params;

    // 1. Delete the Goal itself
    const deletedGoal = await Goal.findByIdAndDelete(id);

    if (!deletedGoal) {
      return res.status(404).json({ message: "Goal not found" });
    }

    // 2. Delete all related tracking entries
    // This removes all the ticks/crosses from the DayTracking collection
    await DayTracking.deleteMany({ goalId: id });

    res.status(200).json({ message: "Goal and all tracking data deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};