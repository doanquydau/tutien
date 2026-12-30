import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CANH_GIOI } from "@/data/canh-gioi";
import s from "./canh-gioi.module.css";

export const metadata: Metadata = { title: "Chín cảnh giới", description: "Chín cảnh giới tu tiên từ Luyện Khí đến Độ Kiếp: nguyên lý, cách vận dụng, công pháp và đan dược hỗ trợ." };

export default function TrangCanhGioi() {
  return (
    <div className={`khung ${s.trang}`}>
      <h1 className="thu-phap tua-1">Chín cảnh giới</h1>
      <p className="dan-nhap">Bốn chặng đầu luyện khí, ba chặng giữa luyện thần, hai chặng cuối trả lại và ra đi. Chưa vững chặng dưới thì không lên được chặng trên.</p>
      <p className={s.truocHet}>
        Chặng nào cũng cần linh khí. Chưa rõ nó là gì thì đọc <Link href="/linh-khi">Linh khí</Link> trước.
      </p>
      <ol className={s.ds}>
        {CANH_GIOI.map((c) => (
          <li key={c.slug}>
            <Link href={`/canh-gioi/${c.slug}`}>
              <div className={s.anh}>
                <Image src={`/hinh/canh-gioi/${c.slug}.svg`} alt="" width={400} height={440} loading={c.so < 3 ? "eager" : "lazy"} />
              </div>
              <div>
                <h2 className="thu-phap tua-2">{c.ten}</h2>
                <p>{c.tomTat}</p>
                <p className="phu">Thọ nguyên: {c.thoNguyen.charAt(0).toLowerCase() + c.thoNguyen.slice(1)}</p>
              </div>
              <span className={`chu-han ${s.han}`} lang="zh-Hant" aria-hidden="true">
                {c.han}
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
