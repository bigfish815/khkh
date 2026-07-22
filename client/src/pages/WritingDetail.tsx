import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { api, parseFeedback, Writing } from "../api/client";
import { useStudent } from "../context/StudentContext";

export default function WritingDetail() {
  const { student } = useStudent();
  const navigate = useNavigate();
  const { id } = useParams();
  const [writing, setWriting] = useState<Writing | null>(null);
  const [loading, setLoading] = useState(true);
  const [requesting, setRequesting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!student) {
      navigate("/");
      return;
    }
    if (!id) return;
    api
      .getWriting(Number(id))
      .then(setWriting)
      .catch((err) => setError(err instanceof Error ? err.message : "불러오지 못했어요."))
      .finally(() => setLoading(false));
  }, [id, student]);

  async function requestFeedback() {
    if (!writing) return;
    setRequesting(true);
    setError(null);
    try {
      await api.requestFeedback(writing.id);
      const refreshed = await api.getWriting(writing.id);
      setWriting(refreshed);
    } catch (err) {
      setError(err instanceof Error ? err.message : "피드백을 받지 못했어요.");
    } finally {
      setRequesting(false);
    }
  }

  if (!student) return null;
  if (loading) return <div className="card center-card">불러오는 중...</div>;
  if (!writing) return <div className="card center-card">글을 찾을 수 없어요.</div>;

  const feedback = writing.feedback ? parseFeedback(writing.feedback) : null;

  return (
    <div className="card">
      <div className="button-row">
        <button className="btn-link" onClick={() => navigate("/my-writings")}>
          ← 내 글 목록으로
        </button>
      </div>

      {writing.topic_title && <span className="badge">{writing.topic_title}</span>}
      <h1>{writing.title || "(제목 없음)"}</h1>
      <p className="writing-content">{writing.content}</p>

      <div className="button-row">
        <button className="btn btn-secondary" onClick={() => navigate(`/write/${writing.id}`)}>
          이 글 수정하기
        </button>
        <button className="btn btn-primary" onClick={requestFeedback} disabled={requesting}>
          {requesting ? "AI 선생님이 읽는 중..." : feedback ? "피드백 다시 받기" : "AI 피드백 받기"}
        </button>
      </div>

      {error && <p className="error">{error}</p>}

      {feedback && (
        <div className="feedback-box">
          <h2>🌟 잘한 점</h2>
          <p>{feedback.praise}</p>

          {feedback.spellingIssues.length > 0 && (
            <>
              <h2>✏️ 맞춤법 도우미</h2>
              <ul className="feedback-list">
                {feedback.spellingIssues.map((issue, i) => (
                  <li key={i}>
                    <strong>
                      "{issue.original}" → "{issue.suggestion}"
                    </strong>
                    <p className="muted small">{issue.reason}</p>
                  </li>
                ))}
              </ul>
            </>
          )}

          {feedback.sentenceTips.length > 0 && (
            <>
              <h2>💡 문장 도우미</h2>
              <ul className="feedback-list">
                {feedback.sentenceTips.map((tip, i) => (
                  <li key={i}>{tip}</li>
                ))}
              </ul>
            </>
          )}

          <h2>📝 총평</h2>
          <p>{feedback.overallComment}</p>
        </div>
      )}
    </div>
  );
}
