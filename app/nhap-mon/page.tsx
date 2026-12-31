import type { Metadata } from "next";
import Link from "next/link";
import { BanKhac } from "@/components/ban-khac";
import { LamThu } from "@/components/lam-thu";
import { congPhap } from "@/data/cong-phap";
import { BON_NEN, BON_TUAN, CHON_BAI, CHU_DO, CHU_TAP, HOI_BAC_SI, HOI_NHAP_MON, MOT_BUOI, NHAT_KY, PHAI_DUNG, TRUOC_KHI, TU_CHAM } from "@/data/nhap-mon";
import s from "./nhap-mon.module.css";

export const metadata: Metadata = {
  title: "Nhập môn: bắt đầu tập từ đâu",
  description: "Chọn bài hợp với mình, bốn thế nền, lịch tập bốn tuần đầu, khi nào phải dừng và từ điển các chữ hay gặp.",
};

export default function TrangNhapMon() {
  return (
    <>
      <div className={`khung ${s.trang}`}>
        <header className={s.dau}>
          <div>
            <h1 className="thu-phap tua-1">Nhập môn</h1>
            <p className="dan-nhap">Chưa tập bao giờ thì bắt đầu ở đây. Tuần đầu chừng mười phút mỗi ngày, tuần thứ ba thì hai mươi. Một góc nhà là đủ, không cần mua gì. Hết bốn tuần bạn tự xếp lịch được cho mình.</p>
            <div className={s.nut}>
              <a className="nut" href="#bon-tuan">
                Lịch bốn tuần
              </a>
              <a className="nut nut-vien" href="#chon-bai">
                Chọn bài hợp với mình
              </a>
            </div>
          </div>
          <BanKhac tranh="cong-phap/tinh-toa-2" alt="Đạo sĩ ngồi xếp bằng trên đệm, hai tay đặt trước bụng dưới." uuTien />
        </header>

        <section className={s.phan} id="chon-bai">
          <h2 className="thu-phap tua-2">Bạn đang thế nào thì tập bài nào</h2>
          <p className="dan-nhap">Chọn một dòng thôi. Lưỡng lự thì lấy dòng đầu.</p>
          <ul className={s.chon}>
            {CHON_BAI.map((c) => {
              const p = congPhap(c.bai);
              return (
                <li key={c.bai}>
                  <Link href={`/cong-phap/${c.bai}`}>
                    <BanKhac tranh={`cong-phap/${c.bai}-2`} alt="" />
                    <div>
                      <p className={s.neu}>{c.neu}</p>
                      <h3>{p.ten}</h3>
                      <p>{c.vi}</p>
                      <p className="phu">
                        {p.tuThe}, {p.thoiLuong}
                      </p>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>

        <section className={s.phan}>
          <h2 className="thu-phap tua-2">Trước khi tập</h2>
          <dl className={s.nam}>
            {TRUOC_KHI.map((m) => (
              <div key={m.ten}>
                <dt>{m.ten}</dt>
                <dd>{m.moTa}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className={s.phan} id="bon-nen">
          <h2 className="thu-phap tua-2">Bốn thứ dùng đi dùng lại</h2>
          <p className="dan-nhap">Bài nào cũng nhắc tới chúng. Tập riêng một lần, tám phút là xong, rồi vào bài đỡ phải dừng lại tra.</p>
          <ol className={s.nen}>
            {BON_NEN.map((v) => (
              <li key={v.ten}>
                <BanKhac tranh={v.tranh} alt={v.alt} />
                <LamThu v={v} />
              </li>
            ))}
          </ol>
        </section>
      </div>

      <section className={`nen-bia ${s.toi}`} id="bon-tuan">
        <div className="khung">
          <h2 className="thu-phap tua-2">Bốn tuần đầu</h2>
          <p className="dan-nhap">
            Sáng một bài động là <Link href="/cong-phap/bat-doan-cam">Bát Đoạn Cẩm</Link>, tối một bài ngồi là <Link href="/cong-phap/tinh-toa">Tĩnh Tọa</Link>. Lỡ một ngày thì thôi, chỉ đừng lỡ hai ngày liền.
          </p>
          <ol className={s.tuan}>
            {BON_TUAN.map((t) => (
              <li key={t.ten}>
                <p className={s.so}>{t.ten}</p>
                <h3>{t.viec}</h3>
                <dl>
                  <dt>Sáng</dt>
                  <dd>{t.sang}</dd>
                  <dt>Tối</dt>
                  <dd>{t.toi}</dd>
                  <dt>Qua tuần khi</dt>
                  <dd>{t.qua}</dd>
                </dl>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <div className="khung">
        <section className={s.phan}>
          <h2 className="thu-phap tua-2">Một buổi mười lăm phút</h2>
          <ol className={s.buoi}>
            {MOT_BUOI.map((m) => (
              <li key={m.luc}>
                <span className={s.luc}>{m.luc}</span>
                <h3>{m.ten}</h3>
                <p>{m.moTa}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className={`${s.phan} ${s.hai}`}>
          <div>
            <h2 className="thu-phap tua-2">Tự chấm sau buổi tập</h2>
            <ul className={s.gach}>
              {TU_CHAM.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="thu-phap tua-2">Ghi một dòng thôi</h2>
            <p>Bài gì, mấy phút, chỗ nào mỏi, xong thấy sao. Bảy dòng là đủ thấy mình hợp giờ nào, vướng chỗ nào.</p>
            <ul className={s.soTay}>
              {NHAT_KY.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className={s.phan} id="khi-nao-dung">
          <h2 className="thu-phap tua-2">Khi nào phải dừng</h2>
          <p className="dan-nhap">Một tổng quan năm 2020 gộp 83 nghiên cứu thấy chừng tám phần trăm người tập thiền gặp phản ứng khó chịu, hay nhất là lo âu. Dừng đúng lúc cũng là một phần của bài tập.</p>
          <div className={s.dung}>
            <dl>
              {PHAI_DUNG.map((x) => (
                <div key={x.loi}>
                  <dt>{x.loi}</dt>
                  <dd>{x.sua}.</dd>
                </div>
              ))}
            </dl>
            <div className={s.can}>
              <h3>Hỏi bác sĩ trước khi tập, nếu bạn</h3>
              <ul className={s.gach}>
                {HOI_BAC_SI.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className={s.phan}>
          <h2 className="thu-phap tua-2">Hỏi đáp</h2>
          <dl className={s.hoi}>
            {HOI_NHAP_MON.map((h) => (
              <div key={h.hoi}>
                <dt>{h.hoi}</dt>
                <dd>{h.dap}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className={s.phan} id="tu-dien">
          <h2 className="thu-phap tua-2">Từ điển nhỏ</h2>
          <div className={s.hai}>
            <div>
              <h3 className={s.tieuDe}>Chữ gặp lúc tập</h3>
              <dl className={s.tu}>
                {CHU_TAP.map((c) => (
                  <div key={c.ten}>
                    <dt>{c.ten}</dt>
                    <dd>{c.moTa}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div>
              <h3 className={s.tieuDe}>Đo đếm trong truyện</h3>
              <dl className={s.tu}>
                {CHU_DO.map((c) => (
                  <div key={c.ten}>
                    <dt>{c.ten}</dt>
                    <dd>{c.moTa}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
