import { Router } from "express";
import { db } from "../db/index.js";

export const writingsRouter = Router();

interface WritingRow {
  id: number;
  student_id: number;
  topic_id: number | null;
  topic_title: string | null;
  title: string;
  content: string;
  time_spent_seconds: number;
  status: string;
  created_at: string;
  updated_at: string;
}

writingsRouter.post("/", (req, res) => {
  const { studentId, topicId, topicTitle, title, content } = req.body as {
    studentId?: number;
    topicId?: number | null;
    topicTitle?: string | null;
    title?: string;
    content?: string;
  };

  if (!studentId) {
    return res.status(400).json({ error: "studentId가 필요해요." });
  }

  const result = db
    .prepare(
      "INSERT INTO writings (student_id, topic_id, topic_title, title, content) VALUES (?, ?, ?, ?, ?)"
    )
    .run(studentId, topicId ?? null, topicTitle ?? null, title ?? "", content ?? "");

  const writing = db
    .prepare("SELECT * FROM writings WHERE id = ?")
    .get(result.lastInsertRowid) as WritingRow;

  res.status(201).json(writing);
});

writingsRouter.get("/", (req, res) => {
  const studentId = req.query.studentId ? Number(req.query.studentId) : undefined;
  if (!studentId) return res.status(400).json({ error: "studentId가 필요해요." });

  const writings = db
    .prepare(
      "SELECT * FROM writings WHERE student_id = ? ORDER BY updated_at DESC"
    )
    .all(studentId) as WritingRow[];

  res.json(writings);
});

writingsRouter.get("/:id", (req, res) => {
  const writing = db
    .prepare("SELECT * FROM writings WHERE id = ?")
    .get(req.params.id) as WritingRow | undefined;
  if (!writing) return res.status(404).json({ error: "글을 찾을 수 없어요." });

  const feedback = db
    .prepare("SELECT * FROM feedback WHERE writing_id = ? ORDER BY created_at DESC LIMIT 1")
    .get(writing.id);

  res.json({ ...writing, feedback: feedback ?? null });
});

writingsRouter.put("/:id", (req, res) => {
  const { title, content, timeSpentSeconds, status } = req.body as {
    title?: string;
    content?: string;
    timeSpentSeconds?: number;
    status?: string;
  };

  const existing = db
    .prepare("SELECT * FROM writings WHERE id = ?")
    .get(req.params.id) as WritingRow | undefined;
  if (!existing) return res.status(404).json({ error: "글을 찾을 수 없어요." });

  db.prepare(
    `UPDATE writings SET
      title = ?,
      content = ?,
      time_spent_seconds = ?,
      status = ?,
      updated_at = datetime('now')
     WHERE id = ?`
  ).run(
    title ?? existing.title,
    content ?? existing.content,
    timeSpentSeconds ?? existing.time_spent_seconds,
    status ?? existing.status,
    req.params.id
  );

  const updated = db
    .prepare("SELECT * FROM writings WHERE id = ?")
    .get(req.params.id) as WritingRow;

  res.json(updated);
});

writingsRouter.delete("/:id", (req, res) => {
  const existing = db
    .prepare("SELECT * FROM writings WHERE id = ?")
    .get(req.params.id) as WritingRow | undefined;
  if (!existing) return res.status(404).json({ error: "글을 찾을 수 없어요." });

  db.prepare("DELETE FROM feedback WHERE writing_id = ?").run(req.params.id);
  db.prepare("DELETE FROM writings WHERE id = ?").run(req.params.id);

  res.status(204).send();
});
