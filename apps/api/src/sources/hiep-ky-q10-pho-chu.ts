import { LoaiNguon } from './source-reference';
import { MucNguonHiepKy, kiemTraDanhMucNguonHiepKy } from './hiep-ky-section';

/**
 * Q10 鋪註條例, bản Kanripo WYG đúng commit đã pin.
 * Chép thành 30 khoản bắt đầu 凡 + 1 khoản kết thúc về ngày đặc biệt.
 * Đối chiếu nguyên mục Việt Tập I trang in 835–837, PDF 842–844.
 *
 * Đây là INVENTORY có nguồn, chưa phải 31 phép runtime đã được chứng thực.
 * Phân loại 'loai' là ngữ nghĩa kỹ thuật tạm thời, không phải mục lục cổ.
 */
export type LoaiDieuLePhoChu =
  | 'NGUYEN_TAC'
  | 'GOP_NEN'
  | 'GIU_KY_NGOAI_LE'
  | 'KHONG_CHU_NEN'
  | 'DOI_MUC_CHU'
  | 'LIEN_THONG'
  | 'GIOI_HAN_CHU'
  | 'NGOAI_LE_KY'
  | 'NGAY_NGOAI_LE';

export interface DieuLePhoChuQ10 {
  so: number;
  ma: string;
  /** Vị trí mục gần nhất trong bản Việt; không tự chứng nhận câu cùng số khoản. */
  trangViet: number;
  trangHan: readonly string[];
  /** Một số câu Hán không có mệnh đề Việt tương ứng: không cấp source ref giả. */
  banDichViet?: 'BI_LUOC_KHOAN';
  saiKhacIds?: readonly string[];
  loai: LoaiDieuLePhoChu;
  nguyenVanHan: string;
}

export const DIEU_LE_PHO_CHU_Q10: readonly DieuLePhoChuQ10[] = [
  {
    so: 1,
    ma: 'Q10:PHO_CHU_01',
    trangViet: 835,
    trangHan: ['73b'],
    loai: 'NGUYEN_TAC',
    nguyenVanHan:
      '凡鋪註萬年書通書先依用事次第察其所宜忌之日於某日下註宜某事某日下註忌某事次按宜忌較量其吉凶之輕重以定去取',
  },
  {
    so: 2,
    ma: 'Q10:PHO_CHU_02',
    trangViet: 835,
    trangHan: ['73b'],
    loai: 'GOP_NEN',
    nguyenVanHan: '凡宜宣政事布政事之日止註宜宣政事',
  },
  {
    so: 3,
    ma: 'Q10:PHO_CHU_03',
    trangViet: 835,
    trangHan: ['73b'],
    loai: 'GOP_NEN',
    nguyenVanHan: '凡宜營建宫室修宫室之日止註宜營建宫室',
  },
  {
    so: 4,
    ma: 'Q10:PHO_CHU_04',
    trangViet: 835,
    trangHan: ['73b'],
    loai: 'GIU_KY_NGOAI_LE',
    nguyenVanHan: '凡吉足勝凶從宜不從忌者如遇徳猶忌之事則仍註忌',
  },
  {
    so: 5,
    ma: 'Q10:PHO_CHU_05',
    trangViet: 835,
    trangHan: ['74a'],
    loai: 'GIU_KY_NGOAI_LE',
    nguyenVanHan: '凡吉凶相抵不註宜亦不註忌者如遇徳猶忌之事則仍註忌',
  },
  {
    so: 6,
    ma: 'Q10:PHO_CHU_06',
    trangViet: 835,
    trangHan: ['74a'],
    loai: 'GIU_KY_NGOAI_LE',
    nguyenVanHan:
      '凡徳合赦願月恩四相時徳等日不註忌進人口安牀經絡醖釀開市立劵交易納財開倉庫出貨財如遇徳猶忌及從忌不從宜之日則仍註忌',
  },
  {
    so: 7,
    ma: 'Q10:PHO_CHU_07',
    trangViet: 835,
    trangHan: ['74a'],
    loai: 'KHONG_CHU_NEN',
    nguyenVanHan: '凡天狗寅日忌祭祀不註宜求福祈嗣',
  },
  {
    so: 8,
    ma: 'Q10:PHO_CHU_08',
    trangViet: 835,
    trangHan: ['74a'],
    loai: 'KHONG_CHU_NEN',
    nguyenVanHan: '凡夘日忌穿井不註宜開渠壬日忌開渠不註宜穿井',
  },
  {
    so: 9,
    ma: 'Q10:PHO_CHU_09',
    trangViet: 835,
    trangHan: ['74a'],
    loai: 'KHONG_CHU_NEN',
    nguyenVanHan: '凡巳日忌出行不註宜出師遣使',
  },
  {
    so: 10,
    ma: 'Q10:PHO_CHU_10',
    trangViet: 835,
    trangHan: ['74b'],
    loai: 'KHONG_CHU_NEN',
    nguyenVanHan: '凡酉日忌宴㑹亦不註宜慶賜賞賀',
  },
  {
    so: 11,
    ma: 'Q10:PHO_CHU_11',
    trangViet: 835,
    trangHan: ['74b'],
    loai: 'KHONG_CHU_NEN',
    nguyenVanHan: '凡丁日忌剃頭亦不註宜整容',
  },
  {
    so: 12,
    ma: 'Q10:PHO_CHU_12',
    trangViet: 836,
    trangHan: ['74b'],
    loai: 'LIEN_THONG',
    nguyenVanHan: '凡吉凶相抵不註忌祈福亦不註忌求嗣',
  },
  {
    so: 13,
    ma: 'Q10:PHO_CHU_13',
    trangViet: 836,
    trangHan: ['74b'],
    loai: 'KHONG_CHU_NEN',
    nguyenVanHan: '凡忌詔命公卿招賢不註宜施恩封拜舉正直襲爵受封',
  },
  {
    so: 14,
    ma: 'Q10:PHO_CHU_14',
    trangViet: 836,
    trangHan: ['74b'],
    loai: 'KHONG_CHU_NEN',
    nguyenVanHan: '凡忌施恩封拜舉正直襲爵受封亦不註宜詔命公卿招賢',
  },
  {
    so: 15,
    ma: 'Q10:PHO_CHU_15',
    trangViet: 836,
    trangHan: ['74b'],
    loai: 'DOI_MUC_CHU',
    nguyenVanHan: '凡宜宣政事之日遇往亡則改宣為布',
  },
  {
    so: 16,
    ma: 'Q10:PHO_CHU_16',
    trangViet: 836,
    trangHan: ['75a'],
    loai: 'DOI_MUC_CHU',
    nguyenVanHan: '凡月厭忌行幸上官不註宜頒詔施恩封拜詔命公卿招賢舉正直遇宜宣政事之日則改宣為布',
  },
  {
    so: 17,
    ma: 'Q10:PHO_CHU_17',
    trangViet: 836,
    trangHan: ['75a'],
    loai: 'LIEN_THONG',
    nguyenVanHan: '凡吉凶相抵不註忌結婚姻亦不註忌冠帶納采問名嫁娶進人口如遇徳猶忌之日則仍註忌',
  },
  {
    so: 18,
    ma: 'Q10:PHO_CHU_18',
    trangViet: 836,
    trangHan: ['75a', '75b'],
    loai: 'LIEN_THONG',
    nguyenVanHan:
      '凡吉凶相抵不註忌嫁娶亦不註忌冠帶結婚姻納采問名進人口般移安牀如遇徳猶忌之日則仍註忌遇不將而不註忌嫁娶者亦仍註忌遇亥日厭對八專四忌四窮而仍註忌嫁娶者止註所忌之事其不忌者仍不註忌',
  },
  {
    so: 19,
    ma: 'Q10:PHO_CHU_19',
    trangViet: 836,
    trangHan: ['75b'],
    loai: 'LIEN_THONG',
    nguyenVanHan: '凡吉凶相抵不註忌般移亦不註忌安牀不註忌安牀亦不註忌般移如遇徳猶忌之日則仍註忌',
  },
  {
    so: 20,
    ma: 'Q10:PHO_CHU_20',
    trangViet: 836,
    trangHan: ['75b'],
    loai: 'LIEN_THONG',
    nguyenVanHan: '凡吉凶相抵不註忌解除亦不註忌整容剃頭整手足甲如遇徳猶忌之日則仍註忌',
  },
  {
    so: 21,
    ma: 'Q10:PHO_CHU_21',
    trangViet: 836,
    trangHan: ['75b', '76a'],
    loai: 'LIEN_THONG',
    nguyenVanHan:
      '凡吉凶相抵不註忌修造動土豎柱上梁亦不註忌修宫室繕城郭築隄防修倉庫鼓鑄苫葢修置産室開渠穿井安碓磑補垣塞穴修飾垣牆平治道塗破屋壊垣如遇徳猶忌之日則仍註忌',
  },
  {
    so: 22,
    ma: 'Q10:PHO_CHU_22',
    trangViet: 837,
    trangHan: ['76a'],
    loai: 'LIEN_THONG',
    nguyenVanHan:
      '凡吉凶相抵不註忌開市亦不註忌立劵交易納財不註忌納財亦不註忌開市立劵交易不註忌立劵交易亦不註忌開市納財',
  },
  {
    so: 23,
    ma: 'Q10:PHO_CHU_23',
    trangViet: 837, // page containing adjacent PC22/24, NOT a Vietnamese PC23 clause
    trangHan: ['76a'],
    banDichViet: 'BI_LUOC_KHOAN',
    saiKhacIds: ['Q10_PHO_CHU_PC23_VIET_OMISSION'],
    loai: 'LIEN_THONG',
    nguyenVanHan: '凡吉凶相抵不註忌開市立劵交易亦不註忌開倉庫出貨財如遇專忌之日則仍註忌',
  },
  {
    so: 24,
    ma: 'Q10:PHO_CHU_24',
    trangViet: 837,
    trangHan: ['76a'],
    loai: 'LIEN_THONG',
    nguyenVanHan: '凡吉凶相抵不註忌牧養亦不註忌納畜不註忌納畜亦不註忌牧養',
  },
  {
    so: 25,
    ma: 'Q10:PHO_CHU_25',
    trangViet: 837,
    trangHan: ['76b'],
    loai: 'LIEN_THONG',
    nguyenVanHan: '凡吉凶相抵有宜安葬不註忌啟攢有宜啟攢不註忌安葬',
  },
  {
    so: 26,
    ma: 'Q10:PHO_CHU_26',
    trangViet: 837,
    trangHan: ['76b'],
    loai: 'GIOI_HAN_CHU',
    nguyenVanHan: '凡土府土符地囊止註忌補垣亦不註宜塞穴',
  },
  {
    so: 27,
    ma: 'Q10:PHO_CHU_27',
    trangViet: 837,
    trangHan: ['76b'],
    loai: 'GIOI_HAN_CHU',
    nguyenVanHan: '凡開日不註宜破土安葬啟攢亦不註忌遇忌則註',
  },
  {
    so: 28,
    ma: 'Q10:PHO_CHU_28',
    trangViet: 837,
    trangHan: ['76b'],
    loai: 'GIOI_HAN_CHU',
    nguyenVanHan: '凡四忌四窮止忌安葬如遇鳴吠鳴吠對亦不註宜破土啟攢',
  },
  {
    so: 29,
    ma: 'Q10:PHO_CHU_29',
    trangViet: 837,
    trangHan: ['76b'],
    loai: 'NGOAI_LE_KY',
    nguyenVanHan: '凡天吏大時不以死敗論者遇四廢嵗薄逐陣仍以死敗論',
  },
  {
    so: 30,
    ma: 'Q10:PHO_CHU_30',
    trangViet: 837,
    trangHan: ['77a'],
    saiKhacIds: ['Q10_PHO_CHU_PC30_VIET_NGUYET_KIEN_HAN_NGUYET_YEM'],
    loai: 'NGOAI_LE_KY',
    nguyenVanHan: '凡嵗薄逐陣日所宜事照月厭所忌刪所忌仍從本日',
  },
  {
    so: 31,
    ma: 'Q10:PHO_CHU_31',
    trangViet: 837,
    trangHan: ['77a'],
    saiKhacIds: ['Q10_PHO_CHU_PC31_VIET_THIEU_THANG_BAY_MAU_THAN'],
    loai: 'NGAY_NGOAI_LE',
    nguyenVanHan:
      '二月甲戌四月丙申六月甲子七月戊申八月庚辰九月辛夘十月甲子十二月甲子徳合與赦願所㑹之辰諸事不忌',
  },
];

/** EXACT seven pairs transcribed from VIETNAMESE Tập I printed p837/PDF844.
 * Hán has an eighth pair 七月戊申, missing from THIS Vietnamese paragraph.
 * Pair crosswalk is a SOURCE inventory, never an inferred date-selection rule.
 */
export const CAP_NGAY_PC31_BAN_VIET: readonly {
  soThang: number;
  chuViet: string;
  doiChieuHan: string;
}[] = [
  { soThang: 2, chuViet: 'Tháng hai: Giáp tuất', doiChieuHan: '二月甲戌' },
  { soThang: 4, chuViet: 'tháng tư: Bính thân', doiChieuHan: '四月丙申' },
  { soThang: 6, chuViet: 'tháng sáu: Giáp tý', doiChieuHan: '六月甲子' },
  { soThang: 8, chuViet: 'tháng tám: Canh thìn', doiChieuHan: '八月庚辰' },
  { soThang: 9, chuViet: 'tháng chín: Tân mão', doiChieuHan: '九月辛夘' },
  { soThang: 10, chuViet: 'tháng mười: Giáp tý', doiChieuHan: '十月甲子' },
  { soThang: 12, chuViet: 'tháng chạp: Giáp tý', doiChieuHan: '十二月甲子' },
];

/** Quy ước tác dụng trình bày: không dùng như phép chọn ngày trước source-lock. */
export type DieuKienLienThongQ10 = 'KHONG_CHU_KY_DO_CAN_BANG' | 'CO_NEN_KHI_CAN_BANG';

export interface LienThongDungSuQ10 {
  maDieuLe: string;
  nguonDungSuHan: string;
  dichDungSuHan: readonly string[];
  dieuKien: DieuKienLienThongQ10;
  /** Chỉ là hồ sơ nghiên cứu, không được tạo kết luận runtime. */
  choPhepRuntime: false;
}

/**
 * Source graph Q10: quan hệ một chiều ghi đúng khoản tương ứng.
 * KHÔNG dùng làm mapping canonical của toàn bộ Q11.
 */
export const LIEN_THONG_DUNG_SU_Q10: readonly LienThongDungSuQ10[] = [
  {
    maDieuLe: 'Q10:PHO_CHU_12',
    nguonDungSuHan: '祈福',
    dichDungSuHan: ['求嗣'],
    dieuKien: 'KHONG_CHU_KY_DO_CAN_BANG',
    choPhepRuntime: false,
  },
  {
    maDieuLe: 'Q10:PHO_CHU_17',
    nguonDungSuHan: '結婚姻',
    dichDungSuHan: ['冠帶', '納采問名', '嫁娶', '進人口'],
    dieuKien: 'KHONG_CHU_KY_DO_CAN_BANG',
    choPhepRuntime: false,
  },
  {
    maDieuLe: 'Q10:PHO_CHU_18',
    nguonDungSuHan: '嫁娶',
    dichDungSuHan: ['冠帶', '結婚姻', '納采問名', '進人口', '般移', '安牀'],
    dieuKien: 'KHONG_CHU_KY_DO_CAN_BANG',
    choPhepRuntime: false,
  },
  {
    maDieuLe: 'Q10:PHO_CHU_19',
    nguonDungSuHan: '般移',
    dichDungSuHan: ['安牀'],
    dieuKien: 'KHONG_CHU_KY_DO_CAN_BANG',
    choPhepRuntime: false,
  },
  {
    maDieuLe: 'Q10:PHO_CHU_19',
    nguonDungSuHan: '安牀',
    dichDungSuHan: ['般移'],
    dieuKien: 'KHONG_CHU_KY_DO_CAN_BANG',
    choPhepRuntime: false,
  },
  {
    maDieuLe: 'Q10:PHO_CHU_20',
    nguonDungSuHan: '解除',
    dichDungSuHan: ['整容', '剃頭', '整手足甲'],
    dieuKien: 'KHONG_CHU_KY_DO_CAN_BANG',
    choPhepRuntime: false,
  },
  {
    maDieuLe: 'Q10:PHO_CHU_21',
    nguonDungSuHan: '修造動土豎柱上梁',
    dichDungSuHan: [
      '修宫室',
      '繕城郭',
      '築隄防',
      '修倉庫',
      '鼓鑄',
      '苫葢',
      '修置産室',
      '開渠',
      '穿井',
      '安碓磑',
      '補垣塞穴',
      '修飾垣牆',
      '平治道塗',
      '破屋壊垣',
    ],
    dieuKien: 'KHONG_CHU_KY_DO_CAN_BANG',
    choPhepRuntime: false,
  },
  {
    maDieuLe: 'Q10:PHO_CHU_22',
    nguonDungSuHan: '開市',
    dichDungSuHan: ['立劵交易', '納財'],
    dieuKien: 'KHONG_CHU_KY_DO_CAN_BANG',
    choPhepRuntime: false,
  },
  {
    maDieuLe: 'Q10:PHO_CHU_22',
    nguonDungSuHan: '立劵交易',
    dichDungSuHan: ['開市', '納財'],
    dieuKien: 'KHONG_CHU_KY_DO_CAN_BANG',
    choPhepRuntime: false,
  },
  {
    maDieuLe: 'Q10:PHO_CHU_22',
    nguonDungSuHan: '納財',
    dichDungSuHan: ['開市', '立劵交易'],
    dieuKien: 'KHONG_CHU_KY_DO_CAN_BANG',
    choPhepRuntime: false,
  },
  {
    maDieuLe: 'Q10:PHO_CHU_23',
    nguonDungSuHan: '開市立劵交易',
    dichDungSuHan: ['開倉庫出貨財'],
    dieuKien: 'KHONG_CHU_KY_DO_CAN_BANG',
    choPhepRuntime: false,
  },
  {
    maDieuLe: 'Q10:PHO_CHU_24',
    nguonDungSuHan: '牧養',
    dichDungSuHan: ['納畜'],
    dieuKien: 'KHONG_CHU_KY_DO_CAN_BANG',
    choPhepRuntime: false,
  },
  {
    maDieuLe: 'Q10:PHO_CHU_24',
    nguonDungSuHan: '納畜',
    dichDungSuHan: ['牧養'],
    dieuKien: 'KHONG_CHU_KY_DO_CAN_BANG',
    choPhepRuntime: false,
  },
  {
    maDieuLe: 'Q10:PHO_CHU_25',
    nguonDungSuHan: '安葬',
    dichDungSuHan: ['啟攢'],
    dieuKien: 'CO_NEN_KHI_CAN_BANG',
    choPhepRuntime: false,
  },
  {
    maDieuLe: 'Q10:PHO_CHU_25',
    nguonDungSuHan: '啟攢',
    dichDungSuHan: ['安葬'],
    dieuKien: 'CO_NEN_KHI_CAN_BANG',
    choPhepRuntime: false,
  },
];

/** Các mốc để tra nguồn, không có nghĩa từng khoản đã có oracle. */
export const MUC_NGUON_PHO_CHU_Q10: readonly MucNguonHiepKy[] = DIEU_LE_PHO_CHU_Q10.map(
  (dieuLe): MucNguonHiepKy => {
    const biLuocViet = dieuLe.banDichViet === 'BI_LUOC_KHOAN';
    const thieuCapPC31 = dieuLe.so === 31;
    const khacDanhXungPC30 = dieuLe.so === 30;
    return {
      ma: dieuLe.ma,
      quyen: 10,
      tenHan: `鋪註條例·第${dieuLe.so}款`,
      tenViet: `Điều lệ phô chú, khoản ${dieuLe.so}`,
      vaiTro: 'QUY_TAC_NGHI_KI',
      trangThai:
        biLuocViet || thieuCapPC31 || khacDanhXungPC30 ? 'BI_CHAN_NGUON' : 'DA_DOI_CHIEU_VIET_HAN',
      ...(biLuocViet
        ? {
            saiKhacIds: dieuLe.saiKhacIds ?? [],
            lyDoChan:
              'Khoản chỉ tìm thấy trong Hán; bản Việt Tập I p837 lược câu gốc, ' +
              'chưa có kiểm chứng ngữ nghĩa chuyên Kị PC23 để kích hoạt runtime',
          }
        : thieuCapPC31
          ? {
              saiKhacIds: dieuLe.saiKhacIds ?? [],
              lyDoChan:
                'Bản Hán Q10 PC31 tám cặp; Việt Tập I p837/PDF844 lược cặp tháng bảy Mậu Thân, chỉ bảy cặp. Chưa có oracle đồng hội Đức Hợp/Xá/Nguyện.',
            }
          : khacDanhXungPC30
            ? {
                saiKhacIds: dieuLe.saiKhacIds ?? [],
                lyDoChan:
                  'Q10 PC30 Hán WYG_010-77a ghi 月厭 (Nguyệt Yếm), bản Việt Tập I p837/PDF844 in Nguyệt kiến (月建). Không thể chọn một bên để xóa Kị khi chưa phân giải nguồn.',
              }
            : {}),
      thamChieu: [
        // A nearby Vietnamese PAGE is not a verified per-CLAUSE reference.
        ...(!biLuocViet
          ? [
              {
                loaiNguon: LoaiNguon.BAN_VIET,
                tap: 1,
                quyen: 10,
                trang: dieuLe.trangViet,
                muc: 'Điều lệ phụ chú',
                daXacMinh: true,
              },
            ]
          : []),
        {
          loaiNguon: LoaiNguon.HAN_BAN,
          quyen: 10,
          muc: '鋪註條例',
          tenGoc: '鋪註條例',
          ghiChu: dieuLe.trangHan.map((p) => `WYG_010-${p}`).join(', '),
          daXacMinh: true,
        },
      ],
    };
  },
);

export function kiemTraMaTranPhoChuQ10(): readonly string[] {
  const loi = [...kiemTraDanhMucNguonHiepKy(MUC_NGUON_PHO_CHU_Q10)];
  if (DIEU_LE_PHO_CHU_Q10.length !== 31) loi.push('Phô chú phải đủ 30 khoản 凡 + 1 khoản kết');
  const daCo = new Set<string>();
  for (const [i, dieuLe] of DIEU_LE_PHO_CHU_Q10.entries()) {
    if (dieuLe.so !== i + 1) loi.push(`Khoản thứ ${i + 1} có số thứ tự sai`);
    if (daCo.has(dieuLe.ma)) loi.push(`Trùng ID ${dieuLe.ma}`);
    daCo.add(dieuLe.ma);
    if (!dieuLe.nguyenVanHan.startsWith(dieuLe.so === 31 ? '二月甲戌' : '凡')) {
      loi.push(`Khoản ${dieuLe.so} không có mở đầu đúng nguyên văn Hán`);
    }
    if (!dieuLe.trangHan.length) loi.push(`Khoản ${dieuLe.so} mất anchor Hán`);
    if (dieuLe.trangViet < 835 || dieuLe.trangViet > 837) {
      loi.push(`Khoản ${dieuLe.so} ngoài 3 trang Phô chú bản Việt`);
    }
    // Page 837 is the place BETWEEN PC22 and PC24, not a verified
    // Vietnamese translation of Hán PC23. Never silently waive this.
    if (
      dieuLe.so === 23 &&
      (dieuLe.banDichViet !== 'BI_LUOC_KHOAN' ||
        !dieuLe.saiKhacIds?.includes('Q10_PHO_CHU_PC23_VIET_OMISSION'))
    ) {
      loi.push('PC23 phải khóa sai khác Việt-Hán và chặn nguồn dịch thiếu');
    }
    if (
      dieuLe.so === 30 &&
      (dieuLe.saiKhacIds?.length !== 1 ||
        dieuLe.saiKhacIds[0] !== 'Q10_PHO_CHU_PC30_VIET_NGUYET_KIEN_HAN_NGUYET_YEM' ||
        dieuLe.trangViet !== 837 ||
        dieuLe.trangHan.join(',') !== '77a' ||
        dieuLe.nguyenVanHan !== '凡嵗薄逐陣日所宜事照月厭所忌刪所忌仍從本日')
    )
      loi.push('PC30 phải giữ xung đột Việt Nguyệt kiến vs Hán 月厭, không đồng nhất');
    if (
      dieuLe.so === 31 &&
      (dieuLe.saiKhacIds?.length !== 1 ||
        dieuLe.saiKhacIds[0] !== 'Q10_PHO_CHU_PC31_VIET_THIEU_THANG_BAY_MAU_THAN' ||
        CAP_NGAY_PC31_BAN_VIET.length !== 7 ||
        CAP_NGAY_PC31_BAN_VIET.some((x) => x.soThang === 7) ||
        CAP_NGAY_PC31_BAN_VIET.map((x) => x.soThang).join(',') !== '2,4,6,8,9,10,12' ||
        !dieuLe.nguyenVanHan.includes('六月甲子七月戊申八月庚辰'))
    )
      loi.push('PC31 phải giữ bất đồng 7 cặp Việt/8 cặp Hán, thiếu tháng bảy Mậu Thân');
    const mucNguon = MUC_NGUON_PHO_CHU_Q10[i];
    if (
      dieuLe.so === 30 &&
      (mucNguon?.trangThai !== 'BI_CHAN_NGUON' ||
        mucNguon.saiKhacIds?.[0] !== 'Q10_PHO_CHU_PC30_VIET_NGUYET_KIEN_HAN_NGUYET_YEM' ||
        !mucNguon.lyDoChan?.includes('Nguyệt kiến') ||
        !mucNguon.lyDoChan?.includes('Nguyệt Yếm') ||
        mucNguon.thamChieu.length !== 2)
    )
      loi.push('PC30 không được công bố là hai bản đồng thuận hoặc cho xóa Kị');
    if (
      dieuLe.so === 31 &&
      (mucNguon?.trangThai !== 'BI_CHAN_NGUON' ||
        mucNguon.saiKhacIds?.[0] !== 'Q10_PHO_CHU_PC31_VIET_THIEU_THANG_BAY_MAU_THAN' ||
        !mucNguon.lyDoChan?.includes('tháng bảy') ||
        mucNguon.thamChieu.length !== 2)
    )
      loi.push('PC31 không được công bố là đã khóa hai bản hoặc bỏ mismatch ở khoản 31');
    if (
      dieuLe.so === 23 &&
      (mucNguon?.trangThai !== 'BI_CHAN_NGUON' ||
        mucNguon.thamChieu.some((ref) => ref.loaiNguon === LoaiNguon.BAN_VIET))
    ) {
      loi.push('PC23 không được cấp nguồn Việt giả hoặc trạng thái đủ hai bản');
    }
  }
  for (const link of LIEN_THONG_DUNG_SU_Q10) {
    if (!daCo.has(link.maDieuLe)) loi.push(`Liên hệ tới khoản không có ${link.maDieuLe}`);
    if (!link.dichDungSuHan.length || !link.nguonDungSuHan.trim()) {
      loi.push(`Khoản ${link.maDieuLe} có liên hệ Dụng sự rỗng`);
    }
    if (link.choPhepRuntime !== false) loi.push('Không bật runtime cho liên hệ chưa source-lock');
  }
  return loi;
}
