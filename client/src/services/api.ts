import axios from "axios";

const API = axios.create({
  baseURL: "https://project-3-goal-tracker.vercel.app/api",
});

export default API;