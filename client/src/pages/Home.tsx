import { FormEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api/client";
import { useStudent } from "../context/StudentContext";

export default function Home() {
  const { student, setStudent } = useStudent();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [grade, setGrade] = useState(3);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    if (!name.trim()) {
      setError("이름을 입력해 주세요.");
      return;
    }
    setLoading(true);
    try {
      const created = await api.createStudent(name.trim(), grade);
      setStudent(created);
      navigate("/topics");
    } catch (err) {
      setError(err instanceof Error ? err.message : "문제가 생겼어요.");
    } finally {
      setLoading(false);
    }
  }

  if (student) {
    return (
      <div className="card center-card">
        <h1>안녕, {student.name}님! 👋</h1>
        <p className="muted">{student.grade}학년으로 글쓰기 나라에 들어와 있어요.</p>
        <div className="button-row">
          <button className="btn btn-primary" onClick={() => navigate("/topics")}>
            주제 뽑으러 가기
          </button>
          <button className="btn btn-secondary" onClick={() => navigate("/my-writings")}>
            내가 쓴 글 보기
          </button>
        </div>
        <button className="btn-link" onClick={() => setStudent(null)}>
          다른 사람으로 시작하기
        </button>
      </div>
    );
  }

  return (
    <div className="card center-card">
      <h1>✏️ 글쓰기 나라에 오신 걸 환영해요!</h1>
      <p className="muted">이름과 학년을 입력하고 글쓰기를 시작해 보세요.</p>
      <form onSubmit={handleSubmit} className="form">
        <label>
          이름 (또는 별명)
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="예: 김초록"
            maxLength={20}
          />
        </label>
        <label>
          학년
          <select value={grade} onChange={(e) => setGrade(Number(e.target.value))}>
            {[1, 2, 3, 4, 5, 6].map((g) => (
              <option key={g} value={g}>
                {g}학년
              </option>
            ))}
          </select>
        </label>
        {error && <p className="error">{error}</p>}
        <button className="btn btn-primary" type="submit" disabled={loading}>
          {loading ? "들어가는 중..." : "시작하기"}
        </button>
      </form>
    </div>
  );
}
