import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api, Topic } from "../api/client";
import { useStudent } from "../context/StudentContext";

export default function TopicPicker() {
  const { student } = useStudent();
  const navigate = useNavigate();
  const [categories, setCategories] = useState<string[]>([]);
  const [category, setCategory] = useState<string>("");
  const [topic, setTopic] = useState<Topic | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api.listCategories().then(setCategories).catch(() => setCategories([]));
  }, []);

  async function pickTopic() {
    setLoading(true);
    setError(null);
    try {
      const t = await api.randomTopic(student?.grade, category || undefined);
      setTopic(t);
    } catch (err) {
      setError(err instanceof Error ? err.message : "주제를 가져오지 못했어요.");
      setTopic(null);
    } finally {
      setLoading(false);
    }
  }

  function startWriting(withTopic: boolean) {
    if (withTopic && topic) {
      navigate("/write", { state: { topicId: topic.id, topicTitle: topic.title, prompt: topic.prompt } });
    } else {
      navigate("/write");
    }
  }

  if (!student) {
    navigate("/");
    return null;
  }

  return (
    <div className="card center-card">
      <h1>🎲 오늘의 글쓰기 주제</h1>
      <p className="muted">{student.grade}학년에 맞는 주제를 뽑아볼까요?</p>

      <div className="form">
        <label>
          카테고리 (선택)
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="">전체</option>
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>
        <button className="btn btn-primary" onClick={pickTopic} disabled={loading}>
          {loading ? "뽑는 중..." : "🎲 주제 뽑기"}
        </button>
      </div>

      {error && <p className="error">{error}</p>}

      {topic && (
        <div className="topic-box">
          <span className="badge">{topic.category}</span>
          <h2>{topic.title}</h2>
          <p>{topic.prompt}</p>
          <div className="button-row">
            <button className="btn btn-primary" onClick={() => startWriting(true)}>
              이 주제로 글쓰기 시작!
            </button>
            <button className="btn btn-secondary" onClick={pickTopic}>
              다른 주제 뽑기
            </button>
          </div>
        </div>
      )}

      <button className="btn-link" onClick={() => startWriting(false)}>
        주제 없이 자유롭게 쓰기
      </button>
    </div>
  );
}
