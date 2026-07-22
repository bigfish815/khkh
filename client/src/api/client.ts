export interface Student {
  id: number;
  name: string;
  grade: number;
}

export interface Topic {
  id: number;
  category: string;
  title: string;
  prompt: string;
  min_grade: number;
  max_grade: number;
}

export interface Feedback {
  id: number;
  writing_id: number;
  praise: string;
  spelling_issues: string;
  sentence_tips: string;
  overall_comment: string;
  created_at: string;
}

export interface ParsedFeedback {
  praise: string;
  spellingIssues: { original: string; suggestion: string; reason: string }[];
  sentenceTips: string[];
  overallComment: string;
}

export interface Writing {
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
  feedback?: Feedback | null;
}

const BASE = "/api";

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `요청이 실패했어요. (${res.status})`);
  }
  if (res.status === 204) return undefined as T;
  return res.json() as Promise<T>;
}

export const api = {
  createStudent: (name: string, grade: number) =>
    request<Student>("/students", {
      method: "POST",
      body: JSON.stringify({ name, grade }),
    }),

  randomTopic: (grade?: number, category?: string) => {
    const params = new URLSearchParams();
    if (grade) params.set("grade", String(grade));
    if (category) params.set("category", category);
    return request<Topic>(`/topics/random?${params.toString()}`);
  },

  listCategories: () => request<string[]>("/topics/categories"),

  listTopics: (grade?: number, category?: string) => {
    const params = new URLSearchParams();
    if (grade) params.set("grade", String(grade));
    if (category) params.set("category", category);
    return request<Topic[]>(`/topics?${params.toString()}`);
  },

  createWriting: (data: {
    studentId: number;
    topicId?: number | null;
    topicTitle?: string | null;
    title?: string;
    content?: string;
  }) =>
    request<Writing>("/writings", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  updateWriting: (
    id: number,
    data: { title?: string; content?: string; timeSpentSeconds?: number; status?: string }
  ) =>
    request<Writing>(`/writings/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),

  listWritings: (studentId: number) => request<Writing[]>(`/writings?studentId=${studentId}`),

  getWriting: (id: number) => request<Writing>(`/writings/${id}`),

  deleteWriting: (id: number) => request<void>(`/writings/${id}`, { method: "DELETE" }),

  requestFeedback: (writingId: number) =>
    request<Feedback>(`/writings/${writingId}/feedback`, { method: "POST" }),
};

export function parseFeedback(fb: Feedback): ParsedFeedback {
  return {
    praise: fb.praise,
    spellingIssues: JSON.parse(fb.spelling_issues || "[]"),
    sentenceTips: JSON.parse(fb.sentence_tips || "[]"),
    overallComment: fb.overall_comment,
  };
}
