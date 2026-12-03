// Trang "/goi-y": dành cho người chưa biết đọc gì.
// Gồm các danh sách chủ tiệm tuyển chọn + quiz ngắn.
import Link from "next/link";
import Quiz from "@/components/Quiz";
import { getBooksForSearch, getAllLists } from "@/lib/books";

export const metadata = { title: "Gợi ý sách · Tra Cứu Sách" };

export default function SuggestPage() {
  const lists = getAllLists();
  return (
    <>
      <h1 className="section-title">Gợi ý cho bạn</h1>

      <section className="section" id="quiz">
        <h2 className="section-title">Quiz 2 câu</h2>
        <Quiz books={getBooksForSearch()} />
      </section>

      <section className="section">
        <h2 className="section-title">Tiệm tuyển chọn</h2>
        <div className="list-grid">
          {lists.map((l) => (
            <Link key={l.slug} href={`/danh-sach/${l.slug}`} className="list-card">
              <div className="list-emoji">{l.emoji}</div>
              <div className="list-title">{l.title}</div>
              <div className="muted">{l.note}</div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
