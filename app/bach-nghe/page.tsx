import type { Metadata } from "next";
import Link from "next/link";
import { BanKhac } from "@/components/ban-khac";
import { NGHE, vatPhamCuaNghe } from "@/data/bach-nghe";
import { DAN_DUOC } from "@/data/dan-duoc";
import s from "./bach-nghe.module.css";

export const metadata: Metadata = { title: "Bách nghệ", description: "Năm nghề của người tu tiên: luyện đan, luyện khí cụ, luyện khôi lỗi, chế phù và bày trận, có quy trình bằng tranh và vật phẩm luyện ra." };

export default function TrangBachNghe() {
  return (
    <div className={`khung ${s.trang}`}>
      <h1 className="thu-phap tua-1">Bách nghệ</h1>
      <p className="dan-nhap">Năm nghề nuôi sống người tu hành. Nghề nào cũng cần khí, thần thức và rất nhiều kiên nhẫn. Từ Trúc Cơ trở đi mới nên học sâu.</p>
      <ul className={s.ds}>
        {NGHE.map((n) => {
          const ra = n.slug === "luyen-dan" ? DAN_DUOC : vatPhamCuaNghe(n.slug);
          return (
            <li key={n.slug}>
              <Link href={`/bach-nghe/${n.slug}`} className={s.anh} tabIndex={-1} aria-hidden="true">
                <BanKhac tranh={`bach-nghe/${n.slug}-3`} alt="" />
              </Link>
              <div>
                <h2 className={s.tenHan}>
                  <Link href={`/bach-nghe/${n.slug}`} className="thu-phap tua-2">
                    {n.ten}
                  </Link>
                  <span className="chu-han" lang="zh-Hant">
                    {n.han}
                  </span>
                </h2>
                <p className={s.tom}>{n.tomTat}</p>
                <p className="phu">Luyện ra</p>
                <ul className={s.ra}>
                  {ra.map((v) => (
                    <li key={v.slug}>
                      <Link href={n.slug === "luyen-dan" ? `/dan-duoc/${v.slug}` : `/bach-nghe/${n.slug}#${v.slug}`}>{v.ten}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
