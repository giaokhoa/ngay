import { kiemTraOutcomeNguonQ11ChuaDuKetLuan } from './book-outcome';
import {
  kiemTraKyChuyenBietBoSungQ10TheoViec,
  type VetChuyenKyKhacQ10Api,
} from './q10-other-nonwaivable-ji';
import {
  kiemTraPhepCanSauDangGiaDinhQ10TheoViec,
  type PhepCanSauDangGiaDinhQ10Api,
} from './q10-six-grade-conditional';
import {
  kiemTraLoaiTruSauDangQ10TheoViec,
  type LoaiTruSauDangTheoViecQ10Api,
} from './q10-six-grade-exclusion';
import { kiemTraKhongChuNenQ10TheoViec, type VetKhongChuNenQ10Api } from './source-range';
import { kiemTraQ5PC31NguonNgay } from './q10-pc31-q5-source';
import type { ChungCuQ5PC31NguonNgayApi } from './q10-pc31-q5-source';
import {
  kiemTraKyKhongHoaGiaiQ10,
  kiemTraKyKhongHoaGiaiTheoViecQ10,
} from './q10-scoped-nonwaivable-ji';
import type {
  ChungCuKyKhongHoaGiaiQ10Api,
  VetKyKhongHoaGiaiQ10Api,
} from './q10-scoped-nonwaivable-ji';
import { kiemTraBinhHoiQ10, kiemTraCanBinhHoiTheoViec } from './q10-ping-hai-month';
import type { BinhHoiQ10Api, CanBinhHoiTheoViecApi } from './q10-ping-hai-month';
import type { KetQuaLuanSachTheoMucApi } from './book-outcome';
import { xacNhanDanhMucQ11TuApi } from './canonical-legacy-crosswalk';

/** Cổng metadata triển khai CODE, KHÔNG là độ phủ câu nguyên sách hay Nên/Kị theo ngày. */
export interface DongKiemKeCodeNguonQ11Api {
  maMucNguon: string;
  tenHan: string;
  so: number;
  coCrosswalk: boolean;
  soRuleTrongCode: number;
  soRuleCoNguonQ11DaKhoaTrongCode: number;
  soRuleCoPhepDocTrongCode: number;
  soRuleChuaPhepDocTrongCode: number;
  soRuleKhongThuocNguonQ11TrongCode: number;
  trangThai: 'CHUA_CO_CROSSWALK' | 'CO_CROSSWALK_CHUA_DU_73_MUC_ORACLE';
}

export interface KiemKeCodeNguonQ10Q11Api {
  quyen: 11;
  phamVi: 'KIEM_KE_CODE_SOURCE_ONLY_KHONG_PHAI_DO_PHU_SACH_HAY_NGAY_TOT';
  soMuc: 73;
  soMucCoCrosswalk: number;
  soMucChuaCrosswalk: number;
  soRuleTongTrongCode: number;
  soRuleQ11GocDaKhoaTrongCode: number;
  soRuleCoPhepDocTrongCode: number;
  soRuleChuaPhepDocTrongCode: number;
  soRuleKhongThuocQ11GocTrongCode: number;
  q10: {
    soKhoanGoc: 31;
    soKhoanDaCoOracleDayDu: number;
    maKhoanBiChanNguon: readonly string[];
  };
  muc: readonly DongKiemKeCodeNguonQ11Api[];
}

/**
 * Public source-implementation audit. No personal data, no internal rule
 * bodies or source oracle admission, and no percentages for the book.
 */
export async function layKiemKeCodeNguonQ11(
  signal?: AbortSignal,
): Promise<KiemKeCodeNguonQ10Q11Api> {
  const response = await fetch('/book/volumes/11/code-evidence-audit', { signal });
  if (!response.ok) throw new Error(`Không tải được kiểm kê code Q11 (HTTP ${response.status})`);
  const data = (await response.json()) as KiemKeCodeNguonQ10Q11Api;
  if (
    data.quyen !== 11 ||
    data.phamVi !== 'KIEM_KE_CODE_SOURCE_ONLY_KHONG_PHAI_DO_PHU_SACH_HAY_NGAY_TOT' ||
    data.soMuc !== 73 ||
    data.muc?.length !== 73 ||
    data.soMucCoCrosswalk + data.soMucChuaCrosswalk !== 73 ||
    data.soRuleQ11GocDaKhoaTrongCode + data.soRuleKhongThuocQ11GocTrongCode !==
      data.soRuleTongTrongCode ||
    data.soRuleCoPhepDocTrongCode + data.soRuleChuaPhepDocTrongCode !==
      data.soRuleQ11GocDaKhoaTrongCode ||
    data.q10?.soKhoanGoc !== 31 ||
    !Number.isInteger(data.q10.soKhoanDaCoOracleDayDu) ||
    data.q10.soKhoanDaCoOracleDayDu < 0 ||
    data.q10.soKhoanDaCoOracleDayDu > 31 ||
    !Array.isArray(data.q10.maKhoanBiChanNguon) ||
    data.muc.some(
      (row, i) =>
        row.so !== i + 1 ||
        row.maMucNguon !== `Q11:SECTION_${String(i + 1).padStart(2, '0')}` ||
        row.soRuleCoNguonQ11DaKhoaTrongCode + row.soRuleKhongThuocNguonQ11TrongCode !==
          row.soRuleTrongCode ||
        row.soRuleCoPhepDocTrongCode + row.soRuleChuaPhepDocTrongCode !==
          row.soRuleCoNguonQ11DaKhoaTrongCode ||
        row.coCrosswalk !== (row.trangThai === 'CO_CROSSWALK_CHUA_DU_73_MUC_ORACLE'),
    )
  ) {
    throw new Error('Kiểm kê code Q11 không khớp 73 mục và các phân hoạch nguồn');
  }
  return data;
}

/** Original Q10 PC23 bilingual discrepancy. Vietnamese pages are LOCATORS, not a verified translation. */
export interface SaiKhacPhoChuPC23Api {
  ma: 'Q10_PHO_CHU_PC23_VIET_OMISSION';
  loai: 'VIET_HAN_NOI_DUNG';
  quyen: 10;
  anchorHan: 'KR3g0051_WYG_010-76a';
  banViet: 'KHONG_CO_CAU_VIET_TUONG_UNG';
  tapVietKhaoSat: 1;
  trangInVietDaKhaoSat: readonly [836, 837];
  trangPdfVietDaKhaoSat: readonly [843, 844];
  chinhSach: 'KHONG_KICH_HOAT_PC23_KHI_CHUA_CO_ORACLE';
  duocPhepPhoChu: false;
  duocKetLuanNgay: false;
}

/** One original Hán source statement; checking PC23 prevents a forged translation or verdict. */
export const HAN_PC23_NGUYEN_THU_GOC =
  '凡吉凶相抵不註忌開市立劵交易亦不註忌開倉庫出貨財如遇專忌之日則仍註忌';

export function kiemTraSaiKhacPhoChuPC23(row: unknown): row is SaiKhacPhoChuPC23Api {
  if (!row || typeof row !== 'object' || Array.isArray(row)) return false;
  const data = row as Record<string, unknown>;
  const keys = [
    'ma',
    'loai',
    'quyen',
    'anchorHan',
    'banViet',
    'tapVietKhaoSat',
    'trangInVietDaKhaoSat',
    'trangPdfVietDaKhaoSat',
    'chinhSach',
    'duocPhepPhoChu',
    'duocKetLuanNgay',
  ];
  return (
    Object.keys(data).length === keys.length &&
    Object.keys(data).every((key) => keys.includes(key)) &&
    data.ma === 'Q10_PHO_CHU_PC23_VIET_OMISSION' &&
    data.loai === 'VIET_HAN_NOI_DUNG' &&
    data.quyen === 10 &&
    data.anchorHan === 'KR3g0051_WYG_010-76a' &&
    data.banViet === 'KHONG_CO_CAU_VIET_TUONG_UNG' &&
    data.tapVietKhaoSat === 1 &&
    JSON.stringify(data.trangInVietDaKhaoSat) === JSON.stringify([836, 837]) &&
    JSON.stringify(data.trangPdfVietDaKhaoSat) === JSON.stringify([843, 844]) &&
    data.chinhSach === 'KHONG_KICH_HOAT_PC23_KHI_CHUA_CO_ORACLE' &&
    data.duocPhepPhoChu === false &&
    data.duocKetLuanNgay === false
  );
}

/** Q10 PC30 source conflict: Hán 月厭 != Vietnamese printed Nguyệt kiến (月建). */
export interface SaiKhacPhoChuPC30Api {
  ma: 'Q10_PHO_CHU_PC30_VIET_NGUYET_KIEN_HAN_NGUYET_YEM';
  loai: 'VIET_HAN_NOI_DUNG';
  quyen: 10;
  anchorHan: 'KR3g0051_WYG_010-77a';
  banViet: 'IN_NGUYET_KIEN_KHONG_PHAI_NGUYET_YEM';
  tenKyViet: 'Nguyệt kiến';
  tenKyHan: '月厭';
  tapVietKhaoSat: 1;
  trangInVietDaKhaoSat: readonly [837];
  trangPdfVietDaKhaoSat: readonly [844];
  chinhSach: 'GIU_SAI_KHAC_PC30_KHONG_XOA_KY';
  duocPhepPhoChu: false;
  duocKetLuanNgay: false;
}

export const HAN_PC30_NGUYEN_THU_GOC = '凡嵗薄逐陣日所宜事照月厭所忌刪所忌仍從本日';

export function kiemTraSaiKhacPhoChuPC30(row: unknown): row is SaiKhacPhoChuPC30Api {
  if (!row || typeof row !== 'object' || Array.isArray(row)) return false;
  const data = row as Record<string, unknown>;
  const keys = [
    'ma',
    'loai',
    'quyen',
    'anchorHan',
    'banViet',
    'tenKyViet',
    'tenKyHan',
    'tapVietKhaoSat',
    'trangInVietDaKhaoSat',
    'trangPdfVietDaKhaoSat',
    'chinhSach',
    'duocPhepPhoChu',
    'duocKetLuanNgay',
  ];
  return (
    Object.keys(data).length === keys.length &&
    Object.keys(data).every((key) => keys.includes(key)) &&
    data.ma === 'Q10_PHO_CHU_PC30_VIET_NGUYET_KIEN_HAN_NGUYET_YEM' &&
    data.loai === 'VIET_HAN_NOI_DUNG' &&
    data.quyen === 10 &&
    data.anchorHan === 'KR3g0051_WYG_010-77a' &&
    data.banViet === 'IN_NGUYET_KIEN_KHONG_PHAI_NGUYET_YEM' &&
    data.tenKyViet === 'Nguyệt kiến' &&
    data.tenKyHan === '月厭' &&
    data.tapVietKhaoSat === 1 &&
    JSON.stringify(data.trangInVietDaKhaoSat) === JSON.stringify([837]) &&
    JSON.stringify(data.trangPdfVietDaKhaoSat) === JSON.stringify([844]) &&
    data.chinhSach === 'GIU_SAI_KHAC_PC30_KHONG_XOA_KY' &&
    data.duocPhepPhoChu === false &&
    data.duocKetLuanNgay === false
  );
}

/** Q10 PC31 source conflict: EXACT Hán eight-pair verse vs SEVEN Vietnamese p837 pairs. */
export interface SaiKhacPhoChuPC31Api {
  ma: 'Q10_PHO_CHU_PC31_VIET_THIEU_THANG_BAY_MAU_THAN';
  loai: 'VIET_HAN_NOI_DUNG';
  quyen: 10;
  anchorHan: 'KR3g0051_WYG_010-77a';
  banViet: 'BAY_CAP_THIEU_THANG_BAY_MAU_THAN';
  tapVietKhaoSat: 1;
  trangInVietDaKhaoSat: readonly [837, 838];
  trangPdfVietDaKhaoSat: readonly [844, 845];
  capThieuChinhXac: '七月戊申';
  soCapHan: 8;
  soCapViet: 7;
  chinhSach: 'KHONG_TU_THEM_CAP_VIET_HOAC_TUYEN_BO_PHO_CHU_PC31';
  duocPhepPhoChu: false;
  duocKetLuanNgay: false;
}

export const HAN_PC31_NGUYEN_THU_GOC =
  '二月甲戌四月丙申六月甲子七月戊申八月庚辰九月辛夘十月甲子十二月甲子徳合與赦願所㑹之辰諸事不忌';

export function kiemTraSaiKhacPhoChuPC31(row: unknown): row is SaiKhacPhoChuPC31Api {
  if (!row || typeof row !== 'object' || Array.isArray(row)) return false;
  const data = row as Record<string, unknown>;
  const keys = [
    'ma',
    'loai',
    'quyen',
    'anchorHan',
    'banViet',
    'tapVietKhaoSat',
    'trangInVietDaKhaoSat',
    'trangPdfVietDaKhaoSat',
    'capThieuChinhXac',
    'soCapHan',
    'soCapViet',
    'chinhSach',
    'duocPhepPhoChu',
    'duocKetLuanNgay',
  ];
  return (
    Object.keys(data).length === keys.length &&
    Object.keys(data).every((k) => keys.includes(k)) &&
    data.ma === 'Q10_PHO_CHU_PC31_VIET_THIEU_THANG_BAY_MAU_THAN' &&
    data.loai === 'VIET_HAN_NOI_DUNG' &&
    data.quyen === 10 &&
    data.anchorHan === 'KR3g0051_WYG_010-77a' &&
    data.banViet === 'BAY_CAP_THIEU_THANG_BAY_MAU_THAN' &&
    data.tapVietKhaoSat === 1 &&
    JSON.stringify(data.trangInVietDaKhaoSat) === JSON.stringify([837, 838]) &&
    JSON.stringify(data.trangPdfVietDaKhaoSat) === JSON.stringify([844, 845]) &&
    data.capThieuChinhXac === '七月戊申' &&
    data.soCapHan === 8 &&
    data.soCapViet === 7 &&
    data.chinhSach === 'KHONG_TU_THEM_CAP_VIET_HOAC_TUYEN_BO_PHO_CHU_PC31' &&
    data.duocPhepPhoChu === false &&
    data.duocKetLuanNgay === false
  );
}

/** Human-readable gloss of ORIGINAL Hán source consequences only.
 * These are NOT instructions for a calendar date or activity.
 */
export const NGHIA_CHU_SAU_DANG_Q10 = {
  TU_NEN_KHONG_TU_KY: 'Theo Nên, không theo Kị',
  TU_NEN_LAN_TU_KY: 'Theo Nên và Kị cùng lúc',
  TU_KY_KHONG_TU_NEN: 'Theo Kị, không theo Nên',
  MOI_VIEC_DEU_KY: 'Mọi việc đều Kị',
  CHUA_CO_CA_MENH_DE_RIENG_KHI_KHONG_GAP_DUC:
    'Câu Hán gốc không ghi trường hợp riêng; không tự bổ sung',
} as const;

/** Read-only original Hán Q10 six-grade preamble. NEVER a selected-day response. */
export interface LoiDanSauDangQ10Api {
  quyen: 10;
  maNguon: 'Q10:COMMENTARY_SIX_GRADES_WYG_010-33b..34a';
  trangHan: readonly ['WYG_010-33b', 'WYG_010-34a'];
  nguyenVanHan: string;
  phamVi: 'NGUYEN_VAN_HAN_SAU_DANG_CHUA_DU_ORACLE_NGAY';
  duocPhepPhoChu: false;
  duocKetLuanNgay: false;
  chungCu: {
    ngoaiPhamViNguonHan: '除建破等日條例簡易及專忌之日無庸分别';
    ketQuaPhanDangTrongNgay: 'CHUA_CO_ORACLE_XAC_DINH_MOT_TRONG_SAU_DANG';
    ketQuaDucNgayTheoNguon: 'CHUA_CO_ORACLE_DUC_AP_DUNG_CHO_SAU_DANG';
    chuaKhoaToanBoChuyenKyTheoViec: true;
    duocPhepPhoChu: false;
    duocKetLuanNgay: false;
    cauNguonNghiepVu: readonly {
      bac: string;
      chuHanChinhXac: string;
      khiGapDuc: keyof typeof NGHIA_CHU_SAU_DANG_Q10;
      khiKhongGapDuc: keyof typeof NGHIA_CHU_SAU_DANG_Q10;
      phamVi: 'CHI_GIAI_NGHIA_CHU_NGUON_Q10_KHONG_LUAN_NGAY';
      duocPhepGanDangChoNgay: false;
      duocPhepPhoChu: false;
    }[];
    haiViDuChuyenKyTheoViec: readonly {
      chuHanYeuTo: '土府' | '血支';
      trangHan: 'WYG_010-27a' | 'WYG_010-37b';
      cauHanNguyenVan: string;
      cacViecHan: readonly string[];
      loai: 'VI_DU_HAN_Q10_THEO_VIEC_CHUA_PHAI_ORACLE_NGAY';
      duocPhepGhiKy: false;
      duocPhepBoQuaCanBang: false;
      duocKetLuanNgay: false;
    }[];
  };
}

const BACH_SAU_DANG_GOC_Q10 = [
  'THUONG_GI_THANG_HUNG',
  'THUONG_THU_GI_DU_SUC_CHONG_HUNG',
  'TRUNG_GI_KHONG_DU_SUC_CHONG_HUNG',
  'TRUNG_THU_HUNG_THANG_GI',
  'HA_HUNG_LAI_GAP_HUNG',
  'HA_NHAT_HUNG_CHONG_DAI_HUNG',
] as const;

/** Fixed two-column source semantics in the same order as original Q10.
 * This is a check on the text ledger, never a live day-tier calculation.
 */
const NGHIA_THEO_BAC_SAU_DANG_Q10 = [
  ['TU_NEN_KHONG_TU_KY', 'TU_NEN_KHONG_TU_KY'],
  ['TU_NEN_KHONG_TU_KY', 'TU_NEN_LAN_TU_KY'],
  ['TU_NEN_KHONG_TU_KY', 'TU_KY_KHONG_TU_NEN'],
  ['TU_NEN_LAN_TU_KY', 'TU_KY_KHONG_TU_NEN'],
  ['TU_KY_KHONG_TU_NEN', 'MOI_VIEC_DEU_KY'],
  ['MOI_VIEC_DEU_KY', 'CHUA_CO_CA_MENH_DE_RIENG_KHI_KHONG_GAP_DUC'],
] as const;

/** Reject any injected permission or invented actual grade before public rendering. */
export async function layLoiDanSauDangQ10(signal?: AbortSignal): Promise<LoiDanSauDangQ10Api> {
  const response = await fetch('/book/volumes/10/six-grade-commentary', { signal });
  if (!response.ok)
    throw new Error('Không tải được lời dẫn sáu đẳng Q10 (HTTP ' + response.status + ')');
  const data = (await response.json()) as LoiDanSauDangQ10Api;
  const source = data?.chungCu;
  if (
    data?.quyen !== 10 ||
    data.maNguon !== 'Q10:COMMENTARY_SIX_GRADES_WYG_010-33b..34a' ||
    JSON.stringify(data.trangHan) !== JSON.stringify(['WYG_010-33b', 'WYG_010-34a']) ||
    data.phamVi !== 'NGUYEN_VAN_HAN_SAU_DANG_CHUA_DU_ORACLE_NGAY' ||
    !data.nguyenVanHan?.startsWith('除建破等日條例簡易及專忌之日無庸分别外餘分為六等') ||
    !data.nguyenVanHan?.includes('最下凶叠大凶遇德仍諸事皆忌') ||
    data.duocPhepPhoChu !== false ||
    data.duocKetLuanNgay !== false ||
    source?.ngoaiPhamViNguonHan !== '除建破等日條例簡易及專忌之日無庸分别' ||
    source.ketQuaPhanDangTrongNgay !== 'CHUA_CO_ORACLE_XAC_DINH_MOT_TRONG_SAU_DANG' ||
    source.ketQuaDucNgayTheoNguon !== 'CHUA_CO_ORACLE_DUC_AP_DUNG_CHO_SAU_DANG' ||
    source.chuaKhoaToanBoChuyenKyTheoViec !== true ||
    source.duocPhepPhoChu !== false ||
    source.duocKetLuanNgay !== false ||
    !Array.isArray(source.cauNguonNghiepVu) ||
    source.cauNguonNghiepVu.length !== 6 ||
    source.cauNguonNghiepVu.some(
      (row, i) =>
        row.bac !== BACH_SAU_DANG_GOC_Q10[i] ||
        !data.nguyenVanHan.includes(row.chuHanChinhXac) ||
        !Object.prototype.hasOwnProperty.call(NGHIA_CHU_SAU_DANG_Q10, row.khiGapDuc) ||
        !Object.prototype.hasOwnProperty.call(NGHIA_CHU_SAU_DANG_Q10, row.khiKhongGapDuc) ||
        row.khiGapDuc !== NGHIA_THEO_BAC_SAU_DANG_Q10[i]?.[0] ||
        row.khiKhongGapDuc !== NGHIA_THEO_BAC_SAU_DANG_Q10[i]?.[1] ||
        row.phamVi !== 'CHI_GIAI_NGHIA_CHU_NGUON_Q10_KHONG_LUAN_NGAY' ||
        row.duocPhepGanDangChoNgay !== false ||
        row.duocPhepPhoChu !== false,
    ) ||
    !Array.isArray(source.haiViDuChuyenKyTheoViec) ||
    source.haiViDuChuyenKyTheoViec.length !== 2 ||
    source.haiViDuChuyenKyTheoViec.some(
      (row, i) =>
        row.chuHanYeuTo !== (i === 0 ? '土府' : '血支') ||
        row.trangHan !== (i === 0 ? 'WYG_010-27a' : 'WYG_010-37b') ||
        !row.cauHanNguyenVan?.startsWith('又為' + row.chuHanYeuTo + '專忌') ||
        !Array.isArray(row.cacViecHan) ||
        row.cacViecHan.join('') !==
          row.cauHanNguyenVan.slice(('又為' + row.chuHanYeuTo + '專忌').length) ||
        row.loai !== 'VI_DU_HAN_Q10_THEO_VIEC_CHUA_PHAI_ORACLE_NGAY' ||
        row.duocPhepGhiKy !== false ||
        row.duocPhepBoQuaCanBang !== false ||
        row.duocKetLuanNgay !== false,
    )
  )
    throw new Error('Lời dẫn sáu đẳng Q10 sai nguồn hoặc giả quyền phán ngày');
  return data;
}

/** Verbatim pinned Hán Q10 30 凡 + final exception; NOT runnable annotation rules. */
export interface NguyenVanHanQ10Api {
  quyen: 10;
  maKhoan: string;
  so: number;
  trangHan: readonly string[];
  nguyenVanHan: string;
  trangVietDinhVi: number | null;
  tinhTrangBanViet:
    | 'BI_LUOC_KHOAN_PC23'
    | 'KHAC_DANH_XUNG_NGUYET_KIEN_NGUYET_YEM_PC30'
    | 'BI_LUOC_CAP_THANG_BAY_PC31'
    | 'DA_DINH_VI_CHUA_DU_ORACLE';
  chiTietSaiKhac: SaiKhacPhoChuPC23Api | SaiKhacPhoChuPC30Api | SaiKhacPhoChuPC31Api | null;
  phamVi: 'NGUYEN_VAN_HAN_Q10_CHUA_ORACLE_PHO_CHU_31_KHOAN';
  duocPhepPhoChu: false;
  duocKetLuanNgay: false;
}

export async function layNguyenVanHanQ10(
  maKhoan: string,
  signal?: AbortSignal,
): Promise<NguyenVanHanQ10Api> {
  const match = /^Q10:PHO_CHU_(0[1-9]|[12]\d|3[01])$/.exec(maKhoan);
  if (!match) throw new Error('Mã khoản Q10 phải là PHO_CHU_01..31');
  const response = await fetch(
    '/book/volumes/10/original-clauses?' + new URLSearchParams({ maKhoan }).toString(),
    { signal },
  );
  if (!response.ok)
    throw new Error('Không tải được nguyên văn Hán Q10 (HTTP ' + response.status + ')');
  const data = (await response.json()) as NguyenVanHanQ10Api;
  const pc23 = maKhoan === 'Q10:PHO_CHU_23';
  const pc30 = maKhoan === 'Q10:PHO_CHU_30';
  const pc31 = maKhoan === 'Q10:PHO_CHU_31';
  if (
    data.quyen !== 10 ||
    data.maKhoan !== maKhoan ||
    data.so !== Number(match[1]) ||
    data.phamVi !== 'NGUYEN_VAN_HAN_Q10_CHUA_ORACLE_PHO_CHU_31_KHOAN' ||
    data.duocPhepPhoChu !== false ||
    data.duocKetLuanNgay !== false ||
    !Array.isArray(data.trangHan) ||
    data.trangHan.length === 0 ||
    data.trangHan.some((x) => !/^WYG_010-\d+[ab]$/.test(x)) ||
    !(pc23
      ? data.tinhTrangBanViet === 'BI_LUOC_KHOAN_PC23' &&
        data.trangVietDinhVi === null &&
        data.nguyenVanHan === HAN_PC23_NGUYEN_THU_GOC &&
        JSON.stringify(data.trangHan) === JSON.stringify(['WYG_010-76a']) &&
        kiemTraSaiKhacPhoChuPC23(data.chiTietSaiKhac)
      : pc30
        ? data.tinhTrangBanViet === 'KHAC_DANH_XUNG_NGUYET_KIEN_NGUYET_YEM_PC30' &&
          data.trangVietDinhVi === 837 &&
          data.nguyenVanHan === HAN_PC30_NGUYEN_THU_GOC &&
          JSON.stringify(data.trangHan) === JSON.stringify(['WYG_010-77a']) &&
          kiemTraSaiKhacPhoChuPC30(data.chiTietSaiKhac)
        : pc31
          ? data.tinhTrangBanViet === 'BI_LUOC_CAP_THANG_BAY_PC31' &&
            data.trangVietDinhVi === 837 &&
            data.nguyenVanHan === HAN_PC31_NGUYEN_THU_GOC &&
            JSON.stringify(data.trangHan) === JSON.stringify(['WYG_010-77a']) &&
            kiemTraSaiKhacPhoChuPC31(data.chiTietSaiKhac)
          : data.tinhTrangBanViet === 'DA_DINH_VI_CHUA_DU_ORACLE' &&
            data.chiTietSaiKhac === null &&
            Number.isInteger(data.trangVietDinhVi) &&
            data.trangVietDinhVi! >= 835 &&
            data.trangVietDinhVi! <= 837) ||
    (data.so === 31
      ? !data.nguyenVanHan?.startsWith('二月甲戌')
      : !data.nguyenVanHan?.startsWith('凡'))
  ) {
    throw new Error('Khoản nguồn Q10 không khớp bản Hán và trạng thái chưa phô chú');
  }
  return data;
}

/** Verbatim pinned Hán Q11 source, not the unverified full Vietnamese or Q10 annotation. */
export interface NguyenVanHanQ11Api {
  quyen: 11;
  maMucNguon: string;
  tieuDeHan: string;
  trangHanMoDau: string;
  nenHan: string | null;
  kyHan: string;
  ghiChuCuoiQuyenHan: string | null;
  /** Source syntax *markers*, not compiled conditions or an executable rule AST. */
  dauHieuNguPhapGoc: readonly {
    maMucNguon: string;
    loai:
      | 'TO_HOP_DIEU_KIEN_VOI_NHAU'
      | 'GIOI_HAN_CHI_RIENG_VIEC'
      | 'SAU_THO_VUONG'
      | 'KHOANG_TIET_KHI'
      | 'GHI_CHU_CHIEU_Q10'
      | 'KHONG_CO_DONG_NEN_RIENG'
      | 'KHONG_CO_DONG_KI_RIENG';
    phia: 'YI' | 'JI' | 'LOI_KET_CHUNG';
    chuHanNguon: string;
    viTri: number;
    phamVi: 'DAU_HIEU_CU_PHAP_HAN_CHUA_KHOA_NGU_NGHIA';
  }[];
  daKhoaCuPhapToanMuc: false;
  phamVi: 'NGUYEN_VAN_HAN_Q11_KHONG_PHAI_ORACLE_Q10_HAY_DICH_VIET_DAY_DU';
  duocKetLuanNgay: false;
  duocPhepPhoChu: false;
}

/** This path does not take date, personal details or compute Q11 fact witnesses. */
export async function layNguyenVanHanQ11(
  maMucNguon: string,
  signal?: AbortSignal,
): Promise<NguyenVanHanQ11Api> {
  if (!/^Q11:SECTION_(?:0[1-9]|[1-6]\d|7[0-3])$/.test(maMucNguon)) {
    throw new Error('Mã mục Q11 phải từ SECTION_01 đến SECTION_73');
  }
  const query = new URLSearchParams({ maMucNguon });
  const response = await fetch('/book/volumes/11/original-clauses?' + query.toString(), { signal });
  if (!response.ok)
    throw new Error('Không tải được nguyên văn Hán Q11 (HTTP ' + response.status + ')');
  const result = (await response.json()) as NguyenVanHanQ11Api;
  if (
    result.quyen !== 11 ||
    result.maMucNguon !== maMucNguon ||
    result.phamVi !== 'NGUYEN_VAN_HAN_Q11_KHONG_PHAI_ORACLE_Q10_HAY_DICH_VIET_DAY_DU' ||
    result.duocKetLuanNgay !== false ||
    result.duocPhepPhoChu !== false ||
    result.daKhoaCuPhapToanMuc !== false ||
    !Array.isArray(result.dauHieuNguPhapGoc) ||
    result.dauHieuNguPhapGoc.some((item) => {
      const paragraph =
        item.phia === 'YI'
          ? result.nenHan
          : item.phia === 'JI'
            ? result.kyHan
            : result.ghiChuCuoiQuyenHan;
      return (
        item.maMucNguon !== maMucNguon ||
        item.phamVi !== 'DAU_HIEU_CU_PHAP_HAN_CHUA_KHOA_NGU_NGHIA' ||
        ![
          'TO_HOP_DIEU_KIEN_VOI_NHAU',
          'GIOI_HAN_CHI_RIENG_VIEC',
          'SAU_THO_VUONG',
          'KHOANG_TIET_KHI',
          'GHI_CHU_CHIEU_Q10',
          'KHONG_CO_DONG_NEN_RIENG',
          'KHONG_CO_DONG_KI_RIENG',
        ].includes(item.loai) ||
        !paragraph ||
        !Number.isInteger(item.viTri) ||
        item.viTri < 0 ||
        !item.chuHanNguon ||
        paragraph.slice(item.viTri, item.viTri + item.chuHanNguon.length) !== item.chuHanNguon
      );
    }) ||
    !result.tieuDeHan ||
    !/^WYG_011-\d+[ab]$/.test(result.trangHanMoDau) ||
    !result.kyHan?.startsWith('忌') ||
    (result.nenHan !== null && !result.nenHan?.startsWith('宜')) ||
    (result.nenHan === null && !result.ghiChuCuoiQuyenHan?.includes('無宜日')) ||
    (result.nenHan !== null && result.ghiChuCuoiQuyenHan !== null)
  ) {
    throw new Error('Nguyên văn Q11 không khớp phạm vi nguồn Hán chưa phô chú');
  }
  return result;
}

/** A matched original Q11 clause is evidence, NOT a verified auspicious day. */
export interface ChungCuNguonRuleCongKhaiQ11Api {
  maRule: string;
  /** Exact span from the original Hán 宜 or 忌 paragraph. Still not a complete rule oracle. */
  chuHanCuaDieuKien: {
    maMucNguon: string;
    tacDong: 'NEN' | 'KY';
    chuNguonHan: string;
    viTriTrongDoan: number;
    hinhThuc: 'TEN_GOC' | 'DI_THE_CHU' | 'TEN_KHAC_NGUON_GOC' | 'CU_PHAP_NGAY_TRUC';
    phamVi: 'TRICH_CHU_NGUON_HAN_CHUA_PHAI_DU_PHEP_LUAN';
  };
  loaiDieuKien: string;
  maYeuTo?: string;
  maTruc?: string;
  maChiNgay?: string;
  tacDong: 'NEN' | 'KY';
  nguonQ11: readonly {
    loaiNguon: string;
    quyen: number;
    trang?: number;
    muc?: string;
    tenGoc?: string;
    ghiChu?: string;
    daXacMinh: boolean;
  }[];
  nguonYeuTo: readonly {
    loaiNguon: string;
    quyen: number;
    trang?: number;
    tenGoc?: string;
    ghiChu?: string;
    daXacMinh: boolean;
  }[];
  nguonLich?: readonly string[];
}
export interface MenhDeCoPhamViQ11Api {
  maMucNguon: string;
  tenViecConHan: '襲爵受封' | '開渠' | '穿井' | '補垣';
  phiaVanBanHan: 'YI' | 'JI';
  chuHanNguon: string;
  viTriTrongDoan: number;
  dauHieuPhamVi: '止宜' | '止忌';
  dieuKien:
    | { loai: 'CAN_NGAY'; can: string }
    | { loai: 'CHI_NGAY'; chi: string }
    | { loai: 'CHUA_KHOA'; maDieuKienNguon: string };
  phamVi: 'CAU_HAN_CO_PHAM_VI_CHUA_KHOA_NGU_NGHIA_TOAN_MUC';
  ketQuaDieuKien: 'KHOP_DIEU_KIEN' | 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';
  duocKetLuanNgay: false;
}

export interface QuanHeNguonPhamViQ10Q11Api {
  maKhoanQ10: 'Q10:PHO_CHU_08';
  maMucNguonQ11: 'Q11:SECTION_56';
  chuHanKhoanQ10: string;
  viTriTrongKhoanQ10: number;
  chuHanMucQ11: string;
  viTriTrongDoanKyQ11: number;
  viecConNguonKyHan: '開渠' | '穿井';
  viecConDichKhongChuNenHan: '開渠' | '穿井';
  ketQuaDieuKienNguon: 'KHOP_DIEU_KIEN' | 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';
  duocPhepBoChuNen: false;
  duocKetLuanNgay: false;
  phamVi: 'Q10_PC08_CHI_CHUNG_CU_DIEU_KIEN_CHUA_PHO_CHU';
}

export interface ViTriQuanSuQ4Api {
  maDieuKienNguon: 'Q11:MILITARY:兵福' | 'Q11:MILITARY:兵寶';
  chuHan: '兵福' | '兵寶';
  maYeuToNguonQ4: 'BINH_PHUC' | 'BINH_BAO';
  trucGoc: 'KIEN' | 'TRU';
  trangVietQ4: 303 | 306;
  folioHanQ4: 'WYG_004-1a';
  ketQuaViTriQ4: 'KHOP_DIEU_KIEN' | 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';
  ketQuaNenQuanSuQ11: 'CHUA_DU_CHUNG_CU';
  duocKetLuanNgay: false;
}

export function kiemTraViTriQuanSuQ4KhongThangHang(row: MenhDeNguonDaKhoaQ11Api): boolean {
  const position = row.viTriNguonQ4;
  if (!position) return true; // Older read-only source fixtures have no narrow positional field.
  const expected =
    row.chuHan === '兵福'
      ? { ma: 'Q11:MILITARY:兵福', factor: 'BINH_PHUC', truc: 'KIEN', page: 303 }
      : row.chuHan === '兵寶'
        ? { ma: 'Q11:MILITARY:兵寶', factor: 'BINH_BAO', truc: 'TRU', page: 306 }
        : null;
  return Boolean(
    expected &&
    row.loai === 'CHUA_KHOA' &&
    row.maDieuKienNguon === expected.ma &&
    row.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU' &&
    position.chuHan === row.chuHan &&
    position.maDieuKienNguon === expected.ma &&
    position.maYeuToNguonQ4 === expected.factor &&
    position.trucGoc === expected.truc &&
    position.trangVietQ4 === expected.page &&
    position.folioHanQ4 === 'WYG_004-1a' &&
    ['KHOP_DIEU_KIEN', 'KHONG_KHOP_DIEU_KIEN', 'CHUA_DU_CHUNG_CU'].includes(
      position.ketQuaViTriQ4,
    ) &&
    position.ketQuaNenQuanSuQ11 === 'CHUA_DU_CHUNG_CU' &&
    position.duocKetLuanNgay === false,
  );
}

export interface ChiMuaMauThuongQ5Api {
  maNguon: 'Q5:MAU_THUONG';
  tenHan: '母倉';
  tapViet: 1;
  trangInViet: readonly [415, 416];
  folioHan: 'WYG_005-26b..27a';
  mua: 'XUAN' | 'HA' | 'THU' | 'DONG' | null;
  chiTheoMuaNguonQ5: readonly string[];
  chiRiengSauThoVuongNguonQ5: readonly ['TI', 'NGO'];
  ketQuaViTriChiTheoMua: 'KHOP_DIEU_KIEN' | 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';
  chiNgayXetNguonQ5: string | null;
  ketQuaRanhSauThoVuong: 'CHUA_DU_CHUNG_CU';
  /** This original Yi can only be disproven, NEVER affirmed, by two SOURCE branch sets. */
  ketQuaMenhDeNenQ11: 'CHUA_DU_CHUNG_CU' | 'KHONG_KHOP_DIEU_KIEN';
  duocKetLuanNgay: false;
}

/** Independent UI boundary: source Q5 SEASONAL operand != original Yi/Q10 day verdict. */
export function kiemTraChiMuaMauThuongQ5KhongThangHang(row: MenhDeNguonDaKhoaQ11Api): boolean {
  const proof = row.chiMuaNguonMauThuongQ5;
  if (!proof) return true; // Pre-existing read-only source fixtures may lack optional operand.
  const lookup: Readonly<Record<Exclude<ChiMuaMauThuongQ5Api['mua'], null>, readonly string[]>> = {
    XUAN: ['HOI', 'TY'],
    HA: ['DAN', 'MAO'],
    THU: ['THIN', 'TUAT', 'SUU', 'MUI'],
    DONG: ['THAN', 'DAU'],
  };
  const diaChi = [
    'TY',
    'SUU',
    'DAN',
    'MAO',
    'THIN',
    'TI',
    'NGO',
    'MUI',
    'THAN',
    'DAU',
    'TUAT',
    'HOI',
  ] as const;
  // Original Q5 gives an EXHAUSTIVE seasonal table plus the alternative
  // 巳午 after 土王後. Missing BOTH is a necessary-source nonmatch;
  // a match with either does NOT prove the ambiguous AFTER day boundary.
  const isRefutedByBothSets =
    proof.mua !== null &&
    proof.chiNgayXetNguonQ5 !== null &&
    !lookup[proof.mua].includes(proof.chiNgayXetNguonQ5) &&
    !['TI', 'NGO'].includes(proof.chiNgayXetNguonQ5) &&
    proof.ketQuaViTriChiTheoMua === 'KHONG_KHOP_DIEU_KIEN';
  const expected = isRefutedByBothSets ? 'KHONG_KHOP_DIEU_KIEN' : 'CHUA_DU_CHUNG_CU';
  const expectedSeasonalPosition =
    proof.mua === null || proof.chiNgayXetNguonQ5 === null
      ? 'CHUA_DU_CHUNG_CU'
      : lookup[proof.mua].includes(proof.chiNgayXetNguonQ5)
        ? 'KHOP_DIEU_KIEN'
        : 'KHONG_KHOP_DIEU_KIEN';
  // Full civil-day Jie (not carried by this separate source field) can
  // legitimately downgrade a month position to UNKNOWN, never to TRUE.
  const seasonalPositionConsistent =
    proof.ketQuaViTriChiTheoMua === 'CHUA_DU_CHUNG_CU' ||
    proof.ketQuaViTriChiTheoMua === expectedSeasonalPosition;
  return Boolean(
    row.loai === 'YEU_TO' &&
    row.chuHan === '母倉' &&
    row.maYeuTo === 'MAU_THUONG' &&
    row.ketQuaDieuKien === expected &&
    proof.maNguon === 'Q5:MAU_THUONG' &&
    proof.tenHan === '母倉' &&
    proof.tapViet === 1 &&
    JSON.stringify(proof.trangInViet) === '[415,416]' &&
    proof.folioHan === 'WYG_005-26b..27a' &&
    Array.isArray(proof.chiTheoMuaNguonQ5) &&
    JSON.stringify(proof.chiTheoMuaNguonQ5) ===
      JSON.stringify(proof.mua === null ? [] : lookup[proof.mua]) &&
    JSON.stringify(proof.chiRiengSauThoVuongNguonQ5) === '["TI","NGO"]' &&
    ['KHOP_DIEU_KIEN', 'KHONG_KHOP_DIEU_KIEN', 'CHUA_DU_CHUNG_CU'].includes(
      proof.ketQuaViTriChiTheoMua,
    ) &&
    (proof.mua !== null || proof.ketQuaViTriChiTheoMua === 'CHUA_DU_CHUNG_CU') &&
    (proof.chiNgayXetNguonQ5 === null ||
      diaChi.includes(proof.chiNgayXetNguonQ5 as (typeof diaChi)[number])) &&
    proof.ketQuaRanhSauThoVuong === 'CHUA_DU_CHUNG_CU' &&
    seasonalPositionConsistent &&
    (proof.mua === null ? proof.chiNgayXetNguonQ5 === null : proof.chiNgayXetNguonQ5 !== null) &&
    proof.ketQuaMenhDeNenQ11 === expected &&
    proof.duocKetLuanNgay === false,
  );
}

export type MenhDeNguonDaKhoaQ11Api = (
  | { chuHan: string; loai: 'CHI_NGAY'; chi: string }
  | { chuHan: string; loai: 'CAN_NGAY'; can: string }
  | { chuHan: string; loai: 'TRUC'; truc: string }
  | { chuHan: string; loai: 'YEU_TO'; maYeuTo: string }
  | { chuHan: string; loai: 'CHUA_KHOA'; maDieuKienNguon: string }
) & {
  ketQuaDieuKien: 'KHOP_DIEU_KIEN' | 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';
  /** Independent Q4 position ONLY; never promotes military Q11 Yi. */
  viTriNguonQ4?: Readonly<ViTriQuanSuQ4Api>;
  /** Source Q5 season-position only, not whole-day 母倉 or Q11 original Yi. */
  chiMuaNguonMauThuongQ5?: Readonly<ChiMuaMauThuongQ5Api>;
};

export interface CauGhepNguonQ11Api {
  maMucNguon: string;
  tenHan: string;
  trangViet: number;
  trangHanMoDau: string;
  phiaVanBanHan: 'YI';
  chuHanNguon: string;
  viTriTrongDoanNen: number;
  nhomTruoc: { chuHan: string; cacThanhPhanHan: readonly string[]; viTriTrongDoanNen: number };
  nhomSau: { chuHan: string; cacThanhPhanHan: readonly string[]; viTriTrongDoanNen: number };
  dauHieuGhep: '又_與_併者';
  dieuKien: { loai: 'VA'; cac: readonly { loai: 'CHUA_KHOA'; maDieuKienNguon: string }[] };
  ketQuaDieuKien: 'CHUA_DU_CHUNG_CU';
  phamVi: 'CU_PHAP_GHEP_HAN_CHUA_KHOA_TOAN_TU_TRONG_NHOM';
  duocKetLuanNgay: false;
}

/** Independent client verification of exact pinned four Hán clauses; never
 * turn grouping into source Yi or a day recommendation. */
const CAU_GHEP_GOC_Q11: readonly {
  ma: string;
  han: string;
  pageHan: string;
  pageViet: number;
  offset: number;
  truoc: readonly string[];
  sau: readonly string[];
}[] = [
  {
    ma: 'Q11:SECTION_06',
    han: '頒詔',
    pageHan: '7b',
    pageViet: 845,
    offset: 19,
    truoc: ['天恩'],
    sau: ['驛馬', '天馬', '建日'],
  },
  {
    ma: 'Q11:SECTION_09',
    han: '詔命公卿招賢',
    pageHan: '8a',
    pageViet: 846,
    offset: 21,
    truoc: ['月恩', '四相', '時徳', '吉期', '天喜'],
    sau: ['驛馬', '天馬'],
  },
  {
    ma: 'Q11:SECTION_12',
    han: '宣政事',
    pageHan: '9a',
    pageViet: 847,
    offset: 19,
    truoc: ['天恩'],
    sau: ['驛馬', '天馬', '建日'],
  },
  {
    ma: 'Q11:SECTION_46',
    han: '修倉庫',
    pageHan: '19a',
    pageViet: 856,
    offset: 19,
    truoc: ['收日', '母倉', '六合', '五富', '天倉'],
    sau: ['月徳', '四相', '時徳', '開日'],
  },
];

export function kiemTraCauGhepNguonQ11(
  maMucNguon: string,
  rows: readonly CauGhepNguonQ11Api[],
): boolean {
  const required = CAU_GHEP_GOC_Q11.find((x) => x.ma === maMucNguon);
  if (!Array.isArray(rows) || rows.length !== (required ? 1 : 0)) return false;
  if (!required) return true;
  const row = rows[0]!;
  const truoc = required.truoc.join('');
  const sau = required.sau.join('');
  return (
    row.maMucNguon === required.ma &&
    row.tenHan === required.han &&
    row.trangHanMoDau === required.pageHan &&
    row.trangViet === required.pageViet &&
    row.phiaVanBanHan === 'YI' &&
    row.dauHieuGhep === '又_與_併者' &&
    row.chuHanNguon === '又' + truoc + '與' + sau + '併者' &&
    row.viTriTrongDoanNen === required.offset &&
    row.nhomTruoc?.chuHan === truoc &&
    JSON.stringify(row.nhomTruoc.cacThanhPhanHan) === JSON.stringify(required.truoc) &&
    row.nhomTruoc.viTriTrongDoanNen === required.offset + 1 &&
    row.nhomSau?.chuHan === sau &&
    JSON.stringify(row.nhomSau.cacThanhPhanHan) === JSON.stringify(required.sau) &&
    row.nhomSau.viTriTrongDoanNen === required.offset + 1 + truoc.length + 1 &&
    row.dieuKien?.loai === 'VA' &&
    Array.isArray(row.dieuKien.cac) &&
    row.dieuKien.cac.length === 2 &&
    row.dieuKien.cac[0]?.loai === 'CHUA_KHOA' &&
    row.dieuKien.cac[0]?.maDieuKienNguon === maMucNguon + ':NHOM_TRUOC' &&
    row.dieuKien.cac[1]?.loai === 'CHUA_KHOA' &&
    row.dieuKien.cac[1]?.maDieuKienNguon === maMucNguon + ':NHOM_SAU' &&
    row.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU' &&
    row.phamVi === 'CU_PHAP_GHEP_HAN_CHUA_KHOA_TOAN_TU_TRONG_NHOM' &&
    row.duocKetLuanNgay === false
  );
}

/** Q10 PC09 and PC11 are source-day predicates with explicit SUBACTIVITY
 * scope. They have NO permission to delete original Yi or choose a day. */
export interface QuanHeCanChiNguonPC09PC11Api {
  maKhoanQ10: 'Q10:PHO_CHU_09' | 'Q10:PHO_CHU_10' | 'Q10:PHO_CHU_11';
  maMucKyNguonQ11: 'Q11:SECTION_19' | 'Q11:SECTION_16' | 'Q11:SECTION_34';
  maMucDichQ11: 'Q11:SECTION_19' | 'Q11:SECTION_22' | 'Q11:SECTION_15' | 'Q11:SECTION_34';
  viecConKyHan: '出行' | '宴㑹' | '剃頭';
  viecConDichKhongChuNenHan: '出師' | '遣使' | '慶賜賞賀' | '整容';
  chuThaoTacQ10Han: string;
  viTriThaoTacTrongKhoanQ10: number;
  chuDieuKienKyQ11Han: '巳日' | '酉日' | '丁日';
  viTriTrongDoanKyQ11: number;
  dieuKien: { loai: 'CHI_NGAY'; chi: 'TI' | 'DAU' } | { loai: 'CAN_NGAY'; can: 'DINH' };
  ketQuaDieuKienNgayNguon: 'KHOP_DIEU_KIEN' | 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';
  trangHanQ10: '74a' | '74b';
  trangHanQ11: '11a' | '10b' | '15b';
  trangVietQ10: 835;
  phamVi: 'PC09_PC11_CHI_DOI_CHIEU_NGAY_VA_PHAM_VI_CHUA_PHO_CHU';
  duocPhepBoChuNen: false;
  duocKetLuanNgay: false;
}

/** Proof only that a seasonal Yi CANNOT match when a necessary predicate fails. */
/** Q20–31 source audit only: MONTH HEADER presence, never dated Q11 Ji. */
export interface PhuChuThoVuongNguyetBieuApi {
  chiThangTheoTiet: string;
  soThangTrongNguyetBieu: number | null;
  coGhiChuTrongDauThang:
    'CO_GHI_CHU_O_THANG' | 'KHONG_CO_GHI_CHU_O_DAU_THANG' | 'CHUA_XAC_DINH_CA_NGAY_GIAO_TIET';
  ghiChuNguon: {
    soThang: number;
    chiThangTheoTiet: string;
    quyen: number;
    han: string;
    vietTrangIn: number;
    vietTrangPdf: number;
    chuHan: string;
    mauThuongBanHan: string;
    /** Null means the ENTIRE Mother Storehouse line is absent in Vietnamese. */
    mauThuongBanViet: 'Tị, Ngọ' | null;
  } | null;
  saiKhacNguonMauThuong:
    | 'HAN_Q28_KY_NGO_VIET_THIEU_MAU_THUONG_GLYPH_KHAC'
    | 'HAN_Q31_TY_NGO_VIET_THIEU_DONG_MAU_THUONG'
    | 'KHONG_CO_SAI_KHAC_DA_BIET'
    | 'KHONG_THE_XET_KHI_GIAO_TIET';
  ketQuaMenhDeQ11ThoVuongDungSuHau: 'CHUA_DU_CHUNG_CU';
  duocPhepGanKyTuTaoDongTho: false;
  duocPhepGanMauThuongQ5: false;
  duocKetLuanNgay: false;
}

const THANG_HAN_VIET_Q20_Q31 = {
  DAN: 1,
  MAO: 2,
  THIN: 3,
  TI: 4,
  NGO: 5,
  MUI: 6,
  THAN: 7,
  DAU: 8,
  TUAT: 9,
  HOI: 10,
  TY: 11,
  SUU: 12,
} as const;

/**
 * These FOUR expected source lines were independently transcribed from
 * the pinned original Hán WYG Q21/Q24/Q27/Q30 and user's exact Vietnamese
 * scan p368/453/538/625 (Tập II). No OCR or inferred missing translation.
 * Original month NINE Hán 己 is intentionally NOT auto-corrected to 巳.
 */
const BON_GHI_CHU_THO_VUONG_HAN_VIET = {
  3: {
    soThang: 3,
    chiThangTheoTiet: 'THIN',
    quyen: 22,
    han: 'WYG_021-2b',
    vietTrangIn: 367,
    vietTrangPdf: 368,
    chuHan: '土王用事後忌修造動土巳午日添母倉',
    mauThuongBanHan: '巳午',
    mauThuongBanViet: 'Tị, Ngọ',
  },
  6: {
    soThang: 6,
    chiThangTheoTiet: 'MUI',
    quyen: 25,
    han: 'WYG_024-2b',
    vietTrangIn: 451,
    vietTrangPdf: 453,
    chuHan: '土王用事後忌修造動土巳午日添母倉',
    mauThuongBanHan: '巳午',
    mauThuongBanViet: 'Tị, Ngọ',
  },
  9: {
    soThang: 9,
    chiThangTheoTiet: 'TUAT',
    quyen: 28,
    han: 'WYG_027-2a',
    vietTrangIn: 535,
    vietTrangPdf: 538,
    chuHan: '土王用事後忌修造動土己午日添母倉',
    mauThuongBanHan: '己午',
    mauThuongBanViet: null,
  },
  12: {
    soThang: 12,
    chiThangTheoTiet: 'SUU',
    quyen: 31,
    han: 'WYG_030-2b',
    vietTrangIn: 622,
    vietTrangPdf: 625,
    chuHan: '土王用事後忌修造動土巳午日添母倉',
    mauThuongBanHan: '巳午',
    mauThuongBanViet: null,
  },
} as const;

/** Client verifies textual identity, source omissions, and ONLY false flags.
 * The server's stronger consistency gate verifies solar-Jie day↔month.
 * Client must NOT create its own calendar/month clock to decide Kị.
 */
export function kiemTraPhuChuThoVuongNguyetBieuQ20Q31(
  value: unknown,
): value is PhuChuThoVuongNguyetBieuApi {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
  const obj = value as Record<string, unknown>;
  const keys = [
    'chiThangTheoTiet',
    'soThangTrongNguyetBieu',
    'coGhiChuTrongDauThang',
    'ghiChuNguon',
    'saiKhacNguonMauThuong',
    'ketQuaMenhDeQ11ThoVuongDungSuHau',
    'duocPhepGanKyTuTaoDongTho',
    'duocPhepGanMauThuongQ5',
    'duocKetLuanNgay',
  ];
  if (
    Object.keys(obj).length !== keys.length ||
    keys.some((key) => !Object.hasOwn(obj, key)) ||
    obj.ketQuaMenhDeQ11ThoVuongDungSuHau !== 'CHUA_DU_CHUNG_CU' ||
    obj.duocPhepGanKyTuTaoDongTho !== false ||
    obj.duocPhepGanMauThuongQ5 !== false ||
    obj.duocKetLuanNgay !== false
  )
    return false;
  const n = THANG_HAN_VIET_Q20_Q31[obj.chiThangTheoTiet as keyof typeof THANG_HAN_VIET_Q20_Q31];
  if (!n) return false;
  if (obj.coGhiChuTrongDauThang === 'CHUA_XAC_DINH_CA_NGAY_GIAO_TIET') {
    return (
      obj.soThangTrongNguyetBieu === null &&
      obj.ghiChuNguon === null &&
      obj.saiKhacNguonMauThuong === 'KHONG_THE_XET_KHI_GIAO_TIET'
    );
  }
  const note = BON_GHI_CHU_THO_VUONG_HAN_VIET[n as keyof typeof BON_GHI_CHU_THO_VUONG_HAN_VIET];
  if (obj.soThangTrongNguyetBieu !== n) return false;
  if (!note) {
    return (
      obj.coGhiChuTrongDauThang === 'KHONG_CO_GHI_CHU_O_DAU_THANG' &&
      obj.ghiChuNguon === null &&
      obj.saiKhacNguonMauThuong === 'KHONG_CO_SAI_KHAC_DA_BIET'
    );
  }
  if (
    obj.coGhiChuTrongDauThang !== 'CO_GHI_CHU_O_THANG' ||
    !obj.ghiChuNguon ||
    typeof obj.ghiChuNguon !== 'object' ||
    Array.isArray(obj.ghiChuNguon)
  )
    return false;
  const noteFromServer = obj.ghiChuNguon as Record<string, unknown>;
  const noteEntries = Object.entries(note);
  if (
    Object.keys(noteFromServer).length !== noteEntries.length ||
    noteEntries.some(([k, v]) => noteFromServer[k] !== v)
  )
    return false;
  return (
    obj.saiKhacNguonMauThuong ===
    (n === 9
      ? 'HAN_Q28_KY_NGO_VIET_THIEU_MAU_THUONG_GLYPH_KHAC'
      : n === 12
        ? 'HAN_Q31_TY_NGO_VIET_THIEU_DONG_MAU_THUONG'
        : 'KHONG_CO_SAI_KHAC_DA_BIET')
  );
}

/** Q10 WYG_010-10b..11a: RELATIVE branch source grades, never a balanced Yi or day. */
export interface ThuTuMauThuongQ10Api {
  ngayDanSu: string;
  chiThangTheoTietTaiGiuaNgay: string;
  chiNgay: string;
  muaTaiGiuaNgay: 'XUAN' | 'HA' | 'THU' | 'DONG';
  maNguon: 'Q10:MAU_THUONG_THU_TU_NGUON';
  banHanQ10: 'Q10:WYG_010-10b..11a';
  banVietQ10: 'T1_Q10_IN771_772_PDF778_779';
  banHanQ5: 'Q5:WYG_005-26b';
  capChuHanTheoMua: string | null;
  haiChiTheoThuTu: readonly [string, string] | null;
  chuHangTaiGiuaNgay: '吉' | '次之' | null;
  ketQuaToaDoNguonCaNgay:
    | 'CHUA_DU_CHUNG_CU'
    | 'CHI_GIAI_TRUOC_TRONG_CAP_NGUON'
    | 'CHI_GIAI_SAU_TRONG_CAP_NGUON'
    | 'NGOAI_CAP_CHI_NGUON';
  nguonHanThuVaSauThoVuong: '至秋月之辰戌丑未日土王後之己午日則衰旺各有不同是又不可以不辨';
  kyHanQ10: '己午';
  kyHanQ5: '巳午';
  chuVietQ10: 'Tị Ngọ';
  tinhTrangSaiKhacChu: 'CHUA_PHAN_XU_KHAC_CHU_KY_HAN_Q10_VA_SI_HAN_Q5_VIET';
  tinhTrangMauThuong: 'Q5_SAU_THO_VUONG_CHUA_KHOA_TOAN_NGAY';
  phamVi: 'TOA_DO_THU_TU_CHI_NGUON_KHONG_PHAI_MAU_THUONG_YI_HAY_PHAN_NGAY';
  duocPhepGhiNhanMauThuongQ11: false;
  duocPhepCanCatHungQ10: false;
  duocKetLuanNgay: false;
}

const CAP_NGUON_MAU_THUONG_Q10: Readonly<
  Record<
    string,
    Readonly<{
      mua: ThuTuMauThuongQ10Api['muaTaiGiuaNgay'];
      chu: string | null;
      cap: readonly [string, string] | null;
    }>
  >
> = {
  DAN: { mua: 'XUAN', chu: '春月亥日吉子日次之', cap: ['HOI', 'TY'] },
  MAO: { mua: 'XUAN', chu: '春月亥日吉子日次之', cap: ['HOI', 'TY'] },
  THIN: { mua: 'XUAN', chu: '春月亥日吉子日次之', cap: ['HOI', 'TY'] },
  TI: { mua: 'HA', chu: '夏月寅日吉卯日次之', cap: ['DAN', 'MAO'] },
  NGO: { mua: 'HA', chu: '夏月寅日吉卯日次之', cap: ['DAN', 'MAO'] },
  MUI: { mua: 'HA', chu: '夏月寅日吉卯日次之', cap: ['DAN', 'MAO'] },
  THAN: { mua: 'THU', chu: null, cap: null },
  DAU: { mua: 'THU', chu: null, cap: null },
  TUAT: { mua: 'THU', chu: null, cap: null },
  HOI: { mua: 'DONG', chu: '冬月申日吉酉日次之', cap: ['THAN', 'DAU'] },
  TY: { mua: 'DONG', chu: '冬月申日吉酉日次之', cap: ['THAN', 'DAU'] },
  SUU: { mua: 'DONG', chu: '冬月申日吉酉日次之', cap: ['THAN', 'DAU'] },
};
const CHI_Q10_MOTHER = new Set(Object.keys(CAP_NGUON_MAU_THUONG_Q10));

/** Independent Web source-form check; API recomputes exact sexagenary day and Jie.
 * The four Mother Q11 headings MUST carry this proof; every other heading MUST NOT.
 */
export function kiemTraThuTuMauThuongQ10(
  maMucNguon: string,
  ngayDanSu: string,
  rank: ThuTuMauThuongQ10Api | null,
  after: RanhMauThuongQ5Api | null,
  monthly: PhuChuThoVuongNguyetBieuApi | undefined,
): boolean {
  const inScope = ['Q11:SECTION_53', 'Q11:SECTION_68', 'Q11:SECTION_69', 'Q11:SECTION_70'].includes(
    maMucNguon,
  );
  if (!inScope) return rank === null;
  if (
    !rank ||
    !after ||
    !monthly ||
    rank.ngayDanSu !== ngayDanSu ||
    after.ngay !== ngayDanSu ||
    rank.maNguon !== 'Q10:MAU_THUONG_THU_TU_NGUON' ||
    rank.banHanQ10 !== 'Q10:WYG_010-10b..11a' ||
    rank.banVietQ10 !== 'T1_Q10_IN771_772_PDF778_779' ||
    rank.banHanQ5 !== 'Q5:WYG_005-26b' ||
    rank.nguonHanThuVaSauThoVuong !==
      '至秋月之辰戌丑未日土王後之己午日則衰旺各有不同是又不可以不辨' ||
    rank.kyHanQ10 !== '己午' ||
    rank.kyHanQ5 !== '巳午' ||
    rank.chuVietQ10 !== 'Tị Ngọ' ||
    rank.tinhTrangSaiKhacChu !== 'CHUA_PHAN_XU_KHAC_CHU_KY_HAN_Q10_VA_SI_HAN_Q5_VIET' ||
    rank.tinhTrangMauThuong !== 'Q5_SAU_THO_VUONG_CHUA_KHOA_TOAN_NGAY' ||
    rank.phamVi !== 'TOA_DO_THU_TU_CHI_NGUON_KHONG_PHAI_MAU_THUONG_YI_HAY_PHAN_NGAY' ||
    rank.duocPhepGhiNhanMauThuongQ11 !== false ||
    rank.duocPhepCanCatHungQ10 !== false ||
    rank.duocKetLuanNgay !== false ||
    after.ketQuaMenhDeMauThuong !== 'CHUA_DU_CHUNG_CU' ||
    rank.chiThangTheoTietTaiGiuaNgay !== monthly.chiThangTheoTiet ||
    !CHI_Q10_MOTHER.has(rank.chiNgay)
  )
    return false;
  const expected = CAP_NGUON_MAU_THUONG_Q10[rank.chiThangTheoTietTaiGiuaNgay];
  if (
    !expected ||
    rank.muaTaiGiuaNgay !== expected.mua ||
    rank.capChuHanTheoMua !== expected.chu ||
    JSON.stringify(rank.haiChiTheoThuTu) !== JSON.stringify(expected.cap)
  )
    return false;
  const grade =
    expected.cap === null
      ? null
      : rank.chiNgay === expected.cap[0]
        ? '吉'
        : rank.chiNgay === expected.cap[1]
          ? '次之'
          : null;
  if (rank.chuHangTaiGiuaNgay !== grade) return false;
  const answer =
    monthly.coGhiChuTrongDauThang === 'CHUA_XAC_DINH_CA_NGAY_GIAO_TIET' || expected.cap === null
      ? 'CHUA_DU_CHUNG_CU'
      : grade === '吉'
        ? 'CHI_GIAI_TRUOC_TRONG_CAP_NGUON'
        : grade === '次之'
          ? 'CHI_GIAI_SAU_TRONG_CAP_NGUON'
          : 'NGOAI_CAP_CHI_NGUON';
  return rank.ketQuaToaDoNguonCaNgay === answer;
}

/** Q5 母倉: source-day-boundary reason from ONE shared Q1/Q11 bundle. */
export interface RanhMauThuongQ5Api {
  ngay: string;
  vungRanh: 'NGOAI_18_NGAY_THO_VUONG' | 'NGAY_DAU_18_NGAY' | 'SAU_NGAY_DAU_TRUOC_LAP' | 'NGAY_LAP';
  ngayBatDau: string | null;
  ngayLap: string | null;
  dangThoVuongQ1: boolean;
  daQuaNgayBatDau: boolean;
  maChan: 'Q5_MAU_THUONG_THO_VUONG_HAU_CHUA_KHOA';
  ketQuaMenhDeMauThuong: 'CHUA_DU_CHUNG_CU';
  duocPhepGhiNhanNhanToQ11: false;
  duocPhepKetLuanNgay: false;
}

/**
 * Client rejects fake source claims and wrong Q11 scope, including
 * the easy-to-miss first of the 18 Q1 civil days. The API crosschecks
 * the precise IANA Q1 calculation; the UI never recomputes ephemerides.
 */
export function kiemTraRanhMauThuongQ5(
  maMucNguon: string,
  ngayDanSu: string,
  proof: RanhMauThuongQ5Api | null,
): boolean {
  const scope = ['Q11:SECTION_53', 'Q11:SECTION_68', 'Q11:SECTION_69', 'Q11:SECTION_70'];
  if (!scope.includes(maMucNguon)) return proof === null;
  if (
    !proof ||
    proof.ngay !== ngayDanSu ||
    proof.maChan !== 'Q5_MAU_THUONG_THO_VUONG_HAU_CHUA_KHOA' ||
    proof.ketQuaMenhDeMauThuong !== 'CHUA_DU_CHUNG_CU' ||
    proof.duocPhepGhiNhanNhanToQ11 !== false ||
    proof.duocPhepKetLuanNgay !== false
  )
    return false;
  if (proof.vungRanh === 'NGOAI_18_NGAY_THO_VUONG') {
    return (
      proof.ngayBatDau === null &&
      proof.ngayLap === null &&
      proof.dangThoVuongQ1 === false &&
      proof.daQuaNgayBatDau === false
    );
  }
  const d = (day: string) => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(day)) return NaN;
    const t = Date.parse(day + 'T00:00:00Z');
    return Number.isFinite(t) && new Date(t).toISOString().slice(0, 10) === day
      ? t / 86400000
      : NaN;
  };
  if (!proof.ngayBatDau || !proof.ngayLap) return false;
  const n = d(ngayDanSu);
  const start = d(proof.ngayBatDau);
  const lap = d(proof.ngayLap);
  if (![n, start, lap].every(Number.isFinite) || lap - start !== 18) return false;
  if (proof.vungRanh === 'NGAY_LAP') {
    return n === lap && !proof.dangThoVuongQ1 && !proof.daQuaNgayBatDau;
  }
  if (proof.vungRanh === 'NGAY_DAU_18_NGAY') {
    return n === start && proof.dangThoVuongQ1 && !proof.daQuaNgayBatDau;
  }
  return (
    proof.vungRanh === 'SAU_NGAY_DAU_TRUOC_LAP' &&
    n > start &&
    n < lap &&
    proof.dangThoVuongQ1 &&
    proof.daQuaNgayBatDau
  );
}

/** Original Q4 month/CanChi source dispute or explicit ban; not a date verdict. */
export interface GioiHanBatTuongQ4Api {
  maMucNguon: 'Q11:SECTION_27';
  maYeuTo: 'BAT_TUONG';
  maLyDo:
    'NGOAI_LE_TRUC_TRAN_CAM_SU_DUNG' | 'CHU_HAN_KHONG_THANH_CAN_CHI' | 'HAI_CAP_BAN_VIET_THIEU_HAN';
  chiThangTheoTiet: string;
  canNgay: string;
  chiNgay: string;
  chuBanHan: string | null;
  chuBanViet: 'Mậu Ngọ' | 'Quý Tị' | 'Canh Thìn' | 'Canh Ngọ';
  folioHan: 'WYG_004-53b' | 'WYG_004-54a';
  trangInViet: 358;
  trangPdfViet: 365;
  tinhTrangChungCu: 'NGUON_Q4_CHUA_DU_PHEP_NOI_NEN';
  duocPhepNoiNen: false;
  duocKetLuanNgay: false;
}

/**
 * Client-side source identity check, independent of Q4 server verdict.
 * All four sensitive month/day pairs are pinned and not allowed to
 * become positive Yi. Actual date+Jie recomputation is on the API gate.
 */
export function kiemTraGioiHanBatTuongQ4(
  maMucNguon: string,
  row: GioiHanBatTuongQ4Api | null,
): boolean {
  if (!row) return true;
  if (
    maMucNguon !== 'Q11:SECTION_27' ||
    row.maMucNguon !== maMucNguon ||
    row.maYeuTo !== 'BAT_TUONG' ||
    row.trangInViet !== 358 ||
    row.trangPdfViet !== 365 ||
    row.tinhTrangChungCu !== 'NGUON_Q4_CHUA_DU_PHEP_NOI_NEN' ||
    row.duocPhepNoiNen !== false ||
    row.duocKetLuanNgay !== false
  )
    return false;
  const key = [row.chiThangTheoTiet, row.canNgay, row.chiNgay].join(':');
  const cases = {
    'MUI:MAU:NGO': {
      reason: 'NGOAI_LE_TRUC_TRAN_CAM_SU_DUNG',
      viet: 'Mậu Ngọ',
      han: '惟六月戊午為逐陣不可用',
      folio: 'WYG_004-54a',
    },
    'DAU:QUY:TI': {
      reason: 'CHU_HAN_KHONG_THANH_CAN_CHI',
      viet: 'Quý Tị',
      han: '癸己',
      folio: 'WYG_004-53b',
    },
    'DAU:CANH:THIN': {
      reason: 'HAI_CAP_BAN_VIET_THIEU_HAN',
      viet: 'Canh Thìn',
      han: null,
      folio: 'WYG_004-53b',
    },
    'DAU:CANH:NGO': {
      reason: 'HAI_CAP_BAN_VIET_THIEU_HAN',
      viet: 'Canh Ngọ',
      han: null,
      folio: 'WYG_004-53b',
    },
  } as const;
  const expected = cases[key as keyof typeof cases];
  return (
    !!expected &&
    row.maLyDo === expected.reason &&
    row.chuBanViet === expected.viet &&
    row.chuBanHan === expected.han &&
    row.folioHan === expected.folio
  );
}

export interface PhuDinhNghiMuaVuQ11Api {
  maMucNguon: 'Q11:SECTION_63' | 'Q11:SECTION_65' | 'Q11:SECTION_66';
  chuHanNghiNguon: string;
  dieuKienKhoang: 'KHOP_DIEU_KIEN' | 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';
  dieuKienNgay: 'KHOP_DIEU_KIEN' | 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';
  ketQuaToanMenhDe: 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';
  phamVi: 'CHI_PHU_DINH_NGHI_GHEP_KHI_CO_CHUNG_CU';
  duocKetLuanNgay: false;
}

export interface KhoangTietNguonQ11Api {
  maMucNguon: string;
  tenHan: string;
  trangViet: 860;
  trangHanMoDau: '23b' | '24a';
  phiaVanBanHan: 'YI';
  chuHanKhoang: string;
  viTriTrongDoanNen: 1;
  sauTiet: string;
  truocTiet: string;
  cacNgayNguonHan: readonly string[];
  cuaSoTheoMuiGio: readonly { namMocDau: number; ngayDau: string; ngayCuoi: string }[];
  ketQuaKhoang: 'KHOP_DIEU_KIEN' | 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';
  ketQuaToanMenhDe: 'CHUA_DU_CHUNG_CU';
  phamVi: 'CHUNG_CU_KHOANG_TIET_KHI_Q11_CHUA_KHOA_DIEU_KIEN_NGAY';
  duocKetLuanNgay: false;
}

const KHOANG_TIET_GOC_Q11 = [
  {
    ma: 'Q11:SECTION_63',
    ten: '伐木',
    hanPage: '23b',
    han: '立冬後立春前',
    start: 'LAP_DONG',
    end: 'LAP_XUAN',
    days: ['危日', '午日', '申日'],
    crossYear: true,
  },
  {
    ma: 'Q11:SECTION_65',
    ten: '畋獵',
    hanPage: '23b',
    han: '霜降後立春前',
    start: 'SUONG_GIANG',
    end: 'LAP_XUAN',
    days: ['執日', '危日', '收日'],
    crossYear: true,
  },
  {
    ma: 'Q11:SECTION_66',
    ten: '取魚',
    hanPage: '24a',
    han: '雨水後立夏前',
    start: 'VU_THUY',
    end: 'LAP_HA',
    days: ['執日', '危日', '收日'],
    crossYear: false,
  },
] as const;

const Q11_YI_GHEP_THOI_VU = {
  'Q11:SECTION_63': '宜立冬後立春前危日午日申日',
  'Q11:SECTION_65': '宜霜降後立春前執日危日收日',
  'Q11:SECTION_66': '宜雨水後立夏前執日危日收日',
} as const;

/** A forged false/unknown season, invented Nên or wrong day witness is rejected. */
export function kiemTraPhuDinhNghiMuaVuQ11(
  maMucNguon: string,
  seasonal: KhoangTietNguonQ11Api | null,
  row: PhuDinhNghiMuaVuQ11Api | null,
): boolean {
  const source = Q11_YI_GHEP_THOI_VU[maMucNguon as keyof typeof Q11_YI_GHEP_THOI_VU];
  if (!source) return row === null;
  if (!seasonal || !row) return false;
  const state = ['KHOP_DIEU_KIEN', 'KHONG_KHOP_DIEU_KIEN', 'CHUA_DU_CHUNG_CU'];
  if (
    row.maMucNguon !== maMucNguon ||
    row.chuHanNghiNguon !== source ||
    row.dieuKienKhoang !== seasonal.ketQuaKhoang ||
    !state.includes(row.dieuKienNgay) ||
    row.phamVi !== 'CHI_PHU_DINH_NGHI_GHEP_KHI_CO_CHUNG_CU' ||
    row.duocKetLuanNgay !== false
  )
    return false;
  const falseBySource =
    row.dieuKienKhoang === 'KHONG_KHOP_DIEU_KIEN' || row.dieuKienNgay === 'KHONG_KHOP_DIEU_KIEN';
  return row.ketQuaToanMenhDe === (falseBySource ? 'KHONG_KHOP_DIEU_KIEN' : 'CHUA_DU_CHUNG_CU');
}

export function kiemTraKhoangTietNguonQ11(
  maMucNguon: string,
  ngayDanSu: string,
  row: KhoangTietNguonQ11Api | null,
): boolean {
  const source = KHOANG_TIET_GOC_Q11.find((x) => x.ma === maMucNguon);
  if (!source) return row === null;
  if (!row) return false;
  const y = Number(ngayDanSu.slice(0, 4));
  const yearEdge = y <= 1 || y >= 9999;
  const years = yearEdge ? [] : source.crossYear ? [y - 1, y] : [y];
  if (
    row.maMucNguon !== source.ma ||
    row.tenHan !== source.ten ||
    row.trangViet !== 860 ||
    row.trangHanMoDau !== source.hanPage ||
    row.phiaVanBanHan !== 'YI' ||
    row.chuHanKhoang !== source.han ||
    row.viTriTrongDoanNen !== 1 ||
    row.sauTiet !== source.start ||
    row.truocTiet !== source.end ||
    JSON.stringify(row.cacNgayNguonHan) !== JSON.stringify(source.days) ||
    !Array.isArray(row.cuaSoTheoMuiGio) ||
    row.cuaSoTheoMuiGio.length !== years.length ||
    row.cuaSoTheoMuiGio.some(
      (span, i) =>
        span.namMocDau !== years[i] ||
        !/^\d{4}-\d{2}-\d{2}$/.test(span.ngayDau) ||
        !/^\d{4}-\d{2}-\d{2}$/.test(span.ngayCuoi) ||
        span.ngayDau >= span.ngayCuoi,
    ) ||
    row.ketQuaToanMenhDe !== 'CHUA_DU_CHUNG_CU' ||
    row.phamVi !== 'CHUNG_CU_KHOANG_TIET_KHI_Q11_CHUA_KHOA_DIEU_KIEN_NGAY' ||
    row.duocKetLuanNgay !== false
  )
    return false;
  const boundary = row.cuaSoTheoMuiGio.some(
    (span) => ngayDanSu === span.ngayDau || ngayDanSu === span.ngayCuoi,
  );
  const inside = row.cuaSoTheoMuiGio.some(
    (span) => span.ngayDau < ngayDanSu && ngayDanSu < span.ngayCuoi,
  );
  return (
    row.ketQuaKhoang ===
    (yearEdge || boundary ? 'CHUA_DU_CHUNG_CU' : inside ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN')
  );
}

export interface ChungNhanTronMenhDeNguonQ11Api {
  maMucNguon: string;
  tenHan: string;
  trangHanMoDau: string;
  trangViet: number;
  chuHanNen: string | null;
  chuHanKy: string;
  cacMenhDeNen: readonly MenhDeNguonDaKhoaQ11Api[];
  cacMenhDeKy: readonly MenhDeNguonDaKhoaQ11Api[];
  soMenhDeKyGoc: number;
  daKhoaVanBanHaiChungBan: true;
  trangThai:
    | 'DA_KHOA_MENH_DE_TRONG_NGAY'
    | 'CHUA_DU_NGU_CANH_CA_NGAY_GIAO_TIET'
    | 'CHUA_CO_ORACLE_DINH_NGAY_YEU_TO';
  daKhoaToanBoMucQ11TrongNgay: boolean;
  duocKetLuanNgay: false;
}

export interface MucChungCuTheoNgayQ11Api {
  maMucNguon: string;
  tenHan: string;
  soDieuKienNenNguon: number;
  soDieuKienKyNguon: number;
  duocKetLuanNgay: false;
}
export interface ChungCuNgayQ11Api {
  /**
   * Book three-axis outcome added by D4 API. Optional only for older client
   * fixtures/read-only deployments; presence is always validated fail closed.
   */
  ketQuaLuanSachTheoMuc?: KetQuaLuanSachTheoMucApi | null;
  ngayDanSu: string;
  muiGio: string;
  phamVi: 'CHUNG_CU_NGUON_GOC_Q11_CHUA_PHO_CHU_Q10';
  trangThaiKetLuan: 'CHUA_DU_CHUNG_CU_KET_LUAN_THEO_SACH';
  duocKetLuanNgay: false;
  mucCoChungCuTungRule: readonly MucChungCuTheoNgayQ11Api[];
  mucCoCauPhamVi: readonly {
    maMucNguon: string;
    tenHan: string;
    soCauCoPhamVi: number;
    trangThai: 'CO_CAU_DIEU_KIEN_CON_CHUA_KHOA_NGU_NGHIA';
    duocKetLuanNgay: false;
  }[];
  mucCoKhoangTiet: readonly {
    maMucNguon: string;
    tenHan: string;
    ketQuaKhoang: 'KHOP_DIEU_KIEN' | 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';
    trangThai: 'CHUNG_CU_KHOANG_CHUA_KHOA_TOAN_MENH_DE';
    duocKetLuanNgay: false;
  }[];
  mucCoCauGhep: readonly {
    maMucNguon: string;
    tenHan: string;
    soCauGhep: number;
    trangThai: 'CO_CAU_GHEP_CHUA_KHOA_TOAN_TU';
    duocKetLuanNgay: false;
  }[];
  lienHeNgayCanChiQ10Q11: readonly QuanHeCanChiNguonPC09PC11Api[];
  mucDaKhoaTronNguonQ11: readonly {
    maMucNguon: string;
    tenHan: string;
    daKhoaTronNguonQ11: true;
    duocKetLuanNgay: false;
  }[];
  soMucChuaCoCrosswalk: number;
  /** Presence-only original month-header note, NEVER a source-day Ji. */
  phuChuThoVuongNguyetBieu?: PhuChuThoVuongNguyetBieuApi;
  /** Source Q5 original operands for Q10 PC31. Optional for older API data
   * but if supplied must validate source identities and false permissions.
   */
  bonYeuToNguonQ5ChoPC31?: ChungCuQ5PC31NguonNgayApi;
  /** Original Q10 retained specialized Ji by activity, still NOT a day verdict. */
  kyChuyenBietKhongHoaGiaiQ10?: ChungCuKyKhongHoaGiaiQ10Api;
  /** Original Q10 平日(死神) Hợi-month factor-level Ji scope, not a day grade. */
  binhThangHoiCanKyQ10?: BinhHoiQ10Api;
  chiTietMucDaChon:
    | (MucChungCuTheoNgayQ11Api & {
        nenNguonTungRule: readonly ChungCuNguonRuleCongKhaiQ11Api[];
        kyNguonTungRule: readonly ChungCuNguonRuleCongKhaiQ11Api[];
        menhDeCoPhamVi: readonly MenhDeCoPhamViQ11Api[];
        menhDeToHop: readonly CauGhepNguonQ11Api[];
        khoangTietNguonQ11: KhoangTietNguonQ11Api | null;
        phuDinhNghiMuaVuQ11?: PhuDinhNghiMuaVuQ11Api | null;
        gioiHanBatTuongQ4?: GioiHanBatTuongQ4Api | null;
        ranhMauThuongQ5?: RanhMauThuongQ5Api | null;
        thuTuMauThuongQ10?: ThuTuMauThuongQ10Api | null;
        lienHeNguonQ10TheoViecCon: readonly QuanHeNguonPhamViQ10Q11Api[];
        lienHeKhongChuNenPC09PC11: readonly QuanHeCanChiNguonPC09PC11Api[];
        /** Q10 actual source-backed no-Yi by original use/subuse, never a day Ji. */
        khongChuNenQ10TheoViec?: readonly VetKhongChuNenQ10Api[];
        loaiTruSauDangQ10TheoViec?: LoaiTruSauDangTheoViecQ10Api;
        phepCanSauDangGiaDinhQ10TheoViec?: PhepCanSauDangGiaDinhQ10Api;
        kyChuyenBietBoSungQ10TheoViec?: readonly VetChuyenKyKhacQ10Api[];
        kyChuyenBietKhongHoaGiaiQ10?: readonly VetKyKhongHoaGiaiQ10Api[];
        canBinhThangHoiQ10?: CanBinhHoiTheoViecApi;
        chungNhanTronMenhDeNguon: ChungNhanTronMenhDeNguonQ11Api | null;
        soRuleChuaDuNguon: number;
        soRuleChuaDuPhuongPhap: number;
        lyDoChuaDuKetLuan: readonly string[];
      })
    | null;
  maKhoanQ10BiChanNguon: readonly string[];
}
/**
 * Fail closed on §56 source identities, not just a plausible Hán substring.
 * This source-only grammar family can expand only with new independent oracles.
 */
function kiemTraCauCoPhamViCuaMucQ11(
  maMucNguon: string,
  rows: readonly MenhDeCoPhamViQ11Api[],
): boolean {
  const expected: Readonly<
    Record<
      string,
      readonly {
        han: string;
        job: string;
        side: 'YI' | 'JI';
        loai: string;
        key: string;
      }[]
    >
  > = {
    'Q11:SECTION_08': [
      {
        han: '止宜襲爵受封',
        job: '襲爵受封',
        side: 'YI',
        loai: 'CHUA_KHOA',
        key: 'Q11:SECTION_08:襲爵受封',
      },
    ],
    'Q11:SECTION_56': [
      { han: '壬日止忌開渠', job: '開渠', side: 'JI', loai: 'CAN_NGAY', key: 'NHAM' },
      { han: '卯日止忌穿井', job: '穿井', side: 'JI', loai: 'CHI_NGAY', key: 'MAO' },
    ],
    'Q11:SECTION_58': [
      { han: '止忌補垣', job: '補垣', side: 'JI', loai: 'CHUA_KHOA', key: 'Q11:SECTION_58:補垣' },
    ],
  };
  const required = expected[maMucNguon] ?? [];
  if (rows.length !== required.length) return false;
  return required.every((e, i) => {
    const row = rows[i];
    if (
      !row ||
      row.chuHanNguon !== e.han ||
      row.tenViecConHan !== e.job ||
      row.phiaVanBanHan !== e.side ||
      row.dauHieuPhamVi !== (e.side === 'YI' ? '止宜' : '止忌') ||
      row.dieuKien.loai !== e.loai
    )
      return false;
    switch (row.dieuKien.loai) {
      case 'CAN_NGAY':
        return row.dieuKien.can === e.key;
      case 'CHI_NGAY':
        return row.dieuKien.chi === e.key;
      case 'CHUA_KHOA':
        return row.dieuKien.maDieuKienNguon === e.key && row.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU';
    }
  });
}

/**
 * Explicit ORIGINAL bilingual full-section contracts, not activity evaluators.
 * A client can reject a forged scope/label even before the server's stronger
 * calendar+factor independent-oracle consistency gate.
 */
// Q11 §11/§14 share their original eleven Yi in exactly this order.
// 陽徳/隂徳 lack original day oracles; neither absence nor presence
// can be inferred from a similarly named factor.
const CHAN_CAP_NEN_11_14 = [
  { chuHan: '天徳', loai: 'YEU_TO', ma: 'THIEN_DUC' },
  { chuHan: '月徳', loai: 'YEU_TO', ma: 'NGUYET_DUC' },
  { chuHan: '天徳合', loai: 'YEU_TO', ma: 'THIEN_DUC_HOP' },
  { chuHan: '月徳合', loai: 'YEU_TO', ma: 'NGUYET_DUC_HOP' },
  { chuHan: '天恩', loai: 'YEU_TO', ma: 'THIEN_AN' },
  { chuHan: '天赦', loai: 'YEU_TO', ma: 'THIEN_XA' },
  { chuHan: '天願', loai: 'YEU_TO', ma: 'THIEN_NGUYEN' },
  { chuHan: '陽徳', loai: 'YEU_TO', ma: 'DUONG_DUC' },
  { chuHan: '隂徳', loai: 'YEU_TO', ma: 'AM_DUC' },
  { chuHan: '王日', loai: 'YEU_TO', ma: 'VUONG_NHAT' },
  { chuHan: '開日', loai: 'TRUC', ma: 'KHAI' },
] as const;

// The exact §7 宜 text is the nine-token subset of §11/14's Yi:
const AN_SAU_DAI_XA_NEN = CHAN_CAP_NEN_11_14.filter(
  (x) => x.chuHan !== '陽徳' && x.chuHan !== '隂徳',
);

// Q11 §10, §23, §24 share 14 original administrative Yi and
// 13 original Ji. The last two append Q5 五墓 / Q6 往亡 and four
// unknown, DISTINCT 官日/守日/相日/臨日 oracles. Do not borrow 王日.
const HANH_CHINH_NEN_Q11 = [
  { chuHan: '天徳', loai: 'YEU_TO', ma: 'THIEN_DUC' },
  { chuHan: '月徳', loai: 'YEU_TO', ma: 'NGUYET_DUC' },
  { chuHan: '天徳合', loai: 'YEU_TO', ma: 'THIEN_DUC_HOP' },
  { chuHan: '月徳合', loai: 'YEU_TO', ma: 'NGUYET_DUC_HOP' },
  { chuHan: '天赦', loai: 'YEU_TO', ma: 'THIEN_XA' },
  { chuHan: '天願', loai: 'YEU_TO', ma: 'THIEN_NGUYEN' },
  { chuHan: '月恩', loai: 'YEU_TO', ma: 'NGUYET_AN' },
  { chuHan: '四相', loai: 'YEU_TO', ma: 'TU_TUONG' },
  { chuHan: '時徳', loai: 'YEU_TO', ma: 'THOI_DUC' },
  { chuHan: '王日', loai: 'YEU_TO', ma: 'VUONG_NHAT' },
  { chuHan: '建日', loai: 'TRUC', ma: 'KIEN' },
  { chuHan: '吉期', loai: 'YEU_TO', ma: 'CAT_KY' },
  { chuHan: '天喜', loai: 'YEU_TO', ma: 'THIEN_HY' },
  { chuHan: '開日', loai: 'TRUC', ma: 'KHAI' },
] as const;
const HANH_CHINH_KY_Q11 = [
  { chuHan: '月破', loai: 'YEU_TO', ma: 'NGUYET_PHA' },
  { chuHan: '平日', loai: 'TRUC', ma: 'BINH' },
  { chuHan: '收日', loai: 'TRUC', ma: 'THU' },
  { chuHan: '滿日', loai: 'TRUC', ma: 'MAN' },
  { chuHan: '閉日', loai: 'TRUC', ma: 'BE' },
  { chuHan: '劫煞', loai: 'YEU_TO', ma: 'KIEP_SAT' },
  { chuHan: '災煞', loai: 'YEU_TO', ma: 'TAI_SAT' },
  { chuHan: '月煞', loai: 'YEU_TO', ma: 'NGUYET_SAT' },
  { chuHan: '月刑', loai: 'YEU_TO', ma: 'NGUYET_HINH' },
  { chuHan: '月厭', loai: 'YEU_TO', ma: 'NGUYET_YEM' },
  { chuHan: '大時', loai: 'YEU_TO', ma: 'DAI_THOI' },
  { chuHan: '天吏', loai: 'YEU_TO', ma: 'THIEN_LAI' },
  { chuHan: '四廢', loai: 'YEU_TO', ma: 'TU_PHE' },
] as const;
const QUAN_NHIEM_NEN_Q11 = [
  ...HANH_CHINH_NEN_Q11.slice(0, 10),
  { chuHan: '官日', loai: 'CHUA_KHOA', ma: 'Q11:SOURCE:官日' },
  { chuHan: '守日', loai: 'CHUA_KHOA', ma: 'Q11:SOURCE:守日' },
  { chuHan: '相日', loai: 'CHUA_KHOA', ma: 'Q11:SOURCE:相日' },
  { chuHan: '臨日', loai: 'CHUA_KHOA', ma: 'Q11:SOURCE:臨日' },
  ...HANH_CHINH_NEN_Q11.slice(10),
] as const;
const QUAN_NHIEM_KY_Q11 = [
  ...HANH_CHINH_KY_Q11,
  { chuHan: '五墓', loai: 'YEU_TO', ma: 'NGU_MO' },
  { chuHan: '往亡', loai: 'YEU_TO', ma: 'VANG_VONG' },
] as const;

// Q11 marriage §25/26 reuse the nine verified Q5 Yi of §10,
// then 民日, 三合 and 天喜. §25 alone additionally has 六合/五合.
// Their 20 original Ji share the Q11 §10 blockers with 5 Q5/Q6
// specialist blockers. This is source text, not a day recommendation.
// Q11 §§4/5 share 9 original Yi and 15 Ji. The fourth
// book-heading contains a parenthetical Hán scope in the LEDGER,
// but its short display name is 上冊進表章. 臨日 is DISTINCT
// from 王日 and remains UNKNOWN until independent original oracle.
const DANG_SO_NEN_Q11 = [
  ...HANH_CHINH_NEN_Q11.slice(0, 6),
  { chuHan: '臨日', loai: 'CHUA_KHOA', ma: 'Q11:SOURCE:臨日' },
  { chuHan: '福徳', loai: 'YEU_TO', ma: 'PHUC_DUC' },
  { chuHan: '開日', loai: 'TRUC', ma: 'KHAI' },
] as const;
const DANG_SO_KY_Q11 = [
  { chuHan: '月建', loai: 'TRUC', ma: 'KIEN' },
  ...HANH_CHINH_KY_Q11.slice(0, 3),
  { chuHan: '閉日', loai: 'TRUC', ma: 'BE' },
  ...HANH_CHINH_KY_Q11.slice(5, 9),
  { chuHan: '月害', loai: 'YEU_TO', ma: 'NGUYET_HAI' },
  ...HANH_CHINH_KY_Q11.slice(9),
  { chuHan: '往亡', loai: 'YEU_TO', ma: 'VANG_VONG' },
] as const;

// §§15/16 share 15 original Yi and 12 Ji. Banquet additionally has
// 民日/六合/五合 Yi and 酉日 Ji. Original full title is in Hán ledger.
// Q10 PC10 is an unexecuted cross-heading source-only link.
const CHUC_MUNG_NEN_Q11 = [
  ...HANH_CHINH_NEN_Q11.slice(0, 4),
  { chuHan: '天恩', loai: 'YEU_TO', ma: 'THIEN_AN' },
  ...HANH_CHINH_NEN_Q11.slice(4, 10),
  { chuHan: '三合', loai: 'YEU_TO', ma: 'TAM_HOP' },
  { chuHan: '福徳', loai: 'YEU_TO', ma: 'PHUC_DUC' },
  { chuHan: '天喜', loai: 'YEU_TO', ma: 'THIEN_HY' },
  { chuHan: '開日', loai: 'TRUC', ma: 'KHAI' },
] as const;
const CHUC_MUNG_KY_Q11 = [
  ...HANH_CHINH_KY_Q11.slice(0, 3),
  { chuHan: '閉日', loai: 'TRUC', ma: 'BE' },
  ...HANH_CHINH_KY_Q11.slice(5, 9),
  { chuHan: '月害', loai: 'YEU_TO', ma: 'NGUYET_HAI' },
  { chuHan: '月厭', loai: 'YEU_TO', ma: 'NGUYET_YEM' },
  { chuHan: '四廢', loai: 'YEU_TO', ma: 'TU_PHE' },
  { chuHan: '五離', loai: 'YEU_TO', ma: 'NGU_LY' },
] as const;

const HON_NHAN_NEN_Q11 = [
  ...HANH_CHINH_NEN_Q11.slice(0, 9),
  { chuHan: '民日', loai: 'YEU_TO', ma: 'DAN_NHAT' },
  { chuHan: '三合', loai: 'YEU_TO', ma: 'TAM_HOP' },
  { chuHan: '天喜', loai: 'YEU_TO', ma: 'THIEN_HY' },
] as const;
const HON_NHAN_KY_Q11 = [
  { chuHan: '月建', loai: 'TRUC', ma: 'KIEN' },
  ...HANH_CHINH_KY_Q11.slice(0, 9),
  { chuHan: '月害', loai: 'YEU_TO', ma: 'NGUYET_HAI' },
  ...HANH_CHINH_KY_Q11.slice(9),
  { chuHan: '四忌', loai: 'YEU_TO', ma: 'TU_KY' },
  { chuHan: '四窮', loai: 'YEU_TO', ma: 'TU_CUNG' },
  { chuHan: '五墓', loai: 'YEU_TO', ma: 'NGU_MO' },
  { chuHan: '五離', loai: 'YEU_TO', ma: 'NGU_LY' },
  { chuHan: '八專', loai: 'YEU_TO', ma: 'BAT_CHUYEN' },
] as const;

const originalNguonTronMucQ11: Readonly<
  Record<
    string,
    {
      name: string;
      hanPage: string;
      vietPage: number;
      nen: string | null;
      ky: string;
      sourceOnly?: true;
      yi: readonly {
        chuHan: string;
        loai: 'TRUC' | 'YEU_TO' | 'CHI_NGAY' | 'CAN_NGAY' | 'CHUA_KHOA';
        ma: string;
      }[];
      ji: readonly {
        chuHan: string;
        loai: 'TRUC' | 'YEU_TO' | 'CHI_NGAY' | 'CAN_NGAY' | 'CHUA_KHOA';
        ma: string;
      }[];
    }
  >
> = {
  'Q11:SECTION_04': {
    name: '上冊進表章',
    hanPage: '6b',
    vietPage: 845,
    nen: '宜天徳月徳天徳合月徳合天赦天願臨日福徳開日',
    ky: '忌月建月破平日收日閉日劫煞災煞月煞月刑月害月厭大時天吏四廢往亡',
    sourceOnly: true,
    yi: DANG_SO_NEN_Q11,
    ji: DANG_SO_KY_Q11,
  },
  'Q11:SECTION_05': {
    name: '上表章',
    hanPage: '7a',
    vietPage: 845,
    nen: '宜天徳月徳天徳合月徳合月空天赦天願臨日福徳開日解神',
    ky: '忌月建月破平日收日閉日劫煞災煞月煞月刑月害月厭大時天吏四廢往亡',
    sourceOnly: true,
    yi: [
      ...DANG_SO_NEN_Q11.slice(0, 4),
      { chuHan: '月空', loai: 'YEU_TO', ma: 'NGUYET_KHONG' },
      ...DANG_SO_NEN_Q11.slice(4),
      { chuHan: '解神', loai: 'YEU_TO', ma: 'GIAI_THAN' },
    ],
    ji: DANG_SO_KY_Q11,
  },
  'Q11:SECTION_07': {
    name: '覃恩肆赦',
    hanPage: '7b',
    vietPage: 845,
    nen: '宜天徳月徳天徳合月徳合天恩天赦天願王日開日',
    ky: '忌無',
    sourceOnly: true,
    yi: AN_SAU_DAI_XA_NEN,
    ji: [],
  },
  'Q11:SECTION_10': {
    name: '舉正直',
    hanPage: '8b',
    vietPage: 846,
    nen: '宜天徳月徳天徳合月徳合天赦天願月恩四相時徳王日建日吉期天喜開日',
    ky: '忌月破平日收日滿日閉日劫煞災煞月煞月刑月厭大時天吏四廢',
    sourceOnly: true,
    yi: HANH_CHINH_NEN_Q11,
    ji: HANH_CHINH_KY_Q11,
  },
  'Q11:SECTION_11': {
    name: '施恩惠恤孤惸',
    hanPage: '9a',
    vietPage: 847,
    nen: '宜天徳月徳天徳合月徳合天恩天赦天願陽徳隂徳王日開日',
    ky: '忌無',
    sourceOnly: true,
    yi: CHAN_CAP_NEN_11_14,
    ji: [],
  },
  'Q11:SECTION_13': {
    name: '布政事',
    hanPage: '9b',
    vietPage: 847,
    nen: '宜天恩',
    ky: '忌月破平日收日閉日劫煞災煞月煞月刑月厭四廢',
    sourceOnly: true,
    yi: [{ chuHan: '天恩', loai: 'YEU_TO', ma: 'THIEN_AN' }],
    ji: [
      { chuHan: '月破', loai: 'YEU_TO', ma: 'NGUYET_PHA' },
      { chuHan: '平日', loai: 'TRUC', ma: 'BINH' },
      { chuHan: '收日', loai: 'TRUC', ma: 'THU' },
      { chuHan: '閉日', loai: 'TRUC', ma: 'BE' },
      { chuHan: '劫煞', loai: 'YEU_TO', ma: 'KIEP_SAT' },
      { chuHan: '災煞', loai: 'YEU_TO', ma: 'TAI_SAT' },
      { chuHan: '月煞', loai: 'YEU_TO', ma: 'NGUYET_SAT' },
      { chuHan: '月刑', loai: 'YEU_TO', ma: 'NGUYET_HINH' },
      { chuHan: '月厭', loai: 'YEU_TO', ma: 'NGUYET_YEM' },
      { chuHan: '四廢', loai: 'YEU_TO', ma: 'TU_PHE' },
    ],
  },
  'Q11:SECTION_14': {
    name: '行惠愛雪寃枉緩刑獄',
    hanPage: '9b',
    vietPage: 847,
    nen: '宜天徳月徳天徳合月徳合天恩天赦天願陽徳隂徳王日開日',
    ky: '忌無',
    sourceOnly: true,
    yi: CHAN_CAP_NEN_11_14,
    ji: [],
  },
  'Q11:SECTION_15': {
    name: '慶賜賞賀',
    hanPage: '10a',
    vietPage: 848,
    nen: '宜天徳月徳天徳合月徳合天恩天赦天願月恩四相時徳王日三合福徳天喜開日',
    ky: '忌月破平日收日閉日劫煞災煞月煞月刑月害月厭四廢五離',
    yi: CHUC_MUNG_NEN_Q11,
    ji: CHUC_MUNG_KY_Q11,
  },
  'Q11:SECTION_16': {
    name: '宴會',
    hanPage: '10b',
    vietPage: 848,
    nen: '宜天徳月徳天徳合月徳合天恩天赦天願月恩四相時徳王日民日三合福徳天喜開日六合五合',
    ky: '忌月破平日收日閉日劫煞災煞月煞月刑月害月厭四廢五離酉日',
    yi: [
      ...CHUC_MUNG_NEN_Q11.slice(0, 11),
      { chuHan: '民日', loai: 'YEU_TO', ma: 'DAN_NHAT' },
      ...CHUC_MUNG_NEN_Q11.slice(11),
      { chuHan: '六合', loai: 'YEU_TO', ma: 'LUC_HOP' },
      { chuHan: '五合', loai: 'YEU_TO', ma: 'NGU_HOP' },
    ],
    ji: [...CHUC_MUNG_KY_Q11, { chuHan: '酉日', loai: 'CHI_NGAY', ma: 'DAU' }],
  },
  'Q11:SECTION_17': {
    name: '入學',
    hanPage: '10b',
    vietPage: 848,
    nen: '宜成日開日',
    ky: '忌無',
    yi: [
      { chuHan: '成日', loai: 'TRUC', ma: 'THANH' },
      { chuHan: '開日', loai: 'TRUC', ma: 'KHAI' },
    ],
    ji: [],
  },
  'Q11:SECTION_23': {
    name: '上官赴任',
    hanPage: '12b',
    vietPage: 850,
    nen: '宜天徳月徳天徳合月徳合天赦天願月恩四相時徳王日官日守日相日臨日建日吉期天喜開日',
    ky: '忌月破平日收日滿日閉日劫煞災煞月煞月刑月厭大時天吏四廢五墓往亡',
    sourceOnly: true,
    yi: QUAN_NHIEM_NEN_Q11,
    ji: QUAN_NHIEM_KY_Q11,
  },
  'Q11:SECTION_24': {
    name: '臨政親民',
    hanPage: '12b',
    vietPage: 850,
    nen: '宜天徳月徳天徳合月徳合天赦天願月恩四相時徳王日官日守日相日臨日建日吉期天喜開日六儀',
    ky: '忌月破平日收日滿日閉日劫煞災煞月煞月刑月厭大時天吏四廢五墓往亡',
    sourceOnly: true,
    yi: [...QUAN_NHIEM_NEN_Q11, { chuHan: '六儀', loai: 'YEU_TO', ma: 'LUC_NGHI' }],
    ji: QUAN_NHIEM_KY_Q11,
  },
  'Q11:SECTION_25': {
    name: '結婚姻',
    hanPage: '13a',
    vietPage: 850,
    nen: '宜天徳月徳天徳合月徳合天赦天願月恩四相時徳民日三合天喜六合五合',
    ky: '忌月建月破平日收日滿日閉日劫煞災煞月煞月刑月害月厭大時天吏四廢四忌四窮五墓五離八專',
    sourceOnly: true,
    yi: [
      ...HON_NHAN_NEN_Q11,
      { chuHan: '六合', loai: 'YEU_TO', ma: 'LUC_HOP' },
      { chuHan: '五合', loai: 'YEU_TO', ma: 'NGU_HOP' },
    ],
    ji: HON_NHAN_KY_Q11,
  },
  'Q11:SECTION_26': {
    name: '納采問名',
    hanPage: '13b',
    vietPage: 851,
    nen: '宜天徳月徳天徳合月徳合天赦天願月恩四相時徳民日三合天喜',
    ky: '忌月建月破平日收日滿日閉日劫煞災煞月煞月刑月害月厭大時天吏四廢四忌四窮五墓五離八專',
    sourceOnly: true,
    yi: HON_NHAN_NEN_Q11,
    ji: HON_NHAN_KY_Q11,
  },
  'Q11:SECTION_28': {
    name: '進人口',
    hanPage: '14a',
    vietPage: 851,
    nen: '宜天願民日三合滿日收日六合天倉',
    ky: '忌月破平日死神閉日劫煞災煞月煞月刑月害月厭大時天吏四廢四窮五墓九空往亡',
    sourceOnly: true,
    yi: [
      { chuHan: '天願', loai: 'YEU_TO', ma: 'THIEN_NGUYEN' },
      { chuHan: '民日', loai: 'YEU_TO', ma: 'DAN_NHAT' },
      { chuHan: '三合', loai: 'YEU_TO', ma: 'TAM_HOP' },
      { chuHan: '滿日', loai: 'TRUC', ma: 'MAN' },
      { chuHan: '收日', loai: 'TRUC', ma: 'THU' },
      { chuHan: '六合', loai: 'YEU_TO', ma: 'LUC_HOP' },
      { chuHan: '天倉', loai: 'YEU_TO', ma: 'THIEN_THUONG' },
    ],
    ji: [
      { chuHan: '月破', loai: 'YEU_TO', ma: 'NGUYET_PHA' },
      { chuHan: '平日', loai: 'TRUC', ma: 'BINH' },
      { chuHan: '死神', loai: 'YEU_TO', ma: 'TU_THAN' },
      { chuHan: '閉日', loai: 'TRUC', ma: 'BE' },
      { chuHan: '劫煞', loai: 'YEU_TO', ma: 'KIEP_SAT' },
      { chuHan: '災煞', loai: 'YEU_TO', ma: 'TAI_SAT' },
      { chuHan: '月煞', loai: 'YEU_TO', ma: 'NGUYET_SAT' },
      { chuHan: '月刑', loai: 'YEU_TO', ma: 'NGUYET_HINH' },
      { chuHan: '月害', loai: 'YEU_TO', ma: 'NGUYET_HAI' },
      { chuHan: '月厭', loai: 'YEU_TO', ma: 'NGUYET_YEM' },
      { chuHan: '大時', loai: 'YEU_TO', ma: 'DAI_THOI' },
      { chuHan: '天吏', loai: 'YEU_TO', ma: 'THIEN_LAI' },
      { chuHan: '四廢', loai: 'YEU_TO', ma: 'TU_PHE' },
      { chuHan: '四窮', loai: 'YEU_TO', ma: 'TU_CUNG' },
      { chuHan: '五墓', loai: 'YEU_TO', ma: 'NGU_MO' },
      { chuHan: '九空', loai: 'YEU_TO', ma: 'CUU_KHONG' },
      { chuHan: '往亡', loai: 'YEU_TO', ma: 'VANG_VONG' },
    ],
  },
  'Q11:SECTION_30': {
    name: '遠迴',
    hanPage: '15a',
    vietPage: 852,
    nen: null,
    ky: '忌月厭歸忌',
    sourceOnly: true,
    yi: [],
    ji: [
      { chuHan: '月厭', loai: 'YEU_TO', ma: 'NGUYET_YEM' },
      { chuHan: '歸忌', loai: 'YEU_TO', ma: 'QUY_KY' },
    ],
  },
  'Q11:SECTION_31': {
    name: '安牀',
    hanPage: '15a',
    vietPage: 852,
    nen: '宜危日',
    ky: '忌月破平日收日閉日劫煞災煞月煞月刑月厭大時天吏四廢五墓申日',
    yi: [{ chuHan: '危日', loai: 'TRUC', ma: 'NGUY' }],
    ji: [
      { chuHan: '月破', loai: 'YEU_TO', ma: 'NGUYET_PHA' },
      { chuHan: '平日', loai: 'TRUC', ma: 'BINH' },
      { chuHan: '收日', loai: 'TRUC', ma: 'THU' },
      { chuHan: '閉日', loai: 'TRUC', ma: 'BE' },
      { chuHan: '劫煞', loai: 'YEU_TO', ma: 'KIEP_SAT' },
      { chuHan: '災煞', loai: 'YEU_TO', ma: 'TAI_SAT' },
      { chuHan: '月煞', loai: 'YEU_TO', ma: 'NGUYET_SAT' },
      { chuHan: '月刑', loai: 'YEU_TO', ma: 'NGUYET_HINH' },
      { chuHan: '月厭', loai: 'YEU_TO', ma: 'NGUYET_YEM' },
      { chuHan: '大時', loai: 'YEU_TO', ma: 'DAI_THOI' },
      { chuHan: '天吏', loai: 'YEU_TO', ma: 'THIEN_LAI' },
      { chuHan: '四廢', loai: 'YEU_TO', ma: 'TU_PHE' },
      { chuHan: '五墓', loai: 'YEU_TO', ma: 'NGU_MO' },
      { chuHan: '申日', loai: 'CHI_NGAY', ma: 'THAN' },
    ],
  },
  'Q11:SECTION_37': {
    name: '療目',
    hanPage: '16b',
    vietPage: 854,
    nen: null,
    ky: '忌閉日',
    yi: [],
    ji: [{ chuHan: '閉日', loai: 'TRUC', ma: 'BE' }],
  },
  'Q11:SECTION_38': {
    name: '針刺',
    hanPage: '16b',
    vietPage: 854,
    nen: null,
    ky: '忌血支血忌',
    sourceOnly: true,
    yi: [],
    ji: [
      { chuHan: '血支', loai: 'YEU_TO', ma: 'HUYET_CHI' },
      { chuHan: '血忌', loai: 'CHUA_KHOA', ma: 'Q11:SECTION_38:血忌' },
    ],
  },
  'Q11:SECTION_47': {
    name: '鼓鑄',
    hanPage: '19b',
    vietPage: 856,
    nen: null,
    ky: '忌月破平日收日劫煞災煞月煞月刑月厭四廢九焦',
    sourceOnly: true,
    yi: [],
    ji: [
      { chuHan: '月破', loai: 'YEU_TO', ma: 'NGUYET_PHA' },
      { chuHan: '平日', loai: 'TRUC', ma: 'BINH' },
      { chuHan: '收日', loai: 'TRUC', ma: 'THU' },
      { chuHan: '劫煞', loai: 'YEU_TO', ma: 'KIEP_SAT' },
      { chuHan: '災煞', loai: 'YEU_TO', ma: 'TAI_SAT' },
      { chuHan: '月煞', loai: 'YEU_TO', ma: 'NGUYET_SAT' },
      { chuHan: '月刑', loai: 'YEU_TO', ma: 'NGUYET_HINH' },
      { chuHan: '月厭', loai: 'YEU_TO', ma: 'NGUYET_YEM' },
      { chuHan: '四廢', loai: 'YEU_TO', ma: 'TU_PHE' },
      { chuHan: '九焦', loai: 'YEU_TO', ma: 'CUU_KHAM' },
    ],
  },
  'Q11:SECTION_48': {
    name: '苫蓋',
    hanPage: '19b',
    vietPage: 856,
    nen: null,
    ky: '忌天火午日',
    sourceOnly: true,
    yi: [],
    ji: [
      { chuHan: '天火', loai: 'YEU_TO', ma: 'TAI_SAT' },
      { chuHan: '午日', loai: 'CHI_NGAY', ma: 'NGO' },
    ],
  },
  'Q11:SECTION_39': {
    name: '裁製',
    hanPage: '17a',
    vietPage: 854,
    nen: '宜天徳月徳天徳合月徳合天赦天願月恩四相時徳王日三合滿日開日復日',
    ky: '忌月破平日收日劫煞災煞月煞月刑月厭四廢',
    yi: [
      ...HANH_CHINH_NEN_Q11.slice(0, 10),
      { chuHan: '三合', loai: 'YEU_TO', ma: 'TAM_HOP' },
      { chuHan: '滿日', loai: 'TRUC', ma: 'MAN' },
      { chuHan: '開日', loai: 'TRUC', ma: 'KHAI' },
      { chuHan: '復日', loai: 'YEU_TO', ma: 'PHUC_NHAT' },
    ],
    ji: [
      ...HANH_CHINH_KY_Q11.slice(0, 3),
      ...HANH_CHINH_KY_Q11.slice(5, 9),
      { chuHan: '月厭', loai: 'YEU_TO', ma: 'NGUYET_YEM' },
      { chuHan: '四廢', loai: 'YEU_TO', ma: 'TU_PHE' },
    ],
  },
  'Q11:SECTION_45': {
    name: '豎柱上梁',
    hanPage: '18b',
    vietPage: 855,
    nen: '宜天徳月徳天徳合月徳合天赦天願月恩四相時徳三合開日',
    ky: '忌月建月破平日收日閉日劫煞災煞月煞月刑月厭大時天吏四廢五墓',
    sourceOnly: true,
    yi: [
      ...HANH_CHINH_NEN_Q11.slice(0, 9),
      { chuHan: '三合', loai: 'YEU_TO', ma: 'TAM_HOP' },
      { chuHan: '開日', loai: 'TRUC', ma: 'KHAI' },
    ],
    ji: [
      { chuHan: '月建', loai: 'TRUC', ma: 'KIEN' },
      ...HANH_CHINH_KY_Q11.slice(0, 3),
      { chuHan: '閉日', loai: 'TRUC', ma: 'BE' },
      ...HANH_CHINH_KY_Q11.slice(5),
      { chuHan: '五墓', loai: 'YEU_TO', ma: 'NGU_MO' },
    ],
  },
  'Q11:SECTION_49': {
    name: '經絡',
    hanPage: '19b',
    vietPage: 856,
    nen: '宜天願三合滿日六合五富',
    ky: '忌月破平日收日劫煞災煞月煞月刑月害月厭四廢庚日',
    sourceOnly: true,
    yi: [
      { chuHan: '天願', loai: 'YEU_TO', ma: 'THIEN_NGUYEN' },
      { chuHan: '三合', loai: 'YEU_TO', ma: 'TAM_HOP' },
      { chuHan: '滿日', loai: 'TRUC', ma: 'MAN' },
      { chuHan: '六合', loai: 'YEU_TO', ma: 'LUC_HOP' },
      { chuHan: '五富', loai: 'YEU_TO', ma: 'NGU_PHU' },
    ],
    ji: [
      { chuHan: '月破', loai: 'YEU_TO', ma: 'NGUYET_PHA' },
      { chuHan: '平日', loai: 'TRUC', ma: 'BINH' },
      { chuHan: '收日', loai: 'TRUC', ma: 'THU' },
      { chuHan: '劫煞', loai: 'YEU_TO', ma: 'KIEP_SAT' },
      { chuHan: '災煞', loai: 'YEU_TO', ma: 'TAI_SAT' },
      { chuHan: '月煞', loai: 'YEU_TO', ma: 'NGUYET_SAT' },
      { chuHan: '月刑', loai: 'YEU_TO', ma: 'NGUYET_HINH' },
      { chuHan: '月害', loai: 'YEU_TO', ma: 'NGUYET_HAI' },
      { chuHan: '月厭', loai: 'YEU_TO', ma: 'NGUYET_YEM' },
      { chuHan: '四廢', loai: 'YEU_TO', ma: 'TU_PHE' },
      { chuHan: '庚日', loai: 'CAN_NGAY', ma: 'CANH' },
    ],
  },
  'Q11:SECTION_50': {
    name: '醞釀',
    hanPage: '20a',
    vietPage: 857,
    nen: '宜天願三合六合五富',
    ky: '忌月破平日收日劫煞災煞月煞月刑月害月厭四廢辛日',
    sourceOnly: true,
    yi: [
      { chuHan: '天願', loai: 'YEU_TO', ma: 'THIEN_NGUYEN' },
      { chuHan: '三合', loai: 'YEU_TO', ma: 'TAM_HOP' },
      { chuHan: '六合', loai: 'YEU_TO', ma: 'LUC_HOP' },
      { chuHan: '五富', loai: 'YEU_TO', ma: 'NGU_PHU' },
    ],
    ji: [
      { chuHan: '月破', loai: 'YEU_TO', ma: 'NGUYET_PHA' },
      { chuHan: '平日', loai: 'TRUC', ma: 'BINH' },
      { chuHan: '收日', loai: 'TRUC', ma: 'THU' },
      { chuHan: '劫煞', loai: 'YEU_TO', ma: 'KIEP_SAT' },
      { chuHan: '災煞', loai: 'YEU_TO', ma: 'TAI_SAT' },
      { chuHan: '月煞', loai: 'YEU_TO', ma: 'NGUYET_SAT' },
      { chuHan: '月刑', loai: 'YEU_TO', ma: 'NGUYET_HINH' },
      { chuHan: '月害', loai: 'YEU_TO', ma: 'NGUYET_HAI' },
      { chuHan: '月厭', loai: 'YEU_TO', ma: 'NGUYET_YEM' },
      { chuHan: '四廢', loai: 'YEU_TO', ma: 'TU_PHE' },
      { chuHan: '辛日', loai: 'CAN_NGAY', ma: 'TAN' },
    ],
  },
  'Q11:SECTION_51': {
    name: '開市',
    hanPage: '20a',
    vietPage: 857,
    nen: '宜天願民日滿日成日開日五富',
    ky: '忌月破大耗平日收日閉日劫煞災煞月煞月刑月害月厭大時天吏小耗四耗四廢四窮五墓九空',
    yi: [
      { chuHan: '天願', loai: 'YEU_TO', ma: 'THIEN_NGUYEN' },
      { chuHan: '民日', loai: 'YEU_TO', ma: 'DAN_NHAT' },
      { chuHan: '滿日', loai: 'TRUC', ma: 'MAN' },
      { chuHan: '成日', loai: 'TRUC', ma: 'THANH' },
      { chuHan: '開日', loai: 'TRUC', ma: 'KHAI' },
      { chuHan: '五富', loai: 'YEU_TO', ma: 'NGU_PHU' },
    ],
    ji: [
      { chuHan: '月破', loai: 'YEU_TO', ma: 'NGUYET_PHA' },
      { chuHan: '大耗', loai: 'YEU_TO', ma: 'DAI_HAO' },
      { chuHan: '平日', loai: 'TRUC', ma: 'BINH' },
      { chuHan: '收日', loai: 'TRUC', ma: 'THU' },
      { chuHan: '閉日', loai: 'TRUC', ma: 'BE' },
      { chuHan: '劫煞', loai: 'YEU_TO', ma: 'KIEP_SAT' },
      { chuHan: '災煞', loai: 'YEU_TO', ma: 'TAI_SAT' },
      { chuHan: '月煞', loai: 'YEU_TO', ma: 'NGUYET_SAT' },
      { chuHan: '月刑', loai: 'YEU_TO', ma: 'NGUYET_HINH' },
      { chuHan: '月害', loai: 'YEU_TO', ma: 'NGUYET_HAI' },
      { chuHan: '月厭', loai: 'YEU_TO', ma: 'NGUYET_YEM' },
      { chuHan: '大時', loai: 'YEU_TO', ma: 'DAI_THOI' },
      { chuHan: '天吏', loai: 'YEU_TO', ma: 'THIEN_LAI' },
      { chuHan: '小耗', loai: 'YEU_TO', ma: 'TIEU_HAO' },
      { chuHan: '四耗', loai: 'YEU_TO', ma: 'TU_HAO' },
      { chuHan: '四廢', loai: 'YEU_TO', ma: 'TU_PHE' },
      { chuHan: '四窮', loai: 'YEU_TO', ma: 'TU_CUNG' },
      { chuHan: '五墓', loai: 'YEU_TO', ma: 'NGU_MO' },
      { chuHan: '九空', loai: 'YEU_TO', ma: 'CUU_KHONG' },
    ],
  },
  'Q11:SECTION_52': {
    name: '立劵交易',
    hanPage: '20b',
    vietPage: 857,
    nen: '宜天願民日三合滿日六合五富五合',
    ky: '忌月破大耗平日收日劫煞災煞月煞月刑月害月厭大時天吏小耗四耗四廢四窮五墓九空五離',
    yi: [
      { chuHan: '天願', loai: 'YEU_TO', ma: 'THIEN_NGUYEN' },
      { chuHan: '民日', loai: 'YEU_TO', ma: 'DAN_NHAT' },
      { chuHan: '三合', loai: 'YEU_TO', ma: 'TAM_HOP' },
      { chuHan: '滿日', loai: 'TRUC', ma: 'MAN' },
      { chuHan: '六合', loai: 'YEU_TO', ma: 'LUC_HOP' },
      { chuHan: '五富', loai: 'YEU_TO', ma: 'NGU_PHU' },
      { chuHan: '五合', loai: 'YEU_TO', ma: 'NGU_HOP' },
    ],
    ji: [
      { chuHan: '月破', loai: 'YEU_TO', ma: 'NGUYET_PHA' },
      { chuHan: '大耗', loai: 'YEU_TO', ma: 'DAI_HAO' },
      { chuHan: '平日', loai: 'TRUC', ma: 'BINH' },
      { chuHan: '收日', loai: 'TRUC', ma: 'THU' },
      { chuHan: '劫煞', loai: 'YEU_TO', ma: 'KIEP_SAT' },
      { chuHan: '災煞', loai: 'YEU_TO', ma: 'TAI_SAT' },
      { chuHan: '月煞', loai: 'YEU_TO', ma: 'NGUYET_SAT' },
      { chuHan: '月刑', loai: 'YEU_TO', ma: 'NGUYET_HINH' },
      { chuHan: '月害', loai: 'YEU_TO', ma: 'NGUYET_HAI' },
      { chuHan: '月厭', loai: 'YEU_TO', ma: 'NGUYET_YEM' },
      { chuHan: '大時', loai: 'YEU_TO', ma: 'DAI_THOI' },
      { chuHan: '天吏', loai: 'YEU_TO', ma: 'THIEN_LAI' },
      { chuHan: '小耗', loai: 'YEU_TO', ma: 'TIEU_HAO' },
      { chuHan: '四耗', loai: 'YEU_TO', ma: 'TU_HAO' },
      { chuHan: '四廢', loai: 'YEU_TO', ma: 'TU_PHE' },
      { chuHan: '四窮', loai: 'YEU_TO', ma: 'TU_CUNG' },
      { chuHan: '五墓', loai: 'YEU_TO', ma: 'NGU_MO' },
      { chuHan: '九空', loai: 'YEU_TO', ma: 'CUU_KHONG' },
      { chuHan: '五離', loai: 'YEU_TO', ma: 'NGU_LY' },
    ],
  },
  'Q11:SECTION_59': {
    name: '掃舍宇',
    hanPage: '22b',
    vietPage: 859,
    nen: '宜除日除神',
    ky: '忌無',
    yi: [
      { chuHan: '除日', loai: 'TRUC', ma: 'TRU' },
      { chuHan: '除神', loai: 'YEU_TO', ma: 'NGU_LY' },
    ],
    ji: [],
  },
  'Q11:SECTION_67': {
    name: '乘船渡水',
    hanPage: '24a',
    vietPage: 861,
    nen: null,
    ky: '忌招搖咸池八風九坎觸水龍',
    yi: [],
    ji: [
      { chuHan: '招搖', loai: 'YEU_TO', ma: 'CHIEU_DIEU' },
      { chuHan: '咸池', loai: 'YEU_TO', ma: 'DAI_THOI' },
      { chuHan: '八風', loai: 'YEU_TO', ma: 'BAT_PHONG' },
      { chuHan: '九坎', loai: 'YEU_TO', ma: 'CUU_KHAM' },
      { chuHan: '觸水龍', loai: 'YEU_TO', ma: 'XUC_THUY_LONG' },
    ],
  },
  'Q11:SECTION_64': {
    name: '捕捉',
    hanPage: '23b',
    vietPage: 860,
    nen: '宜執日收日',
    ky: '忌往亡',
    yi: [
      { chuHan: '執日', loai: 'TRUC', ma: 'CHAP' },
      { chuHan: '收日', loai: 'TRUC', ma: 'THU' },
    ],
    ji: [{ chuHan: '往亡', loai: 'YEU_TO', ma: 'VANG_VONG' }],
  },
};

function kiemTraTapMenhDeGoc(
  actual: readonly MenhDeNguonDaKhoaQ11Api[],
  expected: readonly {
    chuHan: string;
    loai: 'TRUC' | 'YEU_TO' | 'CHI_NGAY' | 'CAN_NGAY' | 'CHUA_KHOA';
    ma: string;
  }[],
): boolean {
  if (!Array.isArray(actual) || actual.length !== expected.length) return false;
  return expected.every((e, i) => {
    const clause = actual[i];
    if (
      !clause ||
      clause.chuHan !== e.chuHan ||
      clause.loai !== e.loai ||
      !kiemTraViTriQuanSuQ4KhongThangHang(clause) ||
      !kiemTraChiMuaMauThuongQ5KhongThangHang(clause) ||
      !['KHOP_DIEU_KIEN', 'KHONG_KHOP_DIEU_KIEN', 'CHUA_DU_CHUNG_CU'].includes(
        clause.ketQuaDieuKien,
      )
    )
      return false;
    return clause.loai === 'TRUC'
      ? clause.truc === e.ma
      : clause.loai === 'YEU_TO'
        ? clause.maYeuTo === e.ma
        : clause.loai === 'CHI_NGAY'
          ? clause.chi === e.ma
          : clause.loai === 'CAN_NGAY'
            ? clause.can === e.ma
            : clause.maDieuKienNguon === e.ma &&
              (clause.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU' ||
                // Exact Q11 §38 source position from Q6 續世(血忌/) and Q9 table:
                // no OTHER missing-original-source predicate may become TRUE/FALSE.
                (e.ma === 'Q11:SECTION_38:血忌' &&
                  (clause.ketQuaDieuKien === 'KHOP_DIEU_KIEN' ||
                    clause.ketQuaDieuKien === 'KHONG_KHOP_DIEU_KIEN')));
  });
}

/** A whole Q11 source certificate NEVER equals a Q10 final annotation. */
export function kiemTraChungNhanTronNguonQ11(
  maMucNguon: string,
  certificate: ChungNhanTronMenhDeNguonQ11Api | null,
): boolean {
  const source = originalNguonTronMucQ11[maMucNguon];
  if (!source) return certificate === null;
  if (!certificate) return false;
  if (
    certificate.maMucNguon !== maMucNguon ||
    certificate.tenHan !== source.name ||
    certificate.trangHanMoDau !== source.hanPage ||
    certificate.trangViet !== source.vietPage ||
    certificate.chuHanNen !== source.nen ||
    certificate.chuHanKy !== source.ky ||
    certificate.soMenhDeKyGoc !== source.ji.length ||
    certificate.daKhoaVanBanHaiChungBan !== true ||
    certificate.duocKetLuanNgay !== false ||
    !kiemTraTapMenhDeGoc(certificate.cacMenhDeNen, source.yi) ||
    !kiemTraTapMenhDeGoc(certificate.cacMenhDeKy, source.ji)
  )
    return false;

  const clauses = [...certificate.cacMenhDeNen, ...certificate.cacMenhDeKy];
  const complete = clauses.every((c) => c.ketQuaDieuKien !== 'CHUA_DU_CHUNG_CU');
  if (complete !== certificate.daKhoaToanBoMucQ11TrongNgay) return false;
  // Check one 十二建除 officer across Yi AND Ji before any source-only
  // early return. A forged 滿日 Yi together with 平日/收日 Ji is impossible.
  if (clauses.filter((c) => c.loai === 'TRUC' && c.ketQuaDieuKien === 'KHOP_DIEU_KIEN').length > 1)
    return false;
  if (maMucNguon === 'Q11:SECTION_39') {
    // Tailoring has 14 Yi/9 Ji; Q5 TianDe & TianDeHop are
    // directions in four months only. 復日 is month-stem based,
    // and not a literal fixed-day Yi at a changing-month Jie.
    const unknownYi = certificate.cacMenhDeNen.flatMap((x, i) =>
      x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU' ? [i] : [],
    );
    const unknownJi = certificate.cacMenhDeKy.filter(
      (x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU',
    ).length;
    if (complete)
      return (
        unknownYi.length === 0 &&
        unknownJi === 0 &&
        certificate.trangThai === 'DA_KHOA_MENH_DE_TRONG_NGAY'
      );
    if (certificate.trangThai === 'CHUA_CO_ORACLE_DINH_NGAY_YEU_TO')
      return unknownYi.length === 2 && unknownYi[0] === 0 && unknownYi[1] === 2 && unknownJi === 0;
    return (
      certificate.trangThai === 'CHUA_DU_NGU_CANH_CA_NGAY_GIAO_TIET' &&
      unknownYi.length === 14 &&
      unknownJi === 9
    );
  }
  if (source.sourceOnly) {
    // One original 十二建除 officer per day: even a source-only heading
    // must reject a forged simultaneous Bình, Thu and Bế.
    if (
      certificate.cacMenhDeKy.filter(
        (c) => c.loai === 'TRUC' && c.ketQuaDieuKien === 'KHOP_DIEU_KIEN',
      ).length > 1
    )
      return false;
    // The exact 1 Yi + 10 Ji of §13 is a genuine source-only heading.
    // No legacy rule is manufactured, but a Q5 fixed CanChi Yi leaf
    // remains decidable across a changing-month Jie.
    if (maMucNguon === 'Q11:SECTION_45') {
      // §45 11 Yi / 14 Ji. TianDe and TianDeHop are directional
      // trigrams in four months, not day stems and not false Yi.
      const unknownYi = certificate.cacMenhDeNen.flatMap((x, i) =>
        x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU' ? [i] : [],
      );
      const unknownJi = certificate.cacMenhDeKy.filter(
        (x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU',
      ).length;
      if (complete)
        return (
          unknownYi.length === 0 &&
          unknownJi === 0 &&
          certificate.trangThai === 'DA_KHOA_MENH_DE_TRONG_NGAY'
        );
      if (certificate.trangThai === 'CHUA_CO_ORACLE_DINH_NGAY_YEU_TO')
        return (
          unknownJi === 0 && unknownYi.length === 2 && unknownYi[0] === 0 && unknownYi[1] === 2
        );
      return (
        certificate.trangThai === 'CHUA_DU_NGU_CANH_CA_NGAY_GIAO_TIET' &&
        unknownYi.length === 11 &&
        unknownJi === 14
      );
    }
    if (maMucNguon === 'Q11:SECTION_28') {
      // 進人口 has 7 original Yi / 17 Ji with NO fixed-day
      // exception and NO directional-trigram Q5 factors.
      // All 24 are source-verifiable on a stable civil day;
      // ALL 24 must remain UNKNOWN at a month-changing Jie.
      const all = [...certificate.cacMenhDeNen, ...certificate.cacMenhDeKy];
      const unknown = all.filter((x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU').length;
      if (complete) return unknown === 0 && certificate.trangThai === 'DA_KHOA_MENH_DE_TRONG_NGAY';
      return unknown === 24 && certificate.trangThai === 'CHUA_DU_NGU_CANH_CA_NGAY_GIAO_TIET';
    }
    if (maMucNguon === 'Q11:SECTION_25' || maMucNguon === 'Q11:SECTION_26') {
      // Q5 五合 is fixed Dần/Mão days; Q5 五離 is fixed Thân/Dậu
      // days, and 八專 is a fixed five-pair sexagenary set.
      // All three remain decidable across Jie, unlike the source
      // monthly/seasonal Yi/Ji. Never treat fixed Ji as UNKNOWN.
      const ji = certificate.cacMenhDeKy;
      const yi = certificate.cacMenhDeNen;
      const fixedYi = maMucNguon === 'Q11:SECTION_25' ? yi[13] : null;
      if (
        [ji[18], ji[19], ...(fixedYi ? [fixedYi] : [])].some(
          (c) => !c || c.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU',
        )
      )
        return false;
      const unknownYi = yi.flatMap((c, i) => (c.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU' ? [i] : []));
      const unknownJi = ji.flatMap((c, i) => (c.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU' ? [i] : []));
      if (complete) {
        return (
          unknownYi.length === 0 &&
          unknownJi.length === 0 &&
          certificate.trangThai === 'DA_KHOA_MENH_DE_TRONG_NGAY'
        );
      }
      if (certificate.trangThai === 'CHUA_CO_ORACLE_DINH_NGAY_YEU_TO') {
        return (
          unknownYi.length === 2 &&
          unknownYi[0] === 0 &&
          unknownYi[1] === 2 &&
          unknownJi.length === 0
        );
      }
      if (certificate.trangThai === 'CHUA_DU_NGU_CANH_CA_NGAY_GIAO_TIET') {
        return (
          unknownYi.length === (maMucNguon === 'Q11:SECTION_25' ? 13 : 12) &&
          unknownJi.length === 18 &&
          unknownJi.every((pos, i) => pos === i)
        );
      }
      return false;
    }
    if (maMucNguon === 'Q11:SECTION_04' || maMucNguon === 'Q11:SECTION_05') {
      // Both original memorial-presentation sections have ONE
      // separately named 臨日 Yi that must remain UNKNOWN on
      // stable days, plus 天徳/天徳合 on four direction-only months.
      // They cannot be source-complete until the 臨日 oracle is
      // independently pinned, even if all fifteen Ji are known.
      const unknownIdx = maMucNguon === 'Q11:SECTION_05' ? 7 : 6;
      const yi = certificate.cacMenhDeNen,
        ji = certificate.cacMenhDeKy;
      const uYi = yi.flatMap((c, i) => (c.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU' ? [i] : []));
      const uJi = ji.filter((c) => c.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU').length;
      if (complete || yi[unknownIdx]?.loai !== 'CHUA_KHOA') return false;
      if (certificate.trangThai === 'CHUA_CO_ORACLE_DINH_NGAY_YEU_TO') {
        return (
          uJi === 0 &&
          ((uYi.length === 1 && uYi[0] === unknownIdx) ||
            (uYi.length === 3 && [0, 2, unknownIdx].every((v, i) => uYi[i] === v)))
        );
      }
      return (
        certificate.trangThai === 'CHUA_DU_NGU_CANH_CA_NGAY_GIAO_TIET' &&
        uYi.length === yi.length &&
        uJi === 15
      );
    }
    if (maMucNguon === 'Q11:SECTION_23' || maMucNguon === 'Q11:SECTION_24') {
      // Both headings have 4 separately NAMED Yi whose Q10/Q5
      // interaction with 王日 has NOT been admitted to a whole-day oracle.
      // A complete Q11 source day is impossible until independently
      // proving 官/守/相/臨, even if no original Ji matches.
      const unknownYi = certificate.cacMenhDeNen.flatMap((c, i) =>
        c.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU' ? [i] : [],
      );
      const unknownJi = certificate.cacMenhDeKy.filter(
        (c) => c.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU',
      ).length;
      if (complete || certificate.cacMenhDeNen.slice(10, 14).some((c) => c.loai !== 'CHUA_KHOA'))
        return false;
      if (certificate.trangThai === 'CHUA_CO_ORACLE_DINH_NGAY_YEU_TO') {
        return (
          unknownJi === 0 &&
          ((unknownYi.length === 4 && [10, 11, 12, 13].every((j, i) => unknownYi[i] === j)) ||
            (unknownYi.length === 6 && [0, 2, 10, 11, 12, 13].every((j, i) => unknownYi[i] === j)))
        );
      }
      if (certificate.trangThai === 'CHUA_DU_NGU_CANH_CA_NGAY_GIAO_TIET') {
        return unknownYi.length === certificate.cacMenhDeNen.length && unknownJi === 15;
      }
      return false;
    }
    if (maMucNguon === 'Q11:SECTION_10') {
      // §10 has 14 original Yi and 13 Ji, all month/season-based.
      // In the four Q5 TianDe directional-trigram months ONLY
      // index 0 天徳 and index 2 天徳合 cannot be certified by day.
      // On a changing-month Jie all 27 clauses are UNKNOWN; no
      // fixed 天恩 in §10 unlike §§7/11/14.
      const unknownYi = certificate.cacMenhDeNen.flatMap((c, i) =>
        c.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU' ? [i] : [],
      );
      const unknownJi = certificate.cacMenhDeKy.filter(
        (c) => c.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU',
      ).length;
      if (complete) {
        return (
          unknownYi.length === 0 &&
          unknownJi === 0 &&
          certificate.trangThai === 'DA_KHOA_MENH_DE_TRONG_NGAY'
        );
      }
      if (certificate.trangThai === 'CHUA_CO_ORACLE_DINH_NGAY_YEU_TO') {
        return (
          unknownYi.length === 2 && unknownYi[0] === 0 && unknownYi[1] === 2 && unknownJi === 0
        );
      }
      if (certificate.trangThai === 'CHUA_DU_NGU_CANH_CA_NGAY_GIAO_TIET') {
        return unknownYi.length === 14 && unknownJi === 13;
      }
      return false;
    }
    if (maMucNguon === 'Q11:SECTION_49' || maMucNguon === 'Q11:SECTION_50') {
      // The original 庚日/辛日 is a day-STEM rule. A changing
      // solar-month Jie cannot make this last Ji UNKNOWN, although
      // the other 10 Ji and 4/5 Yi are monthly/source-dependent.
      const stemJi = certificate.cacMenhDeKy[10];
      if (stemJi?.loai !== 'CAN_NGAY' || stemJi.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU') return false;
      if (complete) return certificate.trangThai === 'DA_KHOA_MENH_DE_TRONG_NGAY';
      const monthly = [...certificate.cacMenhDeNen, ...certificate.cacMenhDeKy.slice(0, 10)];
      return (
        certificate.trangThai === 'CHUA_DU_NGU_CANH_CA_NGAY_GIAO_TIET' &&
        monthly.every((c) => c.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU')
      );
    }
    if (
      maMucNguon === 'Q11:SECTION_07' ||
      maMucNguon === 'Q11:SECTION_11' ||
      maMucNguon === 'Q11:SECTION_14'
    ) {
      // The seven original Q5 Yi predicates have verified month/season
      // oracles. Two (天徳 / 天徳合) only describe DIRECTIONAL TRIGRAMS
      // in Mão/Ngọ/Dậu/Tý months: never infer a missing day stem
      // as a negative Yi. The fixed Q5 天恩 is decidable even at Jie.
      // This is still a Q11 source certificate only, NEVER a Q10 verdict.
      const clauses = certificate.cacMenhDeNen;
      if (certificate.cacMenhDeKy.length) return false;
      const unknown = clauses.flatMap((c, i) =>
        c.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU' ? [i] : [],
      );
      if (complete) {
        return unknown.length === 0 && certificate.trangThai === 'DA_KHOA_MENH_DE_TRONG_NGAY';
      }
      if (certificate.trangThai === 'CHUA_CO_ORACLE_DINH_NGAY_YEU_TO') {
        return unknown.length === 2 && unknown[0] === 0 && unknown[1] === 2;
      }
      if (certificate.trangThai === 'CHUA_DU_NGU_CANH_CA_NGAY_GIAO_TIET') {
        return (
          clauses[4]?.ketQuaDieuKien !== 'CHUA_DU_CHUNG_CU' &&
          clauses.every((c, i) => i === 4 || c.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU')
        );
      }
      return false;
    }
    if (maMucNguon === 'Q11:SECTION_38') {
      // Hán Q6 續世(血忌/) + Việt Q9 p747 join the MONTH/DAY
      // position, Q10 血忌 忌針刺 keeps its distinct action effect.
      // This is source-only: Q10 full balance and the no-vertical gate
      // remain closed even when both original §38 Ji leaves are decided.
      if (
        certificate.cacMenhDeNen.length !== 0 ||
        certificate.cacMenhDeKy.length !== 2 ||
        certificate.cacMenhDeKy[0]?.chuHan !== '血支' ||
        certificate.cacMenhDeKy[1]?.loai !== 'CHUA_KHOA' ||
        certificate.cacMenhDeKy[1]?.chuHan !== '血忌'
      )
        return false;
      return (
        certificate.trangThai ===
        (complete ? 'DA_KHOA_MENH_DE_TRONG_NGAY' : 'CHUA_DU_NGU_CANH_CA_NGAY_GIAO_TIET')
      );
    }
    return (
      certificate.trangThai ===
      (complete ? 'DA_KHOA_MENH_DE_TRONG_NGAY' : 'CHUA_DU_NGU_CANH_CA_NGAY_GIAO_TIET')
    );
  }
  if (maMucNguon === 'Q11:SECTION_15' || maMucNguon === 'Q11:SECTION_16') {
    // TianEn, WuLi, WuHe and 酉日 are fixed day predicates across Jie.
    // TianDe/TianDeHop are only compass trigrams in four Q5 months.
    const yi = certificate.cacMenhDeNen,
      ji = certificate.cacMenhDeKy;
    const uYi = yi.flatMap((x, i) => (x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU' ? [i] : []));
    const uJi = ji.flatMap((x, i) => (x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU' ? [i] : []));
    const fixedYi = maMucNguon === 'Q11:SECTION_16' ? [4, 17] : [4];
    const fixedJi = maMucNguon === 'Q11:SECTION_16' ? [11, 12] : [11];
    if (
      fixedYi.some((i) => yi[i]?.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU') ||
      fixedJi.some((i) => ji[i]?.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU')
    )
      return false;
    if (complete)
      return (
        uYi.length === 0 &&
        uJi.length === 0 &&
        certificate.trangThai === 'DA_KHOA_MENH_DE_TRONG_NGAY'
      );
    if (certificate.trangThai === 'CHUA_CO_ORACLE_DINH_NGAY_YEU_TO')
      return uYi.length === 2 && uYi[0] === 0 && uYi[1] === 2 && uJi.length === 0;
    return (
      certificate.trangThai === 'CHUA_DU_NGU_CANH_CA_NGAY_GIAO_TIET' &&
      uYi.length === yi.length - fixedYi.length &&
      uJi.length === ji.length - fixedJi.length &&
      uYi.every((i) => !fixedYi.includes(i)) &&
      uJi.every((i) => !fixedJi.includes(i))
    );
  }
  if (complete !== certificate.daKhoaToanBoMucQ11TrongNgay) return false;
  if (
    certificate.trangThai !==
    (complete ? 'DA_KHOA_MENH_DE_TRONG_NGAY' : 'CHUA_DU_NGU_CANH_CA_NGAY_GIAO_TIET')
  )
    return false;
  // A day has exactly ONE 十二建除 officer. Cross-side source forgery
  // (e.g. §49 original Yi 滿日 and Ji 平日 simultaneously marked true)
  // is as impossible as two positives within the same side.
  if (clauses.filter((c) => c.loai === 'TRUC' && c.ketQuaDieuKien === 'KHOP_DIEU_KIEN').length > 1)
    return false;
  return true;
}

/** Match all raw Yi/Ji traces against the original source certificate,
 *  including the difference between an alias (除神) and a different factor. */
function kiemTraVetTronMucQ11(detail: NonNullable<ChungCuNgayQ11Api['chiTietMucDaChon']>): boolean {
  const source = originalNguonTronMucQ11[detail.maMucNguon];
  if (!source) return detail.chungNhanTronMenhDeNguon === null;
  const cert = detail.chungNhanTronMenhDeNguon;
  if (!cert || !kiemTraChungNhanTronNguonQ11(detail.maMucNguon, cert)) return false;
  if (source.sourceOnly) {
    // ZERO legacy rules: neither original heading may issue a raw Ji/Yi
    // witness. §30 can have a complete original Q11 calendar certificate.
    return (
      detail.nenNguonTungRule.length === 0 &&
      detail.kyNguonTungRule.length === 0 &&
      detail.soDieuKienNenNguon === 0 &&
      detail.soDieuKienKyNguon === 0 &&
      detail.lyDoChuaDuKetLuan.includes('Q11_CHUA_CO_CROSSWALK') &&
      ([
        'Q11:SECTION_04',
        'Q11:SECTION_05',
        'Q11:SECTION_07',
        'Q11:SECTION_10',
        'Q11:SECTION_11',
        'Q11:SECTION_13',
        'Q11:SECTION_14',
        'Q11:SECTION_23',
        'Q11:SECTION_24',
        'Q11:SECTION_25',
        'Q11:SECTION_26',
        'Q11:SECTION_28',
        'Q11:SECTION_45',
        'Q11:SECTION_30',
        'Q11:SECTION_47',
        'Q11:SECTION_48',
        'Q11:SECTION_49',
        'Q11:SECTION_50',
      ].includes(detail.maMucNguon)
        ? cert.daKhoaToanBoMucQ11TrongNgay ||
          detail.lyDoChuaDuKetLuan.includes('Q11_CHUA_KHOA_TOAN_BO_MENH_DE')
        : cert.daKhoaToanBoMucQ11TrongNgay
          ? !detail.lyDoChuaDuKetLuan.includes('Q11_SECTION_38_HUYET_KI_CHUA_CO_ORACLE_NGAY')
          : detail.lyDoChuaDuKetLuan.includes('Q11_SECTION_38_HUYET_KI_CHUA_CO_ORACLE_NGAY'))
    );
  }
  const compare = (
    expectedClauses: readonly MenhDeNguonDaKhoaQ11Api[],
    traces: readonly ChungCuNguonRuleCongKhaiQ11Api[],
    side: 'NEN' | 'KY',
  ) => {
    const expected = expectedClauses
      .filter((x) => x.ketQuaDieuKien === 'KHOP_DIEU_KIEN')
      .map((x) =>
        x.loai === 'TRUC'
          ? 'TRUC:' + x.truc
          : x.loai === 'YEU_TO'
            ? 'YEU_TO:' + x.maYeuTo
            : x.loai === 'CHI_NGAY'
              ? 'CHI_NGAY:' + x.chi
              : x.loai === 'CAN_NGAY'
                ? 'CAN_NGAY:' + x.can
                : 'CHUA_KHOA:' + x.maDieuKienNguon,
      )
      .sort();
    const found = traces
      .map((x) =>
        x.loaiDieuKien === 'TRUC'
          ? 'TRUC:' + x.maTruc
          : x.loaiDieuKien === 'YEU_TO'
            ? 'YEU_TO:' + x.maYeuTo
            : x.loaiDieuKien === 'CHI_NGAY'
              ? 'CHI_NGAY:' + x.maChiNgay
              : 'OTHER:' + x.maRule,
      )
      .sort();
    if (JSON.stringify(expected) !== JSON.stringify(found)) return false;
    const expectedTokens = side === 'NEN' ? source.yi : source.ji;
    return traces.every(
      (trace) =>
        trace.tacDong === side &&
        expectedTokens.some((c) => c.chuHan === trace.chuHanCuaDieuKien.chuNguonHan) &&
        trace.nguonQ11.length === 2 &&
        trace.nguonQ11.some((r) => r.loaiNguon === 'BAN_VIET' && r.trang === source.vietPage) &&
        trace.nguonQ11.some(
          (r) => r.loaiNguon === 'HAN_BAN' && r.ghiChu?.includes('WYG_011-' + source.hanPage),
        ),
    );
  };
  return (
    compare(cert.cacMenhDeNen, detail.nenNguonTungRule, 'NEN') &&
    compare(cert.cacMenhDeKy, detail.kyNguonTungRule, 'KY') &&
    detail.soDieuKienNenNguon === detail.nenNguonTungRule.length &&
    detail.soDieuKienKyNguon === detail.kyNguonTungRule.length
  );
}

/**
 * Original Q10 CanChi scoped operations: exactly three target-edges
 * from THREE original Hán Q10 paragraphs and THREE original Q11 Ji tokens.
 * Source-check only: even a TRUE Chi-Tỵ / Can-Đinh does NOT execute
 * an annotation or create a raw Ji for a new activity.
 */
export function kiemTraQuanHePC09PC11(rows: readonly QuanHeCanChiNguonPC09PC11Api[]): boolean {
  if (!Array.isArray(rows) || rows.length !== 4) return false;
  const originals = [
    {
      q10: 'Q10:PHO_CHU_09',
      source: 'Q11:SECTION_19',
      target: 'Q11:SECTION_22',
      viecKy: '出行',
      viecDich: '出師',
      token: '巳日',
      hanQ10: '74a',
      hanQ11: '11a',
      operation: '巳日忌出行不註宜出師遣使',
      sourceJi: '忌月破平日收日閉日劫煞災煞月煞月刑月厭大時天吏天賊四廢五墓往亡巳日',
      condition: { loai: 'CHI_NGAY', chi: 'TI' },
      sourceText: '凡巳日忌出行不註宜出師遣使',
    },
    {
      q10: 'Q10:PHO_CHU_09',
      source: 'Q11:SECTION_19',
      target: 'Q11:SECTION_19',
      viecKy: '出行',
      viecDich: '遣使',
      token: '巳日',
      hanQ10: '74a',
      hanQ11: '11a',
      operation: '巳日忌出行不註宜出師遣使',
      sourceJi: '忌月破平日收日閉日劫煞災煞月煞月刑月厭大時天吏天賊四廢五墓往亡巳日',
      condition: { loai: 'CHI_NGAY', chi: 'TI' },
      sourceText: '凡巳日忌出行不註宜出師遣使',
    },
    {
      q10: 'Q10:PHO_CHU_10',
      source: 'Q11:SECTION_16',
      target: 'Q11:SECTION_15',
      viecKy: '宴㑹',
      viecDich: '慶賜賞賀',
      token: '酉日',
      hanQ10: '74b',
      hanQ11: '10b',
      operation: '酉日忌宴㑹亦不註宜慶賜賞賀',
      sourceJi: '忌月破平日收日閉日劫煞災煞月煞月刑月害月厭四廢五離酉日',
      condition: { loai: 'CHI_NGAY', chi: 'DAU' },
      sourceText: '凡酉日忌宴㑹亦不註宜慶賜賞賀',
    },
    {
      q10: 'Q10:PHO_CHU_11',
      source: 'Q11:SECTION_34',
      target: 'Q11:SECTION_34',
      viecKy: '剃頭',
      viecDich: '整容',
      token: '丁日',
      hanQ10: '74b',
      hanQ11: '15b',
      operation: '丁日忌剃頭亦不註宜整容',
      sourceJi: '忌月建月破劫煞災煞月煞月刑月厭丁日每月十二日十五日',
      condition: { loai: 'CAN_NGAY', can: 'DINH' },
      sourceText: '凡丁日忌剃頭亦不註宜整容',
    },
  ];
  if (rows[0]?.ketQuaDieuKienNgayNguon !== rows[1]?.ketQuaDieuKienNgayNguon) return false;
  return originals.every((one, i) => {
    const row = rows[i];
    return Boolean(
      row &&
      row.maKhoanQ10 === one.q10 &&
      row.maMucKyNguonQ11 === one.source &&
      row.maMucDichQ11 === one.target &&
      row.viecConKyHan === one.viecKy &&
      row.viecConDichKhongChuNenHan === one.viecDich &&
      row.chuDieuKienKyQ11Han === one.token &&
      row.trangHanQ10 === one.hanQ10 &&
      row.trangHanQ11 === one.hanQ11 &&
      row.trangVietQ10 === 835 &&
      row.chuThaoTacQ10Han === one.operation &&
      row.viTriThaoTacTrongKhoanQ10 === 1 &&
      one.sourceText.slice(
        row.viTriThaoTacTrongKhoanQ10,
        row.viTriThaoTacTrongKhoanQ10 + row.chuThaoTacQ10Han.length,
      ) === one.operation &&
      Number.isInteger(row.viTriTrongDoanKyQ11) &&
      row.viTriTrongDoanKyQ11 === one.sourceJi.lastIndexOf(one.token) &&
      one.sourceJi.slice(
        row.viTriTrongDoanKyQ11,
        row.viTriTrongDoanKyQ11 + row.chuDieuKienKyQ11Han.length,
      ) === one.token &&
      JSON.stringify(row.dieuKien) === JSON.stringify(one.condition) &&
      ['KHOP_DIEU_KIEN', 'KHONG_KHOP_DIEU_KIEN', 'CHUA_DU_CHUNG_CU'].includes(
        row.ketQuaDieuKienNgayNguon,
      ) &&
      row.phamVi === 'PC09_PC11_CHI_DOI_CHIEU_NGAY_VA_PHAM_VI_CHUA_PHO_CHU' &&
      row.duocPhepBoChuNen === false &&
      row.duocKetLuanNgay === false,
    );
  });
}

/** Both original-book sides must match and never claim annotation permission. */
function kiemTraLienHePC08Q10Q11(
  maMucNguon: string,
  scoped: readonly MenhDeCoPhamViQ11Api[],
  linked: readonly QuanHeNguonPhamViQ10Q11Api[],
): boolean {
  if (maMucNguon !== 'Q11:SECTION_56') return linked.length === 0;
  const original = '凡夘日忌穿井不註宜開渠壬日忌開渠不註宜穿井';
  const exact = [
    { q10: '夘日忌穿井不註宜開渠', source: '卯日止忌穿井', from: '穿井', to: '開渠' },
    { q10: '壬日忌開渠不註宜穿井', source: '壬日止忌開渠', from: '開渠', to: '穿井' },
  ];
  if (scoped.length !== 2 || linked.length !== 2) return false;
  return exact.every((expected, i) => {
    const r = linked[i];
    const q11 = scoped.find((item) => item.chuHanNguon === expected.source);
    if (!r || !q11) return false;
    return (
      r.maKhoanQ10 === 'Q10:PHO_CHU_08' &&
      r.maMucNguonQ11 === maMucNguon &&
      r.chuHanKhoanQ10 === expected.q10 &&
      original.slice(r.viTriTrongKhoanQ10, r.viTriTrongKhoanQ10 + r.chuHanKhoanQ10.length) ===
        r.chuHanKhoanQ10 &&
      r.chuHanMucQ11 === expected.source &&
      r.viTriTrongDoanKyQ11 === q11.viTriTrongDoan &&
      r.viecConNguonKyHan === expected.from &&
      r.viecConDichKhongChuNenHan === expected.to &&
      r.ketQuaDieuKienNguon === q11.ketQuaDieuKien &&
      r.duocPhepBoChuNen === false &&
      r.duocKetLuanNgay === false &&
      r.phamVi === 'Q10_PC08_CHI_CHUNG_CU_DIEU_KIEN_CHUA_PHO_CHU'
    );
  });
}

export async function layChungCuNguonQ11TheoNgay(
  ngayDanSu: string,
  maMucNguon?: string,
  muiGio = 'Asia/Ho_Chi_Minh',
  signal?: AbortSignal,
): Promise<ChungCuNgayQ11Api> {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(ngayDanSu)) {
    throw new Error('Ngày phải có định dạng YYYY-MM-DD');
  }
  const search = new URLSearchParams({ ngayDanSu, muiGio });
  if (maMucNguon) search.set('maMucNguon', maMucNguon);
  const response = await fetch('/book/volumes/11/day-source-evidence?' + search.toString(), {
    signal,
  });
  if (!response.ok) throw new Error(`Không tra được chứng cứ ngày (HTTP ${response.status})`);
  const result = (await response.json()) as ChungCuNgayQ11Api;
  if (
    result.ngayDanSu !== ngayDanSu ||
    result.muiGio !== muiGio ||
    result.phamVi !== 'CHUNG_CU_NGUON_GOC_Q11_CHUA_PHO_CHU_Q10' ||
    result.trangThaiKetLuan !== 'CHUA_DU_CHUNG_CU_KET_LUAN_THEO_SACH' ||
    result.duocKetLuanNgay !== false ||
    (result.phuChuThoVuongNguyetBieu !== undefined &&
      !kiemTraPhuChuThoVuongNguyetBieuQ20Q31(result.phuChuThoVuongNguyetBieu)) ||
    (result.bonYeuToNguonQ5ChoPC31 !== undefined &&
      !kiemTraQ5PC31NguonNgay(result.bonYeuToNguonQ5ChoPC31, ngayDanSu, muiGio)) ||
    (result.kyChuyenBietKhongHoaGiaiQ10 !== undefined &&
      !kiemTraKyKhongHoaGiaiQ10(result.kyChuyenBietKhongHoaGiaiQ10, ngayDanSu)) ||
    (result.binhThangHoiCanKyQ10 !== undefined &&
      !kiemTraBinhHoiQ10(result.binhThangHoiCanKyQ10, ngayDanSu)) ||
    (result.chiTietMucDaChon?.canBinhThangHoiQ10 !== undefined &&
      !kiemTraCanBinhHoiTheoViec(
        result.chiTietMucDaChon.canBinhThangHoiQ10,
        result.chiTietMucDaChon.maMucNguon,
        result.binhThangHoiCanKyQ10,
      )) ||
    (result.chiTietMucDaChon?.kyChuyenBietKhongHoaGiaiQ10 !== undefined &&
      !kiemTraKyKhongHoaGiaiTheoViecQ10(
        result.chiTietMucDaChon.kyChuyenBietKhongHoaGiaiQ10,
        result.chiTietMucDaChon.maMucNguon,
        result.kyChuyenBietKhongHoaGiaiQ10,
      )) ||
    !Array.isArray(result.mucCoChungCuTungRule) ||
    !Array.isArray(result.lienHeNgayCanChiQ10Q11) ||
    !kiemTraQuanHePC09PC11(result.lienHeNgayCanChiQ10Q11) ||
    !Array.isArray(result.mucCoCauPhamVi) ||
    !Array.isArray(result.mucCoKhoangTiet) ||
    JSON.stringify(result.mucCoKhoangTiet.map((x) => x.maMucNguon)) !==
      JSON.stringify(KHOANG_TIET_GOC_Q11.map((x) => x.ma)) ||
    result.mucCoKhoangTiet.some(
      (row, i) =>
        row.tenHan !== KHOANG_TIET_GOC_Q11[i]?.ten ||
        row.trangThai !== 'CHUNG_CU_KHOANG_CHUA_KHOA_TOAN_MENH_DE' ||
        row.duocKetLuanNgay !== false ||
        !['KHOP_DIEU_KIEN', 'KHONG_KHOP_DIEU_KIEN', 'CHUA_DU_CHUNG_CU'].includes(row.ketQuaKhoang),
    ) ||
    !Array.isArray(result.mucCoCauGhep) ||
    JSON.stringify(result.mucCoCauGhep.map((x) => x.maMucNguon)) !==
      JSON.stringify(CAU_GHEP_GOC_Q11.map((x) => x.ma)) ||
    result.mucCoCauGhep.some(
      (row, i) =>
        row.tenHan !== CAU_GHEP_GOC_Q11[i]?.han ||
        row.soCauGhep !== 1 ||
        row.trangThai !== 'CO_CAU_GHEP_CHUA_KHOA_TOAN_TU' ||
        row.duocKetLuanNgay !== false,
    ) ||
    !Array.isArray(result.mucDaKhoaTronNguonQ11) ||
    result.mucDaKhoaTronNguonQ11.length > 25 ||
    new Set(result.mucDaKhoaTronNguonQ11.map((x) => x.maMucNguon)).size !==
      result.mucDaKhoaTronNguonQ11.length ||
    result.mucDaKhoaTronNguonQ11.some(
      (row) =>
        originalNguonTronMucQ11[row.maMucNguon]?.name !== row.tenHan ||
        row.daKhoaTronNguonQ11 !== true ||
        row.duocKetLuanNgay !== false,
    ) ||
    result.mucCoCauPhamVi.some(
      (row) =>
        row.duocKetLuanNgay !== false ||
        row.trangThai !== 'CO_CAU_DIEU_KIEN_CON_CHUA_KHOA_NGU_NGHIA' ||
        !row.maMucNguon.startsWith('Q11:SECTION_') ||
        !Number.isInteger(row.soCauCoPhamVi) ||
        row.soCauCoPhamVi <= 0,
    ) ||
    !Array.isArray(result.maKhoanQ10BiChanNguon) ||
    !Number.isInteger(result.soMucChuaCoCrosswalk) ||
    result.mucCoChungCuTungRule.some(
      (row) => row.duocKetLuanNgay !== false || row.soDieuKienNenNguon + row.soDieuKienKyNguon <= 0,
    ) ||
    (result.ketQuaLuanSachTheoMuc !== undefined &&
      (maMucNguon
        ? !kiemTraOutcomeNguonQ11ChuaDuKetLuan(
            result.ketQuaLuanSachTheoMuc,
            maMucNguon,
            ngayDanSu,
            result.chiTietMucDaChon?.lyDoChuaDuKetLuan ?? [],
          )
        : result.ketQuaLuanSachTheoMuc !== null)) ||
    (maMucNguon && result.chiTietMucDaChon?.maMucNguon !== maMucNguon) ||
    (!maMucNguon && result.chiTietMucDaChon !== null) ||
    (result.chiTietMucDaChon &&
      (!kiemTraVetTronMucQ11(result.chiTietMucDaChon) ||
        Boolean(result.chiTietMucDaChon.chungNhanTronMenhDeNguon?.daKhoaToanBoMucQ11TrongNgay) !==
          result.mucDaKhoaTronNguonQ11.some(
            (x) => x.maMucNguon === result.chiTietMucDaChon!.maMucNguon,
          ))) ||
    (result.chiTietMucDaChon?.kyChuyenBietBoSungQ10TheoViec !== undefined &&
      !kiemTraKyChuyenBietBoSungQ10TheoViec(
        result.chiTietMucDaChon.kyChuyenBietBoSungQ10TheoViec,
        result.chiTietMucDaChon.maMucNguon,
      )) ||
    (result.chiTietMucDaChon?.phepCanSauDangGiaDinhQ10TheoViec !== undefined &&
      result.chiTietMucDaChon.loaiTruSauDangQ10TheoViec !== undefined &&
      JSON.stringify(result.chiTietMucDaChon.phepCanSauDangGiaDinhQ10TheoViec.loaiTru) !==
        JSON.stringify(result.chiTietMucDaChon.loaiTruSauDangQ10TheoViec)) ||
    (result.chiTietMucDaChon?.phepCanSauDangGiaDinhQ10TheoViec !== undefined &&
      !kiemTraPhepCanSauDangGiaDinhQ10TheoViec(
        result.chiTietMucDaChon.phepCanSauDangGiaDinhQ10TheoViec,
        ngayDanSu,
        muiGio,
        result.chiTietMucDaChon.maMucNguon,
      )) ||
    (result.chiTietMucDaChon?.loaiTruSauDangQ10TheoViec !== undefined &&
      !kiemTraLoaiTruSauDangQ10TheoViec(
        result.chiTietMucDaChon.loaiTruSauDangQ10TheoViec,
        ngayDanSu,
        muiGio,
        result.chiTietMucDaChon.maMucNguon,
      )) ||
    (result.chiTietMucDaChon?.khongChuNenQ10TheoViec !== undefined &&
      !kiemTraKhongChuNenQ10TheoViec(
        result.chiTietMucDaChon.khongChuNenQ10TheoViec,
        result.chiTietMucDaChon.maMucNguon,
      )) ||
    (result.chiTietMucDaChon &&
      (!Array.isArray(result.chiTietMucDaChon.lienHeKhongChuNenPC09PC11) ||
        JSON.stringify(result.chiTietMucDaChon.lienHeKhongChuNenPC09PC11) !==
          JSON.stringify(
            result.lienHeNgayCanChiQ10Q11.filter(
              (r) => r.maMucDichQ11 === result.chiTietMucDaChon!.maMucNguon,
            ),
          ))) ||
    (result.chiTietMucDaChon &&
      (!Array.isArray(result.chiTietMucDaChon.lienHeNguonQ10TheoViecCon) ||
        !kiemTraLienHePC08Q10Q11(
          result.chiTietMucDaChon.maMucNguon,
          result.chiTietMucDaChon.menhDeCoPhamVi,
          result.chiTietMucDaChon.lienHeNguonQ10TheoViecCon,
        ))) ||
    (result.chiTietMucDaChon &&
      (!kiemTraKhoangTietNguonQ11(
        result.chiTietMucDaChon.maMucNguon,
        ngayDanSu,
        result.chiTietMucDaChon.khoangTietNguonQ11,
      ) ||
        (result.chiTietMucDaChon.khoangTietNguonQ11 !== null &&
          (!result.chiTietMucDaChon.lyDoChuaDuKetLuan.includes(
            'Q11_NGUON_CO_KHOANG_TIET_KHI_CHUA_CO_ORACLE',
          ) ||
            result.mucCoKhoangTiet.find((x) => x.maMucNguon === result.chiTietMucDaChon!.maMucNguon)
              ?.ketQuaKhoang !== result.chiTietMucDaChon.khoangTietNguonQ11.ketQuaKhoang)))) ||
    (result.chiTietMucDaChon &&
      // Omission is NOT backward-compatible for the four Q5 source scopes:
      // missing the proof must fail closed instead of bypassing validation.
      !kiemTraRanhMauThuongQ5(
        result.chiTietMucDaChon.maMucNguon,
        ngayDanSu,
        result.chiTietMucDaChon.ranhMauThuongQ5 ?? null,
      )) ||
    (result.chiTietMucDaChon &&
      !kiemTraThuTuMauThuongQ10(
        result.chiTietMucDaChon.maMucNguon,
        ngayDanSu,
        result.chiTietMucDaChon.thuTuMauThuongQ10 ?? null,
        result.chiTietMucDaChon.ranhMauThuongQ5 ?? null,
        result.phuChuThoVuongNguyetBieu,
      )) ||
    (result.chiTietMucDaChon &&
      result.chiTietMucDaChon.gioiHanBatTuongQ4 !== undefined &&
      !kiemTraGioiHanBatTuongQ4(
        result.chiTietMucDaChon.maMucNguon,
        result.chiTietMucDaChon.gioiHanBatTuongQ4,
      )) ||
    (result.chiTietMucDaChon &&
      result.chiTietMucDaChon.phuDinhNghiMuaVuQ11 !== undefined &&
      !kiemTraPhuDinhNghiMuaVuQ11(
        result.chiTietMucDaChon.maMucNguon,
        result.chiTietMucDaChon.khoangTietNguonQ11,
        result.chiTietMucDaChon.phuDinhNghiMuaVuQ11,
      )) ||
    (result.chiTietMucDaChon &&
      (!kiemTraCauGhepNguonQ11(
        result.chiTietMucDaChon.maMucNguon,
        result.chiTietMucDaChon.menhDeToHop,
      ) ||
        (result.chiTietMucDaChon.menhDeToHop.length > 0 &&
          !result.chiTietMucDaChon.lyDoChuaDuKetLuan.includes(
            'Q11_NGUON_CO_TO_HOP_CHUA_CO_ORACLE',
          )))) ||
    (result.chiTietMucDaChon &&
      (!Array.isArray(result.chiTietMucDaChon.menhDeCoPhamVi) ||
        !kiemTraCauCoPhamViCuaMucQ11(
          result.chiTietMucDaChon.maMucNguon,
          result.chiTietMucDaChon.menhDeCoPhamVi,
        ) ||
        result.chiTietMucDaChon.menhDeCoPhamVi.some(
          (clause) =>
            clause.maMucNguon !== result.chiTietMucDaChon!.maMucNguon ||
            !['YI', 'JI'].includes(clause.phiaVanBanHan) ||
            !['止宜', '止忌'].includes(clause.dauHieuPhamVi) ||
            clause.duocKetLuanNgay !== false ||
            clause.phamVi !== 'CAU_HAN_CO_PHAM_VI_CHUA_KHOA_NGU_NGHIA_TOAN_MUC' ||
            !['KHOP_DIEU_KIEN', 'KHONG_KHOP_DIEU_KIEN', 'CHUA_DU_CHUNG_CU'].includes(
              clause.ketQuaDieuKien,
            ) ||
            !Number.isInteger(clause.viTriTrongDoan) ||
            clause.viTriTrongDoan < 0 ||
            !['襲爵受封', '開渠', '穿井', '補垣'].includes(clause.tenViecConHan) ||
            !/^(?:[甲乙丙丁戊己庚辛壬癸子丑寅卯辰巳午未申酉戌亥]日止忌(?:開渠|穿井)|止宜襲爵受封|止忌補垣)$/u.test(
              clause.chuHanNguon,
            ) ||
            !clause.chuHanNguon.endsWith(clause.tenViecConHan) ||
            (clause.dieuKien.loai !== 'CAN_NGAY' &&
              clause.dieuKien.loai !== 'CHI_NGAY' &&
              clause.dieuKien.loai !== 'CHUA_KHOA'),
        ))) ||
    (result.chiTietMucDaChon &&
      [
        ...result.chiTietMucDaChon.nenNguonTungRule,
        ...result.chiTietMucDaChon.kyNguonTungRule,
      ].some(
        (rule) =>
          !rule.chuHanCuaDieuKien ||
          rule.chuHanCuaDieuKien.maMucNguon !== result.chiTietMucDaChon!.maMucNguon ||
          rule.chuHanCuaDieuKien.tacDong !== rule.tacDong ||
          rule.chuHanCuaDieuKien.phamVi !== 'TRICH_CHU_NGUON_HAN_CHUA_PHAI_DU_PHEP_LUAN' ||
          !rule.chuHanCuaDieuKien.chuNguonHan ||
          !Number.isInteger(rule.chuHanCuaDieuKien.viTriTrongDoan) ||
          rule.chuHanCuaDieuKien.viTriTrongDoan < 0,
      )) ||
    (result.chiTietMucDaChon &&
      (result.chiTietMucDaChon.duocKetLuanNgay !== false ||
        !Array.isArray(result.chiTietMucDaChon.lyDoChuaDuKetLuan) ||
        !result.chiTietMucDaChon.lyDoChuaDuKetLuan.includes(
          'Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE',
        )))
  )
    throw new Error('Kết quả nguồn Q11 không xác nhận trạng thái chưa đủ kết luận');
  return result;
}

/** Cùng một tác phẩm Hiệp Kỷ, trạng thái nguồn lấy từ registry API. */
export interface QuyenCongKhaiApi {
  quyen: number;
  tenPhanHan: string;
  nhomMa: string;
  nhomViet: string;
  nhomHan: string;
  tapViet: 1 | 2;
  trangThaiKiemChung: 'CHUA_IMPLEMENT' | 'ORACLE_MOT_PHAN' | 'ORACLE_DAY_DU';
  phamViOracle?: string;
  nguonHan: 'KANRIPO_WYG' | 'WIKISOURCE_WYG_FALLBACK';
}
export interface NhomQuyenCongKhaiApi {
  ma: string;
  tenViet: string;
  tenHan: string;
  tuQuyen: number;
  denQuyen: number;
}
export interface DanhMucSachApi {
  tacPham: '欽定協紀辨方書';
  banChung: 'VIET_TAP_1_2_DOI_CHIEU_HAN_WYG';
  soQuyen: 36;
  soQuyenOracleMotPhan: number;
  soQuyenChuaImplement: number;
  soQuyenOracleDayDu: number;
  nhom: readonly NhomQuyenCongKhaiApi[];
  quyen: readonly QuyenCongKhaiApi[];
  nguonHanKanripoRevision: string;
  nguonHanQ14FallbackRevision?: string;
}

/** Mục lục Hán Q11 là dữ liệu nghiên cứu, không phải kết luận chọn ngày. */
export interface MucDungSuQ11Api {
  so: number;
  maMucNguon: string;
  tieuDeHan: string;
  tenHan: string;
  trangHanMoDau: string;
  coVerticalHienTai: boolean;
  maVerticalHienTai?: string;
}

export interface DanhMucDungSuQ11Api {
  quyen: 11;
  loai: 'MUC_LUC_NGUON_KHONG_PHAI_RULE_CHON_NGAY';
  soMuc: number;
  soMucCoVertical: number;
  soMucChuaCoVertical: number;
  muc: readonly MucDungSuQ11Api[];
}

export async function layDanhMucDungSuQ11(signal?: AbortSignal): Promise<DanhMucDungSuQ11Api> {
  const response = await fetch('/book/volumes/11/sections', { signal });
  if (!response.ok) throw new Error(`Không tải được mục lục Q11 (HTTP ${response.status})`);
  const data = (await response.json()) as DanhMucDungSuQ11Api;
  if (
    data.quyen !== 11 ||
    data.loai !== 'MUC_LUC_NGUON_KHONG_PHAI_RULE_CHON_NGAY' ||
    data.soMuc !== 73 ||
    data.muc?.length !== 73 ||
    data.soMucCoVertical + data.soMucChuaCoVertical !== 73 ||
    data.muc.filter((m) => m.coVerticalHienTai).length !== data.soMucCoVertical
  )
    throw new Error('Mục lục Q11 không khớp 73 sections nguyên thư');
  xacNhanDanhMucQ11TuApi(data);
  return data;
}

export async function layDanhMucHiepKy(signal?: AbortSignal): Promise<DanhMucSachApi> {
  const response = await fetch('/book/volumes', { signal });
  if (!response.ok) {
    throw new Error(`Không tải được danh mục nguồn (HTTP ${response.status})`);
  }
  const data = (await response.json()) as DanhMucSachApi;
  // Defensive check: public UI does not claim 36 volumes if the API is incomplete.
  if (
    data.soQuyen !== 36 ||
    data.quyen?.length !== 36 ||
    data.nhom?.length !== 12 ||
    data.soQuyenOracleMotPhan + data.soQuyenChuaImplement + data.soQuyenOracleDayDu !== 36 ||
    data.quyen.filter((entry) => entry.trangThaiKiemChung === 'ORACLE_MOT_PHAN').length !==
      data.soQuyenOracleMotPhan ||
    data.quyen.filter((entry) => entry.trangThaiKiemChung === 'CHUA_IMPLEMENT').length !==
      data.soQuyenChuaImplement ||
    data.quyen.filter((entry) => entry.trangThaiKiemChung === 'ORACLE_DAY_DU').length !==
      data.soQuyenOracleDayDu
  ) {
    throw new Error('Danh mục nguồn không khớp phiên bản Hiệp Kỷ đã kiểm');
  }
  return data;
}
