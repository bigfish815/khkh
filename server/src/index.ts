import express from "express";
import cors from "cors";
import { studentsRouter } from "./routes/students.js";
import { topicsRouter } from "./routes/topics.js";
import { writingsRouter } from "./routes/writings.js";
import { feedbackRouter } from "./routes/feedback.js";
import "./db/index.js";

const app = express();
const PORT = process.env.PORT ? Number(process.env.PORT) : 4000;

app.use(cors());
app.use(express.json());

app.get("/api/health", (_req, res) => res.json({ ok: true }));

app.use("/api/students", studentsRouter);
app.use("/api/topics", topicsRouter);
app.use("/api/writings", writingsRouter);
app.use("/api/writings", feedbackRouter);

app.listen(PORT, () => {
  console.log(`Writing app server listening on http://localhost:${PORT}`);
});
