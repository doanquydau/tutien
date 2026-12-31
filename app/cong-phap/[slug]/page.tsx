import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AnTrien } from "@/components/an-trien";
import { BanKhac } from "@/components/ban-khac";
import { soGiay, soLan } from "@/components/gio-tap";
import { LamThu } from "@/components/lam-thu";
import { TapTheo } from "@/components/tap-theo";
import { canhGioi } from "@/data/canh-gioi";
import { CONG_PHAP } from "@/data/cong-phap";
import type { BuocTap, Nhip } from "@/data/kieu";
import { DUONG_LUYEN } from "@/data/than-thuc";
import s from "../cong-phap.module.css";

export const dynamicParams = false;
export const generateStaticParams = () => CONG_PHAP.map(({ slug }) => ({ slug }));

const tim = (slug: string) => CONG_PHAP.find((c) => c.slug === slug);

export async function generateMetadata({ params }: PageProps<"/cong-phap/[slug]">): Promise<Metadata> {
  const c = tim((await params).slug);
  return c ? { title: c.ten, description: `${c.tomTat} Có hình vẽ hướng dẫn ${c.buoc.length} thế.` } : {};
}

/** Phần chỉ bài tập thật mới có: từng động, cách tự biết là đúng, bản nhẹ hơn. */
function TungDong({ b, nhip }: { b: BuocTap; nhip: Nhip }) {
  return (
    <>
      <ol className={s.dong}>
        {b.cach.map((c) => (
          <li key={c}>{c}</li>
        ))}
      </ol>
      <dl className={s.tho}>
        <dt>Hơi thở</dt>
        <dd>{b.hoiTho}</dd>
        {b.lap && (
          <>
            <dt>Số lần</dt>
            <dd>{b.lap.ben ? `${soLan(b)} lần, mỗi bên ${soLan(b) / 2}` : `${soLan(b)} lần`}</dd>
          </>
        )}
        <dt>Thời gian</dt>
        <dd>{giu(soGiay(b, nhip))}</dd>
        <dt>Đúng thì thấy</dt>
        <dd className={s.thuong}>{b.dung}</dd>
        {b.nhe && (
          <>
            <dt>Nhẹ hơn</dt>
            <dd className={s.thuong}>{b.nhe}</dd>
          </>
        )}
      </dl>
    </>
  );
}

const giu = (g: number) => (g >= 60 ? `${Math.floor(g / 60)} phút${g % 60 ? ` ${g % 60} giây` : ""}` : `${g} giây`);

export default async function TrangMotCongPhap({ params }: PageProps<"/cong-phap/[slug]">) {
  const c = tim((await params).slug);
  if (!c) notFound();
  const baiThan = DUONG_LUYEN.findIndex((d) => d.slug === c.slug) + 1;

  return (
    <article className={`khung ${s.trang}`}>
      <header className={s.dau}>
        <div>
          <AnTrien loai={c.loai} />
          <div className={s.tenHan}>
            <h1 className="thu-phap tua-1">{c.ten}</h1>
            <span className="chu-han" lang="zh-Hant">
              {c.han}
            </span>
          </div>
          <p className="dan-nhap">{c.tomTat}</p>
          <dl>
            <dt>Tư thế</dt>
            <dd>{c.tuThe}</dd>
            <dt>Thời lượng</dt>
            <dd>{c.thoiLuong}</dd>
            <dt>Cảnh giới</dt>
            <dd>
              {c.canhGioi.map((g) => (
                <Link key={g} href={`/canh-gioi/${g}`}>
                  {canhGioi(g).ten}
                </Link>
              ))}
            </dd>
            {c.slug === "tinh-toa" && (
              <>
                <dt>Nền của</dt>
                <dd>
                  <Link href="/linh-khi#tho-nap">Phép thổ nạp, hít linh khí vào người</Link>
                </dd>
              </>
            )}
            {baiThan > 0 && (
              <>
                <dt>Đường luyện</dt>
                <dd>
                  <Link href="/cong-phap/than-thuc#luyen">
                    Thần thức, bài {baiThan} trong {DUONG_LUYEN.length}
                  </Link>
                </dd>
              </>
            )}
          </dl>
          {c.loai === "that" ? (
            <TapTheo slug={c.slug} ten={c.ten} buoc={c.buoc} nhip={c.nhip} />
          ) : (
            <a className="nut" href="#lam-thu">
              Bản làm thử được
            </a>
          )}
        </div>
        <BanKhac tranh={`cong-phap/${c.slug}-${c.buoc.length > 2 ? 2 : 1}`} alt={`Tranh minh họa ${c.ten}`} uuTien />
      </header>

      <section className={s.phan}>
        <h2 className="thu-phap tua-2">Nguyên lý</h2>
        <div className="doan">
          {c.nguyenLy.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </section>

      {c.loai === "that" && (
        <section className={`${s.phan} ${s.hai}`}>
          <div>
            <h2 className="thu-phap tua-2">Chuẩn bị</h2>
            <ul className={s.gach}>
              {c.chuanBi.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="thu-phap tua-2">Tập được gì</h2>
            <p>{c.duocGi}</p>
            <p className={s.moi}>
              Lần đầu tập một bài nào đó? Đọc <Link href="/nhap-mon">Nhập môn</Link> trước, mất năm phút.
            </p>
          </div>
        </section>
      )}

      <section className={s.phan}>
        <h2 className="thu-phap tua-2">{c.buoc.length} thế theo thứ tự</h2>
        <ol className={s.buoc}>
          {c.buoc.map((b, i) => (
            <li key={b.ten} id={`the-${i + 1}`}>
              <BanKhac tranh={`cong-phap/${c.slug}-${i + 1}`} alt={`Hình thế ${i + 1}, ${b.ten}`} />
              <div>
                <h3 className="thu-phap tua-2">
                  <span className={s.so}>{i + 1}</span>
                  {b.ten}
                </h3>
                {b.han && (
                  <p className={`${s.cau} chu-han`} lang="zh-Hant">
                    {b.han}
                  </p>
                )}
                <p className={s.moTa}>{b.moTa}</p>
                {"cach" in b && c.loai === "that" ? (
                  <TungDong b={b} nhip={c.nhip} />
                ) : (
                  <dl className={s.tho}>
                    <dt>Hơi thở</dt>
                    <dd>{b.hoiTho}</dd>
                  </dl>
                )}
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className={`${s.phan} ${s.hai}`}>
        <div>
          <h2 className="thu-phap tua-2">Lỗi hay gặp</h2>
          <ul className={s.gach}>
            {c.loiHay.map((l) =>
              typeof l === "string" ? (
                <li key={l}>{l}</li>
              ) : (
                <li key={l.loi}>
                  <strong>{l.loi}.</strong> {l.sua}.
                </li>
              ),
            )}
          </ul>
        </div>
        <div className={s.can}>
          <h2 className="thu-phap tua-2">Cẩn trọng</h2>
          <p>{c.canTrong}</p>
        </div>
      </section>

      {c.loai === "that" ? (
        <>
          <section className={s.phan}>
            <h2 className="thu-phap tua-2">Lộ trình</h2>
            <dl className={s.lo}>
              {c.loTrinh.map((m) => (
                <div key={m.ten}>
                  <dt>{m.ten}</dt>
                  <dd>{m.moTa}</dd>
                </div>
              ))}
            </dl>
            <TapTheo slug={c.slug} ten={c.ten} buoc={c.buoc} nhip={c.nhip} />
          </section>

          <section className={s.phan}>
            <h2 className="thu-phap tua-2">Hỏi đáp</h2>
            <dl className={s.hoi}>
              {c.hoiDap.map((h) => (
                <div key={h.hoi}>
                  <dt>{h.hoi}</dt>
                  <dd>{h.dap}</dd>
                </div>
              ))}
            </dl>
          </section>
        </>
      ) : (
        <section className={s.phan} id="lam-thu">
          <h2 className="thu-phap tua-2">Làm thử ngoài đời</h2>
          <LamThu v={c.lamThu} />
        </section>
      )}

      <section className={s.phan}>
        <h2 className="thu-phap tua-2">Gốc tích</h2>
        <p className="doan">{c.nguonGoc}</p>
      </section>
    </article>
  );
}
