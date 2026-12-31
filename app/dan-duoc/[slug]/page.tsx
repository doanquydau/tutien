import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AnTrien } from "@/components/an-trien";
import { BanKhac } from "@/components/ban-khac";
import { Lua, tenLua } from "@/components/lua";
import { canhGioi } from "@/data/canh-gioi";
import { DAN_DUOC, PHAM_PHUONG, danDuoc, phamPhuong } from "@/data/dan-duoc";
import type { DanDuoc, PhamPhuong } from "@/data/kieu";
import s from "../dan-duoc.module.css";

export const dynamicParams = false;
export const generateStaticParams = () => [...DAN_DUOC, ...PHAM_PHUONG].map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<"/dan-duoc/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const d = danDuoc(slug) ?? phamPhuong(slug);
  return d ? { title: d.ten, description: d.tomTat } : {};
}

export default async function TrangMotDan({ params }: PageProps<"/dan-duoc/[slug]">) {
  const { slug } = await params;
  const d = danDuoc(slug);
  if (d) return <DanTruyen d={d} />;
  const p = phamPhuong(slug);
  if (p) return <TrongBep p={p} />;
  notFound();
}

function DanTruyen({ d }: { d: DanDuoc }) {
  const c = canhGioi(d.canhGioi);
  return (
    <article className={`khung ${s.trang}`}>
      <header className={s.dau}>
        <BanKhac tranh={`dan/${d.slug}`} alt={`Hình viên ${d.ten}`} vuong uuTien />
        <div>
          <div className={s.tenHan}>
            <h1 className="thu-phap tua-1">{d.ten}</h1>
            <span className="chu-han" lang="zh-Hant">
              {d.han}
            </span>
          </div>
          <p className="dan-nhap">{d.tomTat}</p>
          <dl>
            <dt>Phẩm cấp</dt>
            <dd>Phẩm {d.pham} trong 9, số nhỏ là quý</dd>
            <dt>Dùng ở</dt>
            <dd>
              <Link href={`/canh-gioi/${c.slug}`}>{c.ten}</Link>
            </dd>
          </dl>
        </div>
      </header>

      <section className={`${s.phan} ${s.hai}`}>
        <div>
          <h2 className="thu-phap tua-2">Công dụng</h2>
          <ul className={s.gach}>
            {d.congDung.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="thu-phap tua-2">Cách dùng</h2>
          <p>{d.cachDung}</p>
        </div>
      </section>

      <section className={`${s.phan} ${s.phuong}`}>
        <h2 className="thu-phap tua-2">Đan phương</h2>
        <table className={s.vi}>
          <thead>
            <tr>
              <th scope="col">Vai</th>
              <th scope="col">Vị thuốc</th>
              <th scope="col">Lượng</th>
              <th scope="col">Việc của nó</th>
            </tr>
          </thead>
          <tbody>
            {d.viThuoc.map((v) => (
              <tr key={v.ten}>
                <td className={s.vai}>{v.vai}</td>
                <th scope="row">{v.ten}</th>
                <td className={s.luong}>{v.luong}</td>
                <td>{v.viec}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <h2 className="thu-phap tua-2">Hỏa hầu</h2>
        <ol className={s.lua}>
          {d.hoaHau.map((h) => (
            <li key={h.ten}>
              <Lua muc={h.lua} />
              <div>
                <h3>
                  {h.ten} <span>{h.lau}, {tenLua(h.lua).toLowerCase()}</span>
                </h3>
                <p>{h.moTa}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className={`${s.phan} ${s.hai}`}>
        <div>
          <h2 className="thu-phap tua-2">Đan thành thì sao</h2>
          <p>{d.thanhDan}</p>
        </div>
        <div>
          <h2 className="thu-phap tua-2">Phản phệ</h2>
          <p>{d.phanPhe}</p>
        </div>
      </section>
      <p className={`${s.phan} phu doan`}>
        Đan phương này là hư cấu. Muốn làm thử một viên thật, xem <Link href="/dan-duoc/me-den-hoan">Mè Đen Hoàn</Link>. Chưa quen các bước thì đọc <Link href="/bach-nghe/luyen-dan">nghề luyện đan</Link>.
      </p>
    </article>
  );
}

function TrongBep({ p }: { p: PhamPhuong }) {
  return (
    <article className={`khung ${s.trang}`}>
      <header className={s.dau}>
        <BanKhac tranh={`dan/${p.slug}`} alt={`Hình ${p.ten}`} vuong uuTien />
        <div>
          <AnTrien loai="bep" />
          <div className={s.tenHan}>
            <h1 className="thu-phap tua-1">{p.ten}</h1>
            <span className="chu-han" lang="zh-Hant">
              {p.han}
            </span>
          </div>
          <p className="dan-nhap">{p.tomTat}</p>
          <dl>
            <dt>Khẩu phần</dt>
            <dd>{p.khauPhan}</dd>
            <dt>Thời gian</dt>
            <dd>{p.thoiGian}</dd>
            <dt>Dùng khi</dt>
            <dd>{p.lucDung}</dd>
          </dl>
        </div>
      </header>
      <section className={`${s.phan} ${s.phuong}`}>
        <div className={s.hai}>
          <div>
            <h2 className="thu-phap tua-2">Nguyên liệu</h2>
            <ul className={s.nguyenLieu}>
              {p.nguyenLieu.map((n) => (
                <li key={n.ten}>
                  <span>{n.ten}</span>
                  <span>{n.luong}</span>
                </li>
              ))}
            </ul>
            <h3 className={s.nhoTua}>Đồ dùng</h3>
            <ul className={s.gach}>
              {p.dungCu.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="thu-phap tua-2" style={{ marginTop: 0 }}>
              Cách làm
            </h2>
            <ol className={s.cach}>
              {p.buoc.map((b) => (
                <li key={b.ten}>
                  <div>
                    <h3>
                      {b.ten} {b.lau && <span>{b.lau}</span>}
                    </h3>
                    <p>{b.moTa}</p>
                    <p className="phu">Được khi: {b.nhin.charAt(0).toLowerCase() + b.nhin.slice(1)}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
      <section className={`${s.phan} ${s.hai}`}>
        <div>
          <h2 className="thu-phap tua-2">Lỡ tay thì chữa</h2>
          <ul className={s.gach}>
            {p.cuu.map((l) => (
              <li key={l.loi}>
                <strong>{l.loi}.</strong> {l.sua}.
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="thu-phap tua-2">Thiếu thì thay</h2>
          <ul className={s.gach}>
            {p.doiVi.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
          <p className={s.cat}>
            <strong>Cất giữ.</strong> {p.cat}
          </p>
        </div>
      </section>
      <section className={`${s.phan} ${s.can} doan`}>
        <h2 className="thu-phap tua-2">Lưu ý</h2>
        <ul className={s.gach}>
          {p.luuY.map((l) => (
            <li key={l}>{l}</li>
          ))}
        </ul>
      </section>
    </article>
  );
}
