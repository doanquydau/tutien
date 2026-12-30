import Link from "next/link";
import { CANH_GIOI } from "@/data/canh-gioi";
import type { SlugCanhGioi } from "@/data/kieu";
import s from "./thang-canh-gioi.module.css";

/** Thang chín bậc: bậc cao nằm trên, để đi tới cũng là đi lên. */
export function ThangCanhGioi({ hienTai }: { hienTai: SlugCanhGioi }) {
  return (
    <nav aria-label="Chín cảnh giới" className={s.thang}>
      <ol reversed>
        {CANH_GIOI.toReversed().map((c) => (
          <li key={c.slug}>
            <Link href={`/canh-gioi/${c.slug}`} aria-current={c.slug === hienTai ? "page" : undefined}>
              {c.ten}
            </Link>
          </li>
        ))}
      </ol>
    </nav>
  );
}
