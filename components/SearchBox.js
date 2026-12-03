"use client";
// "use client" = component này chạy trên trình duyệt của khách,
// vì nó cần phản hồi ngay khi khách gõ phím.
import { useEffect, useState } from "react";
import Link from "next/link";
import { searchBooks } from "@/lib/search";
import BookCard from "./BookCard";

export default function SearchBox({ books }) {
  // useState: biến "query" lưu chữ khách đang gõ. Mỗi lần đổi, React vẽ lại.
  const [query, setQuery] = useState("");

  // Khi trang vừa mở: đọc lại từ khoá trên URL (ví dụ /?q=orwell).
  // Nhờ vậy khách bấm vào một cuốn rồi bấm "Quay lại" vẫn thấy kết quả cũ.
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("q");
    if (q) setQuery(q);
  }, []);

  function handleChange(e) {
    const value = e.target.value;
    setQuery(value);
    // Ghi từ khoá lên URL mà không tải lại trang (replaceState không tạo thêm lịch sử).
    const url = value.trim() ? `?q=${encodeURIComponent(value)}` : window.location.pathname;
    window.history.replaceState(null, "", url);
  }

  const results = searchBooks(books, query);

  return (
    <div>
      <input
        className="search-input"
        type="search"
        aria-label="Tìm sách theo tên, tác giả hoặc thể loại"
        placeholder="Tên sách, tác giả hoặc thể loại…"
        enterKeyHint="search"
        value={query}
        onChange={handleChange}
        // Bấm Enter / "Tìm" trên bàn phím điện thoại thì cụp bàn phím xuống để xem kết quả
        onKeyDown={(e) => { if (e.key === "Enter") e.currentTarget.blur(); }}
      />
      <p className="hint">Không cần gõ dấu, gõ sai một chút cũng được. Ví dụ: “catcher in the rye”, “salinger”, “tam ly”, “romance”.</p>

      {query.trim() !== "" && (
        // aria-live: trình đọc màn hình (cho người khiếm thị) sẽ đọc số kết quả khi nó thay đổi
        <div className="results" aria-live="polite">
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
