import express from "express";
import cors from "cors";
import path from "node:path";
import fs from "node:fs";
import { fileURLToPath } from "node:url";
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

// 배포 환경에서는 빌드된 프론트엔드(client/dist)를 같은 서버에서 함께 서비스한다.
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const clientDist = path.join(__dirname, "..", "..", "client", "dist");
if (fs.existsSync(clientDist)) {
  app.use(express.static(clientDist));
  app.get("*", (req, res, next) => {
    if (req.path.startsWith("/api")) return next();
    res.sendFile(path.join(clientDist, "index.html"));
  });
}

app.listen(PORT, () => {
  console.log(`Writing app server listening on http://localhost:${PORT}`);
});
