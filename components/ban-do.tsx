import Link from "next/link";
import type { CSSProperties } from "react";
import { CANH_GIOI } from "@/data/canh-gioi";
import toaDo from "@/data/toa-do-ban-do.json";
import s from "./ban-do.module.css";

const NGAN: Record<string, string> = {
  "luyen-khi": "gom khí",
  "truc-co": "đắp nền",
  "kim-dan": "kết đan",
  "nguyen-anh": "sinh hài nhi",
  "hoa-than": "luyện thần",
  "luyen-hu": "buông bỏ",
  "hop-the": "hợp trời đất",
  "dai-thua": "dìu người",
  "do-kiep": "chịu sét",
};
// Nhãn phải nằm ngoài thân người, nên càng gần chân núi càng đứng xa trục.
const XA = [372, 316, 262, 236, 198, 128, 176, 128, 176];

type Diem = number[][];
const ve = (d: Diem, w: number, h: number) => `M${d.map(([x, y]) => `${((x * w) / 100).toFixed(0)} ${((y * h) / 100).toFixed(0)}`).join("L")}`;

/** Đăng Tiên Đồ: chín cảnh giới đặt dọc trục thân người, từ chân núi lên trời. */
export function BanDo() {
  return (
    <div className={s.ban}>
      <picture>
        <source media="(min-width: 1080px)" srcSet="/hinh/ban-do-ngang.svg" width={2400} height={1050} />
        <img src="/hinh/ban-do-doc.svg" width={760} height={1050} fetchPriority="high" alt="Một người ngồi thiền, trong thân là núi non, tháp và dòng sông chảy từ đan điền lên đỉnh đầu. Phía trên là mây và sét." />
      </picture>
      <svg className={`${s.duong} ${s.ngang}`} viewBox="0 0 2400 1050" aria-hidden="true">
        <path d={ve(toaDo.ngang, 2400, 1050)} pathLength={1} />
      </svg>
      <svg className={`${s.duong} ${s.doc}`} viewBox="0 0 760 1050" aria-hidden="true">
        <path d={ve(toaDo.doc, 760, 1050)} pathLength={1} />
      </svg>
      <ol className={s.ds} aria-label="Chín cảnh giới, từ thấp lên cao">
        {CANH_GIOI.map((c, i) => (
          <li
            key={c.slug}
            className={i % 2 ? s.trai : s.phai}
            style={{ "--xn": `${toaDo.ngang[i][0]}%`, "--xd": `${toaDo.doc[i][0]}%`, "--y": `${toaDo.ngang[i][1]}%`, "--xa": XA[i] / 1050, "--i": i } as CSSProperties}
          >
            <Link href={`/canh-gioi/${c.slug}`}>
              <span className={s.cham} aria-hidden="true" />
              <span className={s.day} aria-hidden="true" />
              <span className={s.nhan}>
                <span className={`${s.ten} thu-phap`}>{c.ten}</span>
                <span className={s.ngan}>{NGAN[c.slug]}</span>
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
