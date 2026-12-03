// layout.js bọc quanh MỌI trang: phần đầu trang (header) và chân trang.
import Link from "next/link";
import "./globals.css";

export const metadata = {
  title: "Tra Cứu Sách",
  description: "Tìm sách trong tiệm: còn hàng không, nằm ở kệ nào.",
};

// Để trình duyệt điện thoại hiển thị đúng kích thước (mobile-first).
export const viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }) {
  return (
    <html lang="vi">
      <body>
        <div className="topbar">Tra cứu sách ngay tại tiệm</div>
        <header className="header">
          {/* Muốn dùng logo của tiệm (khi chủ tiệm đồng ý): bỏ logo vào public/logo.png
              rồi thay dòng dưới bằng <img src="/logo.png" alt="Tên tiệm" height="48" /> */}
          <Link href="/" className="logo"><small>Tra cứu</small>Sách<small>Trong tiệm</small></Link>
          <nav>
            <Link href="/">Tìm sách</Link>
            <Link href="/goi-y">Gợi ý</Link>
          </nav>
        </header>
        <main className="container">{children}</main>
        <footer className="footer">Không tìm thấy? Cứ hỏi nhân viên ở quầy nhé.</footer>
      </body>
    </html>
  );
}
