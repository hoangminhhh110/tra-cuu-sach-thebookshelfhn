"use client";
// Quiz 2 câu cho người chưa biết đọc gì. Không dùng AI:
// chỉ là luật đơn giản "chủ đề + ngân sách" để lọc sách CÒN HÀNG.
import { useState } from "react";
import BookCard from "./BookCard";

// Mỗi lựa chọn chủ đề có danh sách "match": các thể loại hoặc từ khoá (tag trên web tiệm)
// được tính là đúng chủ đề. Viết thường hết để so sánh cho dễ.
const QUESTIONS = [
  {
    key: "topic",
    text: "Hôm nay bạn muốn đọc về gì?",
    options: [
      { label: "📖 Một câu chuyện hay", value: ["fiction", "classic", "romance", "thriller", "historical fiction", "fantasy", "mystery", "graphic books"] },
      { label: "🧠 Hiểu bản thân hơn", value: ["self-help", "psychology", "mental health", "relationships", "relationship", "personal development"] },
      { label: "🔭 Thế giới & khoa học", value: ["science", "mathematics", "history", "nonfiction", "non-fiction"] },
      { label: "🤔 Suy ngẫm về cuộc sống", value: ["philosophy", "spirituality", "memoir", "biography", "poetry"] },
      { label: "💼 Tiền & công việc", value: ["business", "finance", "investing", "economics"] },
      { label: "🎨 Nghệ thuật & sáng tạo", value: ["art", "creativity", "fashion", "cooking", "design"] },
      { label: "🧒 Cho trẻ em", value: ["children's books", "children", "children book", "childrens"] },
    ],
  },
  {
    key: "budget",
    text: "Ngân sách của bạn khoảng bao nhiêu?",
    options: [
      { label: "Dưới 300.000đ", value: [0, 300000] },
      { label: "300.000đ – 500.000đ", value: [300000, 500000] },
      { label: "Không quan trọng", value: [0, Infinity] },
    ],
  },
];

// Sách có thuộc chủ đề không? So thể loại và các từ khoá của sách với danh sách "match".
function matchesTopic(book, topicWords) {
  const words = [book.genre, ...(book.keywords ?? [])].map((w) => String(w).toLowerCase());
  return words.some((w) => topicWords.includes(w));
}

// Chấm điểm từng cuốn còn hàng, lấy 5 cuốn điểm cao nhất.
function recommend(books, answers) {
  const [min, max] = answers.budget;
  return books
    .filter((b) => b.stock > 0 && matchesTopic(b, answers.topic))
    .map((b) => {
      let score = 0;
      if (b.price >= min && b.price < max) score += 10;  // đúng ngân sách
      if ((b.tags ?? []).includes("staff-pick")) score += 3; // chủ tiệm chọn
      if (b.compareAtPrice > b.price) score += 1;          // đang giảm giá
      return { b, score };
    })
    .sort((x, y) => y.score - x.score || x.b.price - y.b.price)
    .slice(0, 5)
    .map((x) => x.b);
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
