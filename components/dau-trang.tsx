"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import s from "./dau-trang.module.css";

const MUC = [
  { href: "/nhap-mon", ten: "Nhập môn" },
  { href: "/linh-khi", ten: "Linh khí" },
  { href: "/canh-gioi", ten: "Cảnh giới" },
  { href: "/cong-phap", ten: "Công pháp" },
  { href: "/dai-dao", ten: "Đại đạo" },
  { href: "/dan-duoc", ten: "Đan dược" },
  { href: "/bach-nghe", ten: "Bách nghệ" },
] as const;

export function DauTrang() {
  const duong = usePathname();
  return (
    <header className={`${s.dau} nen-bia`}>
      <div className={s.trong}>
        <Link href="/" className={`${s.ten} thu-phap`}>
          Tu Tiên Đồ Thuyết
        </Link>
        <nav aria-label="Mục chính" className={s.nav}>
          {MUC.map((m) => (
            <Link key={m.href} href={m.href} aria-current={duong.startsWith(m.href) ? "page" : undefined}>
              {m.ten}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
