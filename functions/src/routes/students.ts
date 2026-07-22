import { Router } from "express";
import { db, nextId, nowIso } from "../firestore";

export const studentsRouter = Router();

interface StudentDoc {
  id: number;
  name: string;
  grade: number;
  created_at: string;
}

studentsRouter.post("/", async (req, res) => {
  const { name, grade } = req.body as { name?: string; grade?: number };
  if (!name || typeof name !== "string" || !name.trim()) {
    return res.status(400).json({ error: "이름을 입력해 주세요." });
  }
  const gradeNum = Number(grade);
  if (!Number.isInteger(gradeNum) || gradeNum < 1 || gradeNum > 6) {
    return res.status(400).json({ error: "학년은 1~6 사이여야 해요." });
  }

  const trimmedName = name.trim().slice(0, 20);
  const existing = await db
    .collection("students")
    .where("name", "==", trimmedName)
    .where("grade", "==", gradeNum)
    .limit(1)
    .get();

  if (!existing.empty) {
    return res.json(existing.docs[0].data());
  }

  const id = await nextId("students");
  const student: StudentDoc = {
    id,
    name: trimmedName,
    grade: gradeNum,
    created_at: nowIso(),
  };
  await db.collection("students").doc(String(id)).set(student);

  res.status(201).json(student);
});

studentsRouter.get("/:id", async (req, res) => {
  const snap = await db.collection("students").doc(req.params.id).get();
  if (!snap.exists) return res.status(404).json({ error: "학생을 찾을 수 없어요." });
  res.json(snap.data());
});
