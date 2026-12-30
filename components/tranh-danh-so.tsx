import Image from "next/image";
import Link from "next/link";
import s from "./tranh-danh-so.module.css";

type Props = {
  tranh: string;
  /** Vị trí từng số trên tranh, tính theo phần trăm. */
  diem: number[][];
  muc: { ten: string; href?: string; dam: string; moTa: string }[];
};

/** Tranh rộng có đánh số, bảng tra nằm dưới. Rê vào mục nào thì số ấy sáng lên trên tranh. */
export function TranhDanhSo({ tranh, diem, muc }: Props) {
  return (
    <div className={s.khoi}>
      <div className={s.tranh} aria-hidden="true">
        <Image src={`/hinh/${tranh}.svg`} alt="" width={1000} height={640} />
        {diem.map(([x, y], i) => (
          <span key={i} data-so={i + 1} style={{ left: `${x}%`, top: `${y}%` }}>
            {i + 1}
          </span>
        ))}
      </div>
      <ol className={s.bac}>
        {muc.map((m, i) => (
          <li key={m.ten} data-so={i + 1}>
            {m.href ? <Link href={m.href}>{m.ten}</Link> : <em>{m.ten}</em>}
            <strong>{m.dam}</strong>
            <span className="phu">{m.moTa}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
