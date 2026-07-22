import Database from "better-sqlite3";
import path from "node:path";
import fs from "node:fs";
import { fileURLToPath } from "node:url";
import { TOPICS } from "./topics.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
// DATA_DIR: 배포 환경에서 영구 디스크 마운트 경로를 지정할 때 사용 (예: /var/data)
const dataDir = process.env.DATA_DIR ?? path.join(__dirname, "..", "..", "data");
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });

export const db = new Database(path.join(dataDir, "app.db"));
db.pragma("journal_mode = WAL");

db.exec(`
CREATE TABLE IF NOT EXISTS students (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  grade INTEGER NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS topics (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  category TEXT NOT NULL,
  title TEXT NOT NULL,
  prompt TEXT NOT NULL,
  min_grade INTEGER NOT NULL,
  max_grade INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS writings (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  student_id INTEGER NOT NULL REFERENCES students(id),
  topic_id INTEGER REFERENCES topics(id),
  topic_title TEXT,
  title TEXT NOT NULL DEFAULT '',
  content TEXT NOT NULL DEFAULT '',
  time_spent_seconds INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'draft',
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS feedback (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  writing_id INTEGER NOT NULL REFERENCES writings(id),
  praise TEXT,
  spelling_issues TEXT,
  sentence_tips TEXT,
  overall_comment TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
`);

const topicCount = db.prepare("SELECT COUNT(*) as c FROM topics").get() as { c: number };
if (topicCount.c === 0) {
  const insert = db.prepare(
    "INSERT INTO topics (category, title, prompt, min_grade, max_grade) VALUES (@category, @title, @prompt, @minGrade, @maxGrade)"
  );
  const insertMany = db.transaction((rows: typeof TOPICS) => {
    for (const row of rows) insert.run(row);
  });
  insertMany(TOPICS);
}
