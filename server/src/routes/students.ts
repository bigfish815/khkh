import { Router } from "express";
import { db } from "../db/index.js";

export const studentsRouter = Router();

interface StudentRow {
  id: number;
  name: string;
  grade: number;
  created_at: string;
}

studentsRouter.post("/", (req, res) => {
  const { name, grade } = req.body as { name?: string; grade?: number };
  if (!name || typeof name !== "string" || !name.trim()) {
    return res.status(400).json({ error: "이름을 입력해 주세요." });
  }
  const gradeNum = Number(grade);
  if (!Number.isInteger(gradeNum) || gradeNum < 1 || gradeNum > 6) {
    return res.status(400).json({ error: "학년은 1~6 사이여야 해요." });
  }

  const trimmedName = name.trim().slice(0, 20);
  const existing = db
    .prepare("SELECT * FROM students WHERE name = ? AND grade = ?")
    .get(trimmedName, gradeNum) as StudentRow | undefined;

  if (existing) {
    return res.json(existing);
  }

  const result = db
    .prepare("INSERT INTO students (name, grade) VALUES (?, ?)")
    .run(trimmedName, gradeNum);

  const student = db
    .prepare("SELECT * FROM students WHERE id = ?")
    .get(result.lastInsertRowid) as StudentRow;

  res.status(201).json(student);
});

studentsRouter.get("/:id", (req, res) => {
  const student = db
    .prepare("SELECT * FROM students WHERE id = ?")
    .get(req.params.id) as StudentRow | undefined;
  if (!student) return res.status(404).json({ error: "학생을 찾을 수 없어요." });
  res.json(student);
});
