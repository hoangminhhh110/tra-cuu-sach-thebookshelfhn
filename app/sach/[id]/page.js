// Trang chi tiết một cuốn sách: /sach/<id>, ví dụ /sach/the-catcher-in-the-rye
// [id] trong tên thư mục nghĩa là phần này của URL thay đổi được.
//
// Trang này KHÔNG tạo sẵn lúc build (không có generateStaticParams), vì danh mục
// thật có thể lên tới hàng nghìn cuốn, build sẽ rất lâu. Next.js sẽ tạo trang
// khi có người mở lần đầu.
import Link from "next/link";
import { notFound } from "next/navigation";
import BookCover from "@/components/BookCover";
import StockBadge from "@/components/StockBadge";
import Price from "@/components/Price";
import { getBookById, getShelf } from "@/lib/books";
import { genreVi } from "@/lib/genres";

// Tiêu đề tab trình duyệt cho từng cuốn, vd. "1984 - George Orwell · Tra Cứu Sách"
export async function generateMetadata({ params }) {
  const { id } = await params;
  const book = getBookById(id);
  if (!book) return { title: "Không tìm thấy" };
  return { title: `${book.title}${book.author ? ` - ${book.author}` : ""} · Tra Cứu Sách` };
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
          {book.author && <p className="book-author">{book.author}</p>}
          <p className="detail-status">
            Thể loại: <b>{genreVi(book.genre)}</b> | Tình trạng: <StockBadge stock={book.stock} />
          </p>
          <Price book={book} big />
          {/* Nút sang trang của cuốn này trên web tiệm (xem ảnh to, mô tả đầy đủ, đặt mua).
              Mở ở tab mới để khách quay lại trang tra cứu dễ dàng. */}
          {book.url && (
            <a href={book.url} className="btn store-btn" target="_blank" rel="noopener">
              Xem trên web của tiệm ↗
            </a>
          )}
          <div className="shelf-box">
            <div className="shelf-label">Vị trí trong tiệm</div>
            {book.shelfId ? (
              <>
                <div className="shelf-value">Kệ {book.shelfId}</div>
                {shelf && <div>Tầng {shelf.floor} · {shelf.name}</div>}
                {/* Sau này: vẽ sơ đồ tiệm ở đây, dùng shelf.map để tô sáng đúng kệ */}
              </>
            ) : (
              <div>Chưa có vị trí kệ. Bạn hỏi nhân viên ở quầy giúp nhé!</div>
            )}
          </div>
          {book.description && (
            <>
              <h2 className="desc-title">Mô tả</h2>
              <p>{book.description}</p>
            </>
          )}
          {book.pages > 0 && <p className="muted">{book.pages} trang</p>}
          <Link href="/" className="btn-secondary">← Tìm cuốn khác</Link>
        </div>
      </article>
    </>
  );
}
