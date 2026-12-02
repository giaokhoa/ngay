export type LoaiSaiKhacNguonHan =
  | 'VIET_HAN_NOI_DUNG'
  | 'VIET_TOC_TIEU_DE'
  | 'TRUYEN_BAN'
  | 'TRANSCRIPTION_GLYPH'
  | 'TRANSCRIPTION_OMISSION'
  | 'INTERNAL_SOURCE_TENSION'
  | 'SOURCE_CORRECTION';

export interface SaiKhacNguonHan {
  ma: string;
  loai: LoaiSaiKhacNguonHan;
  quyen: number;
  muc: string;
  anchorHan: string;
  moTa: string;
  chinhSachProduction: string;
}

export const SAI_KHAC_NGUON_HAN: readonly SaiKhacNguonHan[] = [
  {
    ma: 'Q10_PHO_CHU_PC30_VIET_NGUYET_KIEN_HAN_NGUYET_YEM',
    loai: 'VIET_HAN_NOI_DUNG',
    quyen: 10,
    muc: '鋪註條例・第30款',
    anchorHan: 'KR3g0051_WYG_010-77a',
    moTa:
      'Hán Q10 PC30 WYG_010-77a chép 凡嵗薄逐陣日所宜事照月厭所忌刪所忌仍從本日, tức nguyên chữ 月厭 (Nguyệt Yếm). ' +
      'Ảnh gốc Việt Tập I trang in 837 / PDF 844 ghi rõ “kị của Nguyệt kiến mà xóa bỏ”; đây là chữ Kiến, không phải Yếm. ' +
      'Hai thuật ngữ 月建 (Nguyệt Kiến) và 月厭 (Nguyệt Yếm) không được normalize thành cùng một Kị.',
    chinhSachProduction:
      'Chặn nguồn Q10 PC30 cho đến khi phân giải chứng bản Việt-Hán; giữ nguyên cả hai tên và lời văn. ' +
      'Không chạy phép xóa Kị nào theo Nguyệt Kiến hoặc Nguyệt Yếm từ PC30, không sửa bản Việt thành Yếm, ' +
      'không cấp oracle cân/giảm Kị hoặc kết luận ngày.',
  },

  {
    ma: 'Q10_PHO_CHU_PC31_VIET_THIEU_THANG_BAY_MAU_THAN',
    loai: 'VIET_HAN_NOI_DUNG',
    quyen: 10,
    muc: '鋪註條例・第31款',
    anchorHan: 'KR3g0051_WYG_010-77a',
    moTa: 'Hán Q10 PC31 có tám cặp, gồm 七月戊申 (tháng bảy Mậu Thân). Bản Việt Tập I trang in 837/PDF 844 có BẢY cặp: tháng hai Giáp Tuất, tư Bính Thân, sáu Giáp Tý, tám Canh Thìn, chín Tân Mão, mười Giáp Tý, chạp Giáp Tý; nhảy thẳng tháng sáu sang tháng tám. Trang kế tiếp in 838/PDF 845 đã sang Gợi ý; không có cặp tháng bảy ở trang tiếp theo.',
    chinhSachProduction:
      'Giữ cả hai bản nguyên dạng và ghi sai khác cấp từng cặp; không bịa bản dịch cho 七月戊申, không lấy 8 cặp Hán làm 8 cặp chung Việt/Hán, KHÔNG cấp ngoại lệ xóa Kị Q10 PC31 (cả phép đồng hội Đức Hợp/Xá/Nguyện chưa chứng).',
  },
  {
    ma: 'Q10_PHO_CHU_PC23_VIET_OMISSION',
    loai: 'VIET_HAN_NOI_DUNG',
    quyen: 10,
    muc: '鋪註條例・第23款',
    anchorHan: 'KR3g0051_WYG_010-76a',
    moTa:
      'Hán Q10 khoản 23: 凡吉凶相抵不註忌開市立劵交易亦不註忌開倉庫出貨財如遇專忌之日則仍註忌. ' +
      'Tập I Việt trang in 837 (PDF trang 844) chuyển từ đoạn khai trương/khế ước/nạp tài (Q10 PC22) ' +
      'thẳng sang mục dưỡng/nạp súc (PC24); trang in 836 (PDF 843) cũng không có khoản khai kho và 專忌 tương ứng. ' +
      'Trang 837 là anchor khảo sát chỗ lược, KHÔNG phải nguồn Việt chứng thực nội dung PC23.',
    chinhSachProduction:
      'Giữ nguyên Hán PC23 để nghiên cứu, nhưng chặn source admission và runtime PC23. ' +
      'Không chế một bản dịch hay gán trang Việt 837 làm verified per-clause source. ' +
      'Chưa giải phép gộp 開市立劵交易 hoặc tập 專忌; phải có oracle độc lập trước khi nạp Q10.',
  },
  {
    ma: 'Q11_TRANG_TRI_TUONG_VIET_THIEU_BINH_NHAT',
    loai: 'VIET_HAN_NOI_DUNG',
    quyen: 11,
    muc: '修飾垣墻',
    anchorHan: 'KR3g0051_WYG_011-22b..23a / KR3g0051_WYG_010-19a',
    moTa: 'Hán Q11 修飾垣墻 ghi 宜平日; Hán Q10 平日 cũng ghi trực tiếp 宜修飾垣墻平治道塗. Exact Việt Tập I p.859 chỉ in dòng Kị của “Trang trí tường”, lược toàn bộ dòng Nên.',
    chinhSachProduction:
      'Giữ Bình nhật là Nên Trang trí tường theo Hán Q11 + Q10 đồng thuận. Không gắn bản Việt p.859 làm provenance cho riêng rule Nên; giữ omission trong discrepancy registry.',
  },
  {
    ma: 'Q11_GIAI_TRU_VIET_THEM_THIEN_NGUYEN',
    loai: 'VIET_HAN_NOI_DUNG',
    quyen: 11,
    muc: '解除',
    anchorHan: 'KR3g0051_WYG_011-15a / KR3g0051_WYG_010-11b..12a',
    moTa: 'Exact Việt Tập I p.852 (working scan PDF page 859) in Thiên Nguyện trong dòng Nên Giải trừ. Hán Q11 解除 không có 天願; Q10 mục 天願 còn nói thẳng “不用以解除療病者療解無取合義”.',
    chinhSachProduction:
      'Không dùng Thiên Nguyện như Nên Giải trừ. Production theo Hán Q11 + Q10; giữ mục Việt p.852 như discrepancy có regression, không normalize ngầm bản scan Việt.',
  },
  {
    ma: 'Q11_TE_TU_VIET_THIEU_PHUC_SINH',
    loai: 'VIET_HAN_NOI_DUNG',
    quyen: 11,
    muc: '祭祀',
    anchorHan: 'KR3g0051_WYG_011-6a',
    moTa: 'Hán Q11 祭祀 ghi liền 普護、福生、聖心、益後、續世 trong dòng 宜. Exact Việt Tập I p.844 (working scan PDF page 850) in Phổ Hộ rồi nhảy sang Thánh Tâm, thiếu Phúc Sinh.',
    chinhSachProduction:
      'Production giữ Phúc Sinh là Nên Tế tự theo Hán Q11 + Q6 福生 source-lock. Các mục còn lại dùng Việt/Hán đồng thuận; không normalize ngầm bản scan Việt.',
  },
  {
    ma: 'Q11_QUAN_DAI_VIET_THEM_BE_NHAT',
    loai: 'VIET_HAN_NOI_DUNG',
    quyen: 11,
    muc: '冠帶',
    anchorHan: 'KR3g0051_WYG_011-11a / KR3g0051_WYG_010-37b..38a',
    moTa: 'Exact Việt Tập I p.848 in thêm “ngày Bế” trong Kị Quan đới. Hán Q11 冠帶 không có 閉日; mục 閉日 của cả Việt Q10 p.797 và Hán Q10 cũng không liệt kê 冠帶.',
    chinhSachProduction:
      'Không dùng Bế nhật như blocker Quan đới. Production theo Hán Q11 và Q10 Việt/Hán đồng thuận; giữ p.848 như discrepancy source có regression, không normalize ngầm bản scan Việt.',
  },
  {
    ma: 'Q11_PHA_NHA_GLYPH_HUAI',
    loai: 'TRANSCRIPTION_GLYPH',
    quyen: 11,
    muc: '破屋壊垣',
    anchorHan: 'KR3g0051_WYG_011-23a',
    moTa:
      'Q11 Hán WYG_011-23a ghi 破屋壊垣 (壊); chữ 壞 trong legacy rules và ' +
      'nhiều đoạn Hán Quyển 10 là dị thể glyph, không phải hai hoạt động khác nhau. ' +
      'Việt Tập I p860 ghi “Phá nhà, hủy tường”.',
    chinhSachProduction:
      'Chứng nguồn Q11 khóa tên Hán chính xác 破屋壊垣; không gộp ngầm toàn cục ' +
      '壊/壞 hay thay đổi nghĩa các điều kiện Nghi/Kị, Q10 vẫn dùng chữ nguồn riêng.',
  },
  {
    ma: 'Q11_CHAT_CAY_VIET_THIEU_NGUYET_YEM',
    loai: 'VIET_HAN_NOI_DUNG',
    quyen: 11,
    muc: '伐木',
    anchorHan: 'KR3g0051_WYG_011-23b',
    moTa:
      'Exact Việt Tập I p860 (PDF867), mục “Chặt cây, đốn gỗ”, chỉ in ba Kị Nguyệt kiến, ' +
      'Nguyệt phá, Sinh khí. Hán Q11 伐木 có nguyên dòng 忌月建月破月厭生氣, ghi thêm 月厭 Nguyệt yếm.',
    chinhSachProduction:
      'Giữ cả bốn chữ Kị Hán trong source-only contract; không sửa giả bản Việt p860 hoặc ' +
      'tự xóa 月厭. Chưa có oracle Sinh khí và mệnh đề Nghi mùa vụ kết hợp nên UNKNOWN, ' +
      'không phát hành ngày tốt/xấu hoặc mở Quyển 10.',
  },
  {
    ma: 'Q11_XUAT_HANH_NGUYET_YEM',
    loai: 'VIET_HAN_NOI_DUNG',
    quyen: 11,
    muc: '行幸遣使〈出行同〉',
    anchorHan: 'KR3g0051_WYG_011-11a..11b',
    moTa: 'Hán Q11 có 月厭 trong dòng 忌; bản Việt Q11 p.849 không in Nguyệt Yếm.',
    chinhSachProduction:
      'Giữ exact Q11 Việt 16 Nên/15 Kị; Nguyệt Yếm đứng riêng như blocker Q10 có provenance Q10, không normalize ngầm Q11.',
  },
  {
    ma: 'Q5_VUONG_QUAN_LATER_SWAP',
    loai: 'TRUYEN_BAN',
    quyen: 5,
    muc: '王官守相民日',
    anchorHan: 'KR3g0051_WYG_005-34b..36a',
    moTa: 'Lịch lệ ghi 王日 Xuân Dần/Hạ Tỵ/Thu Thân/Đông Hợi và 官日 Xuân Mão/Hạ Ngọ/Thu Dậu/Đông Tý; hậu nhân đổi hai vị trí cho nhau.',
    chinhSachProduction:
      'Theo phần 按 của Hiệp Kỷ: giữ thuyết cũ cho Vương Nhật, không dùng swap hậu truyền.',
  },
  {
    ma: 'Q5_O_PHE_OLD_14_VS_FINAL_13',
    loai: 'SOURCE_CORRECTION',
    quyen: 5,
    muc: '鳴吠日',
    anchorHan: 'KR3g0051_WYG_005-64b..69b',
    moTa: 'Phần đầu chép danh sách truyền cũ 14 ngày; 起例/立成 cuối mục sửa thành 13 ngày và chỉ rõ 庚寅/壬寅 bị xếp nhầm, 甲午 phải thuộc 鳴吠.',
    chinhSachProduction: 'Dùng final 起例/立成 13 ngày; test negative 庚寅/壬寅 và positive 甲午.',
  },
  {
    ma: 'Q5_TRONG_NHAT_JI_SI_GLYPH',
    loai: 'TRANSCRIPTION_GLYPH',
    quyen: 5,
    muc: '重日',
    anchorHan: 'KR3g0051_WYG_005-56b..57a',
    moTa: 'Kanripo/Wikisource transcription có câu “重日者己亥二日也”, nhưng ngay phần giải thích đối xứng 巳 là cực dương với 亥 là cực âm; bản Việt cũng dùng Tỵ/Hợi.',
    chinhSachProduction:
      'Resolve theo ngữ cảnh thành 巳/亥 (Tỵ/Hợi). Không coi chữ 己 trong transcription online là Can Kỷ.',
  },
  {
    ma: 'Q15_KY_MAO_KANRIPO_JI_AS_SI',
    loai: 'TRANSCRIPTION_GLYPH',
    quyen: 15,
    muc: '己卯年表',
    anchorHan: 'KR3g0051_WYG_014-27a',
    moTa: 'Kanripo chép row title 太嵗巳卯; exact Việt Tập II p82 in Thái Tuế Kỷ Mão, đúng vị trí 己卯 trong 60 hoa giáp.',
    chinhSachProduction:
      'Normalize row title thành 己卯 khi xây annual-table oracle; không coi 巳卯 là Can-Chi hợp lệ.',
  },
  {
    ma: 'Q16_KY_SUU_KANRIPO_JI_AS_SI',
    loai: 'TRANSCRIPTION_GLYPH',
    quyen: 16,
    muc: '己丑年表',
    anchorHan: 'KR3g0051_WYG_015-27a',
    moTa: 'Kanripo chép row title 太歲巳丑; exact Việt Tập II p133 in Thái Tuế Kỷ Sửu, đúng vị trí 己丑.',
    chinhSachProduction:
      'Normalize row title thành 己丑 khi xây annual-table oracle; giữ raw transcription trong provenance.',
  },
  {
    ma: 'Q17_KY_HOI_KANRIPO_JI_AS_SI',
    loai: 'TRANSCRIPTION_GLYPH',
    quyen: 17,
    muc: '己亥年表',
    anchorHan: 'KR3g0051_WYG_016-27a',
    moTa: 'Kanripo chép row title 太歲巳亥; exact Việt Tập II p184 in Thái Tuế Kỷ Hợi, đúng vị trí 己亥.',
    chinhSachProduction:
      'Normalize row title thành 己亥 khi xây annual-table oracle; giữ raw transcription trong provenance.',
  },
  {
    ma: 'Q34_THOI_KHAC_PHUONG_VI_DO_OMITTED',
    loai: 'VIET_HAN_NOI_DUNG',
    quyen: 34,
    muc: '時刻方位圖',
    anchorHan: 'KR3g0051_WYG_033-47a..48a',
    moTa: 'Hán Q34 có 時刻方位圖 và 太陽到方圖 riêng. Exact Việt Tập II chỉ in “Đồ hình Thái dương đến phương” p818 rồi sang bảng p820; 時刻方位圖 bị lược.',
    chinhSachProduction:
      'Nếu implement solar/spatial time-direction layer, giữ 時刻方位圖 từ Hán như source riêng; không giả rằng bản Việt có đồ này.',
  },
  {
    ma: 'Q35_QIMEN_SANYUAN_OMITTED',
    loai: 'VIET_HAN_NOI_DUNG',
    quyen: 35,
    muc: '竒門三元',
    anchorHan: 'KR3g0051_WYG_034-52a..62b',
    moTa: 'Hán Q35 có section 竒門三元 dài sau 吉將加時. Exact Việt Tập II kết thúc Q35 sau “Cát tướng gia thêm vào giờ” rồi sang Q36; toàn section này bị lược.',
    chinhSachProduction:
      'Q35 vẫn CHUA_IMPLEMENT. Nếu mở Qimen, dùng Hán section làm source; không claim Việt double-entry cho 竒門三元.',
  },
  {
    ma: 'Q36_LUC_DAO_TOC_THIEN_DAO',
    loai: 'VIET_TOC_TIEU_DE',
    quyen: 36,
    muc: '六道',
    anchorHan: 'KR3g0051_WYG_035-54a..55b',
    moTa: 'TOC Việt exact mục 24 in “Thiên đạo”, nhưng thân bài p982 in “Lục đạo (sáu con đường)” và nội dung khớp Hán 六道.',
    chinhSachProduction:
      'Xem “Thiên đạo” ở TOC là typo title; canonical identity của section là Lục Đạo/六道, không tạo factor Thiên Đạo riêng.',
  },
  {
    ma: 'Q7_NGU_BAT_NGO_COMMENTARY_VS_Q32_TABLE',
    loai: 'INTERNAL_SOURCE_TENSION',
    quyen: 7,
    muc: '五不遇',
    anchorHan: 'KR3g0051_WYG_007-38b..39a / KR3g0051_WYG_031-2a..29a',
    moTa: 'Q7 biện rằng nếu chi giờ tương sinh với nhật Can/Chi thì lại không phải 五不遇, thậm chí nêu ngày Thổ gặp giờ Dần/Mão. Nhưng bảng vận hành Q32 六十日時辰定局 vẫn đánh 五不遇 theo các cặp Can cố định, gồm Mậu nhật giờ Dần; exact Việt Q32 cũng in như vậy.',
    chinhSachProduction:
      'Selected-hour theo Q32 operational table: giữ mapping Can ngày → giờ Ngũ Bất Ngộ hiện tại. Không tự thêm branch-khắc và không tự triệt theo tàng khí từ lời biện Q7; tension phải được giữ công khai trong provenance cho tới khi có source rule rõ hơn.',
  },
  {
    ma: 'Q32_KY_HOI_KANRIPO_JI_AS_SI',
    loai: 'TRANSCRIPTION_GLYPH',
    quyen: 32,
    muc: '六十日時辰定局・己亥日',
    anchorHan: 'KR3g0051_WYG_031-17a..17b',
    moTa: 'Kanripo text chép header 巳亥日十二時. Exact Việt Tập II p667–668 in Kỷ Hợi; vị trí trong vòng 60 ngày cũng bắt buộc là 己亥. Hai giờ Sửu/Hợi đều giữ Ngũ Bất Ngộ.',
    chinhSachProduction:
      'Normalize header thành 己亥 khi xây Q32 machine oracle; giữ raw 巳亥 chỉ trong provenance transcription.',
  },
  {
    ma: 'Q32_NHAM_TY_KANRIPO_ROW_OMITTED',
    loai: 'TRANSCRIPTION_OMISSION',
    quyen: 32,
    muc: '六十日時辰定局・壬子日',
    anchorHan: 'KR3g0051_WYG_031-23a',
    moTa: 'Kanripo text nhảy trực tiếp từ 辛亥 sang 癸丑, thiếu toàn row 壬子. Exact Việt Tập II p671–672 có đầy đủ Nhâm Tý; giờ Thân in Thanh Long / Ngũ Bất Ngộ. Registry chỉ kết luận text transcription bị thiếu, không kết luận ảnh WYG gốc thiếu row.',
    chinhSachProduction:
      'Khôi phục 壬子 theo exact Việt + thứ tự 60 Can-Chi khi xây Q32 oracle; không coi khoảng trống Kanripo text là nghiệp vụ “không có ngày”.',
  },
  {
    ma: 'Q10_KIEP_SAT_TI_HOI_RELIEF_PAIR',
    loai: 'SOURCE_CORRECTION',
    quyen: 10,
    muc: '劫煞',
    anchorHan: 'KR3g0051_WYG_010',
    moTa: 'Nhánh tháng Tỵ/Hợi dùng Thiên Đức + Nguyệt Đức Hợp; matrix cũ từng đảo thành Nguyệt Đức + Thiên Đức Hợp.',
    chinhSachProduction:
      'Dùng cặp source-exact Thiên Đức + Nguyệt Đức Hợp ở mọi vertical shared Q10.',
  },
];

export function laySaiKhacNguonHan(ma: string): SaiKhacNguonHan | undefined {
  return SAI_KHAC_NGUON_HAN.find((item) => item.ma === ma);
}
