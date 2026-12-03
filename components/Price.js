// Giá sách. Nếu đang giảm giá thì hiện thêm giá gốc bị gạch ngang.
import { formatPrice } from "@/lib/format";

export default function Price({ book, big = false }) {
  return (
    <span className={big ? "price big" : "price"}>
      {formatPrice(book.price)}
      {book.compareAtPrice > book.price && <s className="price-old">{formatPrice(book.compareAtPrice)}</s>}
    </span>
  );
}
