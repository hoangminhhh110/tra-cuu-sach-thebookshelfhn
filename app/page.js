// Trang chủ "/": ô tìm kiếm + lối tắt sang phần gợi ý.
// Đây là Server Component: đọc dữ liệu trên máy chủ rồi đưa cho SearchBox.
import Link from "next/link";
import SearchBox from "@/components/SearchBox";
import { getBooksForSearch, getAllLists } from "@/lib/books";

export default function HomePage() {
  const books = getBooksForSearch(); // bản rút gọn, nhẹ hơn để gửi xuống trình duyệt
  const lists = getAllLists();

  return (
    <>
      <h1 className="section-title">Bạn đang tìm cuốn nào?</h1>
      <SearchBox books={books} />

      <section className="section">
        <h2 className="section-title">Chưa biết đọc gì?</h2>
        <Link href="/goi-y#quiz" className="quiz-cta">✨ Trả lời 2 câu hỏi, nhận gợi ý sách</Link>
        <div className="chips">
          {lists.map((l) => (
            <Link key={l.slug} href={`/danh-sach/${l.slug}`} className="chip">
              {l.emoji} {l.title}
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
