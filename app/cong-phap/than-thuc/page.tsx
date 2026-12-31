import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AnTrien } from "@/components/an-trien";
import { BanKhac } from "@/components/ban-khac";
import { LamThu } from "@/components/lam-thu";
import { TranhDanhSo } from "@/components/tranh-danh-so";
import { canhGioi } from "@/data/canh-gioi";
import { congPhap } from "@/data/cong-phap";
import { BA_CHU, BI_THUONG, DUONG_LUYEN, NGOAI_DOI, TAM, THUAT } from "@/data/than-thuc";
import toaDo from "@/data/toa-do-tam.json";
import s from "./than-thuc.module.css";

export const metadata: Metadata = {
  title: "Thần thức: luyện và dùng",
  description: "Năm bài luyện thần thức có hình vẽ từng thế, tám cách dùng thần thức và tầm vươn của nó qua chín cảnh giới.",
};

export default function TrangThanThuc() {
  return (
    <>
      <div className={`khung ${s.trang}`}>
        <header className={s.dau}>
          <div>
            <div className={s.tenHan}>
              <h1 className="thu-phap tua-1">Thần thức</h1>
              <span className="chu-han" lang="zh-Hant">
                神識
              </span>
            </div>
            <p className="dan-nhap">Khí là sức, thần thức là tai mắt và bàn tay thứ ba. Người có khí mà không có thần thức thì như người khỏe bị bịt mắt.</p>
            <div className={s.nut}>
              <a className="nut" href="#luyen">
                Cách luyện
              </a>
              <a className="nut nut-vien" href="#dung">
                Cách dùng
              </a>
            </div>
          </div>
          <BanKhac tranh="than-thuc/thuc-hai" alt="Đạo sĩ ngồi thiền, phía trên là thức hải: một vùng biển có núi, trăng và con thuyền chở chính mình." uuTien />
        </header>

        <section className={s.phan}>
          <h2 className="thu-phap tua-2">Ba chữ hay lẫn</h2>
          <dl className={s.ba}>
            {BA_CHU.map((c) => (
              <div key={c.ten}>
                <dt>
                  {c.ten}{" "}
                  <span className="chu-han" lang="zh-Hant">
                    {c.han}
                  </span>
                </dt>
                <dd>{c.moTa}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>

      <section className={`nen-bia ${s.tam}`}>
        <div className="khung">
          <h2 className="thu-phap tua-2">Vươn được bao xa</h2>
          <p className="dan-nhap">Mỗi cảnh giới là một vòm rộng hơn. Con số mỗi truyện một khác, thứ tự thì không đổi.</p>
          <TranhDanhSo tranh="tam-than-thuc" diem={[...toaDo, [50, 93.5]]} muc={TAM.map((t) => ({ ten: canhGioi(t.canhGioi).ten, href: `/canh-gioi/${t.canhGioi}`, dam: t.tam, moTa: t.moTa }))} />
        </div>
      </section>

      <div className="khung">
        <section className={s.phan} id="luyen">
          <h2 className="thu-phap tua-2">Luyện thần thức</h2>
          <p className="dan-nhap">Năm bài đi theo thứ tự. Ba bài đầu tập được ngoài đời, hai bài sau chỉ có trong truyện.</p>
          <ol className={s.luyen}>
            {DUONG_LUYEN.map(({ slug, viec }, i) => {
              const p = congPhap(slug);
              return (
                <li key={slug}>
                  <Link href={`/cong-phap/${slug}`}>
                    <BanKhac tranh={`cong-phap/${slug}-2`} alt="" />
                    <h3>
                      <span className="thu-phap tua-3">
                        <span className={s.so}>{i + 1}</span> {viec}
                      </span>
                      <span className={s.tenBai}>{p.ten}</span>
                    </h3>
                    <p>{p.tomTat}</p>
                    <div className={s.an}>
                      <AnTrien loai={p.loai} />
                    </div>
                  </Link>
                </li>
              );
            })}
          </ol>
        </section>

        <section className={s.phan} id="dung">
          <h2 className="thu-phap tua-2">Dùng thần thức</h2>
          <p className="dan-nhap">Tám thuật thường gặp trong truyện, xếp theo cảnh giới bắt đầu dùng được. Thuật nào cũng có cái giá của nó, và một phần nhỏ tập được ngoài đời.</p>
          <ul className={s.dung}>
            {THUAT.map((t) => (
              <li key={t.slug} id={t.slug}>
                <BanKhac tranh={`than-thuc/${t.slug}`} alt={t.altTranh} />
                <div>
                  <div className={s.tenHan}>
                    <h3 className="thu-phap tua-3">{t.ten}</h3>
                    <span className="chu-han" lang="zh-Hant">
                      {t.han}
                    </span>
                  </div>
                  <p className={s.tom}>{t.tomTat}</p>
                  <p className="phu">
                    Dùng được từ <Link href={`/canh-gioi/${t.canhGioi}`}>{canhGioi(t.canhGioi).ten}</Link>
                  </p>
                  <ol className={s.cach}>
                    {t.cach.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ol>
                  <p>
                    <strong>Cái giá:</strong> {t.gia}
                  </p>
                  <p className={s.tap}>
                    <strong>Tập ngoài đời:</strong> {t.tap}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className={s.phan}>
          <h2 className="thu-phap tua-2">Khi thần thức bị thương</h2>
          <div className={s.hai}>
            <div>
              <h3>Dấu hiệu</h3>
              <ul className={s.gach}>
                {BI_THUONG.dauHieu.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3>Dưỡng lại</h3>
              <ul className={s.gach}>
                {BI_THUONG.duong.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </div>
            <Link className={s.dan} href="/dan-duoc/duong-than-dan">
              <Image src="/hinh/dan/duong-than-dan.svg" alt="" width={240} height={240} />
              <span>
                <strong>Dưỡng Thần Đan</strong> vá được vết rách trong thức hải. Xem đan phương.
              </span>
            </Link>
          </div>
        </section>

        <section className={s.phan} id="ngoai-doi">
          <h2 className="thu-phap tua-2">Ngoài đời</h2>
          <p className="dan-nhap">Bỏ phần phép thuật đi thì thần thức là sự chú ý. Nó cũng gom lại được, mở ra được, và cũng biết mệt.</p>
          <div className={s.thu}>
            {NGOAI_DOI.map((v) => (
              <LamThu key={v.ten} v={v} />
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
