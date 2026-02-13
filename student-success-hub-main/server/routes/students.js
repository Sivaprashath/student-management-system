import express from "express";
import Student from "../models/Student.js";

const router = express.Router();

// GET all students
router.get("/", async (req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 }).lean();
    const formatted = students.map((s) => ({
      id: s._id.toString(),
      name: s.name,
      rollNumber: s.rollNumber,
      stream: s.stream,
      tamil: s.tamil,
      english: s.english,
      maths: s.maths,
      science: s.science,
      socialScience: s.socialScience,
      computerScience: s.computerScience,
      botany: s.botany,
      zoology: s.zoology,
      total: s.total,
      percentage: s.percentage,
      grade: s.grade,
    }));
    res.json(formatted);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST add a student
router.post("/", async (req, res) => {
  try {
    const body = req.body;
    const doc = await Student.create({
      name: body.name,
      rollNumber: body.rollNumber,
      stream: body.stream || "science",
      tamil: body.tamil,
      english: body.english,
      maths: body.maths,
      science: body.science,
      socialScience: body.socialScience,
      computerScience: body.computerScience,
      botany: body.stream === "bioscience" ? body.botany : undefined,
      zoology: body.stream === "bioscience" ? body.zoology : undefined,
    });
    res.status(201).json({
      id: doc._id.toString(),
      name: doc.name,
      rollNumber: doc.rollNumber,
      stream: doc.stream,
      tamil: doc.tamil,
      english: doc.english,
      maths: doc.maths,
      science: doc.science,
      socialScience: doc.socialScience,
      computerScience: doc.computerScience,
      botany: doc.botany,
      zoology: doc.zoology,
      total: doc.total,
      percentage: doc.percentage,
      grade: doc.grade,
    });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ error: "Roll number already exists" });
    }
    res.status(500).json({ error: err.message });
  }
});

export default router;
