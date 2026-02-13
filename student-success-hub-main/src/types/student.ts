export interface StudentMarks {
  id: string;
  name: string;
  rollNumber: string;
  stream: "science" | "bioscience";
  tamil: number;
  english: number;
  maths: number;
  science: number;
  socialScience: number;
  computerScience: number;
  botany?: number;
  zoology?: number;
  total: number;
  percentage: number;
  grade: string;
}

export const getGrade = (percentage: number): string => {
  if (percentage >= 90) return "A+";
  if (percentage >= 80) return "A";
  if (percentage >= 70) return "B+";
  if (percentage >= 60) return "B";
  if (percentage >= 50) return "C";
  if (percentage >= 40) return "D";
  return "F";
};

export const calculateTotal = (marks: Partial<StudentMarks>): number => {
  const base =
    (marks.tamil || 0) +
    (marks.english || 0) +
    (marks.maths || 0) +
    (marks.science || 0) +
    (marks.socialScience || 0) +
    (marks.computerScience || 0);
  if (marks.stream === "bioscience") {
    return base + (marks.botany || 0) + (marks.zoology || 0);
  }
  return base;
};

export const getMaxMarks = (stream: "science" | "bioscience"): number => {
  return stream === "bioscience" ? 800 : 600;
};
