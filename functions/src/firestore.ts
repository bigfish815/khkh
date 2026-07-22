import { initializeApp } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";
import { TOPICS } from "./topics-data";

initializeApp();

export const db = getFirestore();

// SQLite의 AUTOINCREMENT를 대신하는 순번 발급기.
// 프론트엔드가 숫자 id를 기대하므로 트랜잭션으로 안전하게 증가시킨다.
export async function nextId(counterName: string): Promise<number> {
  const ref = db.collection("counters").doc(counterName);
  return db.runTransaction(async (tx) => {
    const snap = await tx.get(ref);
    const next = ((snap.data()?.value as number | undefined) ?? 0) + 1;
    tx.set(ref, { value: next });
    return next;
  });
}

export function nowIso(): string {
  return new Date().toISOString();
}

export interface TopicDoc {
  id: number;
  category: string;
  title: string;
  prompt: string;
  min_grade: number;
  max_grade: number;
}

let seededInThisInstance = false;

// 첫 요청 때 주제 시드 데이터를 한 번만 넣는다.
export async function ensureTopicsSeeded(): Promise<void> {
  if (seededInThisInstance) return;
  const marker = db.collection("meta").doc("topics_seeded");
  const snap = await marker.get();
  if (snap.exists) {
    seededInThisInstance = true;
    return;
  }
  const batch = db.batch();
  TOPICS.forEach((t, i) => {
    const id = i + 1;
    const doc: TopicDoc = {
      id,
      category: t.category,
      title: t.title,
      prompt: t.prompt,
      min_grade: t.minGrade,
      max_grade: t.maxGrade,
    };
    batch.set(db.collection("topics").doc(String(id)), doc);
  });
  batch.set(db.collection("counters").doc("topics"), { value: TOPICS.length });
  batch.set(marker, { seeded_at: nowIso() });
  await batch.commit();
  seededInThisInstance = true;
}

export async function getAllTopics(): Promise<TopicDoc[]> {
  await ensureTopicsSeeded();
  const snap = await db.collection("topics").get();
  return snap.docs
    .map((d) => d.data() as TopicDoc)
    .sort((a, b) => a.id - b.id);
}
