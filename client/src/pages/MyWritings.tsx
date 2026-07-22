import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api, Writing } from "../api/client";
import { useStudent } from "../context/StudentContext";

const STATUS_LABEL: Record<string, string> = {
  draft: "작성 중",
  submitted: "제출 완료",
};

export default function MyWritings() {
  const { student } = useStudent();
  const navigate = useNavigate();
  const [writings, setWritings] = useState<Writing[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!student) {
      navigate("/");
      return;
    }
    api
      .listWritings(student.id)
      .then(setWritings)
      .catch((err) => setError(err instanceof Error ? err.message : "불러오지 못했어요."))
      .finally(() => setLoading(false));
  }, [student]);

  async function handleDelete(id: number) {
    if (!confirm("이 글을 정말 지울까요?")) return;
    await api.deleteWriting(id);
    setWritings((ws) => ws.filter((w) => w.id !== id));
  }

  if (!student) return null;

  return (
    <div className="card">
      <h1>📚 {student.name}님의 글 목록</h1>
      {loading && <p className="muted">불러오는 중...</p>}
      {error && <p className="error">{error}</p>}
      {!loading && writings.length === 0 && (
        <p className="muted">아직 쓴 글이 없어요. 새 글을 써 볼까요?</p>
      )}

      <ul className="writing-list">
        {writings.map((w) => (
          <li key={w.id} className="writing-item">
            <div>
              <Link to={`/writings/${w.id}`} className="writing-title">
                {w.title || "(제목 없음)"}
              </Link>
              <div className="writing-meta">
                {w.topic_title && <span className="badge small">{w.topic_title}</span>}
                <span>{STATUS_LABEL[w.status] ?? w.status}</span>
                <span>{new Date(w.updated_at).toLocaleDateString("ko-KR")}</span>
              </div>
            </div>
            <div className="button-row">
              <button className="btn-small" onClick={() => navigate(`/write/${w.id}`)}>
                이어쓰기
              </button>
              <button className="btn-small danger" onClick={() => handleDelete(w.id)}>
                삭제
              </button>
            </div>
          </li>
        ))}
      </ul>

      <div className="button-row">
        <button className="btn btn-primary" onClick={() => navigate("/topics")}>
          새 글 쓰기
        </button>
      </div>
    </div>
  );
}
