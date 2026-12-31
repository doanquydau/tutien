import type { Metadata } from "next";
import Link from "next/link";
import { BanKhac } from "@/components/ban-khac";
import { canhGioi } from "@/data/canh-gioi";
import { CONG_PHAP } from "@/data/cong-phap";
import type { CongPhap } from "@/data/kieu";
import s from "./cong-phap.module.css";

const THAT = CONG_PHAP.filter((p) => p.loai === "that");
const TRUYEN = CONG_PHAP.filter((p) => p.loai === "truyen");

export const metadata: Metadata = {
  title: "Công pháp",
  description: `${CONG_PHAP.length} bộ công pháp có hình vẽ đen trắng hướng dẫn từng thế, trong đó ${THAT.length} bộ tập được ngoài đời.`,
};

function Luoi({ ds, dau }: { ds: CongPhap[]; dau?: boolean }) {
  return (
    <ul className={s.luoi}>
      {ds.map((p, i) => (
        <li key={p.slug}>
          <Link href={`/cong-phap/${p.slug}`}>
            <BanKhac tranh={`cong-phap/${p.slug}-2`} alt="" uuTien={dau && i < 3} />
            <h3 className="thu-phap tua-3">{p.ten}</h3>
            <p>{p.tomTat}</p>
            <p className="phu">
              {p.tuThe}, {p.thoiLuong.charAt(0).toLowerCase() + p.thoiLuong.slice(1)}. Hợp {p.canhGioi.map((c) => canhGioi(c).ten).join(" và ")}.
            </p>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function TrangCongPhap() {
  return (
    <div className={`khung ${s.trang}`}>
      <h1 className="thu-phap tua-1">Công pháp</h1>
      <p className="dan-nhap">Mỗi bộ có tranh từng thế, nhịp thở và thời gian giữ. Mới bắt đầu thì chọn Tĩnh Tọa nếu thích ngồi, Bát Đoạn Cẩm nếu thích động, hoặc để <Link href="/nhap-mon">trang Nhập môn</Link> chọn giúp.</p>
      <Link className={s.moc} href="/cong-phap/than-thuc">
        <BanKhac tranh="than-thuc/ngoai-phong" alt="" />
        <div>
          <h2 className="thu-phap tua-2">Thần thức</h2>
          <p>Năm bài luyện từ gom lại đến rèn cứng, tám cách dùng, và tầm vươn ở từng cảnh giới.</p>
          <span className="nut">Mở phần thần thức</span>
        </div>
      </Link>
      <section>
        <h2 className="thu-phap tua-2">Tập được ngoài đời</h2>
        <Luoi ds={THAT} dau />
      </section>
      <section>
        <h2 className="thu-phap tua-2">Chỉ có trong truyện</h2>
        <Luoi ds={TRUYEN} />
      </section>
    </div>
  );
}
