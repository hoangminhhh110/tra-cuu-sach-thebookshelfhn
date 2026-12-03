// Trang chi tiết một cuốn sách: /sach/<id>, ví dụ /sach/atomic-habits
// [id] trong tên thư mục nghĩa là phần này của URL thay đổi được.
import Link from "next/link";
import { notFound } from "next/navigation";
import BookCover from "@/components/BookCover";
import StockBadge from "@/components/StockBadge";
import { getAllBooks, getBookById, formatPrice, getShelf } from "@/lib/books";
import { genreVi } from "@/lib/genres";

// Báo cho Next.js biết trước có những id nào, để tạo sẵn trang (nhanh hơn).
export function generateStaticParams() {
  return getAllBooks().map((b) => ({ id: b.id }));
}

// Tiêu đề tab trình duyệt cho từng cuốn, vd. "1984 - George Orwell · Tra Cứu Sách"
export async function generateMetadata({ params }) {
  const { id } = await params;
  const book = getBookById(id);
  return { title: book ? `${book.title} - ${book.author} · Tra Cứu Sách` : "Không tìm thấy" };
}

export default async function BookPage({ params }) {
  const { id } = await params; // Next.js 15+ trả params dạng Promise
  const book = getBookById(id);
  if (!book) notFound(); // hiện trang 404
  const shelf = getShelf(book.shelfId);

  return (
    <>
      {/* Đường dẫn giống trang sản phẩm của tiệm: Trang chủ / Thể loại / Tên sách */}
      <nav className="breadcrumb">
        <Link href="/">Trang chủ</Link> / {genreVi(book.genre)} / {book.title}
      </nav>
      <article className="detail">
        <BookCover book={book} size="large" />
        <div>
          <h1>{book.title}</h1>
          {book.titleVi && <p className="book-vi">({book.titleVi})</p>}
          <p className="book-author">{book.author}</p>
          <p className="detail-status">
            Thể loại: <b>{genreVi(book.genre)}</b> | Tình trạng: <StockBadge stock={book.stock} />
          </p>
          <div className="price big">{formatPrice(book.price)}</div>
          <div className="shelf-box">
            <div className="shelf-label">Vị trí trong tiệm</div>
            <div className="shelf-value">Kệ {book.shelfId}</div>
            {shelf && <div>Tầng {shelf.floor} · {shelf.name}</div>}
            {/* Sau này: vẽ sơ đồ tiệm ở đây, dùng shelf.map để tô sáng đúng kệ */}
          </div>
          <h2 className="desc-title">Mô tả</h2>
          <p>{book.description}</p>
          <p className="muted">{book.pages} trang</p>
          <Link href="/" className="btn-secondary">← Tìm cuốn khác</Link>
        </div>
      </article>
    </>
  );
}
