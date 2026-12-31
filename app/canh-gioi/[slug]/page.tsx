import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AnTrien } from "@/components/an-trien";
import { BanKhac } from "@/components/ban-khac";
import { LamThu } from "@/components/lam-thu";
import { ThangCanhGioi } from "@/components/thang-canh-gioi";
import { NGHE, VAT_PHAM } from "@/data/bach-nghe";
import { CANH_GIOI } from "@/data/canh-gioi";
import { congPhap } from "@/data/cong-phap";
import { danDuoc } from "@/data/dan-duoc";
import type { Muc } from "@/data/kieu";
import { tamCua, THUAT } from "@/data/than-thuc";
import s from "../canh-gioi.module.css";

export const dynamicParams = false;
export const generateStaticParams = () => CANH_GIOI.map(({ slug }) => ({ slug }));

const tim = (slug: string) => CANH_GIOI.find((c) => c.slug === slug);

export async function generateMetadata({ params }: PageProps<"/canh-gioi/[slug]">): Promise<Metadata> {
  const c = tim((await params).slug);
  return c ? { title: `Cảnh giới ${c.ten}`, description: `${c.tomTat} Nguyên lý, cách vận dụng, công pháp và đan dược hỗ trợ.` } : {};
}

function Y({ ds }: { ds: Muc[] }) {
  return (
    <dl className={s.y}>
      {ds.map((m) => (
        <div key={m.ten}>
          <dt>{m.ten}</dt>
          <dd>{m.moTa}</dd>
        </div>
      ))}
    </dl>
  );
}

export default async function TrangMotCanhGioi({ params }: PageProps<"/canh-gioi/[slug]">) {
  const c = tim((await params).slug);
  if (!c) notFound();
  const truoc = CANH_GIOI[c.so - 2];
  const sau = CANH_GIOI[c.so];
  const vatPham = VAT_PHAM.filter((v) => v.canhGioi === c.slug);
  const tam = tamCua(c.slug);
  const thuat = THUAT.filter((t) => t.canhGioi === c.slug);

  return (
    <div className={`khung ${s.chiTiet}`}>
      <aside className={s.ben}>
        <ThangCanhGioi hienTai={c.slug} />
      </aside>
      <article>
        <header className={s.dau}>
          <div>
            <div className={s.tenHan}>
              <h1 className="thu-phap tua-1">{c.ten}</h1>
              <span className="chu-han" lang="zh-Hant">
                {c.han}
              </span>
            </div>
            <p className="dan-nhap">{c.tomTat}</p>
            <dl>
              <dt>Bậc</dt>
              <dd>Thứ {c.so} trong 9</dd>
              <dt>Thọ nguyên</dt>
              <dd>{c.thoNguyen}</dd>
              <dt>Khí ở đâu</dt>
              <dd>{c.noiKhiO}</dd>
            </dl>
          </div>
          <BanKhac tranh={`canh-gioi/${c.slug}`} alt={c.altTranh} uuTien />
        </header>

        <section className={s.phan}>
          <h2 className="thu-phap tua-2">Nguyên lý</h2>
          <div className="doan">
            {c.nguyenLy.map((p) => (
              <p key={p}>{p}</p>
            ))}
            {c.so === 1 && (
              <p>
                Chưa rõ linh khí là gì, hít vào người bằng cách nào? Xem <Link href="/linh-khi">Linh khí</Link> và <Link href="/linh-khi#tho-nap">bốn bước thổ nạp</Link>.
              </p>
            )}
            {c.so === 5 && (
              <p>
                Có những đạo nào để chọn, ngộ ra bằng cách nào? Xem <Link href="/dai-dao">Đại đạo</Link> và <Link href="/dai-dao#cam-ngo">bốn bước cảm ngộ</Link>.
              </p>
            )}
          </div>
        </section>

        <section className={s.phan}>
          <h2 className="thu-phap tua-2">Trong truyện thì làm được gì</h2>
          <Y ds={c.trongTruyen} />
        </section>

        <section className={s.phan} id="ngoai-doi">
          <h2 className="thu-phap tua-2">Ngoài đời thì tập gì</h2>
          <div className={s.thu}>
            {c.ngoaiDoi.map((v) => (
              <LamThu key={v.ten} v={v} />
            ))}
          </div>
          <p className={s.qua}>
            <strong>{c.so < 9 ? "Khi nào thì sang bậc sau." : "Rồi sao nữa."}</strong> {c.quaBac}
          </p>
        </section>

        <section className={s.phan}>
          <h2 className="thu-phap tua-2">Thần thức ở bậc này</h2>
          <p className={s.tam}>
            <strong>Tầm vươn: {tam.tam.charAt(0).toLowerCase() + tam.tam.slice(1)}.</strong> {tam.moTa} <Link href="/cong-phap/than-thuc">Cách luyện và dùng thần thức</Link>
          </p>
          {thuat.length > 0 && (
            <ul className={s.nho}>
              {thuat.map((t) => (
                <li key={t.slug}>
                  <Link href={`/cong-phap/than-thuc#${t.slug}`}>
                    <Image className={s.o} src={`/hinh/than-thuc/${t.slug}.svg`} alt="" width={400} height={440} />
                    <div>
                      <h3>{t.ten}</h3>
                      <p>{t.tomTat}</p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className={s.phan}>
          <h2 className="thu-phap tua-2">Các tầng nhỏ</h2>
          <ol className={s.tang} data-so={c.tang.length}>
            {c.tang.map((t) => (
              <li key={t.ten}>
                <h3>{t.ten}</h3>
                <p>{t.moTa}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className={`${s.phan} ${s.hai}`}>
          <div>
            <h3>Dấu hiệu sắp đột phá</h3>
            <ul className={s.gach}>
              {c.dauHieu.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Hiểm họa</h3>
            <ul className={s.gach}>
              {c.hiemHoa.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className={s.phan}>
          <h2 className="thu-phap tua-2">Công pháp hỗ trợ</h2>
          <ul className={s.luyen}>
            {c.congPhap.map(congPhap).map((p) => (
              <li key={p.slug}>
                <Link href={`/cong-phap/${p.slug}`}>
                  <BanKhac tranh={`cong-phap/${p.slug}-2`} alt="" />
                  <div className={s.an}>
                    <AnTrien loai={p.loai} />
                  </div>
                  <h3>{p.ten}</h3>
                  <p>{p.tomTat}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className={s.phan}>
          <h2 className="thu-phap tua-2">Đan dược hỗ trợ</h2>
          <ul className={s.nho}>
            {c.danDuoc.map((d) => danDuoc(d)!).map((d) => (
              <li key={d.slug}>
                <Link href={`/dan-duoc/${d.slug}`}>
                  <Image className={s.o} src={`/hinh/dan/${d.slug}.svg`} alt="" width={240} height={240} />
                  <div>
                    <h3>{d.ten}</h3>
                    <p>{d.tomTat}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {vatPham.length > 0 && (
          <section className={s.phan}>
            <h2 className="thu-phap tua-2">Vật phẩm vừa sức luyện</h2>
            <ul className={s.nho}>
              {vatPham.map((v) => (
                <li key={v.slug}>
                  <Link href={`/bach-nghe/${v.nghe}#${v.slug}`}>
                    <Image className={s.o} src={`/hinh/vat-pham/${v.slug}.svg`} alt="" width={240} height={240} />
                    <div>
                      <h3>{v.ten}</h3>
                      <p>{v.tomTat}</p>
                      <p className={s.thu}>Nghề {NGHE.find((n) => n.slug === v.nghe)!.ten}</p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className={`${s.phan} ${s.goc}`}>
          <h2 className="thu-phap tua-2">Gốc tích cái tên</h2>
          <p>{c.gocTich}</p>
        </section>

        <nav className={s.truocSau} aria-label="Cảnh giới liền kề">
          {truoc && (
            <Link href={`/canh-gioi/${truoc.slug}`}>
              <span className="phu">Bậc dưới</span>
              <span className="thu-phap tua-3">{truoc.ten}</span>
            </Link>
          )}
          {sau && (
            <Link href={`/canh-gioi/${sau.slug}`}>
              <span className="phu">Bậc trên</span>
              <span className="thu-phap tua-3">{sau.ten}</span>
            </Link>
          )}
        </nav>
      </article>
    </div>
  );
}
