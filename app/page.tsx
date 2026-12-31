import Image from "next/image";
import Link from "next/link";
import { BanDo } from "@/components/ban-do";
import { BanKhac } from "@/components/ban-khac";
import { CANH_GIOI } from "@/data/canh-gioi";
import { congPhap } from "@/data/cong-phap";
import { DAN_DUOC, danDuoc } from "@/data/dan-duoc";
import { NGHE } from "@/data/bach-nghe";
import s from "./trang-chu.module.css";

const TRANH_NGHE: Record<string, string> = { "luyen-dan": "luyen-dan-3", "luyen-khi-cu": "luyen-khi-cu-3", "khoi-loi": "khoi-loi-4", "che-phu": "che-phu-4", "tran-phap": "tran-phap-4" };

export default function TrangChu() {
  const batDoanCam = congPhap("bat-doan-cam");
  return (
    <>
      <section className={`${s.mo} nen-bia`}>
        <div className={s.loi}>
          <h1 className="thu-phap">
            Tu Tiên
            <br />
            Đồ Thuyết
          </h1>
          <p className="dan-nhap">
            Sách tranh về đường tu tiên. Thân người là một ngọn núi, chín cảnh giới là chín chặng leo, từ đan điền dưới chân núi lên tới mây sét trên đỉnh trời.
          </p>
          <div className={s.nut}>
            <Link className="nut" href="/canh-gioi/luyen-khi">
              Bắt đầu từ Luyện Khí
            </Link>
            <Link className="nut nut-vien" href="/nhap-mon">
              Tập từ đâu
            </Link>
          </div>
        </div>
        <BanDo />
      </section>

      <section className={`khung ${s.muc} ${s.khi}`}>
        <div>
          <h2 className="thu-phap tua-2">Trước hết, linh khí là gì</h2>
          <p className="dan-nhap">Thứ mà mọi cảnh giới đều hít vào. Nó như hơi ẩm trong không khí: không thấy được, chỗ dày chỗ loãng, đọng lại thì thành sương, đông lại thì thành đá.</p>
          <div className={s.nutKhi}>
            <Link className="nut" href="/linh-khi">
              Đọc về linh khí
            </Link>
            <Link href="/linh-khi/linh-thach">Linh thạch, và thứ giống nó ngoài đời</Link>
          </div>
        </div>
        <BanKhac tranh="linh-khi/linh-khi" alt="Đạo sĩ ngồi giữa hồ, linh khí như bụi sáng từ trời, núi và nước trôi về phía người." />
      </section>

      <section className={`khung ${s.muc} ${s.than}`}>
        <BanKhac tranh="cong-phap/tinh-toa-2" alt="Đạo sĩ ngồi xếp bằng trên đệm, hai tay đặt trước bụng dưới." />
        <div>
          <h2 className="thu-phap tua-2">Chưa tập bao giờ</h2>
          <p className="dan-nhap">Tuần đầu chỉ cần mười phút mỗi ngày và một góc nhà. Trang Nhập môn giúp chọn bài theo sức mình, xếp sẵn lịch bốn tuần và chỉ rõ khi nào phải dừng.</p>
          <div className={s.nutKhi}>
            <Link className="nut" href="/nhap-mon">
              Mở trang Nhập môn
            </Link>
            <Link href="/nhap-mon#tu-dien">Tra chữ lạ: đan điền, canh giờ, nén nhang</Link>
          </div>
        </div>
      </section>

      <section className={`khung ${s.muc}`}>
        <h2 className="thu-phap tua-2">Tra nhanh</h2>
        <p className="dan-nhap">Đang ở cảnh giới nào thì luyện gì, uống gì.</p>
        <table className={s.bang}>
          <thead>
            <tr>
              <th scope="col">Cảnh giới</th>
              <th scope="col">Cốt lõi</th>
              <th scope="col">Công pháp</th>
              <th scope="col">Đan dược</th>
            </tr>
          </thead>
          <tbody>
            {CANH_GIOI.map((c) => (
              <tr key={c.slug}>
                <th scope="row">
                  <Link href={`/canh-gioi/${c.slug}`}>{c.ten}</Link>
                  <span className="chu-han" lang="zh-Hant" aria-hidden="true">
                    {c.han}
                  </span>
                </th>
                <td>{c.tomTat}</td>
                <td data-ten="Công pháp">
                  {c.congPhap.map((p) => (
                    <Link key={p} href={`/cong-phap/${p}`}>
                      {congPhap(p).ten}
                    </Link>
                  ))}
                </td>
                <td data-ten="Đan dược">
                  {c.danDuoc.map((d) => (
                    <Link key={d} href={`/dan-duoc/${d}`}>
                      {danDuoc(d)!.ten}
                    </Link>
                  ))}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className={s.muc}>
        <div className={`khung ${s.dauCuon}`}>
          <div>
            <h2 className="thu-phap tua-2">Bát Đoạn Cẩm, mở cuộn ra tập</h2>
            <p className="dan-nhap">Tám động tác có thật, đứng tại chỗ, mười một phút. Kéo cuộn tranh sang ngang để xem đủ tám thế.</p>
          </div>
          <Link className="nut" href="/cong-phap/bat-doan-cam">
            Mở bài tập
          </Link>
        </div>
        <div className={s.cuon} tabIndex={0} role="region" aria-label="Cuộn tranh Bát Đoạn Cẩm">
          <ol>
            {batDoanCam.buoc.map((b, i) => (
              <li key={b.ten}>
                <Image src={`/hinh/cong-phap/bat-doan-cam-${i + 1}.svg`} alt={`Thế ${i + 1}: ${b.ten}`} width={400} height={440} />
                <p>{b.ten}</p>
                <span className="chu-han" lang="zh-Hant" aria-hidden="true">
                  {b.han}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={`khung ${s.muc} ${s.than}`}>
        <BanKhac tranh="than-thuc/thuc-hai" alt="Đạo sĩ ngồi thiền, phía trên là thức hải có núi, trăng và con thuyền." />
        <div>
          <h2 className="thu-phap tua-2">Luyện và dùng thần thức</h2>
          <p className="dan-nhap">Nhìn mà không cần mắt, nhấc đồ mà không cần tay. Bắt đầu từ việc ngồi nhìn một ngọn nến, rồi mở dần ra tới trăm dặm.</p>
          <Link className="nut" href="/cong-phap/than-thuc">
            Mở phần thần thức
          </Link>
        </div>
      </section>

      <section className={`khung ${s.muc} ${s.khi}`}>
        <div>
          <h2 className="thu-phap tua-2">Cảm ngộ đại đạo</h2>
          <p className="dan-nhap">Người ta nói đạo có ba ngàn. Trang này kể ba mươi, từ ngọn lửa trong bếp tới luân hồi, và bốn bước để tự mình ngộ ra một đạo.</p>
          <div className={s.nutKhi}>
            <Link className="nut" href="/dai-dao">
              Mở phần đại đạo
            </Link>
            <Link href="/dai-dao#do-sau">Ý cảnh, lĩnh vực, pháp tắc khác nhau ra sao</Link>
          </div>
        </div>
        <BanKhac tranh="dai-dao/dai-dao" alt="Đạo sĩ dưới chân núi, năm con đường cùng dẫn lên một đỉnh." />
      </section>

      <section className={`khung ${s.muc}`}>
        <h2 className="thu-phap tua-2">Bách nghệ</h2>
        <p className="dan-nhap">Tu hành tốn kém. Muốn có đan, có kiếm, có trận thì phải học lấy một nghề.</p>
        <ul className={s.nghe}>
          {NGHE.map((n) => (
            <li key={n.slug}>
              <Link href={`/bach-nghe/${n.slug}`}>
                <BanKhac tranh={`bach-nghe/${TRANH_NGHE[n.slug]}`} alt="" />
                <div>
                  <h3 className="thu-phap tua-3">{n.ten}</h3>
                  <p>{n.tomTat}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className={`nen-bia ${s.dan}`}>
        <div className="khung">
          <h2 className="thu-phap tua-2">Mười một viên đan</h2>
          <p className="dan-nhap">Mỗi viên kèm đan phương: vị thuốc theo quân, thần, tá, sứ và cách giữ lửa từng chặng.</p>
          <ul>
            {DAN_DUOC.map((d) => (
              <li key={d.slug}>
                <Link href={`/dan-duoc/${d.slug}`}>
                  <Image src={`/hinh/dan/${d.slug}.svg`} alt="" width={240} height={240} />
                  {d.ten}
                </Link>
              </li>
            ))}
            <li className={s.bep}>
              <Link href="/dan-duoc#trong-bep">Năm phương làm được trong bếp nhà</Link>
            </li>
          </ul>
        </div>
      </section>
    </>
  );
}
