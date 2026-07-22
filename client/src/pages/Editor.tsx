import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { api, Writing } from "../api/client";
import { useStudent } from "../context/StudentContext";

interface LocationState {
  topicId?: number;
  topicTitle?: string;
  prompt?: string;
}

function formatTime(totalSeconds: number) {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export default function Editor() {
  const { student } = useStudent();
  const navigate = useNavigate();
  const { id } = useParams();
  const location = useLocation();
  const state = (location.state as LocationState) || {};

  const [writing, setWriting] = useState<Writing | null>(null);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [topicTitle, setTopicTitle] = useState<string | null>(state.topicTitle ?? null);
  const [prompt, setPrompt] = useState<string | null>(state.prompt ?? null);

  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const initialized = useRef(false);
  const baseSeconds = useRef(0);

  useEffect(() => {
    if (!student) {
      navigate("/");
      return;
    }
    if (initialized.current) return;
    initialized.current = true;

    async function init() {
      if (id) {
        const w = await api.getWriting(Number(id));
        setWriting(w);
        setTitle(w.title);
        setContent(w.content);
        setTopicTitle(w.topic_title);
        baseSeconds.current = w.time_spent_seconds;
        setElapsed(w.time_spent_seconds);
      } else {
        const created = await api.createWriting({
          studentId: student!.id,
          topicId: state.topicId ?? null,
          topicTitle: state.topicTitle ?? null,
        });
        setWriting(created);
        navigate(`/write/${created.id}`, { replace: true, state });
      }
    }
    init().catch((err) => setError(err instanceof Error ? err.message : "불러오지 못했어요."));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => setElapsed((e) => e + 1), 1000);
    return () => clearInterval(timer);
  }, [running]);

  const wordCount = content.replace(/\s/g, "").length;

  async function save(status?: string) {
    if (!writing) return;
    setSaving(true);
    setError(null);
    try {
      const updated = await api.updateWriting(writing.id, {
        title,
        content,
        timeSpentSeconds: elapsed,
        status,
      });
      setWriting(updated);
      setSaveMessage("저장했어요!");
      setTimeout(() => setSaveMessage(null), 2000);
      return updated;
    } catch (err) {
      setError(err instanceof Error ? err.message : "저장하지 못했어요.");
    } finally {
      setSaving(false);
    }
  }

  async function submitForFeedback() {
    if (!content.trim()) {
      setError("글 내용을 먼저 써 주세요.");
      return;
    }
    setSubmitting(true);
    setError(null);
    try {
      const updated = await save("submitted");
      if (!updated) return;
      await api.requestFeedback(updated.id);
      navigate(`/writings/${updated.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "피드백을 받지 못했어요.");
    } finally {
      setSubmitting(false);
    }
  }

  if (!writing) {
    return <div className="card center-card">불러오는 중...</div>;
  }

  return (
    <div className="card editor-card">
      <div className="editor-header">
        <div>
          {topicTitle && <span className="badge">{topicTitle}</span>}
          {prompt && <p className="muted small">{prompt}</p>}
        </div>
        <div className="timer">
          <span className="timer-display">⏱ {formatTime(elapsed)}</span>
          <button className="btn-small" onClick={() => setRunning((r) => !r)}>
            {running ? "일시정지" : "다시 시작"}
          </button>
        </div>
      </div>

      <input
        className="title-input"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="글 제목을 지어 보세요"
        maxLength={80}
      />

      <textarea
        className="content-textarea"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="여기에 이야기를 자유롭게 써 보세요..."
        rows={16}
      />

      <div className="editor-footer">
        <span className="muted">글자 수: {wordCount}자</span>
        {saveMessage && <span className="save-message">{saveMessage}</span>}
      </div>

      {error && <p className="error">{error}</p>}

      <div className="button-row">
        <button className="btn btn-secondary" onClick={() => save()} disabled={saving}>
          {saving ? "저장 중..." : "임시 저장"}
        </button>
        <button className="btn btn-primary" onClick={submitForFeedback} disabled={submitting}>
          {submitting ? "AI 선생님이 읽는 중..." : "제출하고 피드백 받기"}
        </button>
      </div>
      <button className="btn-link" onClick={() => navigate("/my-writings")}>
        내 글 목록으로
      </button>
    </div>
  );
}
