import { Router } from "express";
import { db } from "../db/index.js";

export const topicsRouter = Router();

interface TopicRow {
  id: number;
  category: string;
  title: string;
  prompt: string;
  min_grade: number;
  max_grade: number;
}

topicsRouter.get("/", (req, res) => {
  const grade = req.query.grade ? Number(req.query.grade) : undefined;
  const category = req.query.category as string | undefined;

  let query = "SELECT * FROM topics WHERE 1=1";
  const params: (string | number)[] = [];

  if (grade) {
    query += " AND min_grade <= ? AND max_grade >= ?";
    params.push(grade, grade);
  }
  if (category) {
    query += " AND category = ?";
    params.push(category);
  }
  query += " ORDER BY id";

  const topics = db.prepare(query).all(...params) as TopicRow[];
  res.json(topics);
});

topicsRouter.get("/categories", (_req, res) => {
  const rows = db
    .prepare("SELECT DISTINCT category FROM topics ORDER BY category")
    .all() as { category: string }[];
  res.json(rows.map((r) => r.category));
});

topicsRouter.get("/random", (req, res) => {
  const grade = req.query.grade ? Number(req.query.grade) : undefined;
  const category = req.query.category as string | undefined;

  let query = "SELECT * FROM topics WHERE 1=1";
  const params: (string | number)[] = [];

  if (grade) {
    query += " AND min_grade <= ? AND max_grade >= ?";
    params.push(grade, grade);
  }
  if (category) {
    query += " AND category = ?";
    params.push(category);
  }
  query += " ORDER BY RANDOM() LIMIT 1";

  const topic = db.prepare(query).get(...params) as TopicRow | undefined;
  if (!topic) return res.status(404).json({ error: "조건에 맞는 주제가 없어요." });
  res.json(topic);
});
