import { Router } from "express";
import { db, nextId, nowIso } from "../firestore";

export const writingsRouter = Router();

export interface FeedbackDoc {
  id: number;
  writing_id: number;
  praise: string;
  spelling_issues: string;
  sentence_tips: string;
  overall_comment: string;
  created_at: string;
}

export interface WritingDoc {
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
  feedback?: FeedbackDoc | null;
}

writingsRouter.post("/", async (req, res) => {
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

  const id = await nextId("writings");
  const now = nowIso();
  const writing: WritingDoc = {
    id,
    student_id: Number(studentId),
    topic_id: topicId ?? null,
    topic_title: topicTitle ?? null,
    title: title ?? "",
    content: content ?? "",
    time_spent_seconds: 0,
    status: "draft",
    created_at: now,
    updated_at: now,
    feedback: null,
  };
  await db.collection("writings").doc(String(id)).set(writing);

  res.status(201).json(writing);
});

writingsRouter.get("/", async (req, res) => {
  const studentId = req.query.studentId ? Number(req.query.studentId) : undefined;
  if (!studentId) return res.status(400).json({ error: "studentId가 필요해요." });

  const snap = await db.collection("writings").where("student_id", "==", studentId).get();
  const writings = snap.docs
    .map((d) => d.data() as WritingDoc)
    .sort((a, b) => b.updated_at.localeCompare(a.updated_at));

  res.json(writings);
});

writingsRouter.get("/:id", async (req, res) => {
  const snap = await db.collection("writings").doc(req.params.id).get();
  if (!snap.exists) return res.status(404).json({ error: "글을 찾을 수 없어요." });
  const writing = snap.data() as WritingDoc;
  res.json({ ...writing, feedback: writing.feedback ?? null });
});

writingsRouter.put("/:id", async (req, res) => {
  const { title, content, timeSpentSeconds, status } = req.body as {
    title?: string;
    content?: string;
    timeSpentSeconds?: number;
    status?: string;
  };

  const ref = db.collection("writings").doc(req.params.id);
  const snap = await ref.get();
  if (!snap.exists) return res.status(404).json({ error: "글을 찾을 수 없어요." });
  const existing = snap.data() as WritingDoc;

  const updated: WritingDoc = {
    ...existing,
    title: title ?? existing.title,
    content: content ?? existing.content,
    time_spent_seconds: timeSpentSeconds ?? existing.time_spent_seconds,
    status: status ?? existing.status,
    updated_at: nowIso(),
  };
  await ref.set(updated);

  res.json(updated);
});

writingsRouter.delete("/:id", async (req, res) => {
  const ref = db.collection("writings").doc(req.params.id);
  const snap = await ref.get();
  if (!snap.exists) return res.status(404).json({ error: "글을 찾을 수 없어요." });

  await ref.delete();
  res.status(204).send();
});
