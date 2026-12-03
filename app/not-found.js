// Trang 404: hiện khi mở một đường dẫn không tồn tại (vd. /sach/khong-co).
// Next.js tự dùng file này thay cho trang 404 tiếng Anh mặc định.
import Link from "next/link";

export const metadata = { title: "Không tìm thấy trang · Tra Cứu Sách" };

export default function NotFound() {
  return (
    <>
      <h1 className="section-title">Không tìm thấy trang này</h1>
      <p>Có thể đường dẫn bị sai, hoặc cuốn sách đã không còn trong danh sách.</p>
      <Link href="/" className="btn">Về trang tìm sách</Link>
    </>
  );
}
