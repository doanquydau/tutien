import type { LamThu, Muc, NhomDao, SlugCanhGioi } from "./kieu";

export const BA_NGAN: Muc[] = [
  { ten: "Ba ngàn là nói cho nhiều", moTa: "Lý Bạch tả thác Lư Sơn bay thẳng xuống ba ngàn thước, không ai đem thước ra đo. Ba ngàn đạo cũng vậy, ý là nhiều tới mức không đếm." },
  { ten: "Chữ mượn của nhà Phật", moTa: "Tam thiên đại thiên thế giới là một nghìn nhân ba lần, ra một tỷ cõi. Truyện tu tiên mượn chữ tam thiên mà bỏ phép nhân." },
  { ten: "Tây Du Ký đếm khác", moTa: "Hồi hai, Bồ Đề Tổ Sư bảo Ngộ Không: trong chữ Đạo có ba trăm sáu mươi bàng môn, môn nào cũng có chính quả." },
  { ten: "Sách Dịch chừa lại một", moTa: "Số đại diễn là năm mươi, khi bói chỉ dùng bốn mươi chín. Truyện đọc thành: trời định bốn mươi chín phần, một phần chạy thoát, người tu đi tìm phần đó." },
];

/** Sáu nhóm, mỗi nhóm năm đạo. Thứ tự nhóm khớp số trên tranh ba ngàn đạo. */
export const NHOM_DAO: NhomDao[] = [
  {
    slug: "ngu-hanh", ten: "Ngũ hành", han: "五行", tom: "Dễ gặp nhất", moTa: "Năm thứ làm nên vạn vật. Ngày nào cũng gặp, nên người mới hay bắt đầu ở đây.",
    alt: "Năm vòng tròn nối thành vòng: chiếc lá, ngọn lửa, ngọn núi, lưỡi kiếm và giọt nước.",
    dao: [
      { ten: "Kim", han: "金", le: "Cứng và sắc là vì đã bỏ hết phần thừa.", ngo: "Xem thợ rèn đập một thỏi sắt", thu: "Mài con dao bếp cùn trên đá mài ướt mười lăm phút, giữ nguyên một góc, ngón tay luôn cách xa lưỡi. Rửa dao rồi cắt thử cà chua." },
      { ten: "Mộc", han: "木", le: "Mềm mà đội được đá, vì nó cứ mọc.", ngo: "Theo một mầm cây từ lúc nứt vỏ", thu: "Đặt vài hạt đậu xanh lên bông ẩm. Mỗi sáng vẽ lại nó một lần, đủ bảy ngày." },
      { ten: "Thủy", han: "水", le: "Gặp gì theo hình nấy mà vẫn là mình.", ngo: "Ngồi cạnh suối qua một mùa mưa", thu: "Rót nước vào ba cái cốc khác hình. Nghiêng từng cốc, xem mặt nước luôn giữ điều gì." },
      { ten: "Hỏa", han: "火", le: "Muốn sáng thì phải có thứ cháy đi.", ngo: "Giữ một bếp than suốt đêm", thu: "Ngồi cạnh một cây nến tới khi nó ngắn đi một đốt tay. Nghĩ xem phần sáp ấy đã đi đâu." },
      { ten: "Thổ", han: "土", le: "Nhận hết, không chọn, rồi nuôi lại.", ngo: "Làm một thửa ruộng từ vụ này sang vụ sau", thu: "Vùi vỏ rau vào chậu đất ẩm. Ba tuần sau đào lên xem còn gì." },
    ],
  },
  {
    slug: "thien-tuong", ten: "Thiên tượng", han: "天象", tom: "Đến nhanh, đi nhanh", moTa: "Những thứ diễn ra trên trời. Khó ở chỗ chưa kịp nhìn kỹ thì đã hết.",
    alt: "Đám mây đen, tia sét đánh xuống và những dải gió cuộn.",
    dao: [
      { ten: "Phong", han: "風", le: "Không có hình, chỉ biết qua thứ nó lay động.", ngo: "Đứng trên đèo, nhắm mắt cả buổi", thu: "Buộc một sợi chỉ ở cửa sổ. Sáng, trưa, tối ghi lại nó chỉ về đâu." },
      { ten: "Lôi", han: "雷", le: "Dồn nén rất lâu, nổ ra trong chớp mắt.", ngo: "Ngồi trong nhà đếm từ lúc chớp tới lúc sấm", thu: "Ngồi trong nhà đếm giây từ lúc chớp tới lúc sấm, chia ba là ra số cây số.", href: "/cong-phap/loi-kiep-doan-the" },
      { ten: "Băng", han: "冰", le: "Đứng yên cũng là một thứ sức mạnh.", ngo: "Nhìn mặt hồ đóng băng dần từ bờ vào giữa", thu: "Đặt khay nước vào ngăn đá, cứ hai mươi phút mở ra xem nó đông từ đâu trước." },
      { ten: "Quang", han: "光", le: "Đi thẳng, tới đâu thì rõ tới đó.", ngo: "Nhìn vệt nắng lọt khe cửa dời chỗ trong ngày", thu: "Dán băng dính đánh dấu vệt nắng trên sàn, mỗi giờ một lần. Chiều nhìn lại cả hàng." },
      { ten: "Ám", han: "暗", le: "Chỗ mọi thứ về nghỉ, không phải chỗ thiếu sáng.", ngo: "Ngồi trong hang tối tới khi hết sợ", thu: "Tắt hết đèn, ngồi mười phút. Để ý lúc nào thì bắt đầu nhìn ra đồ đạc." },
    ],
  },
  {
    slug: "vo-dao", ten: "Võ đạo", han: "武道", tom: "Một món binh khí, cả đời", moTa: "Vào đạo bằng một món binh khí, và cả đời chỉ dùng món ấy.",
    alt: "Kiếm và đao bắt chéo, cây thương dựng thẳng ở giữa.",
    dao: [
      { ten: "Kiếm", han: "劍", le: "Một đường thẳng, không có nét thừa.", ngo: "Rút kiếm một vạn lần, cùng một nhát", thu: "Kẻ năm mươi đường thẳng bằng bút, không dùng thước. Khoanh đường ít run nhất, nhớ lại lúc ấy mình thở ra sao.", href: "/cong-phap/ngu-kiem-quyet" },
      { ten: "Đao", han: "刀", le: "Đã chém thì không nghĩ lại.", ngo: "Bổ củi tới khi biết trước thớ gỗ nứt đường nào", thu: "Lấy một việc nhỏ cứ lần lữa mãi, quyết trong mười giây rồi làm luôn, không tính lại." },
      { ten: "Thương", han: "槍", le: "Dài thêm một tấc, mạnh thêm một tấc.", ngo: "Đâm trúng lỗ đồng xu treo trước gió", thu: "Đứng cách ba bước ném viên giấy vào cốc. Trượt thì mỗi lần chỉ chỉnh đúng một thứ." },
      { ten: "Quyền", han: "拳", le: "Không mượn gì ngoài thân mình.", ngo: "Đứng tấn mỗi sáng, mười năm", thu: "Đứng Trạm Trang ba phút mỗi sáng, bảy ngày liền. Đói thì ăn nửa quả chuối trước.", href: "/cong-phap/tram-trang" },
      { ten: "Sát", han: "殺", le: "Biết rõ một mạng đáng giá bao nhiêu.", ngo: "Đi qua chiến trường khi trận đã tan", thu: "Ghé một nghĩa trang hay đài tưởng niệm, đọc trọn một cái tên, năm sinh và năm mất." },
    ],
  },
  {
    slug: "ky-nghe", ten: "Kỹ nghệ", han: "技藝", tom: "Tay quên, còn lại lẽ", moTa: "Làm một nghề tới tận cùng thì tay tự làm, đầu chỉ còn thấy cái lẽ.",
    alt: "Lò luyện đan ba chân có nắp, lửa cháy bên dưới.",
    dao: [
      { ten: "Đan", han: "丹", le: "Đúng vị, đúng lửa, đúng lúc. Lệch một là hỏng.", ngo: "Trông một lò đủ bốn mươi chín ngày", thu: "Luộc ba quả trứng: bảy phút, chín phút, mười một phút. Bổ ra đặt cạnh nhau.", href: "/bach-nghe/luyen-dan" },
      { ten: "Khí", han: "器", le: "Vật có tính riêng, ép thì gãy, thuận thì thành.", ngo: "Rèn lại một thanh kiếm gãy", thu: "Sửa một món đang hỏng trong nhà, như đơm cúc áo. Tìm ra vì sao nó hỏng rồi mới sửa.", href: "/bach-nghe/luyen-khi-cu" },
      { ten: "Phù", han: "符", le: "Một nét chứa trọn được một ý.", ngo: "Viết đúng một chữ, ngày nào cũng viết", thu: "Viết một chữ hai mươi lần, mỗi lần đúng một hơi thở ra. Đặt chữ đầu cạnh chữ cuối.", href: "/bach-nghe/che-phu" },
      { ten: "Trận", han: "陣", le: "Đặt đúng chỗ thì vật yếu giữ được vật mạnh.", ngo: "Xem người ta xếp đá thành vòm cầu", thu: "Dựng nhà bằng lá bài. Đổ thì xem lá nào đi trước, và nó đang đỡ những lá nào.", href: "/bach-nghe/tran-phap" },
      { ten: "Âm", han: "音", le: "Đi thẳng vào lòng người, không cần gõ cửa.", ngo: "Nghe một khúc đàn tới khi thuộc cả chỗ lặng", thu: "Nghe một bài hát quen, lần này chỉ theo một nhạc cụ từ đầu tới cuối." },
    ],
  },
  {
    slug: "long-nguoi", ten: "Lòng người", han: "人心", tom: "Ở ngay trong mình", moTa: "Đạo nằm ở trong nên không phải đi đâu tìm, cũng không trốn được.",
    alt: "Con bướm xòe cánh, dưới là vầng trăng khuyết.",
    dao: [
      { ten: "Tình", han: "情", le: "Buộc người ta lại, cũng dắt người ta về.", ngo: "Thương một người, rồi tiễn người ấy đi", thu: "Gọi cho một người thân, mười phút chỉ hỏi và nghe." },
      { ten: "Mộng", han: "夢", le: "Trong mơ ít ai biết mình đang mơ.", ngo: "Chép lại giấc mơ mỗi sáng, suốt ba năm", thu: "Để sổ cạnh gối. Mở mắt là viết ngay ba chữ còn nhớ, rồi mới ngồi dậy." },
      { ten: "Ảo", han: "幻", le: "Mắt thấy thế nào là do lòng muốn thế ấy.", ngo: "Xem trò lừa mắt, tìm cho ra chỗ giấu", thu: "Duỗi tay lấy ngón út đo vầng trăng lúc mới mọc, rồi đo lại lúc lên cao. Nó có nhỏ đi không?" },
      { ten: "Thiện", han: "善", le: "Cho đi mà không ghi sổ.", ngo: "Làm một việc tốt không ai biết, rồi quên nó", thu: "Làm giúp người cùng nhà một việc mà không nói ra. Không ai biết thì thôi." },
      { ten: "Ma", han: "魔", le: "Phần mình không chịu nhận thì nó tự đứng dậy.", ngo: "Ngồi lại với cơn giận của chính mình", thu: "Viết ra điều mình ghét nhất ở một người. Rồi hỏi: mình có nó không, vào lúc nào?", href: "/cong-phap/doan-than-quyet" },
    ],
  },
  {
    slug: "chi-cao", ten: "Chí cao", han: "至高", tom: "Đứng trên các đạo khác", moTa: "Truyện nào cũng xếp mấy đạo này trên cùng. Chưa tới Hóa Thần mà chạm vào là hại thân.",
    alt: "Bánh xe sáu nan, ở trục là vòng thái cực.",
    dao: [
      { ten: "Thời Gian", han: "時間", le: "Trôi một chiều, không đợi ai.", ngo: "Thức canh đồng hồ nước nhỏ hết một đêm", thu: "Nhắm mắt đoán đủ một phút rồi xem đồng hồ. Thử một lần lúc đang chờ, một lần lúc đang vui." },
      { ten: "Không Gian", han: "空間", le: "Xa hay gần là do cách gấp tờ giấy.", ngo: "Lạc trong trận pháp rồi tự tìm đường ra", thu: "Về nhà bằng con đường chưa đi bao giờ, rồi vẽ lại đường ấy theo trí nhớ.", href: "/bach-nghe/tran-phap#me-tung-tran" },
      { ten: "Nhân Quả", han: "因果", le: "Việc gì cũng kéo theo một cái đuôi.", ngo: "Tìm lại người mình từng giúp và từng hại", thu: "Chọn một chuyện hôm nay, hỏi vì sao năm lần liền. Câu trả lời này là câu hỏi kế tiếp." },
      { ten: "Luân Hồi", han: "輪迴", le: "Hết vòng thì về chỗ cũ, người thì không còn cũ.", ngo: "Xuống trần sống trọn một đời người thường", thu: "Chụp cùng một cái cây vào ngày đầu mỗi tháng, đủ mười hai tấm." },
      { ten: "Sinh Tử", han: "生死", le: "Hai đầu của cùng một sợi dây.", ngo: "Ở cạnh bà đỡ, rồi ở cạnh người khâm liệm", thu: "Hỏi cha mẹ hôm mình sinh ra trời thế nào. Rồi hỏi về người đã mất mà họ nhớ nhất." },
    ],
  },
];
export const SO_DAO = NHOM_DAO.reduce((n, d) => n + d.dao.length, 0);

/** Bốn bước, kể bằng một chuyện: giọt nước và hòn đá. */
export const BUOC_NGO: (Muc & { han: string; alt: string })[] = [
  { ten: "Quan", han: "觀", moTa: "Chọn một thứ rồi nhìn. Ở đây là giọt nước rơi xuống hòn đá. Nhìn tới khi thôi thấy cái mình đã biết sẵn về nó.", alt: "Đạo sĩ ngồi nhìn giọt nước từ mỏm đá nhỏ xuống một hòn đá." },
  { ten: "Nghi", han: "疑", moTa: "Hỏi một câu và giữ câu ấy trong lòng. Nước mềm, đá cứng, sao đá lại lõm? Bước này lâu nhất, có người mất trăm năm.", alt: "Vẫn cảnh ấy, trên đầu đạo sĩ là một mối dây rối, trăng đã qua nhiều kỳ tròn khuyết, đá lõm sâu hơn." },
  { ten: "Ngộ", han: "悟", moTa: "Mối rối tuột ra thành một đường thẳng. Không phải mềm hay cứng, mà là không dừng lại. Câu này ai cũng nói được, chỉ khác là giờ mình thấy.", alt: "Mối dây rối duỗi thành đường thẳng nối từ trán đạo sĩ tới giọt nước, quanh đầu tỏa sáng, hòn đá đã thủng." },
  { ten: "Chứng", han: "證", moTa: "Làm ra được. Đưa tay lên, một giọt nước đi xuyên vách đá. Chưa làm được thì mới là hiểu, chưa phải ngộ.", alt: "Đạo sĩ đứng chỉ tay, một giọt nước bay xuyên thủng tảng đá lớn." },
];
export const NHANH_CHAM: (Muc & { han: string })[] = [
  { ten: "Đốn ngộ", han: "頓悟", moTa: "Một câu nói, một tiếng chuông, thông suốt trong chớp mắt. Người kể hay quên nói rằng trước đó mình đã nghĩ mười năm." },
  { ten: "Tiệm ngộ", han: "漸悟", moTa: "Mỗi ngày hiểu thêm một chút, không có lúc nào đáng kể lại. Phần đông đi đường này." },
];

/** Cùng một đạo Hỏa ở năm độ sâu. */
export const DO_SAU: (Muc & { han: string; canhGioi: SlugCanhGioi[]; lua: string })[] = [
  { ten: "Hình", han: "形", canhGioi: ["luyen-khi"], moTa: "Bắt chước được cái dáng bên ngoài.", lua: "Nhóm được lửa, giữ được lửa." },
  { ten: "Ý cảnh", han: "意境", canhGioi: ["hoa-than"], moTa: "Lẽ của mình lộ ra ngoài, người khác cảm thấy.", lua: "Chưa ra tay, người đối diện đã thấy nóng." },
  { ten: "Lĩnh vực", han: "領域", canhGioi: ["hoa-than"], moTa: "Trong vài trượng quanh mình, lẽ ấy mạnh hơn mọi lẽ khác. Phải tới Hóa Thần viên mãn.", lua: "Bước vào ba trượng, mưa bốc thành hơi." },
  { ten: "Pháp tắc", han: "法則", canhGioi: ["luyen-hu", "hop-the"], moTa: "Không cần ở quanh mình nữa. Gọi ở đâu, lẽ ấy có ở đó.", lua: "Đốt được cả chỗ không có gì để cháy." },
  { ten: "Đạo", han: "道", canhGioi: ["dai-thua"], moTa: "Mình với lẽ ấy là một. Nói ra thì thành.", lua: "Bảo lửa đừng nóng, lửa nguội." },
];

export const CHON_DAO: Muc[] = [
  { ten: "Chọn thứ nhìn mãi không chán", moTa: "Một đạo phải nhìn cả trăm năm. Kiếm thì oai, nhưng người hợp với đất mà theo kiếm thì trăm năm sau vẫn ở bước một." },
  { ten: "Một đạo cho sâu đã", moTa: "Phần đông chỉ đi hết được một đạo. Có đi thêm thì chọn đạo gần: Hỏa với Đan, Mộc với Sinh Tử." },
  { ten: "Đừng chép của người khác", moTa: "Ngọc giản của tổ sư chỉ cho biết nên hỏi câu gì. Câu trả lời thì vẫn phải tự mình thấy." },
];
export const HAI_NGO = [
  "Ngộ nửa chừng đã đem ra dùng. Lẽ thì sai mà sức thì thật, đánh ra là trúng mình",
  "Đắm trong cảnh ngộ, thấy đẹp quá nên ngồi luôn không dậy",
  "Làm ngược đạo của mình. Tu Thiện mà giết bừa thì đạo tâm nứt, tu vi rớt theo",
];

export const NGOAI_DOI_NGO: Muc[] = [
  { ten: "Vương Dương Minh nhìn tre", moTa: "Thời trẻ ông ngồi trước khóm tre bảy ngày để tìm cái lẽ của tre, không ra, rồi đổ bệnh. Nhiều năm sau bị đày tới Long Trường, một đêm ông mới hiểu: lẽ ấy tìm ở lòng mình." },
  { ten: "Nghĩ không ra thì đi bộ", moTa: "Trong một thí nghiệm ở Đại học Stanford, người đang đi bộ nảy ra nhiều ý mới hơn người đang ngồi. Đi trong nhà cũng được." },
  { ten: "Ngộ thật hay tưởng là ngộ", moTa: "Ngộ thật thì giảng lại được cho người khác. Còn nếu nhiều đêm không ngủ mà vẫn thấy mình thông suốt hết mọi chuyện, hãy nói với người nhà và đi khám." },
];
/** Bốn bước cảm ngộ trải ra ba mươi ngày, làm được thật. */
export const BA_MUOI_NGAY: LamThu = {
  ten: "Ba mươi ngày với một cái cây",
  moTa: "Bốn bước cảm ngộ, làm trọn một vòng với cái cây trước cửa. Không có cây thì một chậu rau, một góc trời, một con mèo cũng được, miễn ngày nào cũng gặp.",
  thoiGian: "10 phút mỗi ngày, 30 ngày",
  canCo: ["Một cuốn sổ chỉ dùng cho việc này", "Một chỗ đứng cố định, đánh dấu lại"],
  buoc: [
    "Ngày 1 tới 10, Quan. Đứng đúng chỗ, nhìn mười phút, ghi một điều hôm qua chưa thấy. Ghi điều thấy, đừng ghi điều nghĩ: lá non màu đỏ, không ghi cây đẹp.",
    "Ngày 11 tới 20, Nghi. Đọc lại mười dòng, chọn một điều lạ nhất rồi đặt một câu hỏi: vì sao lá non lại đỏ? Giữ đúng câu ấy mười ngày, chưa tra sách. Mỗi ngày ghi một cách trả lời.",
    "Ngày 21 tới 29, Ngộ. Bớt nghĩ, chỉ nhìn. Ý hay tới lúc đi bộ, lúc tắm, lúc sắp ngủ, nên để sổ trong tầm tay. Giờ mới mở sách ra so.",
    "Ngày 30, Chứng. Giảng lại cho một người trong nhà, bên cạnh cái cây ấy, không cầm sổ. Hoặc trồng lại được một cây như thế.",
  ],
  xong: "Có ba mươi dòng ghi, và một câu nói được bằng lời của mình. Người nghe hỏi thêm một câu mà mình trả lời được thì đã qua bước bốn.",
};
export const GOC_TICH_DAO = [
  "Đạo vốn nghĩa là con đường. Lão Tử mượn chữ ấy để gọi cái lẽ có trước cả trời đất, rồi nói ngay ở câu đầu Đạo Đức Kinh rằng đạo mà nói ra được thì không phải đạo thường hằng. Chương bốn mươi hai viết: đạo sinh một, một sinh hai, hai sinh ba, ba sinh vạn vật.",
  "Trang Tử thì kể chuyện nghề. Người đầu bếp họ Đinh mổ trâu mười chín năm mà lưỡi dao vẫn như mới mài, vì dao chỉ đi vào chỗ trống giữa các khớp. Anh ta bảo cái mình ưa là đạo, đã vượt quá tài nghề. Kiếm đạo, đan đạo trong truyện đều nhớ tới chuyện này.",
  "Chữ ngộ đi theo đường nhà Phật. Thiền tông từng tranh cãi rất lâu xem ngộ ngay một lúc hay ngộ dần từng chút. Còn chia ra ý cảnh, lĩnh vực, pháp tắc và xếp đạo cao đạo thấp là việc của truyện đời nay, mỗi truyện một khác.",
];
