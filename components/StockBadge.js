// Tình trạng hàng, viết giống web tiệm: "Còn hàng" / "Hết hàng".
export default function StockBadge({ stock }) {
  return stock > 0 ? (
    <span className="badge badge-in">Còn hàng ({stock})</span>
  ) : (
    <span className="badge badge-out">Hết hàng</span>
  );
}
