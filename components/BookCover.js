// Ảnh bìa sách. Ảnh lấy thẳng từ web của tiệm (link bizweb.dktcdn.net).
// Nếu sách chưa có ảnh (cover rỗng) thì vẽ một "bìa giả" có màu riêng.
export default function BookCover({ book, size = "small" }) {
  if (book.cover) {
    return (
      <img
        className={`cover cover-${size} cover-img`}
        src={book.cover}
        alt={`Bìa sách ${book.title}`}
        loading={size === "large" ? "eager" : "lazy"} // ảnh ngoài màn hình chỉ tải khi cuộn tới
        decoding="async"
      />
    );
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
