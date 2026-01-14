import express from "express";
import cors from "cors";
import goalRoutes from "./src/routes/goalRoutes.js";
import trackingRoutes from "./src/routes/dayTrackingRoutes.js"; 
import connectDB from "./src/config/db.js";

const app = express();
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Api Endpoints
app.use("/api/goals", goalRoutes);
app.use("/api/tracking", trackingRoutes); 

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});