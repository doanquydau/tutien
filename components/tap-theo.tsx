"use client";

import Image from "next/image";
import { useEffect, useReducer, useRef, useState } from "react";
import type { BuocTap } from "@/data/kieu";
import { giuSang } from "./giu-sang";
import s from "./tap-theo.module.css";

type TrangThai = { buoc: number; daQua: number; chay: boolean; xong: boolean };
type Lenh = { loai: "nhip" } | { loai: "bat-tat" } | { loai: "toi"; buoc: number } | { loai: "lai" };

const DAU: TrangThai = { buoc: 0, daQua: 0, chay: false, xong: false };

function chuyen(ds: BuocTap[]) {
  return (t: TrangThai, l: Lenh): TrangThai => {
    switch (l.loai) {
      case "nhip":
        if (!t.chay) return t;
        if (t.daQua + 1 < ds[t.buoc].giay) return { ...t, daQua: t.daQua + 1 };
        if (t.buoc + 1 < ds.length) return { ...t, buoc: t.buoc + 1, daQua: 0 };
        return { ...t, daQua: ds[t.buoc].giay, chay: false, xong: true };
      case "bat-tat":
        return t.xong ? { ...DAU, chay: true } : { ...t, chay: !t.chay };
      case "toi":
        return l.buoc < 0 || l.buoc >= ds.length ? t : { ...t, buoc: l.buoc, daQua: 0, xong: false };
      case "lai":
        return DAU;
    }
  };
}

const phut = (g: number) => `${Math.floor(g / 60)}:${String(g % 60).padStart(2, "0")}`;

function goChuong(ac: AudioContext) {
  const luc = ac.currentTime;
  for (const [tan, to] of [[523, 0.16], [1046, 0.07], [1571, 0.035]]) {
    const o = ac.createOscillator();
    const g = ac.createGain();
    o.frequency.value = tan;
    g.gain.setValueAtTime(to, luc);
    g.gain.exponentialRampToValueAtTime(0.0001, luc + 3);
    o.connect(g).connect(ac.destination);
    o.start(luc);
    o.stop(luc + 3);
  }
}

type Props = { slug: string; ten: string; buoc: BuocTap[]; nhip: { hit: number; tho: number } };

/** Phòng tập: tranh lớn, vòng dẫn hơi thở, tự sang thế kế tiếp và gõ chuông. */
export function TapTheo({ slug, ten, buoc, nhip }: Props) {
  const hop = useRef<HTMLDialogElement>(null);
  const am = useRef<AudioContext | null>(null);
  const [chuong, datChuong] = useState(true);
  const [t, gui] = useReducer(chuyen(buoc), DAU);
  const b = buoc[t.buoc];

  useEffect(() => {
    if (!t.chay) return;
    const id = setInterval(() => gui({ loai: "nhip" }), 1000);
    const nha = giuSang();
    return () => {
      clearInterval(id);
      nha();
    };
  }, [t.chay]);

  useEffect(() => {
    if (chuong && am.current && (t.chay || t.xong)) goChuong(am.current);
    // Chỉ gõ khi sang thế mới hoặc khi xong bài.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [t.buoc, t.xong]);

  const vong = nhip.hit + nhip.tho;
  const trong = t.daQua % vong;
  const hit = trong < nhip.hit;
  const dem = hit ? nhip.hit - trong : vong - trong;
  const tha = t.chay && b.thaTho;

  return (
    <>
      <button type="button" className="nut" onClick={() => hop.current?.showModal()}>
        Tập theo hình
      </button>
      <dialog
        ref={hop}
        className={`${s.hop} nen-bia`}
        aria-label={`Tập ${ten}`}
        onClose={() => gui({ loai: "lai" })}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") gui({ loai: "toi", buoc: t.buoc + 1 });
          if (e.key === "ArrowLeft") gui({ loai: "toi", buoc: t.buoc - 1 });
        }}
      >
        <div className={s.dau}>
          <p>{ten}</p>
          <div>
            <button type="button" className={s.chu} aria-pressed={chuong} onClick={() => datChuong(!chuong)}>
              Chuông: {chuong ? "bật" : "tắt"}
            </button>
            <button type="button" className={s.chu} onClick={() => hop.current?.close()}>
              Đóng
            </button>
          </div>
        </div>
        <div className={s.than}>
          <div className={`${s.tranh} ban-khac`}>
            <Image src={`/hinh/cong-phap/${slug}-${t.buoc + 1}.svg`} alt={`Hình thế ${b.ten}`} width={400} height={440} loading="eager" />
          </div>
          <div className={s.loi}>
            <div aria-live="polite">
              <p className="phu">
                Thế {t.buoc + 1} trên {buoc.length}
              </p>
              <h2 className="thu-phap tua-2">{t.xong ? "Xong bài" : b.ten}</h2>
              <p className={s.moTa}>{t.xong ? "Đứng hoặc ngồi yên thêm vài hơi thở trước khi làm việc khác." : b.moTa}</p>
            </div>
            <div className={s.tho}>
              <div className={s.vong} data-hit={t.chay && !tha && hit} style={{ "--giay": `${hit ? nhip.hit : nhip.tho}s` } as React.CSSProperties} aria-hidden="true">
                <span />
              </div>
              <div>
                <p className={s.nhac}>{tha ? b.hoiTho : t.chay ? `${hit ? "Hít vào" : "Thở ra"} ${dem}` : t.xong ? "Đã xong" : "Sẵn sàng"}</p>
                {!tha && <p className="phu">{b.hoiTho}</p>}
              </div>
            </div>
          </div>
        </div>
        <div className={s.chan}>
          <div className={s.tien} role="progressbar" aria-label="Thời gian của thế này" aria-valuemin={0} aria-valuemax={b.giay} aria-valuenow={t.daQua}>
            <span style={{ transform: `scaleX(${t.daQua / b.giay})` }} />
          </div>
          <div className={s.nut}>
            <button type="button" className="nut nut-vien" disabled={t.buoc === 0} onClick={() => gui({ loai: "toi", buoc: t.buoc - 1 })}>
              Thế trước
            </button>
            <button
              type="button"
              className="nut"
              onClick={() => {
                am.current ??= new AudioContext();
                void am.current.resume();
                gui({ loai: "bat-tat" });
              }}
            >
              {t.xong ? "Tập lại" : t.chay ? "Tạm dừng" : t.daQua || t.buoc ? "Tập tiếp" : "Bắt đầu"}
              {!t.xong && <span className={s.gio}>{phut(b.giay - t.daQua)}</span>}
            </button>
            <button type="button" className="nut nut-vien" disabled={t.buoc === buoc.length - 1} onClick={() => gui({ loai: "toi", buoc: t.buoc + 1 })}>
              Thế sau
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
