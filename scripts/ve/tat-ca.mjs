// Danh mục toàn bộ tranh của trang: khoá là đường dẫn trong public/hinh.
import { TRANH_CONG_PHAP, TRANH_CANH_GIOI, KHUNG } from "./tranh-cong-phap.mjs";
import { TRANH_BACH_NGHE } from "./tranh-bach-nghe.mjs";
import { TRANH_VAT_PHAM, TRANH_DAN } from "./tranh-vat-pham.mjs";
import { TRANH_LUYEN_THAN, TRANH_THAN_THUC, KHUNG_THAN_THUC } from "./tranh-than-thuc.mjs";
import { TRANH_LINH_KHI, TRANH_LINH_VAT, KHUNG_LINH_KHI } from "./tranh-linh-khi.mjs";
import { TRANH_DAI_DAO, TRANH_NHOM_DAO } from "./tranh-dai-dao.mjs";

const khung = { ...KHUNG, ...KHUNG_THAN_THUC, ...KHUNG_LINH_KHI };
const khungCua = (k) => khung[k] ?? khung[k.replace(/-\d+$/, "")];
const gom = (thuMuc, nguon, w, h) => Object.fromEntries(Object.entries(nguon).map(([k, ve]) => [`${thuMuc}/${k}`, { w, h, ve, khung: khungCua(k) }]));

export const TAT_CA = {
  ...gom("cong-phap", { ...TRANH_CONG_PHAP, ...TRANH_LUYEN_THAN }, 400, 440),
  ...gom("than-thuc", TRANH_THAN_THUC, 400, 440),
  ...gom("linh-khi", TRANH_LINH_KHI, 400, 440),
  ...gom("linh-khi", TRANH_LINH_VAT, 240, 240),
  ...gom("dai-dao", TRANH_DAI_DAO, 400, 440),
  ...gom("dai-dao", TRANH_NHOM_DAO, 240, 240),
  ...gom("canh-gioi", TRANH_CANH_GIOI, 400, 440),
  ...gom("bach-nghe", TRANH_BACH_NGHE, 400, 440),
  ...gom("vat-pham", TRANH_VAT_PHAM, 240, 240),
  ...gom("dan", TRANH_DAN, 240, 240),
};
