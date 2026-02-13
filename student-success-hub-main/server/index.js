import "dotenv/config";
import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import studentsRouter from "./routes/students.js";

const PORT = process.env.PORT || 5001;
const MONGODB_URI =
  process.env.MONGODB_URI || "mongodb://localhost:27017/student-success-hub";

const app = express();
app.use(cors({ origin: true }));
app.use(express.json());

app.use("/api/students", studentsRouter);

app.get("/api/health", (req, res) => {
  res.json({ ok: true });
});

try {
  await mongoose.connect(MONGODB_URI);
  console.log("Connected to MongoDB");
} catch (err) {
  console.error("MongoDB connection error:", err.message);
  process.exit(1);
}

app.listen(PORT, () => {
  console.log(`API running at http://localhost:${PORT}`);
});
