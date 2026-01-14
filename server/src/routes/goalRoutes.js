import express from "express";
const router = express.Router();
import { getGoals, createGoal, deleteGoal } from "../controllers/goalController.js";

router.get("/", getGoals);
router.post("/", createGoal);
router.delete("/:id", deleteGoal);

export default router;