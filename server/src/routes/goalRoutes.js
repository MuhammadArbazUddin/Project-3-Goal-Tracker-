import express from "express";
const router = express.Router();
import { getGoals, createGoal, deleteGoal } from "../controllers/goalController.js";
import { getDailyQuote } from "../controllers/aiController.js";

router.get("/", getGoals);
router.post("/", createGoal);
router.delete("/:id", deleteGoal);
router.get("/quote", getDailyQuote);

export default router;