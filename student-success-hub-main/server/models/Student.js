import mongoose from "mongoose";

const getGrade = (percentage) => {
  if (percentage >= 90) return "A+";
  if (percentage >= 80) return "A";
  if (percentage >= 70) return "B+";
  if (percentage >= 60) return "B";
  if (percentage >= 50) return "C";
  if (percentage >= 40) return "D";
  return "F";
};

const getMaxMarks = (stream) => (stream === "bioscience" ? 800 : 600);

const studentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    rollNumber: { type: String, required: true, unique: true },
    stream: { type: String, enum: ["science", "bioscience"], required: true },
    tamil: { type: Number, required: true, min: 0, max: 100 },
    english: { type: Number, required: true, min: 0, max: 100 },
    maths: { type: Number, required: true, min: 0, max: 100 },
    science: { type: Number, required: true, min: 0, max: 100 },
    socialScience: { type: Number, required: true, min: 0, max: 100 },
    computerScience: { type: Number, required: true, min: 0, max: 100 },
    botany: { type: Number, min: 0, max: 100 },
    zoology: { type: Number, min: 0, max: 100 },
    total: { type: Number },
    percentage: { type: Number },
    grade: { type: String },
  },
  { timestamps: true }
);

// Compute total, percentage, grade before saving
studentSchema.pre("save", function (next) {
  const base =
    this.tamil +
    this.english +
    this.maths +
    this.science +
    this.socialScience +
    this.computerScience;
  this.total =
    this.stream === "bioscience"
      ? base + (this.botany || 0) + (this.zoology || 0)
      : base;
  const maxMarks = getMaxMarks(this.stream);
  this.percentage = parseFloat(((this.total / maxMarks) * 100).toFixed(2));
  this.grade = getGrade(this.percentage);
  next();
});

export default mongoose.model("Student", studentSchema);
