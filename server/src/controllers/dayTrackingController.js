import DayTracking from "../models/DayTracking.js";

export const updateStatus = async (req, res) => {
  const { goalId, date, status } = req.body;

  try {
    const updatedTracking = await DayTracking.findOneAndUpdate(
      { goalId, date }, // Find by these two
      { status },       // Update the status
      { new: true, upsert: true } // 'new: true' returns the updated data, 'upsert' creates if missing
    );

    res.status(200).json(updatedTracking); // This should now include "status"
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getTrackingsByGoal = async (req, res) => {
  try {
    const trackings = await DayTracking.find({ goalId: req.params.goalId });
    res.status(200).json(trackings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAllTrackings = async (req, res) => {
  try {
    const trackings = await DayTracking.find();
    res.status(200).json(trackings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};