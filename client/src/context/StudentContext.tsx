import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { Student } from "../api/client";

interface StudentContextValue {
  student: Student | null;
  setStudent: (student: Student | null) => void;
}

const StudentContext = createContext<StudentContextValue | undefined>(undefined);

const STORAGE_KEY = "writing-app-student";

export function StudentProvider({ children }: { children: ReactNode }) {
  const [student, setStudentState] = useState<Student | null>(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Student) : null;
  });

  const setStudent = (next: Student | null) => {
    setStudentState(next);
    if (next) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  };

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) setStudentState(JSON.parse(raw) as Student);
  }, []);

  return (
    <StudentContext.Provider value={{ student, setStudent }}>{children}</StudentContext.Provider>
  );
}

export function useStudent() {
  const ctx = useContext(StudentContext);
  if (!ctx) throw new Error("useStudent must be used within StudentProvider");
  return ctx;
}
