import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BanKhac } from "@/components/ban-khac";
import { LamThu } from "@/components/lam-thu";
import { TranhDanhSo } from "@/components/tranh-danh-so";
import { canhGioi } from "@/data/canh-gioi";
import { BA_MUOI_NGAY, BA_NGAN, BUOC_NGO, CHON_DAO, DO_SAU, GOC_TICH_DAO, HAI_NGO, NGOAI_DOI_NGO, NHANH_CHAM, NHOM_DAO, SO_DAO } from "@/data/dai-dao";
import type { Muc } from "@/data/kieu";
import toaDo from "@/data/toa-do-ba-ngan-dao.json";
import s from "./dai-dao.module.css";

export const metadata: Metadata = {
  title: "Cảm ngộ đại đạo",
  description: `Ba ngàn đại đạo có đúng ba ngàn không, ${SO_DAO} đạo hay gặp trong truyện tu tiên, bốn bước cảm ngộ có tranh và năm độ sâu từ hình tới đạo.`,
};

const Han = ({ children }: { children: string }) => (
  <span className="chu-han" lang="zh-Hant">
    {children}
  </span>
);

const Doi = ({ ds }: { ds: (Muc & { han?: string })[] }) => (
  <dl className={s.doi}>
    {ds.map((m) => (
      <div key={m.ten}>
        <dt>
          {m.ten} {m.han && <Han>{m.han}</Han>}
        </dt>
        <dd>{m.moTa}</dd>
      </div>
    ))}
  </dl>
);

export default function TrangDaiDao() {
  return (
    <>
      <div className={`khung ${s.trang}`}>
        <header className={s.dau}>
          <div>
            <div className={s.tenHan}>
              <h1 className="thu-phap tua-1">Đại đạo</h1>
              <Han>大道</Han>
            </div>
            <p className="dan-nhap">Đạo là cái lẽ khiến lửa nóng, nước chảy xuôi, hoa nở rồi tàn. Công pháp dạy mình cách làm. Cảm ngộ là tự mình thấy ra vì sao.</p>
            <div className={s.nut}>
              <a className="nut" href="#cam-ngo">
                Cách cảm ngộ
              </a>
              <a className="nut nut-vien" href="#ba-muoi-dao">
                Ba mươi đạo
              </a>
            </div>
          </div>
          <BanKhac tranh="dai-dao/dai-dao" alt="Đạo sĩ đứng dưới chân núi ngước nhìn, năm con đường khác nhau cùng dẫn lên một đỉnh có vòng thái cực." uuTien />
        </header>

        <section className={s.phan}>
          <h2 className="thu-phap tua-2">Có đúng ba ngàn đạo không</h2>
          <p className="dan-nhap">Không ai đếm. Truyện nào cũng nói đại đạo ba ngàn, nhưng chưa truyện nào kể ra cho đủ.</p>
          <Doi ds={BA_NGAN} />
        </section>
      </div>

      <section className={`nen-bia ${s.toi}`}>
        <div className="khung">
          <h2 className="thu-phap tua-2">Ba ngàn chấm sáng</h2>
          <p className="dan-nhap">Bầu trời trong tranh có đúng ba ngàn chấm. Ba mươi chấm lớn, nối thành sáu chòm, là những đạo trang này kể được. Mới một phần trăm.</p>
          <TranhDanhSo tranh="ba-ngan-dao" diem={toaDo} muc={NHOM_DAO.map((n) => ({ ten: n.ten, href: `#${n.slug}`, dam: n.tom, moTa: n.dao.map((d) => d.ten).join(", ") }))} />
        </div>
      </section>

      <div className="khung">
        <section className={s.phan} id="cam-ngo">
          <h2 className="thu-phap tua-2">Bốn bước cảm ngộ</h2>
          <p className="dan-nhap">Kể bằng một chuyện ai cũng từng nghe: nước chảy đá mòn. Đạo nào cũng đi qua bốn bước này.</p>
          <ol className={s.bon}>
            {BUOC_NGO.map((b, i) => (
              <li key={b.ten}>
                <BanKhac tranh={`dai-dao/buoc-${i + 1}`} alt={b.alt} />
                <h3 className="thu-phap tua-3">
                  <span className={s.so}>{i + 1}</span> {b.ten} <Han>{b.han}</Han>
                </h3>
                <p>{b.moTa}</p>
              </li>
            ))}
          </ol>
          <h3 className={s.tieuDe}>Ngộ nhanh, ngộ chậm</h3>
          <Doi ds={NHANH_CHAM} />
        </section>

        <section className={s.phan} id="do-sau">
          <h2 className="thu-phap tua-2">Ngộ tới đâu</h2>
          <p className="dan-nhap">Hai người cùng theo Hỏa đạo có thể cách nhau một trời một vực. Đây là một ngọn lửa ở năm độ sâu.</p>
          <ol className={s.sau}>
            {DO_SAU.map((d) => (
              <li key={d.ten}>
                <h3>
                  {d.ten} <Han>{d.han}</Han>
                </h3>
                <div>
                  <p>{d.moTa}</p>
                  <p className="phu">
                    Từ{" "}
                    {d.canhGioi.map((c, i) => (
                      <span key={c}>
                        {i > 0 && " tới "}
                        <Link href={`/canh-gioi/${c}`}>{canhGioi(c).ten}</Link>
                      </span>
                    ))}
                  </p>
                </div>
                <p className={s.lua}>{d.lua}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className={s.phan} id="ba-muoi-dao">
          <h2 className="thu-phap tua-2">Ba mươi đạo hay gặp</h2>
          <p className="dan-nhap">Mỗi đạo có một cái lẽ, một chỗ để người trong truyện nhìn vào mà ngộ, và một việc nhỏ mình làm thử được. Cái lẽ ở đây chỉ là một cách nói, người khác ngộ ra câu khác cũng đúng.</p>
          {NHOM_DAO.map((n) => (
            <section key={n.slug} id={n.slug} className={s.nhom}>
              <div className={s.nhomDau}>
                <Image src={`/hinh/dai-dao/${n.slug}.svg`} alt={n.alt} width={240} height={240} />
                <div>
                  <h3 className="thu-phap tua-3">
                    {n.ten} <Han>{n.han}</Han>
                  </h3>
                  <p>{n.moTa}</p>
                </div>
              </div>
              <ul>
                {n.dao.map((d) => (
                  <li key={d.ten}>
                    <h4>
                      {d.href ? <Link href={d.href}>{d.ten}</Link> : d.ten} <Han>{d.han}</Han>
                    </h4>
                    <div>
                      <p>{d.le}</p>
                      <p className="phu">{d.ngo}</p>
                    </div>
                    <p>
                      <strong>Thử hôm nay:</strong> {d.thu}
                    </p>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </section>

        <section className={s.phan}>
          <h2 className="thu-phap tua-2">Chọn đạo nào</h2>
          <div className={s.hai}>
            <dl className={s.chon}>
              {CHON_DAO.map((m) => (
                <div key={m.ten}>
                  <dt>{m.ten}</dt>
                  <dd>{m.moTa}</dd>
                </div>
              ))}
            </dl>
            <div>
              <h3>Ngộ sai thì sao</h3>
              <ul className={s.gach}>
                {HAI_NGO.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className={s.phan} id="ngoai-doi">
          <h2 className="thu-phap tua-2">Ngoài đời</h2>
          <p className="dan-nhap">Không có đạo nào bắn ra lửa, nhưng chuyện nhìn mãi rồi bỗng hiểu ra thì có thật.</p>
          <div className={s.thu}>
            <LamThu v={BA_MUOI_NGAY} />
          </div>
          <Doi ds={NGOAI_DOI_NGO} />
          <div className={s.nut}>
            <Link className="nut" href="/cong-phap/noi-quan">
              Tập nhìn: Nội Quan Pháp
            </Link>
            <Link className="nut nut-vien" href="/cong-phap/toa-vong">
              Tập buông: Tọa Vong
            </Link>
          </div>
        </section>

        <section className={s.phan}>
          <h2 className="thu-phap tua-2">Gốc tích</h2>
          <div className="doan">
            {GOC_TICH_DAO.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
