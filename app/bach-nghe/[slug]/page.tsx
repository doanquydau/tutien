import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BanKhac } from "@/components/ban-khac";
import { LamThu } from "@/components/lam-thu";
import { NGHE, nghe, vatPhamCuaNghe } from "@/data/bach-nghe";
import { canhGioi } from "@/data/canh-gioi";
import { DAN_DUOC } from "@/data/dan-duoc";
import s from "../bach-nghe.module.css";

export const dynamicParams = false;
export const generateStaticParams = () => NGHE.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<"/bach-nghe/[slug]">): Promise<Metadata> {
  const n = nghe((await params).slug);
  return n ? { title: `Nghề ${n.ten.toLowerCase()}`, description: n.tomTat } : {};
}

export default async function TrangMotNghe({ params }: PageProps<"/bach-nghe/[slug]">) {
  const n = nghe((await params).slug);
  if (!n) notFound();
  const vatPham = vatPhamCuaNghe(n.slug);

  return (
    <article className={`khung ${s.trang}`}>
      <header className={s.dau}>
        <div className={s.tenHan}>
          <h1 className="thu-phap tua-1">{n.ten}</h1>
          <span className="chu-han" lang="zh-Hant">
            {n.han}
          </span>
        </div>
        <p className="dan-nhap">{n.tomTat}</p>
        <a className={`nut ${s.xuong}`} href="#ngoai-doi">
          Làm thử tại nhà
        </a>
      </header>

      <section className={s.phan}>
        <h2 className="thu-phap tua-2">Bốn bước</h2>
        <ol className={s.quy}>
          {n.quyTrinh.map((q, i) => (
            <li key={q.ten}>
              <BanKhac tranh={`bach-nghe/${n.slug}-${i + 1}`} alt={`Hình bước ${i + 1}, ${q.ten}`} uuTien={i === 0} />
              <h3>
                <span>{i + 1}</span>
                {q.ten}
              </h3>
              <p>{q.moTa}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className={s.phan}>
        <h2 className="thu-phap tua-2">Nguyên lý</h2>
        <div className="doan">
          {n.nguyenLy.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </section>

      <section className={`${s.phan} ${s.hai}`}>
        <div>
          <h2 className="thu-phap tua-2">Đồ nghề</h2>
          <dl className={s.y}>
            {n.dungCu.map((d) => (
              <div key={d.ten}>
                <dt>{d.ten}</dt>
                <dd>{d.moTa}</dd>
              </div>
            ))}
          </dl>
          {n.dungCu.some((d) => d.ten.startsWith("Linh thạch")) && (
            <p className={s.hoi}>
              Linh thạch là gì, có mấy phẩm? <Link href="/linh-khi/linh-thach">Xem trang Linh thạch</Link>
            </p>
          )}
        </div>
        <div>
          <h2 className="thu-phap tua-2">Lỗi hay gặp</h2>
          <ul className={s.gach}>
            {n.loiHay.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </div>
      </section>

      {n.slug === "luyen-dan" ? (
        <section className={s.phan}>
          <h2 className="thu-phap tua-2">Đan phương để luyện</h2>
          <ul className={s.dan}>
            {DAN_DUOC.map((d) => (
              <li key={d.slug}>
                <Link href={`/dan-duoc/${d.slug}`}>
                  <Image src={`/hinh/dan/${d.slug}.svg`} alt="" width={240} height={240} />
                  {d.ten}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : (
        <section className={s.phan}>
          <h2 className="thu-phap tua-2">Vật phẩm luyện ra</h2>
          <ul className={s.vat}>
            {vatPham.map((v) => (
              <li key={v.slug} id={v.slug}>
                <BanKhac tranh={`vat-pham/${v.slug}`} alt={`Hình ${v.ten}`} vuong />
                <div>
                  <div className={s.tenHan}>
                    <h3 className="thu-phap tua-2">{v.ten}</h3>
                    <span className="chu-han" lang="zh-Hant">
                      {v.han}
                    </span>
                  </div>
                  <p>{v.tomTat}</p>
                  <p className="phu">
                    Luyện được từ <Link href={`/canh-gioi/${v.canhGioi}`}>{canhGioi(v.canhGioi).ten}</Link>
                  </p>
                  <div className={s.cot}>
                    <div>
                      <h4>Nguyên liệu</h4>
                      <ul className={s.lieu}>
                        {v.nguyenLieu.map((l) => (
                          <li key={l.ten}>
                            <span>
                              <strong>{l.ten}</strong>, {l.luong}
                            </span>
                            <span className="phu">{l.viec}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4>Cách luyện</h4>
                      <ol className={s.cach}>
                        {v.cachLuyen.map((l) => (
                          <li key={l}>{l}</li>
                        ))}
                      </ol>
                    </div>
                  </div>
                  <div className={s.dung}>
                    <p>
                      <strong>Cách dùng:</strong> {v.cachDung}
                    </p>
                    <p>
                      <strong>Giới hạn:</strong> {v.gioiHan}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className={s.phan} id="ngoai-doi">
        <h2 className="thu-phap tua-2">Ngoài đời</h2>
        <p className="doan">{n.ngoaiDoi}</p>
        <div className={s.thu}>
          <LamThu v={n.lamThu} />
          {n.slug === "luyen-dan" && (
            <Link className="nut" href="/dan-duoc/me-den-hoan">
              Mở phương Mè Đen Hoàn
            </Link>
          )}
        </div>
      </section>
    </article>
  );
}
