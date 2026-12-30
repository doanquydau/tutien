import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BanKhac } from "@/components/ban-khac";
import { TranhDanhSo } from "@/components/tranh-danh-so";
import { GOC_TICH_KHI, LINH_CAN, LOI_THO_NAP, NGOAI_DOI_KHI, NGU_HANH, NHU_NUOC, NOI, THO_NAP } from "@/data/linh-khi";
import toaDo from "@/data/toa-do-linh-mach.json";
import s from "./linh-khi.module.css";

export const metadata: Metadata = {
  title: "Linh khí là gì",
  description: "Linh khí là gì, chỗ nào dày chỗ nào loãng, thổ nạp đưa nó vào người ra sao, năm hành và linh căn, có tranh từng bước.",
};

export default function TrangLinhKhi() {
  return (
    <>
      <div className={`khung ${s.trang}`}>
        <header className={s.dau}>
          <div>
            <div className={s.tenHan}>
              <h1 className="thu-phap tua-1">Linh khí</h1>
              <span className="chu-han" lang="zh-Hant">
                靈氣
              </span>
            </div>
            <p className="dan-nhap">
              Linh khí là sức sống trôi trong trời đất. Công pháp là cách nấu, linh khí là gạo: không có gạo thì nấu khéo mấy cũng không ra cơm. Trong sách này hay gọi tắt là khí.
            </p>
            <div className={s.nut}>
              <a className="nut" href="#tho-nap">
                Cách hít vào người
              </a>
              <a className="nut nut-vien" href="#noi">
                Chỗ nào có nhiều
              </a>
            </div>
          </div>
          <BanKhac tranh="linh-khi/linh-khi" alt="Đạo sĩ ngồi trên tảng đá giữa hồ, linh khí như bụi sáng từ trời, từ núi và từ mặt nước trôi về phía người." uuTien />
        </header>

        <section className={s.phan}>
          <h2 className="thu-phap tua-2">Hình dung như nước</h2>
          <p className="dan-nhap">Không ai thấy hơi ẩm trong không khí, nhưng ai cũng biết nó thành sương, thành suối, thành băng. Linh khí cũng vậy.</p>
          <dl className={s.nuoc}>
            {NHU_NUOC.map((m) => (
              <div key={m.ten}>
                <dt>
                  <span className={s.vi}>{m.nuoc}</span>
                  <span className={s.ten}>
                    {m.ten}{" "}
                    <span className="chu-han" lang="zh-Hant">
                      {m.han}
                    </span>
                  </span>
                </dt>
                <dd>{m.moTa}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>

      <section className={`nen-bia ${s.toi}`} id="noi">
        <div className="khung">
          <h2 className="thu-phap tua-2">Chỗ dày, chỗ loãng</h2>
          <p className="dan-nhap">Mỗi hạt sáng trong tranh là một phần linh khí. Chỗ nào có linh mạch chảy bên dưới thì chỗ ấy dày.</p>
          <TranhDanhSo tranh="linh-mach" diem={toaDo} muc={NOI.map((n) => ({ ten: n.ten, dam: n.do, moTa: n.moTa }))} />
        </div>
      </section>

      <div className="khung">
        <section className={s.phan} id="tho-nap">
          <h2 className="thu-phap tua-2">Thổ nạp</h2>
          <p className="dan-nhap">Nạp là thu vào, thổ là nhả ra. Hít linh khí vào, giữ phần trong, thở phần đục ra. Mọi công pháp đều bắt đầu từ bốn bước này.</p>
          <ol className={s.bon}>
            {THO_NAP.map((b, i) => (
              <li key={b.ten}>
                <BanKhac tranh={`linh-khi/tho-nap-${i + 1}`} alt={b.alt} />
                <h3 className="thu-phap tua-3">
                  <span className={s.so}>{i + 1}</span> {b.ten}{" "}
                  <span className="chu-han" lang="zh-Hant">
                    {b.han}
                  </span>
                </h3>
                <p>{b.moTa}</p>
              </li>
            ))}
          </ol>
          <div className={s.hai}>
            <div>
              <h3>Lỗi hay gặp</h3>
              <ul className={s.gach}>
                {LOI_THO_NAP.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3>Tập thử ngoài đời</h3>
              <p>Bỏ linh khí đi thì phần còn lại là thở chậm bằng bụng, ai cũng tập được. Bài Tĩnh Tọa Điều Tức dạy đúng phần đó, mười phút, có hình và vòng dẫn hơi thở.</p>
              <Link className="nut" href="/cong-phap/tinh-toa">
                Mở bài Tĩnh Tọa
              </Link>
            </div>
          </div>
        </section>

        <section className={s.phan} id="ngu-hanh">
          <h2 className="thu-phap tua-2">Năm thứ linh khí</h2>
          <p className="dan-nhap">Khí ở rừng khác khí ở núi lửa. Người tu chia nó theo ngũ hành, xếp ở đây theo vòng tương sinh: hành trước nuôi hành sau, Thủy lại nuôi Mộc.</p>
          <ol className={s.hanh}>
            {NGU_HANH.map((h) => (
              <li key={h.slug}>
                <Image src={`/hinh/linh-khi/${h.slug}.svg`} alt="" width={240} height={240} />
                <h3>
                  {h.ten}{" "}
                  <span className="chu-han" lang="zh-Hant">
                    {h.han}
                  </span>
                </h3>
                <dl>
                  <dt>Nhiều ở</dt>
                  <dd>{h.noi}</dd>
                  <dt>Hít vào thấy</dt>
                  <dd>{h.thay}</dd>
                  <dt>Hợp với</dt>
                  <dd>{h.hop}</dd>
                </dl>
              </li>
            ))}
          </ol>
          <h3 className={s.tieuDe}>Linh căn: hút được thứ nào</h3>
          <p className="doan">Linh căn là cái miệng bình trời cho sẵn. Miệng bình quyết định hút được hành nào và có lẫn tạp hay không.</p>
          <dl className={s.doi}>
            {LINH_CAN.map((m) => (
              <div key={m.ten}>
                <dt>{m.ten}</dt>
                <dd>{m.moTa}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className={s.phan}>
          <h2 className="thu-phap tua-2">Chỗ ở loãng khí thì sao</h2>
          <p className="dan-nhap">Không phải ai cũng có động phủ trên linh mạch. Có ba cách bù.</p>
          <ul className={s.bu}>
            <li>
              <Link href="/linh-khi/linh-thach">
                <Image src="/hinh/linh-khi/thuong-pham.svg" alt="" width={240} height={240} />
                <div>
                  <h3>Linh thạch</h3>
                  <p>Linh khí đông thành đá, nắm trong tay mà hít. Bốn phẩm khác nhau ra sao, và ngoài đời nó giống thứ gì.</p>
                </div>
              </Link>
            </li>
            <li>
              <Link href="/bach-nghe/tran-phap#tu-linh-tran">
                <Image src="/hinh/vat-pham/tu-linh-tran.svg" alt="" width={240} height={240} />
                <div>
                  <h3>Tụ Linh Trận</h3>
                  <p>Gom khí của năm mẫu đất về một chỗ ngồi. Luyện nhanh gấp đôi, đổi lại cây cỏ quanh đó héo dần.</p>
                </div>
              </Link>
            </li>
            <li>
              <Link href="/dan-duoc/tu-khi-dan">
                <Image src="/hinh/dan/tu-khi-dan.svg" alt="" width={240} height={240} />
                <div>
                  <h3>Tụ Khí Đan</h3>
                  <p>Uống trước khi ngồi, khí quanh người tự tụ lại trong một canh giờ.</p>
                </div>
              </Link>
            </li>
          </ul>
        </section>

        <section className={s.phan} id="ngoai-doi">
          <h2 className="thu-phap tua-2">Ngoài đời</h2>
          <dl className={s.doi}>
            {NGOAI_DOI_KHI.map((m) => (
              <div key={m.ten}>
                <dt>{m.ten}</dt>
                <dd>{m.moTa}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className={s.phan}>
          <h2 className="thu-phap tua-2">Gốc tích</h2>
          <div className="doan">
            {GOC_TICH_KHI.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
