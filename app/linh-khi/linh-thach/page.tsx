import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BanKhac } from "@/components/ban-khac";
import { DUNG_DA, GIONG_GI, NGUOI_XUA, PHAM, SUC_CHUA, THANH_DA } from "@/data/linh-khi";
import s from "../linh-khi.module.css";

export const metadata: Metadata = {
  title: "Linh thạch",
  description: "Linh thạch hình thành ra sao, bốn phẩm đổi nhau thế nào, dùng vào việc gì, và ngoài đời thật nó giống than đá, cục pin, vàng hay thạch anh.",
};

/** Thước logarit từ 0,1 tới 100 triệu, trả về phần trăm. */
const viTri = (so: number) => ((Math.log10(so) + 1) / 9) * 100;
const VACH: [number, string][] = [
  [1, "1"],
  [100, "100"],
  [10_000, "10 nghìn"],
  [1_000_000, "1 triệu"],
  [100_000_000, "100 triệu"],
];

/** Mỗi chấm là một viên hạ phẩm, cỡ chấm giữ nguyên ở mọi ô để so được bằng mắt. */
function OCham({ so }: { so: number }) {
  const canh = Math.sqrt(so);
  return (
    <svg className={s.cham} viewBox="0 0 100 100" role="img" aria-label={`${so.toLocaleString("vi-VN")} viên hạ phẩm`}>
      <defs>
        <pattern id={`cham-${so}`} width="1" height="1" patternUnits="userSpaceOnUse">
          <circle cx="0.5" cy="0.5" r="0.36" />
        </pattern>
      </defs>
      <rect x={Math.floor(50 - canh / 2)} y={Math.floor(50 - canh / 2)} width={canh} height={canh} fill={`url(#cham-${so})`} />
    </svg>
  );
}

export default function TrangLinhThach() {
  return (
    <>
      <div className={`khung ${s.trang}`}>
        <header className={s.dau}>
          <div>
            <div className={s.tenHan}>
              <h1 className="thu-phap tua-1">Linh thạch</h1>
              <span className="chu-han" lang="zh-Hant">
                靈石
              </span>
            </div>
            <p className="dan-nhap">
              <Link href="/linh-khi">Linh khí</Link> đông lại thành đá. Cầm đi được, để dành được, đổi chác được, nên nó vừa là củi vừa là tiền của người tu.
            </p>
            <div className={s.nut}>
              <a className="nut" href="#giong-gi">
                Ngoài đời giống cái gì
              </a>
              <a className="nut nut-vien" href="#pham">
                Bốn phẩm
              </a>
            </div>
          </div>
          <BanKhac tranh="linh-khi/thanh-da-3" alt="Năm tinh thể sáu cạnh mọc ra từ vách đá, tỏa sáng trong lòng khe." uuTien />
        </header>

        <section className={s.phan}>
          <h2 className="thu-phap tua-2">Đá hình thành ra sao</h2>
          <ol className={s.ba}>
            {THANH_DA.map((b, i) => (
              <li key={b.ten}>
                <BanKhac tranh={`linh-khi/thanh-da-${i + 1}`} alt={b.alt} />
                <h3>
                  <span className={s.so}>{i + 1}</span> {b.ten}
                </h3>
                <p>{b.moTa}</p>
              </li>
            ))}
          </ol>
          <p className={`doan ${s.that}`}>
            <strong>Ngoài đời,</strong> thạch anh mọc đúng kiểu này. Nước nóng mang chất đá len theo khe, nguội dần rồi kết thành tinh thể sáu cạnh.
          </p>
        </section>

        <section className={s.phan} id="pham">
          <h2 className="thu-phap tua-2">Bốn phẩm</h2>
          <p className="dan-nhap">Đá càng trong thì chứa càng nhiều. Mỗi bậc gấp bậc dưới một trăm lần. Trong ô vuông, mỗi chấm là một viên hạ phẩm.</p>
          <ul className={s.pham}>
            {PHAM.map((p) => (
              <li key={p.slug}>
                <Image src={`/hinh/linh-khi/${p.slug}.svg`} alt="" width={240} height={240} />
                <h3>
                  {p.ten}{" "}
                  <span className="chu-han" lang="zh-Hant">
                    {p.han}
                  </span>
                </h3>
                <p>{p.moTa}</p>
                {p.soHa ? <OCham so={p.soHa} /> : <div className={`${s.cham} ${s.trong}`} />}
                <p className={s.gia}>{p.doi}</p>
                <p>{p.du}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className={s.phan}>
          <h2 className="thu-phap tua-2">Dùng vào việc gì</h2>
          <dl className={`${s.doi} ${s.nam}`}>
            {DUNG_DA.map((m) => (
              <div key={m.ten}>
                <dt>{m.ten}</dt>
                <dd>
                  {m.moTa} {m.href && <Link href={m.href}>{m.xem}</Link>}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section className={s.phan} id="giong-gi">
          <h2 className="thu-phap tua-2">Ngoài đời, nó giống cái gì</h2>
          <p className="dan-nhap">Không có viên đá nào như linh thạch. Nhưng ghép bốn thứ có thật này lại thì gần ra nó.</p>
          <ul className={s.giong}>
            {GIONG_GI.map((g) => (
              <li key={g.slug}>
                <Image src={`/hinh/linh-khi/${g.slug}.svg`} alt="" width={240} height={240} />
                <h3 className="thu-phap tua-3">{g.ten}</h3>
                <dl>
                  <dt>Giống</dt>
                  <dd>{g.giong}</dd>
                  <dt>Khác</dt>
                  <dd>{g.khac}</dd>
                </dl>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className={`nen-bia ${s.toi}`} id="suc-chua">
        <div className={`khung ${s.tinh}`}>
          <div>
            <h2 className="thu-phap tua-2">Thử tính sức chứa</h2>
            <div className="doan">
              <p>Một người ăn chừng 2.000 calo mỗi ngày, đổi ra điện là hơn 2 số. Một viên hạ phẩm chạy Mộc Nhân ba ngày. Cho Mộc Nhân tốn sức bằng một người thì viên đá phải chứa khoảng 7 số điện, bằng cả một cân than.</p>
              <p>Giả sử viên đá nặng nửa lạng. Vậy cùng cân nặng, linh thạch hạ phẩm chứa gấp hai mươi lần than. Thượng phẩm thì gấp hai trăm nghìn lần, mà vẫn còn thua urani.</p>
            </div>
          </div>
          <table className={s.thuoc}>
            <caption>Số điện chứa trong một cân. Mỗi vạch gấp vạch trước một trăm lần.</caption>
            <thead>
              <tr>
                <th scope="col">Thứ</th>
                <td aria-hidden="true">
                  <div className={s.vach}>
                    {VACH.map(([v, chu]) => (
                      <span key={v} style={{ left: `${viTri(v)}%` }}>
                        {chu}
                      </span>
                    ))}
                  </div>
                </td>
                <th scope="col">Số điện</th>
              </tr>
            </thead>
            <tbody>
              {SUC_CHUA.map((m) => (
                <tr key={m.ten} data-truyen={m.truyen}>
                  <th scope="row">{m.ten}</th>
                  <td aria-hidden="true">
                    <div className={s.duong}>
                      {VACH.map(([v]) => (
                        <i key={v} style={{ left: `${viTri(v)}%` }} />
                      ))}
                      <b style={{ left: `${viTri(m.so)}%` }} />
                    </div>
                  </td>
                  <td>{m.doc}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <ul className={s.chuGiai} aria-hidden="true">
            <li>
              <b /> Có thật
            </li>
            <li data-truyen>
              <b /> Trong truyện, suy ra từ phép tính bên trên
            </li>
          </ul>
        </div>
      </section>

      <div className="khung">
        <section className={s.phan}>
          <h2 className="thu-phap tua-2">Người thật với đá quý</h2>
          <dl className={s.doi}>
            {NGUOI_XUA.map((m) => (
              <div key={m.ten}>
                <dt>{m.ten}</dt>
                <dd>{m.moTa}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </>
  );
}
