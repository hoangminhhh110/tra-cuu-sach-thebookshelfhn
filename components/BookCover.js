// Ảnh bìa sách. Nếu sách chưa có link ảnh (cover rỗng) thì vẽ
// một "bìa giả" có màu riêng cho mỗi cuốn, kèm tên sách.
export default function BookCover({ book, size = "small" }) {
  if (book.cover) {
    return <img className={`cover cover-${size}`} src={book.cover} alt={book.title} />;
  }
  // Tính một con số từ tên sách -> chọn màu. Cùng tên luôn ra cùng màu.
  let hash = 0;
  for (const ch of book.title) hash = (hash * 31 + ch.charCodeAt(0)) % 360;
  return (
    <div
      className={`cover cover-${size} cover-fake`}
      style={{ background: `hsl(${hash} 45% 38%)` }}
      role="img"
      aria-label={`Bìa sách ${book.title}`}
    >
      <span>{book.title}</span>
    </div>
  );
}
