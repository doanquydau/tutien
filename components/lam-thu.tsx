import type { LamThu as Kieu } from "@/data/kieu";
import s from "./lam-thu.module.css";

/** Tờ hướng dẫn một việc làm thử được: cần gì, làm từng bước, xong thì thấy gì. */
export function LamThu({ v, cap = "h3" }: { v: Kieu; cap?: "h3" | "h4" }) {
  const Ten = cap;
  return (
    <div className={s.to}>
      <div className={s.dau}>
        <Ten>{v.ten}</Ten>
        <p className={s.gio}>{v.thoiGian}</p>
      </div>
      {v.moTa && <p>{v.moTa}</p>}
      {v.canCo && (
        <p className={s.can}>
          <strong>Cần có:</strong> {v.canCo.map((c, i) => (i ? c.charAt(0).toLowerCase() + c.slice(1) : c)).join("; ")}.
        </p>
      )}
      <ol className={s.buoc}>
        {v.buoc.map((b) => (
          <li key={b}>{b}</li>
        ))}
      </ol>
      <p className={s.xong}>
        <strong>Xong thì thấy:</strong> {v.xong}
      </p>
    </div>
  );
}
