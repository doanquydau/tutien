import type { LamThu, Muc } from "./kieu";

/** Ví linh khí với nước. Xếp theo đường đi: ngoài trời, dưới đất, đông thành đá, vào người, lọc xong, cặn thải. */
export const NHU_NUOC: (Muc & { nuoc: string; han: string })[] = [
  { nuoc: "Hơi ẩm trong không khí", ten: "Linh khí", han: "靈氣", moTa: "Có ở khắp nơi, chỗ dày chỗ loãng. Mắt không thấy, nhưng hít vào thì thân biết." },
  { nuoc: "Mạch nước ngầm", ten: "Linh mạch", han: "靈脈", moTa: "Dòng linh khí chảy trong lòng đất. Núi có mạch chạy qua thì cây tốt, thú khôn, môn phái tranh nhau." },
  { nuoc: "Nước đóng thành băng", ten: "Linh thạch", han: "靈石", moTa: "Linh khí nén lâu năm thành đá. Cầm đi được, dùng dần được." },
  { nuoc: "Cái chum trong nhà", ten: "Đan điền", han: "丹田", moTa: "Chỗ chứa ở dưới rốn. Chum to thì chứa nhiều, chum nứt thì đổ bao nhiêu rò bấy nhiêu." },
  { nuoc: "Nước đã lọc trong", ten: "Chân khí", han: "真氣", moTa: "Linh khí hít vào rồi luyện thành của mình. Chỉ chân khí mới nghe theo ý, mới dùng được." },
  { nuoc: "Cặn đọng lại", ten: "Trọc khí", han: "濁氣", moTa: "Phần thân không dùng được. Phải thở ra cho hết, giữ lại thì nặng người." },
];

/** Sáu nơi trong tranh linh mạch, xếp từ cạn tới đặc. */
export const NOI: (Muc & { do: string })[] = [
  { ten: "Đất chết", do: "Cạn sạch", moTa: "Chiến trường cũ, mỏ đã đào rỗng. Ngồi lâu còn bị đất hút ngược." },
  { ten: "Thành đông", do: "Gần như không", moTa: "Người nhiều, khói bếp nhiều. Cả ngày hít được một sợi." },
  { ten: "Làng, ruộng", do: "Loãng", moTa: "Đủ cho mấy tầng đầu của Luyện Khí, lên nữa thì đói." },
  { ten: "Rừng già", do: "Vừa", moTa: "Cây trăm tuổi giữ khí như giữ sương. Đi hết được Luyện Khí." },
  { ten: "Núi cao, thác", do: "Dày", moTa: "Nước đổ làm khí tung lên. Người Trúc Cơ hay chọn chỗ này." },
  { ten: "Động phủ", do: "Đặc như sương", moTa: "Khoét ngay trên linh mạch. Từ Kim Đan trở lên mới cần tới." },
];

export const THO_NAP: (Muc & { han: string; alt: string })[] = [
  { ten: "Cảm", han: "感", moTa: "Ngồi yên, nhắm mắt, thở nhẹ. Đợi tới khi thấy quanh da có những đốm ấm li ti trôi qua. Người nhanh mất ba ngày, người chậm mất ba tháng.", alt: "Đạo sĩ ngồi nhắm mắt, các hạt linh khí lơ lửng quanh người." },
  { ten: "Nạp", han: "納", moTa: "Hít vào bằng mũi, chậm và dài. Đốm ấm theo hơi thở qua ngực, xuống dưới rốn. Để ý ở đan điền thì khí tự tìm đường, đừng kéo.", alt: "Đạo sĩ ngồi nghiêng, dòng hạt từ xa thu nhỏ lại rồi vào mũi, đi xuống bụng dưới." },
  { ten: "Luyện", han: "煉", moTa: "Để khí xoay trong đan điền vài vòng cho cặn tách ra. Phần trong ở lại thành chân khí. Mười phần hít vào, người mới giữ được một.", alt: "Vòng xoáy khí lớn ở bụng, vài mảnh cặn đen rơi xuống dưới." },
  { ten: "Thổ", han: "吐", moTa: "Thở ra bằng miệng, dài hơn lúc hít. Cặn theo hơi thở ra ngoài như khói xám. Rồi quay lại bước hai.", alt: "Đạo sĩ ngồi nghiêng, thở ra những dải khói mực đậm." },
];
/** Bốn bước thổ nạp, bỏ linh khí đi, còn lại là thở bụng. */
export const THO_NAP_THU: LamThu = {
  ten: "Thổ nạp ba phút, bản ngoài đời",
  moTa: "Bỏ linh khí đi thì phần còn lại là thở chậm bằng bụng. Nằm tập dễ hơn ngồi, và có cuốn sách làm chứng.",
  thoiGian: "3 phút",
  canCo: ["Sàn nhà hoặc giường cứng", "Một cuốn sách dày bằng hai ngón tay"],
  buoc: [
    "Cảm. Nằm ngửa, co hai gối, đặt sách lên bụng dưới rốn. Để nguyên hơi thở, chỉ xem sách nhúc nhích ra sao, năm hơi.",
    "Nạp. Hít bằng mũi, đếm một tới bốn, cho sách nâng lên. Ngực gần như đứng yên. Hít bảy phần thôi, đừng đầy.",
    "Luyện. Để hơi tự quay đầu, đừng nín. Chỗ ngừng tự nhiên ấy ngắn hơn một nhịp.",
    "Thổ. Thở ra bằng mũi hoặc chúm môi, đếm một tới sáu, sách hạ xuống hết. Cuối hơi hóp bụng nhẹ.",
    "Lặp lại mười tám hơi, vừa đúng ba phút. Bỏ sách ra, nằm yên năm hơi, nghiêng người rồi chống tay ngồi dậy.",
  ],
  xong: "Sách lên xuống êm, không giật. Ngồi dậy thấy vai nhẹ, tay ấm hơn. Nếu thấy chóng mặt thì lần sau hít ít đi.",
};
export const LOI_THO_NAP = [
  "Tham, hít quá sức chứa. Kinh mạch rách trước, đan điền nứt sau",
  "Hít nhiều mà thở ra vội. Trọc khí đọng lại, luyện càng lâu người càng nặng",
  "Nín thở để ép khí xuống. Khí đi theo ý, không đi theo sức",
];

/** Xếp theo vòng tương sinh, hành trước nuôi hành sau. Khóa trùng tên tranh. */
export const NGU_HANH: { slug: string; ten: string; han: string; noi: string; thay: string; hop: string }[] = [
  { slug: "moc", ten: "Mộc", han: "木", noi: "Rừng già, vườn thuốc", thay: "Mát, ngứa nhẹ như da sắp nảy mầm", hop: "Chữa thương, trồng linh thảo" },
  { slug: "hoa", ten: "Hỏa", han: "火", noi: "Núi lửa, lò rèn, trưa hè", thay: "Nóng ran từ ngực ra tay", hop: "Luyện đan, luyện khí cụ" },
  { slug: "tho", ten: "Thổ", han: "土", noi: "Đồng bằng, hang sâu", thay: "Nặng và vững, như ngồi lún xuống đất", hop: "Bày trận, hộ thân" },
  { slug: "kim", ten: "Kim", han: "金", noi: "Mỏ quặng, vách đá, gió thu", thay: "Lạnh và sắc, như chạm lưỡi kiếm", hop: "Ngự kiếm, phá giáp" },
  { slug: "thuy", ten: "Thủy", han: "水", noi: "Sông, biển, đêm mưa", thay: "Trơn, chảy xuôi xuống chân", hop: "Vẽ phù, ẩn thân" },
];
export const LINH_CAN: Muc[] = [
  { ten: "Một linh căn", moTa: "Chỉ hút một hành nên khí vào đã sạch. Luyện nhanh nhất, trăm người chưa có một." },
  { ten: "Hai, ba linh căn", moTa: "Hút lẫn, phải lọc thêm một lượt. Phần đông người tu ở đây." },
  { ten: "Bốn, năm linh căn", moTa: "Thứ gì cũng hút, thứ gì cũng loãng. Chậm gấp mấy lần, bù lại dùng được nhiều hành." },
  { ten: "Không có linh căn", moTa: "Khí vào rồi lại theo hơi thở ra hết. Người thường là vậy." },
];

export const NGOAI_DOI_KHI: Muc[] = [
  { ten: "Linh khí có thật không", moTa: "Không. Nó là chuyện của truyện, chưa ai đo được. Không cần tin nó mới tập thở được." },
  { ten: "Cái có thật là hơi thở", moTa: "Thở chậm, thở ra dài hơn hít vào thì nhịp tim chậm lại, người dịu xuống. Ngồi yên mà tay ấm lên là do máu ra đầu ngón tay nhiều hơn." },
  { ten: "Vì sao lại là rừng và thác", moTa: "Trong rừng có mùi dầu thơm của cây, cạnh thác không khí mát, ẩm và ít bụi. Người ta thấy dễ chịu là thật. Riêng đỉnh núi cao thì ngược lại, càng lên càng ít dưỡng khí." },
  { ten: "Khi nào phải dừng", moTa: "Tê môi, tê đầu ngón tay, chóng mặt là đang thở quá nhiều, không phải khí nhập. Thở lại như thường là hết. Không hết thì đi khám." },
];
export const GOC_TICH_KHI = [
  "Chữ linh khí có từ sách Quản Tử, thiên Nội Nghiệp: linh khí ở trong tâm, lúc đến lúc đi. Ở đó nó chỉ sự sáng suốt trong lòng người, chưa phải thứ trôi ngoài núi.",
  "Thổ nạp rút từ câu thổ cố nạp tân trong Trang Tử, thở cái cũ ra, thu cái mới vào. Sách lụa đào được ở mộ Mã Vương Đôi đời Hán có hẳn một thiên dạy ăn khí theo mùa. Cát Hồng trong Bão Phác Tử khuyên hành khí từ nửa đêm tới trưa, gọi đó là giờ sinh khí.",
  "Còn linh mạch, linh thạch, linh căn, chỗ dày chỗ loãng là luật chơi do truyện tu tiên đời nay đặt ra. Mỗi truyện một khác, trang này theo cách phổ biến.",
];

// ---------- Linh thạch ----------

export const THANH_DA: (Muc & { alt: string })[] = [
  { ten: "Khí chảy qua", moTa: "Linh khí len theo khe đá như nước ngầm. Khe rộng thì khí đi thẳng, không để lại gì.", alt: "Mặt cắt khe đá, dòng hạt linh khí chảy suốt từ trái sang phải." },
  { ten: "Khí nghẽn lại", moTa: "Gặp vách đặc, khí dồn về phía sau. Trăm năm thành sương, nghìn năm thành giọt.", alt: "Dòng hạt dồn đặc trước vách đá và đọng thành giọt." },
  { ten: "Giọt đông thành đá", moTa: "Giọt bám vách rồi cứng dần thành tinh thể. Đào sớm thì đục, đủ vạn năm thì trong như nước.", alt: "Năm tinh thể sáu cạnh mọc ra từ vách đá, tỏa sáng." },
];

/** soHa: đổi ra bao nhiêu viên hạ phẩm. Mỗi bậc gấp bậc dưới một trăm lần. */
export const PHAM: (Muc & { slug: string; han: string; doi: string; soHa: number | null; du: string })[] = [
  { slug: "ha-pham", ten: "Hạ phẩm", han: "下品", moTa: "Đục như sữa, lốm đốm, sờ hơi ấm.", doi: "Một viên là một đồng", soHa: 1, du: "Một viên chạy Mộc Nhân ba ngày." },
  { slug: "trung-pham", ten: "Trung phẩm", han: "中品", moTa: "Trong một nửa, có vân mây bên trong.", doi: "100 viên hạ phẩm", soHa: 100, du: "Ba viên chạy Thiết Giáp Vệ nửa năm." },
  { slug: "thuong-pham", ten: "Thượng phẩm", han: "上品", moTa: "Trong suốt, đủ mặt, đêm tự sáng.", doi: "10.000 viên hạ phẩm", soHa: 10000, du: "Để dành cho lúc đột phá, khi khí ngoài trời không vào kịp." },
  { slug: "cuc-pham", ten: "Cực phẩm", han: "極品", moTa: "Khí tụ thành sương quanh đá. Cạn thì tự hút lại.", doi: "Không ai đem đổi", soHa: null, du: "Chôn dưới núi để nuôi cả một linh mạch." },
];

export const DUNG_DA: (Muc & { href?: string; xem?: string })[] = [
  { ten: "Nắm trong tay mà thổ nạp", moTa: "Khí từ đá đi thẳng vào lòng bàn tay, không cần tìm núi cao. Cạn thì đá vỡ thành cát.", href: "/linh-khi#tho-nap", xem: "Bốn bước thổ nạp" },
  { ten: "Làm lõi khôi lỗi", moTa: "Lắp vào ngực con rối gỗ là nó cử động. Cạn thì thay viên khác.", href: "/bach-nghe/khoi-loi", xem: "Nghề Luyện Khôi Lỗi" },
  { ten: "Đặt vào trận nhãn", moTa: "Trận chạy bằng đá. Tụ Linh Trận cần năm viên để gom khí về một chỗ ngồi.", href: "/bach-nghe/tran-phap#tu-linh-tran", xem: "Tụ Linh Trận" },
  { ten: "Làm tiền", moTa: "Ai cũng cần, đếm được, chia được, để lâu không hỏng. Vì vậy chợ của người tu tính giá bằng đá." },
  { ten: "Lấy đúng hành", moTa: "Đá ở núi lửa mang hành Hỏa, đá ở vách gió mang hành Phong. Cơ Quan Hạc phải dùng phong linh thạch mới nhấc cánh nổi.", href: "/bach-nghe/khoi-loi#co-quan-hac", xem: "Cơ Quan Hạc" },
];

export const GIONG_GI: { slug: string; ten: string; giong: string; khac: string }[] = [
  { slug: "than-da", ten: "Than đá", giong: "Nắng của hàng trăm triệu năm trước nằm trong cây, cây vùi xuống đất rồi nén thành đá. Đốt than là lấy lại nắng cũ.", khac: "Than phải cháy mới ra sức và để lại khói. Linh thạch nhả ra từ từ ngay trong lòng bàn tay." },
  { slug: "pin", ten: "Cục pin", giong: "Sức cất sẵn, lắp vào là chạy, cạn thì thay. Con rối gỗ với linh thạch chẳng khác món đồ chơi với cục pin.", khac: "Pin do người làm ra, cất sức bằng phản ứng hóa học, nhiều loại sạc lại được. Linh thạch thường thì cạn là hết." },
  { slug: "vang", ten: "Vàng", giong: "Hiếm, chia nhỏ được, để lâu không hỏng, ai cũng nhận. Đủ mấy điều đó thì một thứ sẽ thành tiền.", khac: "Vàng qua tay trăm người vẫn còn nguyên. Linh thạch đem luyện là mất, nên tiền trong chợ cứ vơi đi, mỏ cạn là giá nhảy." },
  { slug: "thach-anh", ten: "Thạch anh", giong: "Trong suốt, sáu cạnh, mọc trong khe đá. Bóp thì nó sinh chút điện, cho điện vào thì nó rung đều, nên đồng hồ dùng nó giữ nhịp, 32.768 lần mỗi giây.", khac: "Nó chỉ đổi lực thành điện, không cất sẵn sức nào bên trong. Để trên bàn thì nó là một viên đá đẹp." },
];

/** Số điện (kWh) trong một cân mỗi thứ. Ba dòng linh thạch là số suy ra từ phép tính trên trang. */
export const SUC_CHUA: { ten: string; so: number; doc: string; truyen?: true }[] = [
  { ten: "Pin điện thoại", so: 0.25, doc: "0,25" },
  { ten: "Gạo", so: 4, doc: "4" },
  { ten: "Than đá", so: 7, doc: "7" },
  { ten: "Linh thạch hạ phẩm", so: 140, doc: "140", truyen: true },
  { ten: "Linh thạch trung phẩm", so: 14_000, doc: "14 nghìn", truyen: true },
  { ten: "Linh thạch thượng phẩm", so: 1_400_000, doc: "1,4 triệu", truyen: true },
  { ten: "Urani 235", so: 23_000_000, doc: "23 triệu" },
];

export const NGUOI_XUA: Muc[] = [
  { ten: "Ăn ngọc để sống lâu", moTa: "Cát Hồng trong Bão Phác Tử, thiên Tiên Dược, chép cả phép ăn ngọc và vân mẫu. Tin rằng đá bền thì người ăn đá cũng bền là gốc rễ xa của linh thạch." },
  { ten: "Áo ngọc", moTa: "Quý tộc đời Hán chôn người chết trong áo ghép từ hàng nghìn miếng ngọc, mong giữ được xác. Áo của Lưu Thắng còn đến nay, xác bên trong thì tan từ lâu." },
  { ten: "Đừng mài đá mà uống", moTa: "Thời Ngụy Tấn nhiều người uống ngũ thạch tán, bột trộn từ mấy thứ đá. Không ít người hỏng thân, có người chết vì nó." },
  { ten: "Đeo đá có hút được năng lượng không", moTa: "Chưa có bằng chứng nào. Trong một thí nghiệm ở London, người cầm đá giả cũng kể cảm giác y như người cầm đá thật. Thấy đẹp thì cứ đeo, đừng lấy đá thay thuốc." },
];
