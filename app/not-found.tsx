import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Không có trang này" };

export default function KhongThay() {
  return (
    <div className="khung" style={{ paddingBlock: "5rem 2rem" }}>
      <h1 className="thu-phap tua-1">Lạc đường rồi</h1>
      <p className="dan-nhap" style={{ margin: "1rem 0 2rem" }}>
        Trang này không có trong sách. Quay về mục lục cảnh giới để tìm lại đường.
      </p>
      <Link className="nut" href="/canh-gioi">
        Xem chín cảnh giới
      </Link>
    </div>
  );
}
