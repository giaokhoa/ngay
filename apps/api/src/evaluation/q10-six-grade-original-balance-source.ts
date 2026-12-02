import { DiaChi } from '../calendar/domain/earthly-branch';
import {
  layHaiViDuChuyenKyTheoViecQ10,
  type ViDuChuyenKyRiengViecGocQ10,
} from './q10-scoped-special-taboo-source';
import { ThapNhiTruc } from '../calendar/domain/twelve-officer';
import { tinhThapNhiTruc } from '../calendar/twelve-officer';

/**
 * Original Hán Q10 WYG_010-33b..34a: six grades after the author
 * EXPLICITLY EXCLUDES 建破 etc. and 專忌 days from this classification.
 *
 * This is a lexical interpretation matrix, not a tier selector and
 * NOT an algorithm comparing auspicious/inauspicious day factors.
 * In particular, 遇德 is NOT a synonym for any single modern star,
 * and it never overrides the Q10 special per-activity 遇德猶忌 cases.
 *
 * Pinned source Q10 KR3g0051_010.txt SHA256:
 * 48327766b9f9b1acaaac986e7f86a653d06a15e532d835dce9316ef40d8acdd5
 * Original Vietnamese T1 introduction explains graded balancing but is
 * NOT falsely cited as a verbatim Vietnamese Q10 six-grade paragraph.
 */

export type BacCanCatHungNguonQ10 =
  | 'THUONG_GI_THANG_HUNG'
  | 'THUONG_THU_GI_DU_SUC_CHONG_HUNG'
  | 'TRUNG_GI_KHONG_DU_SUC_CHONG_HUNG'
  | 'TRUNG_THU_HUNG_THANG_GI'
  | 'HA_HUNG_LAI_GAP_HUNG'
  | 'HA_NHAT_HUNG_CHONG_DAI_HUNG';

export type NghiaChuNguonQ10 =
  | 'TU_NEN_KHONG_TU_KY'
  | 'TU_NEN_LAN_TU_KY'
  | 'TU_KY_KHONG_TU_NEN'
  | 'MOI_VIEC_DEU_KY'
  | 'CHUA_CO_CA_MENH_DE_RIENG_KHI_KHONG_GAP_DUC';

/**
 * This pair is SOURCE TEXT semantics, *not* annotated Yi/Ji on an actual
 * civil day. The final grade has no separate 不遇 clause; do NOT invent it.
 */
export interface HangSauDangCanBangQ10 {
  bac: BacCanCatHungNguonQ10;
  chuHanChinhXac: string;
  viTriTrongNguonHan: number;
  khiGapDuc: NghiaChuNguonQ10;
  khiKhongGapDuc: NghiaChuNguonQ10;
  phamVi: 'CHI_GIAI_NGHIA_CHU_NGUON_Q10_KHONG_LUAN_NGAY';
  duocPhepGanDangChoNgay: false;
  duocPhepPhoChu: false;
}

export interface ChungCuSauDangCanBangGocQ10 {
  maNguon: 'Q10:COMMENTARY_SIX_GRADES_WYG_010-33b..34a';
  trangHan: readonly ['33b', '34a'];
  /** These excluded cases cannot be smuggled into a generic six-grade rule. */
  ngoaiPhamViNguonHan: '除建破等日條例簡易及專忌之日無庸分别';
  /** Only TWO expressly named source examples, scoped by action.
   * This is not an exhaustive list or a civil-day special-taboo oracle.
   */
  haiViDuChuyenKyTheoViec: readonly Readonly<ViDuChuyenKyRiengViecGocQ10>[];
  chuaKhoaToanBoChuyenKyTheoViec: true;
  cauKhungSauDangHan: '餘分為六等';
  /** No source permission to classify an actual day as one of these six. */
  ketQuaPhanDangTrongNgay: 'CHUA_CO_ORACLE_XAC_DINH_MOT_TRONG_SAU_DANG';
  ketQuaDucNgayTheoNguon: 'CHUA_CO_ORACLE_DUC_AP_DUNG_CHO_SAU_DANG';
  cauNguonNghiepVu: readonly HangSauDangCanBangQ10[];
  /** Source does not say what happens to a specific activity with a
   * separately verified special taboo/De-still-Ji exception. */
  chuaKhoaNgoaiLeTheoViec: true;
  duocPhepPhoChu: false;
  duocKetLuanNgay: false;
}

export const LOI_DAN_SAU_DANG_Q10_HAN =
  '除建破等日條例簡易及專忌之日無庸分别外餘分為六等' +
  '其上吉足勝凶從宜不從忌' +
  '上次吉足抵凶遇德從宜不從忌不遇從宜亦從忌' +
  '中等吉不抵凶遇德則吉勝從宜不從忌不遇從忌不從宜' +
  '中次凶勝於吉遇德始相抵從宜亦從忌不遇從忌不從宜' +
  '其下凶又逢凶遇德從忌不從宜不遇諸事皆忌' +
  '最下凶叠大凶遇德仍諸事皆忌';

const CHU_SAU_DANG: readonly Readonly<
  Pick<HangSauDangCanBangQ10, 'bac' | 'chuHanChinhXac' | 'khiGapDuc' | 'khiKhongGapDuc'>
>[] = Object.freeze([
  {
    bac: 'THUONG_GI_THANG_HUNG',
    chuHanChinhXac: '其上吉足勝凶從宜不從忌',
    khiGapDuc: 'TU_NEN_KHONG_TU_KY',
    khiKhongGapDuc: 'TU_NEN_KHONG_TU_KY',
  },
  {
    bac: 'THUONG_THU_GI_DU_SUC_CHONG_HUNG',
    chuHanChinhXac: '上次吉足抵凶遇德從宜不從忌不遇從宜亦從忌',
    khiGapDuc: 'TU_NEN_KHONG_TU_KY',
    khiKhongGapDuc: 'TU_NEN_LAN_TU_KY',
  },
  {
    bac: 'TRUNG_GI_KHONG_DU_SUC_CHONG_HUNG',
    chuHanChinhXac: '中等吉不抵凶遇德則吉勝從宜不從忌不遇從忌不從宜',
    khiGapDuc: 'TU_NEN_KHONG_TU_KY',
    khiKhongGapDuc: 'TU_KY_KHONG_TU_NEN',
  },
  {
    bac: 'TRUNG_THU_HUNG_THANG_GI',
    chuHanChinhXac: '中次凶勝於吉遇德始相抵從宜亦從忌不遇從忌不從宜',
    khiGapDuc: 'TU_NEN_LAN_TU_KY',
    khiKhongGapDuc: 'TU_KY_KHONG_TU_NEN',
  },
  {
    bac: 'HA_HUNG_LAI_GAP_HUNG',
    chuHanChinhXac: '其下凶又逢凶遇德從忌不從宜不遇諸事皆忌',
    khiGapDuc: 'TU_KY_KHONG_TU_NEN',
    khiKhongGapDuc: 'MOI_VIEC_DEU_KY',
  },
  {
    bac: 'HA_NHAT_HUNG_CHONG_DAI_HUNG',
    chuHanChinhXac: '最下凶叠大凶遇德仍諸事皆忌',
    khiGapDuc: 'MOI_VIEC_DEU_KY',
    // The ORIGINAL sentence mentions only 遇德仍諸事皆忌.
    // Do NOT invent a separate 不遇 statement in this source schema.
    khiKhongGapDuc: 'CHUA_CO_CA_MENH_DE_RIENG_KHI_KHONG_GAP_DUC',
  },
]);

/**
 * Source-only exclusion from Q10's six-grade commentary:
 * 除建破等日條例簡易及專忌之日無庸分别外餘分為六等.
 *
 * A source-verified Q4 建/破 officer on an entire stable civil day is a
 * SUFFICIENT reason to EXCLUDE the generic six-grade route. Other officers
 * are UNKNOWN because 等日 and 專忌 may exclude additional cases. A day
 * crossing a month-changing Jie is UNKNOWN even if noon shows 建/破.
 * No day grade, Đức result, annotated Yi/Ji or final date is licensed.
 */
export interface ChungCuLoaiTruSauDangKienPhaQ10 {
  nguonQ10: 'WYG_010-33b..34a';
  nguonQ4: 'Q4:建除十二神';
  trucTaiGiuaNgay: ThapNhiTruc;
  coGiaoTietDoiChiThang: boolean;
  ketQuaLoaiTru: 'DA_CHUNG_MINH_NGOAI_SAU_DANG_DO_KIEN_PHA' | 'CHUA_DU_CHUNG_CU';
  vanConCacTruongHopEtcVaChuyenKy: true;
  duocPhepGanDangChoNgay: false;
  duocPhepPhoChu: false;
  duocKetLuanNgay: false;
}

export function doiChieuLoaiTruKienPhaSauDangQ10(
  chiThangTaiGiuaNgay: DiaChi,
  chiNgay: DiaChi,
  trucTaiGiuaNgay: ThapNhiTruc,
  coGiaoTietDoiChiThang: boolean,
): Readonly<ChungCuLoaiTruSauDangKienPhaQ10> {
  if (trucTaiGiuaNgay !== tinhThapNhiTruc(chiThangTaiGiuaNgay, chiNgay)) {
    throw new Error('Q10 sáu đẳng: Trực ngày trái công thức Q4 Kiến trừ');
  }
  return {
    nguonQ10: 'WYG_010-33b..34a',
    nguonQ4: 'Q4:建除十二神',
    trucTaiGiuaNgay,
    coGiaoTietDoiChiThang,
    ketQuaLoaiTru:
      !coGiaoTietDoiChiThang &&
      (trucTaiGiuaNgay === ThapNhiTruc.KIEN || trucTaiGiuaNgay === ThapNhiTruc.PHA)
        ? 'DA_CHUNG_MINH_NGOAI_SAU_DANG_DO_KIEN_PHA'
        : 'CHUA_DU_CHUNG_CU',
    vanConCacTruongHopEtcVaChuyenKy: true,
    duocPhepGanDangChoNgay: false,
    duocPhepPhoChu: false,
    duocKetLuanNgay: false,
  };
}

/** Book-source only. This function takes NO day, factor, virtue or grade
 * input because original Q10's actual source-weighting and exclusions
 * have NOT been reconstructed as independently admissible day oracles.
 */
export function lapChungCuSauDangNguonQ10(): Readonly<ChungCuSauDangCanBangGocQ10> {
  const preamble = '除建破等日條例簡易及專忌之日無庸分别';
  const six = '餘分為六等';
  if (
    !LOI_DAN_SAU_DANG_Q10_HAN.startsWith(preamble + '外' + six) ||
    CHU_SAU_DANG.length !== 6 ||
    new Set(CHU_SAU_DANG.map((r) => r.bac)).size !== 6
  ) {
    throw new Error('Q10 sáu đẳng không khớp phạm vi và sáu cấp từ WYG_010-33b..34a');
  }
  let start = preamble.length + 1 + six.length;
  const rows: HangSauDangCanBangQ10[] = [];
  for (const row of CHU_SAU_DANG) {
    const pos = LOI_DAN_SAU_DANG_Q10_HAN.indexOf(row.chuHanChinhXac);
    if (pos !== start) {
      throw new Error('Q10 sáu đẳng Hán thiếu câu hoặc sai thứ tự chữ gốc');
    }
    start += row.chuHanChinhXac.length;
    rows.push({
      ...row,
      viTriTrongNguonHan: pos,
      phamVi: 'CHI_GIAI_NGHIA_CHU_NGUON_Q10_KHONG_LUAN_NGAY',
      duocPhepGanDangChoNgay: false,
      duocPhepPhoChu: false,
    });
  }
  if (start !== LOI_DAN_SAU_DANG_Q10_HAN.length) {
    throw new Error('Q10 sáu đẳng có chữ dư hoặc thiếu trước lời kết');
  }
  return {
    maNguon: 'Q10:COMMENTARY_SIX_GRADES_WYG_010-33b..34a',
    trangHan: ['33b', '34a'],
    ngoaiPhamViNguonHan: preamble,
    haiViDuChuyenKyTheoViec: layHaiViDuChuyenKyTheoViecQ10(),
    chuaKhoaToanBoChuyenKyTheoViec: true,
    cauKhungSauDangHan: six,
    ketQuaPhanDangTrongNgay: 'CHUA_CO_ORACLE_XAC_DINH_MOT_TRONG_SAU_DANG',
    ketQuaDucNgayTheoNguon: 'CHUA_CO_ORACLE_DUC_AP_DUNG_CHO_SAU_DANG',
    cauNguonNghiepVu: rows,
    chuaKhoaNgoaiLeTheoViec: true,
    duocPhepPhoChu: false,
    duocKetLuanNgay: false,
  };
}
