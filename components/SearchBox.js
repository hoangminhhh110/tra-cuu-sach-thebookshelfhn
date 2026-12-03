"use client";
// "use client" = component này chạy trên trình duyệt của khách,
// vì nó cần phản hồi ngay khi khách gõ phím.
import { useState } from "react";
import Link from "next/link";
import { searchBooks } from "@/lib/search";
import BookCard from "./BookCard";

export default function SearchBox({ books }) {
  // useState: biến "query" lưu chữ khách đang gõ. Mỗi lần đổi, React vẽ lại.
  const [query, setQuery] = useState("");
  const results = searchBooks(books, query);

  return (
    <div>
      <input
        className="search-input"
        type="search"
        placeholder="Tên sách, tác giả hoặc thể loại…"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        autoFocus
      />
      <p className="hint">Không cần gõ dấu, gõ sai một chút cũng được. Ví dụ: “atomic habbit”, “nha gia kim”, “tam ly”.</p>

      {query.trim() !== "" && (
        <div className="results">
          <p className="count">{results.length} kết quả</p>
          {results.length === 0 && (
            <p className="empty">Không thấy cuốn này. Bạn hỏi nhân viên giúp nhé, hoặc thử phần <Link href="/goi-y">Gợi ý</Link>.</p>
          )}
          {results.map((b) => <BookCard key={b.id} book={b} />)}
        </div>
      )}
    </div>
  );
}
