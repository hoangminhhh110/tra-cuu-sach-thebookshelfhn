// Thẻ sách, có 2 kiểu:
//  - variant="row"  (mặc định): bìa trái, chữ phải. Dùng cho kết quả tìm kiếm, dễ lướt.
//  - variant="grid": bìa trên, chữ dưới, căn giữa. Giống các hàng sản phẩm trên web tiệm.
// Bấm vào sẽ mở trang chi tiết /sach/<id>.
import Link from "next/link";
import BookCover from "./BookCover";
import StockBadge from "./StockBadge";
import { formatPrice, shelfLabel } from "@/lib/books";

export default function BookCard({ book, variant = "row" }) {
  if (variant === "grid") {
    return (
      <Link href={`/sach/${book.id}`} className="grid-card">
        <BookCover book={book} />
        {/* Web tiệm ghi tên dạng "Tên sách - Tác giả" */}
        <div className="book-title">{book.title} - {book.author}</div>
        <div className="price">{formatPrice(book.price)}</div>
        <StockBadge stock={book.stock} />
        <div className="shelf">Kệ {book.shelfId}</div>
      </Link>
    );
  }
  return (
    <Link href={`/sach/${book.id}`} className="book-card">
      <BookCover book={book} />
      <div className="book-info">
        <div className="book-title">{book.title}</div>
        {book.titleVi && <div className="book-vi">({book.titleVi})</div>}
        <div className="book-author">{book.author}</div>
        <div className="book-meta">
          <span className="price">{formatPrice(book.price)}</span>
          <StockBadge stock={book.stock} />
        </div>
        <div className="shelf">📍 {shelfLabel(book.shelfId)}</div>
      </div>
    </Link>
  );
}
