import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  ReactNode,
} from "react";
import { StudentMarks } from "@/types/student";
import { api } from "@/lib/api";

interface StudentContextType {
  students: StudentMarks[];
  loading: boolean;
  error: string | null;
  addStudent: (student: StudentMarks) => Promise<void>;
  refetch: () => Promise<void>;
}

const StudentContext = createContext<StudentContextType | null>(null);

export const useStudents = () => {
  const ctx = useContext(StudentContext);
  if (!ctx) throw new Error("useStudents must be used within StudentProvider");
  return ctx;
};

export const StudentProvider = ({ children }: { children: ReactNode }) => {
  const [students, setStudents] = useState<StudentMarks[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchStudents = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.getStudents();
      setStudents(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load students");
      setStudents([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStudents();
  }, [fetchStudents]);

  const addStudent = useCallback(async (student: StudentMarks) => {
    const payload = {
      name: student.name,
      rollNumber: student.rollNumber,
      stream: student.stream,
      tamil: student.tamil,
      english: student.english,
      maths: student.maths,
      science: student.science,
      socialScience: student.socialScience,
      computerScience: student.computerScience,
      ...(student.stream === "bioscience" && {
        botany: student.botany,
        zoology: student.zoology,
      }),
    };
    const created = await api.addStudent(payload);
    setStudents((prev) => [...prev, created]);
  }, []);

  return (
    <StudentContext.Provider
      value={{
        students,
        loading,
        error,
        addStudent,
        refetch: fetchStudents,
      }}
    >
      {children}
    </StudentContext.Provider>
  );
};
