/**
 * Issue #440 / A1 — manually double-entered BOOK EVIDENCE, NOT a day predicate.
 *
 * Vietnamese canonical: Tập I 979 PDF pages, SHA-256
 * 60908370f63cbb0e7c8d14a3a977053198e0aa8d0d732ef7f553e0df56d9829d.
 * Hán Q11 KR3g0051_011.txt, WYG 8b5522eb0299afbd575f1cb556e972c71c40c42a:
 * b81db33eba341b0de0e2cc36b704db8e6d89200fb8182b6cb85e69df619df1be.
 *
 * Each title/page was rechecked against the Vietnamese scan and Hán clause.
 * No source cell in Q1/Q5/Q11/Q20–31 yet fixes the civil-day onset of 後.
 * Therefore every book predicate remains UNKNOWN, including days outside Q1.
 * This is a source-side independent expectation for integration, NEVER a Ji emitter.
 * Also compare Q10 WYG_010-70a..70b, which lists the same fifteen WORKS
 * under 土王用事 without 後; this is a separate source proposition.
 */

export type KetQuaHauThoVuongQ11 = 'CHUA_DU_CHUNG_CU';

export interface BangChungCuSauThoVuongMucQ11 {
  so: number;
  maMucNguon: string;
  tenHan: string;
  tenViet: string;
  /** Includes both pages when an item's Kị runs over a page break. */
  trangVietIn: readonly number[];
  trangVietPdf: readonly number[];
  toHanMoDau: string;
  chuHanDieuKien: '土王用事後';
  /** The final clause may further narrow a subactivity; it is not a date oracle. */
  hanCheViecHan: string | null;
  ketQuaTheoNgay: KetQuaHauThoVuongQ11;
  duocPhepPhatKyQ11: false;
  duocKetLuanNgay: false;
}

const chuaGiaiDuocHau = {
  chuHanDieuKien: '土王用事後',
  ketQuaTheoNgay: 'CHUA_DU_CHUNG_CU',
  duocPhepPhatKyQ11: false,
  duocKetLuanNgay: false,
} as const;

export const MUOI_LAM_KY_SAU_THO_VUONG_Q11: readonly BangChungCuSauThoVuongMucQ11[] = Object.freeze(
  [
    {
      so: 40,
      tenHan: '營建宮室',
      tenViet: 'Xây dựng cung thất',
      trangVietIn: [854],
      trangVietPdf: [861],
      toHanMoDau: '17a',
      hanCheViecHan: null,
    },
    {
      so: 41,
      tenHan: '修宮室',
      tenViet: 'Sửa cung thất',
      trangVietIn: [854, 855],
      trangVietPdf: [861, 862],
      toHanMoDau: '17b',
      hanCheViecHan: null,
    },
    {
      so: 42,
      tenHan: '繕城郭',
      tenViet: 'Tu bổ thành quách',
      trangVietIn: [855],
      trangVietPdf: [862],
      toHanMoDau: '17b',
      hanCheViecHan: null,
    },
    {
      so: 43,
      tenHan: '築隄防',
      tenViet: 'Tu bổ đê điều',
      trangVietIn: [855],
      trangVietPdf: [862],
      toHanMoDau: '18a',
      hanCheViecHan: null,
    },
    {
      so: 44,
      tenHan: '興造動土(修造同/)',
      tenViet: 'Khởi tạo động thổ – tu tạo',
      trangVietIn: [855],
      trangVietPdf: [862],
      toHanMoDau: '18a',
      hanCheViecHan: null,
    },
    {
      so: 46,
      tenHan: '修倉庫',
      tenViet: 'Sửa kho tàng',
      trangVietIn: [856],
      trangVietPdf: [863],
      toHanMoDau: '19a',
      hanCheViecHan: null,
    },
    {
      so: 55,
      tenHan: '修置産室',
      tenViet: 'Bố trí và sửa sang buồng sản phụ',
      trangVietIn: [858],
      trangVietPdf: [865],
      toHanMoDau: '21b',
      hanCheViecHan: null,
    },
    {
      so: 56,
      tenHan: '開渠穿井',
      tenViet: 'Khai mương, cừ – đào giếng',
      trangVietIn: [858],
      trangVietPdf: [865],
      toHanMoDau: '21b',
      hanCheViecHan: '壬日止忌開渠卯日止忌穿井',
    },
    {
      so: 57,
      tenHan: '安碓磑',
      tenViet: 'Đặt cối xay, giã',
      trangVietIn: [859],
      trangVietPdf: [866],
      toHanMoDau: '22a',
      hanCheViecHan: null,
    },
    {
      so: 58,
      tenHan: '補垣塞穴',
      tenViet: 'Vá tường, lấp hầm hố, hang',
      trangVietIn: [859],
      trangVietPdf: [866],
      toHanMoDau: '22a',
      hanCheViecHan: '止忌補垣',
    },
    {
      so: 60,
      tenHan: '修飾垣墻',
      tenViet: 'Trang trí tường',
      trangVietIn: [859],
      trangVietPdf: [866],
      toHanMoDau: '22b',
      hanCheViecHan: null,
    },
    {
      so: 61,
      tenHan: '平治道塗',
      tenViet: 'Sửa sang đường sá',
      trangVietIn: [859],
      trangVietPdf: [866],
      toHanMoDau: '23a',
      hanCheViecHan: null,
    },
    {
      so: 62,
      tenHan: '破屋壊垣',
      tenViet: 'Phá nhà, hủy tường',
      trangVietIn: [860],
      trangVietPdf: [867],
      toHanMoDau: '23a',
      hanCheViecHan: null,
    },
    {
      so: 68,
      tenHan: '栽種',
      tenViet: 'Trồng trọt',
      trangVietIn: [861],
      trangVietPdf: [868],
      toHanMoDau: '24a',
      hanCheViecHan: null,
    },
    {
      so: 71,
      tenHan: '破土',
      tenViet: 'Phá, vỡ đất',
      trangVietIn: [862],
      trangVietPdf: [869],
      toHanMoDau: '25a',
      hanCheViecHan: null,
    },
  ].map((r) =>
    Object.freeze({
      ...r,
      maMucNguon: 'Q11:SECTION_' + String(r.so).padStart(2, '0'),
      ...chuaGiaiDuocHau,
    }),
  ),
);

/**
 * The six Q1 positions are NOT six book-derived answers for Q11.
 * These fixed expected values test an *invalid implication*: both Q1=true
 * and Q1=false can coexist with the same unresolved Q11 後.
 */
export const SAU_KICH_BAN_RANH_Q1_KHONG_QUYET_DINH_Q11 = Object.freeze([
  { nhan: 'TRUOC_KY', lechNgayTuLap: -19, dangThoVuongQ1: false, ketQuaQ11: 'CHUA_DU_CHUNG_CU' },
  { nhan: 'DAU_KY', lechNgayTuLap: -18, dangThoVuongQ1: true, ketQuaQ11: 'CHUA_DU_CHUNG_CU' },
  { nhan: 'TRONG_KY', lechNgayTuLap: -17, dangThoVuongQ1: true, ketQuaQ11: 'CHUA_DU_CHUNG_CU' },
  { nhan: 'CUOI_KY', lechNgayTuLap: -1, dangThoVuongQ1: true, ketQuaQ11: 'CHUA_DU_CHUNG_CU' },
  { nhan: 'NGAY_LAP', lechNgayTuLap: 0, dangThoVuongQ1: false, ketQuaQ11: 'CHUA_DU_CHUNG_CU' },
  { nhan: 'SAU_LAP', lechNgayTuLap: 1, dangThoVuongQ1: false, ketQuaQ11: 'CHUA_DU_CHUNG_CU' },
] as const);

export const BON_LAP_CAN_DOI_CHIEU_Q11 = Object.freeze([
  'LAP_XUAN',
  'LAP_HA',
  'LAP_THU',
  'LAP_DONG',
] as const);
export const BA_MUI_GIO_CAN_DOI_CHIEU_Q11 = Object.freeze([
  'Asia/Ho_Chi_Minh',
  'Asia/Shanghai',
  'America/Los_Angeles',
] as const);

/** Q10 WYG_010-70a..70b: an independent fifteen-activity Kị list.
 * Q10 writes 土王用事, Q11 writes 土王用事後: **not lexical equivalents**.
 * The Q10 labels are transcribed as written, including 宫/宮 and 補垣 scope.
 * Never treat this comparison as proof of a Q11 civil-day onset or Ji.
 */
export const DOI_CHIEU_Q10_THO_VUONG_KY_KHONG_CO_HAU = Object.freeze({
  toHan: 'WYG_010-70a..70b',
  vietTap: 1,
  vietTrangIn: 829,
  vietTrangPdf: 836,
  nhanViet: 'THỔ VƯỢNG DỤNG SỰ',
  cauKetViet: 'Nghĩa giống Thổ phủ.',
  nhanHan: '土王用事',
  coChuHau: false,
  cauGiaiNghia: '義同土府',
  // Q10 WYG_010-11a independently has 己午, agreeing with Q28 glyph but
  // NOT with Q5 巳午: preserve both attestations without normalizing.
  chuMauThuongHanQ10: '土王後之己午日',
  toMauThuongHanQ10: 'WYG_010-11a',
  danhSachViecHan: Object.freeze([
    '營建宫室',
    '修宫室',
    '繕城郭',
    '築隄防',
    '興造動土',
    '修倉庫',
    '修置産室',
    '開渠穿井',
    '安碓磑',
    '補垣',
    '修飾垣墻',
    '平治道塗',
    '破屋壊垣',
    '栽種',
    '破土',
  ]),
  ketQuaQ11: 'CHUA_DU_CHUNG_CU',
  duocPhepDongNhatHaiCau: false,
  duocKetLuanNgay: false,
} as const);
