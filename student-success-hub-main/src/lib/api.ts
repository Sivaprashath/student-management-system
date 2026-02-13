import type { StudentMarks } from "@/types/student";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5001";

async function request<T>(
  path: string,
  options?: RequestInit
): Promise<T> {
  const url = `${API_BASE}${path}`;
  const res = await fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: res.statusText }));
    throw new Error(err.error || "Request failed");
  }
  return res.json();
}

/** Payload for creating a student (server computes total, percentage, grade) */
export type AddStudentPayload = Omit<
  StudentMarks,
  "id" | "total" | "percentage" | "grade"
>;

export const api = {
  getStudents: () => request<StudentMarks[]>("/api/students"),

  addStudent: (student: AddStudentPayload) =>
    request<StudentMarks>("/api/students", {
      method: "POST",
      body: JSON.stringify(student),
    }),
};
