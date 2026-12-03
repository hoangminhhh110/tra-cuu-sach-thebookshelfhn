"use client";
// Quiz 3 câu cho người chưa biết đọc gì. Không dùng AI:
// chỉ là luật đơn giản "chủ đề + độ khó + độ dài" để lọc sách còn hàng.
import { useState } from "react";
import BookCard from "./BookCard";

// Mỗi câu hỏi có danh sách lựa chọn. "value" là thứ ta dùng để lọc.
const QUESTIONS = [
  {
    key: "topic",
    text: "Hôm nay bạn muốn đọc về gì?",
    options: [
      { label: "📖 Một câu chuyện hay", value: ["Fiction", "Memoir", "Graphic Books"] },
      { label: "🧠 Hiểu bản thân hơn", value: ["Self-Help", "Psychology"] },
      { label: "🔭 Thế giới & khoa học", value: ["Science", "History"] },
      { label: "🤔 Suy ngẫm về cuộc sống", value: ["Philosophy", "Psychology"] },
      { label: "💼 Tiền & công việc", value: ["Business", "Self-Help"] },
      { label: "🧒 Cho trẻ em", value: ["Children"] },
    ],
  },
  {
    key: "level",
    text: "Bạn thích kiểu đọc nào?",
    options: [
      { label: "☕ Nhẹ nhàng, dễ đọc", value: "easy" },
      { label: "🌊 Sâu, đáng suy nghĩ", value: "deep" },
      { label: "🤷 Sao cũng được", value: "any" },
    ],
  },
  {
    key: "length",
    text: "Bạn có nhiều thời gian không?",
    options: [
      { label: "⏱️ Muốn cuốn mỏng", value: "short" },
      { label: "📚 Dày cũng không sao", value: "any" },
    ],
  },
];

// Chấm điểm từng cuốn theo câu trả lời, lấy 5 cuốn điểm cao nhất (chỉ sách còn hàng).
function recommend(books, answers) {
  const scored = books
    .filter((b) => b.stock > 0)
    .map((b) => {
      let score = 0;
      if (answers.topic.includes(b.genre)) score += 10;
      if (answers.level === "any" || b.level === answers.level) score += 3;
      else if (b.level === "medium") score += 1; // "vừa" thì gần với cả hai
      if (answers.length === "short" && b.pages <= 260) score += 3;
      if (b.tags.includes("beginner")) score += 1;
      return { b, score };
    })
    .filter((x) => x.score >= 10) // phải đúng chủ đề
    .sort((x, y) => y.score - x.score);
  return scored.slice(0, 5).map((x) => x.b);
}

export default function Quiz({ books }) {
  const [step, setStep] = useState(0);      // đang ở câu số mấy
  const [answers, setAnswers] = useState({}); // các câu đã trả lời

  function choose(value) {
    const q = QUESTIONS[step];
    setAnswers({ ...answers, [q.key]: value });
    setStep(step + 1);
  }

  // Đã trả lời hết -> hiện kết quả
  if (step >= QUESTIONS.length) {
    const picks = recommend(books, answers);
    return (
      <div className="quiz">
        <h3>Gợi ý cho bạn</h3>
        {picks.length === 0 && <p className="empty">Tiệm đang tạm hết sách hợp gu này, bạn hỏi nhân viên nhé!</p>}
        <div className="book-grid">
          {picks.map((b) => <BookCard key={b.id} book={b} variant="grid" />)}
        </div>
        <button className="btn-secondary" onClick={() => { setStep(0); setAnswers({}); }}>
          ↺ Làm lại
        </button>
      </div>
    );
  }

  const q = QUESTIONS[step];
  return (
    <div className="quiz">
      <p className="quiz-step">Câu {step + 1}/{QUESTIONS.length}</p>
      <h3>{q.text}</h3>
      <div className="options">
        {q.options.map((o) => (
          <button key={o.label} className="option" onClick={() => choose(o.value)}>
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}
