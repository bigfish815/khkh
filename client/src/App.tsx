import { Link, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import TopicPicker from "./pages/TopicPicker";
import Editor from "./pages/Editor";
import MyWritings from "./pages/MyWritings";
import WritingDetail from "./pages/WritingDetail";
import { useStudent } from "./context/StudentContext";

export default function App() {
  const { student } = useStudent();

  return (
    <div className="app">
      <header className="app-header">
        <Link to="/" className="logo">
          ✏️ 글쓰기 나라
        </Link>
        {student && (
          <nav className="nav">
            <Link to="/topics">주제 뽑기</Link>
            <Link to="/my-writings">내 글 목록</Link>
            <span className="nav-student">{student.name} ({student.grade}학년)</span>
          </nav>
        )}
      </header>
      <main className="app-main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/topics" element={<TopicPicker />} />
          <Route path="/write" element={<Editor />} />
          <Route path="/write/:id" element={<Editor />} />
          <Route path="/my-writings" element={<MyWritings />} />
          <Route path="/writings/:id" element={<WritingDetail />} />
        </Routes>
      </main>
    </div>
  );
}
