import { onRequest } from "firebase-functions/v2/https";
import { defineSecret } from "firebase-functions/params";
import express from "express";
import cors from "cors";
import { studentsRouter } from "./routes/students";
import { topicsRouter } from "./routes/topics";
import { writingsRouter } from "./routes/writings";
import { feedbackRouter } from "./routes/feedback";

const anthropicApiKey = defineSecret("ANTHROPIC_API_KEY");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/api/health", (_req, res) => res.json({ ok: true }));

app.use("/api/students", studentsRouter);
app.use("/api/topics", topicsRouter);
app.use("/api/writings", writingsRouter);
app.use("/api/writings", feedbackRouter);

export const api = onRequest(
  {
    region: "asia-northeast3",
    secrets: [anthropicApiKey],
    maxInstances: 3,
  },
  app
);
