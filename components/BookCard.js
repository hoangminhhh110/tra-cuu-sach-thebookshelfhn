// Thẻ sách, có 2 kiểu:
//  - variant="row"  (mặc định): bìa trái, chữ phải. Dùng cho kết quả tìm kiếm, dễ lướt.
//  - variant="grid": bìa trên, chữ dưới. Giống các hàng sản phẩm trên web tiệm.
// Bấm vào sẽ mở trang chi tiết /sach/<id>.
// Lưu ý: chỉ import từ lib/format (nhẹ), KHÔNG import lib/books (chứa cả danh mục).
import Link from "next/link";
import BookCover from "./BookCover";
import StockBadge from "./StockBadge";
import Price from "./Price";
import { shelfLabel } from "@/lib/format";

export default function BookCard({ book, variant = "row" }) {
  if (variant === "grid") {
    return (
      <Link href={`/sach/${book.id}`} className="grid-card">
        <BookCover book={book} />
        {/* Web tiệm ghi tên dạng "Tên sách - Tác giả" */}
        <div className="book-title">{book.title}{book.author && ` - ${book.author}`}</div>
        <Price book={book} />
        <StockBadge stock={book.stock} />
        {book.shelfId && <div className="shelf">Kệ {book.shelfId}</div>}
      </Link>
    );
  }
  return (
    <Link href={`/sach/${book.id}`} className="book-card">
      <BookCover book={book} />
      <div className="book-info">
        <div className="book-title">{book.title}</div>
        {book.titleVi && <div className="book-vi">({book.titleVi})</div>}
        {book.author && <div className="book-author">{book.author}</div>}
        <div className="book-meta">
          <Price book={book} />
          <StockBadge stock={book.stock} />
        </div>
        <div className={book.shelfId ? "shelf" : "shelf shelf-none"}>📍 {shelfLabel(book.shelfId)}</div>
      </div>
    </Link>
  );
}
