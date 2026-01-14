import express from "express";
const router = express.Router();
// ADD getAllTrackings TO THIS IMPORT LINE
import { 
  updateStatus, 
  getTrackingsByGoal, 
  getAllTrackings 
} from "../controllers/dayTrackingController.js";

router.post("/", updateStatus);
router.get("/", getAllTrackings); // This handles GET /api/tracking
router.get("/:goalId", getTrackingsByGoal); // This handles GET /api/tracking/:goalId

export default router;