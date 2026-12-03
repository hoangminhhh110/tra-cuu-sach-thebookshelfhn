// Trang một danh sách tuyển chọn: /danh-sach/<slug>, ví dụ /danh-sach/de-tang
import { notFound } from "next/navigation";
import BookCard from "@/components/BookCard";
import { getAllLists, getListBySlug, getBooksInList } from "@/lib/books";

export function generateStaticParams() {
  return getAllLists().map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const list = getListBySlug(slug);
  return { title: list ? `${list.title} · Tra Cứu Sách` : "Không tìm thấy" };
}

export default async function ListPage({ params }) {
  const { slug } = await params;
  const list = getListBySlug(slug);
  if (!list) notFound();

  return (
    <>
      <h1 className="section-title">{list.title}</h1>
      <p className="muted">{list.note}</p>
      {getBooksInList(list).length === 0 && <p className="empty">Danh sách này đang trống.</p>}
      <div className="book-grid">
        {getBooksInList(list).map((b) => <BookCard key={b.id} book={b} variant="grid" />)}
      </div>
    </>
  );
}
