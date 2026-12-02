import { DIEU_LE_PHO_CHU_Q10, type LoaiDieuLePhoChu } from '../sources/hiep-ky-q10-pho-chu';

/**
 * A4 M2 / #443: explicit, independently authored operation/trigger/exception
 * MATRIX over ALL 31 original Q10 paragraphs.
 *
 * This is a source-reading plan, NOT 31 authorized runtime rules.
 * Exact Hán glyphs and folios are read from the preexisting pinned Q10
 * source registry; source SHA/byte comparison belongs to the oracle spec.
 *
 * Vietnamese T1 printed 835–837/PDF842–844 checked against original scans.
 * PC23 is ABSENT in Vietnamese; PC30 and PC31 retain discrepancies.
 */
export type TrangThaiChungQ10A4 =
  'SOURCE_LOCKED' | 'SEMANTIC_VERIFIED' | 'ORACLE_TESTED' | 'PRODUCTION_ENABLED';

export type PhepNguonQ10A4 =
  | 'THU_TU_PHO_CHU'
  | 'CHI_CHU_MOT_NEN'
  | 'GIU_KY_DUC_VAN_KY'
  | 'MIEN_KY_CO_DIEU_KIEN'
  | 'CHAN_NEN_THEO_KY_KHAC'
  | 'DOI_TEN_NEN'
  | 'LIEN_THONG_KHONG_CHU_KY'
  | 'LIEN_THONG_HAI_CHIEU'
  | 'CO_NEN_KHI_CAN_BANG'
  | 'GIOI_HAN_CHU_THEO_VIEC'
  | 'NGOAI_LE_CAT_GIAI_HUNG'
  | 'NGAY_THANG_DAC_BIET';

type DongNghiaNguon = readonly [
  so: number,
  phep: PhepNguonQ10A4,
  dieuKienKichHoat: string,
  anhHuongDungSu: string,
  uuTienVaNgoaiLe: string,
  mucChungNguNghia: 'SOURCE_LOCKED' | 'SEMANTIC_VERIFIED',
];

/** One entry per original paragraph in SOURCE ORDER. No scoring or day verdict. */
const BA_MUOI_MOT_PHEP_DOC: readonly DongNghiaNguon[] = [
  [
    1,
    'THU_TU_PHO_CHU',
    'Có dữ kiện Q11 theo từng việc; đã biết mức cát-hung',
    'Từng việc gốc Q11',
    'Xét Nghi/Kị gốc trước, cân nặng nhẹ sau, ngoại lệ cuối; chưa khóa ngày',
    'SEMANTIC_VERIFIED',
  ],
  [
    2,
    'CHI_CHU_MOT_NEN',
    'Cả 宣政事 và 布政事 đều có Nghi',
    '宣政事;布政事',
    'Chỉ ghi 宣政事; không tạo thêm Nghi mới',
    'SEMANTIC_VERIFIED',
  ],
  [
    3,
    'CHI_CHU_MOT_NEN',
    'Cả 營建宮室 và 修宮室 đều có Nghi',
    '營建宮室;修宮室',
    'Chỉ ghi 營建宮室; không nhập mọi sửa chữa vào xây cung',
    'SEMANTIC_VERIFIED',
  ],
  [
    4,
    'GIU_KY_DUC_VAN_KY',
    'Cát đủ thắng hung/從宜不從忌',
    'Việc 遇徳猶忌',
    'Việc Đức vẫn Kị phải tiếp tục ghi Kị; không bỏ Kị theo cờ có Đức',
    'SEMANTIC_VERIFIED',
  ],
  [
    5,
    'GIU_KY_DUC_VAN_KY',
    'Cát-hung cân/不註宜亦不註忌',
    'Việc 遇徳猶忌',
    'Đây là nhánh tiền đề khác PC04; vẫn ghi Kị riêng',
    'SEMANTIC_VERIFIED',
  ],
  [
    6,
    'MIEN_KY_CO_DIEU_KIEN',
    '徳合赦願月恩四相時徳等日, đúng phạm vi nguồn',
    '進人口;安牀;經絡;醖釀;開市;立劵交易;納財;開倉庫出貨財',
    'Không ghi Kị có điều kiện; gặp 徳猶忌 hoặc 從忌不從宜 thì vẫn Kị',
    'SEMANTIC_VERIFIED',
  ],
  [
    7,
    'CHAN_NEN_THEO_KY_KHAC',
    '天狗寅日 Kị 祭祀',
    '求福;祈嗣',
    'Không ghi Nghi; không đồng nhất với việc nguồn 祈福/求嗣 khi chưa đối chiếu tên',
    'SOURCE_LOCKED',
  ],
  [
    8,
    'CHAN_NEN_THEO_KY_KHAC',
    '夘日 Kị 穿井; 壬日 Kị 開渠',
    '開渠;穿井',
    'Hai hướng độc lập, không tự hoán đổi Can/Chi',
    'SOURCE_LOCKED',
  ],
  [
    9,
    'CHAN_NEN_THEO_KY_KHAC',
    '巳日 Kị 出行',
    '出師;遣使',
    'Chặn Nghi hai việc theo đúng ngày Tị, không Kị mọi việc',
    'SOURCE_LOCKED',
  ],
  [
    10,
    'CHAN_NEN_THEO_KY_KHAC',
    '酉日 Kị 宴㑹',
    '慶賜賞賀',
    'Chặn Nghi mừng thưởng, không bổ sung Kị của mừng thưởng',
    'SOURCE_LOCKED',
  ],
  [
    11,
    'CHAN_NEN_THEO_KY_KHAC',
    '丁日 Kị 剃頭',
    '整容',
    'Chặn Nghi chỉnh dung, không bổ sung Kị nếu thiếu nguồn',
    'SOURCE_LOCKED',
  ],
  [
    12,
    'LIEN_THONG_KHONG_CHU_KY',
    '吉凶相抵 không Kị 祈福',
    '求嗣',
    'Theo quan hệ một chiều; không biến 不註忌 thành Nên',
    'SOURCE_LOCKED',
  ],
  [
    13,
    'CHAN_NEN_THEO_KY_KHAC',
    'Kị 詔命公卿招賢',
    '施恩封拜;舉正直;襲爵受封',
    'Không ghi Nghi những việc liên đới',
    'SOURCE_LOCKED',
  ],
  [
    14,
    'CHAN_NEN_THEO_KY_KHAC',
    'Kị 施恩封拜/舉正直/襲爵受封',
    '詔命公卿招賢',
    'Không ghi Nghi lệnh gọi công khanh, khác PC13',
    'SOURCE_LOCKED',
  ],
  [
    15,
    'DOI_TEN_NEN',
    'Đã có Nghi 宣政事 và gặp 往亡',
    '宣政事;布政事',
    'Đổi 宣 thành 布; không biến thành hai Nghi',
    'SOURCE_LOCKED',
  ],
  [
    16,
    'DOI_TEN_NEN',
    '月厭 Kị 行幸/上官; hoặc Nghi 宣政事',
    '頒詔;施恩封拜;詔命公卿招賢;舉正直;宣政事;布政事',
    'Không ghi Nghi nhóm công chức; nếu 宣 hợp thì đổi sang 布',
    'SOURCE_LOCKED',
  ],
  [
    17,
    'LIEN_THONG_KHONG_CHU_KY',
    '吉凶相抵 không Kị 結婚姻',
    '冠帶;納采問名;嫁娶;進人口',
    'Đức vẫn Kị phải ghi Kị; không mặc nhiên có Nghi',
    'SOURCE_LOCKED',
  ],
  [
    18,
    'LIEN_THONG_KHONG_CHU_KY',
    '吉凶相抵 không Kị 嫁娶',
    '冠帶;結婚姻;納采問名;進人口;般移;安牀',
    'Đức vẫn Kị; 不將, 亥日, 厭對, 八專, 四忌, 四窮 theo phạm vi riêng',
    'SEMANTIC_VERIFIED',
  ],
  [
    19,
    'LIEN_THONG_HAI_CHIEU',
    '吉凶相抵 không Kị 般移 hoặc 安牀',
    '般移;安牀',
    'Hai hướng; Đức vẫn Kị giữ Kị',
    'SEMANTIC_VERIFIED',
  ],
  [
    20,
    'LIEN_THONG_KHONG_CHU_KY',
    '吉凶相抵 không Kị 解除',
    '整容;剃頭;整手足甲',
    'Đức vẫn Kị giữ Kị',
    'SOURCE_LOCKED',
  ],
  [
    21,
    'LIEN_THONG_KHONG_CHU_KY',
    '吉凶相抵 không Kị 修造動土豎柱上梁',
    '修宮室;繕城郭;築隄防;修倉庫;鼓鑄;苫葢;修置產室;開渠;穿井;安碓磑;補垣塞穴;修飾垣牆;平治道塗;破屋壞垣',
    'Đức vẫn Kị giữ Kị; nhóm chữ gộp không phải một Q11 mới',
    'SOURCE_LOCKED',
  ],
  [
    22,
    'LIEN_THONG_HAI_CHIEU',
    '吉凶相抵 không Kị của từng cạnh 開市/立劵交易/納財',
    '開市;立劵交易;納財',
    'Ba cạnh/hai hướng có điều kiện, không trộn PC23',
    'SEMANTIC_VERIFIED',
  ],
  [
    23,
    'LIEN_THONG_KHONG_CHU_KY',
    '吉凶相抵 không Kị 開市/立劵交易',
    '開倉庫出貨財',
    'Gặp 專忌 vẫn ghi Kị; nguyên khoản bị lược ở bản Việt, CHẶN dùng như song bản',
    'SOURCE_LOCKED',
  ],
  [
    24,
    'LIEN_THONG_HAI_CHIEU',
    '吉凶相抵 không Kị 牧養 hoặc 納畜',
    '牧養;納畜',
    'Hai hướng chỉ bỏ ghi Kị; không thêm Nghi',
    'SOURCE_LOCKED',
  ],
  [
    25,
    'CO_NEN_KHI_CAN_BANG',
    '吉凶相抵 CÓ Nghi 安葬 hoặc 啟攢',
    '安葬;啟攢',
    'Có Nghi mới không ghi Kị việc đối ứng; không dùng cờ không Kị thay CÓ Nghi',
    'SEMANTIC_VERIFIED',
  ],
  [
    26,
    'GIOI_HAN_CHU_THEO_VIEC',
    '土府/土符/地囊 đang khớp',
    '補垣;塞穴',
    'Chỉ ghi Kị 補垣, không ghi Nghi 塞穴',
    'SOURCE_LOCKED',
  ],
  [
    27,
    'GIOI_HAN_CHU_THEO_VIEC',
    '開日',
    '破土;安葬;啟攢',
    'Không ghi Nghi/Kị trừ khi có Kị theo ngoại lệ khác',
    'SOURCE_LOCKED',
  ],
  [
    28,
    'GIOI_HAN_CHU_THEO_VIEC',
    '四忌 hoặc 四窮; gặp 鳴吠/鳴吠對',
    '安葬;破土;啟攢',
    'Chỉ Kị 安葬; cũng không Nghi hai việc khác khi gặp hai thần hót',
    'SOURCE_LOCKED',
  ],
  [
    29,
    'NGOAI_LE_CAT_GIAI_HUNG',
    '天吏/大時 không luận tử/bại',
    'Toàn việc trong phạm vi nguồn',
    'Gặp 四廢 hoặc 嵗薄逐陣 thì vẫn luận tử/bại',
    'SOURCE_LOCKED',
  ],
  [
    30,
    'NGOAI_LE_CAT_GIAI_HUNG',
    '嵗薄逐陣日',
    'Việc được Nghi theo nguyên bản',
    'Theo Kị 月厭 Hán nhưng bản Việt ghi Nguyệt kiến: GIỮ KHÁC BIỆT, không tự xóa',
    'SOURCE_LOCKED',
  ],
  [
    31,
    'NGAY_THANG_DAC_BIET',
    '8 cặp tháng-Can Chi Hán + 徳合與赦願 hội đủ',
    '諸事',
    'Hán có 七月戊申 bị lược ở Việt; không suy cặp ngày thành đủ điều kiện mọi việc không Kị',
    'SOURCE_LOCKED',
  ],
] as const;

export interface DongMaTranQ10A4 {
  so: number;
  maKhoan: string;
  hanWyg: readonly string[];
  nguyenVanHan: string;
  vietTrangIn: number | null;
  vietPdfTrang: number | null;
  nguonViet: 'DA_DOI_CHIEU_VIET_HAN' | 'BI_LUOC_KHOAN';
  saiKhacIds: readonly string[];
  phep: PhepNguonQ10A4;
  loaiNguonHienCo: LoaiDieuLePhoChu;
  dieuKienKichHoat: string;
  anhHuongDungSu: string;
  uuTienVaNgoaiLe: string;
  trangThai: TrangThaiChungQ10A4;
  /** No paragraph presently holds a complete independent day oracle. */
  oracleNgay: false;
  productionEnabled: false;
  duocPhepPhoChu: false;
}

/** Human-authored semantics + existing SOURCE-LOCKED original glyph/folio. */
export const MA_TRAN_Q10_A4: readonly Readonly<DongMaTranQ10A4>[] = Object.freeze(
  BA_MUOI_MOT_PHEP_DOC.map(
    ([so, phep, dieuKienKichHoat, anhHuongDungSu, uuTienVaNgoaiLe, trangThai]) => {
      const source = DIEU_LE_PHO_CHU_Q10[so - 1];
      if (
        !source ||
        source.so !== so ||
        source.ma !== 'Q10:PHO_CHU_' + String(so).padStart(2, '0')
      ) {
        throw new Error('A4 M2: mất khoản/hàng gốc Q10 thứ ' + so);
      }
      return Object.freeze({
        so,
        maKhoan: source.ma,
        hanWyg: source.trangHan,
        nguyenVanHan: source.nguyenVanHan,
        vietTrangIn: source.banDichViet ? null : source.trangViet,
        vietPdfTrang: source.banDichViet ? null : source.trangViet + 7,
        nguonViet: source.banDichViet
          ? ('BI_LUOC_KHOAN' as const)
          : ('DA_DOI_CHIEU_VIET_HAN' as const),
        saiKhacIds: source.saiKhacIds ?? [],
        phep,
        loaiNguonHienCo: source.loai,
        dieuKienKichHoat,
        anhHuongDungSu,
        uuTienVaNgoaiLe,
        trangThai,
        oracleNgay: false as const,
        productionEnabled: false as const,
        duocPhepPhoChu: false as const,
      });
    },
  ),
);
