import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { canhGioi } from "@/data/canh-gioi";
import { DAN_DUOC, PHAM_PHUONG } from "@/data/dan-duoc";
import s from "./dan-duoc.module.css";

export const metadata: Metadata = { title: "Đan dược và đan phương", description: "Mười một đan phương truyền thuyết với vị thuốc và hỏa hầu, cùng năm phương ẩm thực làm được trong bếp nhà." };

export default function TrangDanDuoc() {
  return (
    <div className={`khung ${s.trang}`}>
      <h1 className="thu-phap tua-1">Đan dược và đan phương</h1>
      <p className="dan-nhap">
        Phần đầu là đan trong truyện, vị thuốc đều hư cấu. Phần sau là <a href="#trong-bep">năm phương làm được trong bếp</a>, chỉ dùng thực phẩm quen thuộc.
      </p>

      <section>
        <h2 className="thu-phap tua-2">Đan trong truyện</h2>
        <p className="doan">Đan chia chín phẩm, nhất phẩm là quý nhất. Danh sách xếp theo cảnh giới dùng được, từ thấp lên cao.</p>
        <ul className={s.luoi}>
          {DAN_DUOC.map((d) => (
            <li key={d.slug}>
              <Link href={`/dan-duoc/${d.slug}`}>
                <Image src={`/hinh/dan/${d.slug}.svg`} alt="" width={240} height={240} />
                <div>
                  <h3>{d.ten}</h3>
                  <p>{d.tomTat}</p>
                  <p className="phu">
                    Phẩm {d.pham}, dùng ở {canhGioi(d.canhGioi).ten}
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section id="trong-bep">
        <h2 className="thu-phap tua-2">Làm được trong bếp</h2>
        <p className="doan">Món ăn, thức uống quen thuộc trong nếp dưỡng sinh. Ngon, ấm bụng, và không ai phi thăng sau khi uống.</p>
        <ul className={s.luoi}>
          {PHAM_PHUONG.map((d) => (
            <li key={d.slug}>
              <Link href={`/dan-duoc/${d.slug}`}>
                <Image src={`/hinh/dan/${d.slug}.svg`} alt="" width={240} height={240} />
                <div>
                  <h3>{d.ten}</h3>
                  <p>{d.tomTat}</p>
                  <p className="phu">
                    {d.khauPhan}, {d.thoiGian}
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
