import { Router } from "express";
import { getAllTopics, TopicDoc } from "../firestore";

export const topicsRouter = Router();

function filterTopics(topics: TopicDoc[], grade?: number, category?: string): TopicDoc[] {
  return topics.filter((t) => {
    if (grade && (t.min_grade > grade || t.max_grade < grade)) return false;
    if (category && t.category !== category) return false;
    return true;
  });
}

topicsRouter.get("/", async (req, res) => {
  const grade = req.query.grade ? Number(req.query.grade) : undefined;
  const category = req.query.category as string | undefined;
  const topics = filterTopics(await getAllTopics(), grade, category);
  res.json(topics);
});

topicsRouter.get("/categories", async (_req, res) => {
  const topics = await getAllTopics();
  const categories = [...new Set(topics.map((t) => t.category))].sort();
  res.json(categories);
});

topicsRouter.get("/random", async (req, res) => {
  const grade = req.query.grade ? Number(req.query.grade) : undefined;
  const category = req.query.category as string | undefined;
  const candidates = filterTopics(await getAllTopics(), grade, category);
  if (candidates.length === 0) {
    return res.status(404).json({ error: "조건에 맞는 주제가 없어요." });
  }
  const topic = candidates[Math.floor(Math.random() * candidates.length)];
  res.json(topic);
});
