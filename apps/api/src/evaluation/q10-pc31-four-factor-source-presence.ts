import { DiaChi, DIA_CHI_THEO_THU_TU } from '../calendar/domain/earthly-branch';
import { ThienCan, THIEN_CAN_THEO_THU_TU } from '../calendar/domain/heavenly-stem';
import { tinhMuaTheoChiThang } from '../calendar/season';
import { YeuToNgay } from '../factors/domain/day-factor';
import { MaYeuTo } from '../factors/domain/factor-code';
import {
  DINH_NGHIA_THIEN_XA,
  DINH_NGHIA_THIEN_NGUYEN,
} from '../factors/fixed-seasonal-factor-definitions';
import { DINH_NGHIA_YEU_TO_THEO_CAN_NGAY } from '../factors/monthly-stem-factor-definitions';
import { HAN_CORPUS_MANIFEST } from '../sources/han-source-manifest';
import { LoaiNguon } from '../sources/source-reference';
import { KetQuaDieuKienNguon } from './source-condition';

/** This is a Q5 factor-PRESENCE WITNESS for further Q10 PC31 study.
 * The literal PC31 徳合與赦願所㑹之辰 is UNRESOLVED: this code does NOT
 * equate 徳合 with either one source glyph, nor define the AND/OR grammar
 * between 赦 and 願. Source Q5 Hán 12b/14b/20b/23b and Việt I
 * pp398/400/407/411 identify four SEPARATE factors, never a Ji waiver.
 */
const KEYS = [
  { ma: MaYeuTo.THIEN_DUC_HOP, tenGoc: '天德合', page: 398, q5Folio: 'WYG_005-12b' },
  { ma: MaYeuTo.NGUYET_DUC_HOP, tenGoc: '月德合', page: 400, q5Folio: 'WYG_005-14b' },
  { ma: MaYeuTo.THIEN_XA, tenGoc: '天赦', page: 407, q5Folio: 'WYG_005-20b' },
  { ma: MaYeuTo.THIEN_NGUYEN, tenGoc: '天願', page: 411, q5Folio: 'WYG_005-23b' },
] as const;

type MaQ5PC31 = (typeof KEYS)[number]['ma'];
export interface ChungCuBonYeuToQ5PC31 {
  maKhoan: 'Q10:PHO_CHU_31';
  chiThangTheoTiet: DiaChi;
  canChiNgay: Readonly<{ can: ThienCan; chi: DiaChi }>;
  /** Each source god remains DISTINCT; presence does not parse Q10 grammar. */
  cacYeuTo: readonly {
    ma: MaQ5PC31;
    tenGoc: string;
    folioHanQ5: string;
    trangVietQ5: number;
    /** False in Q5's four 4-仲 months: only a direction, not a day stem. */
    coPhepDocNgayNguonQ5: boolean;
    ketQuaDieuKien: KetQuaDieuKienNguon;
  }[];
  tinhTrangPhepDongHoi: 'CHUA_XAC_DINH_Y_NGHIA_DUC_HOP_CUNG_XA_NGUYEN_TU_Q10';
  duocXacNhanDongHoiTheoQ10: false;
  duocBoTatCaKy: false;
  duocKetLuanNgay: false;
  phamVi: 'Q5_BON_YEU_TO_NGUON_Q10_PC31_CHUA_KHOA_DONG_HOI';
}

function kiemTraNguonBonYeuTo(): void {
  const corpus = HAN_CORPUS_MANIFEST.find((x) => x.quyen === 5);
  const stem = DINH_NGHIA_YEU_TO_THEO_CAN_NGAY;
  const thien = stem.find((x) => x.ma === MaYeuTo.THIEN_DUC_HOP);
  const nguyet = stem.find((x) => x.ma === MaYeuTo.NGUYET_DUC_HOP);
  if (
    !corpus ||
    corpus.sha256 !== '93e4a01b085403bd50da4f1efdd107bab4e39a3b1e2247acb958e87dc51eb9c4' ||
    corpus.tep !== 'KR3g0051_005.txt' ||
    !thien ||
    !nguyet ||
    DINH_NGHIA_THIEN_XA.ma !== MaYeuTo.THIEN_XA ||
    DINH_NGHIA_THIEN_NGUYEN.ma !== MaYeuTo.THIEN_NGUYEN ||
    KEYS.map((k) => k.page).join(',') !== '398,400,407,411' ||
    KEYS.map((k) => k.tenGoc).join(',') !== '天德合,月德合,天赦,天願'
  )
    throw new Error('Q10 PC31: chứng thư 4 yếu tố Q5 bị sửa');
}

/** Consumes a previously computed ONE-pass day factor snapshot. The four
 * source definitions are checked against its contents, rejecting forged
 * absence/presence instead of trusting a missing factor as FALSE.
 * Solar-term month-changing Jie => all predicates UNKNOWN for a whole day.
 */
export function doiChieuBonYeuToNguonQ5ChoPC31(
  chiThangTheoTiet: DiaChi,
  canChiNgay: Readonly<{ can: ThienCan; chi: DiaChi }>,
  coGiaoTietDoiThang: boolean | undefined,
  snapshot: readonly YeuToNgay[],
): Readonly<ChungCuBonYeuToQ5PC31> {
  kiemTraNguonBonYeuTo();
  if (
    !DIA_CHI_THEO_THU_TU.includes(chiThangTheoTiet) ||
    !DIA_CHI_THEO_THU_TU.includes(canChiNgay.chi) ||
    !THIEN_CAN_THEO_THU_TU.includes(canChiNgay.can)
  )
    throw new Error('Q10 PC31: Chi tháng/Can Chi ngày không hợp lệ');

  const source = DINH_NGHIA_YEU_TO_THEO_CAN_NGAY;
  const thien = source.find((x) => x.ma === MaYeuTo.THIEN_DUC_HOP)!;
  const nguyet = source.find((x) => x.ma === MaYeuTo.NGUYET_DUC_HOP)!;
  const season = tinhMuaTheoChiThang(chiThangTheoTiet);
  const expected: Readonly<Record<MaQ5PC31, boolean>> = {
    [MaYeuTo.THIEN_DUC_HOP]: thien.canNgayTheoChiThang[chiThangTheoTiet] === canChiNgay.can,
    [MaYeuTo.NGUYET_DUC_HOP]: nguyet.canNgayTheoChiThang[chiThangTheoTiet] === canChiNgay.can,
    [MaYeuTo.THIEN_XA]:
      DINH_NGHIA_THIEN_XA.canChiNgayTheoMua[season].can === canChiNgay.can &&
      DINH_NGHIA_THIEN_XA.canChiNgayTheoMua[season].chi === canChiNgay.chi,
    [MaYeuTo.THIEN_NGUYEN]:
      DINH_NGHIA_THIEN_NGUYEN.canChiNgayTheoChiThang[chiThangTheoTiet].can === canChiNgay.can &&
      DINH_NGHIA_THIEN_NGUYEN.canChiNgayTheoChiThang[chiThangTheoTiet].chi === canChiNgay.chi,
  };
  const cacYeuTo = KEYS.map((k) => {
    const matched = snapshot.filter((x) => x.ma === k.ma);
    if (matched.length > 1) throw new Error(`Q10 PC31: mạo danh trùng thần ${k.ma}`);
    if (matched.length === 1) {
      const refs = matched[0]!.nguon;
      const viet = refs.find((x) => x.loaiNguon === LoaiNguon.BAN_VIET);
      const han = refs.find((x) => x.loaiNguon === LoaiNguon.HAN_BAN);
      if (
        refs.length !== 2 ||
        viet?.quyen !== 5 ||
        viet.tap !== 1 ||
        viet.trang !== k.page ||
        viet.tenGoc !== k.tenGoc ||
        viet.daXacMinh !== true ||
        han?.quyen !== 5 ||
        han.tenGoc !== k.tenGoc ||
        han.daXacMinh !== true
      )
        throw new Error(`Q10 PC31: sai chứng thư Việt/Hán yếu tố ${k.ma}`);
    }
    // Hán Q5 WYG_005-12b/13a and Việt Tập I printed pp398–399:
    // 四仲之月天徳居四維故無合也. Four original cells describe
    // directions, not a testable day-stem. Absence is NOT a Q5 Ji/Yi
    // source-negative here; mirror Q11's coPhepDocNgay=false.
    const coPhepDocNgayNguonQ5 =
      k.ma !== MaYeuTo.THIEN_DUC_HOP || thien.canNgayTheoChiThang[chiThangTheoTiet] !== undefined;
    if (!coPhepDocNgayNguonQ5 && matched.length !== 0)
      throw new Error('Q10 PC31: unexpected day factor for directional TianDucHop');
    const ketQuaDieuKien: KetQuaDieuKienNguon =
      coGiaoTietDoiThang !== false || !coPhepDocNgayNguonQ5
        ? 'CHUA_DU_CHUNG_CU'
        : matched.length === 1
          ? 'KHOP_DIEU_KIEN'
          : 'KHONG_KHOP_DIEU_KIEN';
    if (coGiaoTietDoiThang === false && (matched.length === 1) !== expected[k.ma])
      throw new Error(`Q10 PC31: kho yếu tố ngày không khớp Q5 ${k.ma}`);
    return {
      ma: k.ma,
      tenGoc: k.tenGoc,
      folioHanQ5: k.q5Folio,
      trangVietQ5: k.page,
      coPhepDocNgayNguonQ5,
      ketQuaDieuKien,
    };
  });
  return {
    maKhoan: 'Q10:PHO_CHU_31',
    chiThangTheoTiet,
    canChiNgay,
    cacYeuTo,
    tinhTrangPhepDongHoi: 'CHUA_XAC_DINH_Y_NGHIA_DUC_HOP_CUNG_XA_NGUYEN_TU_Q10',
    duocXacNhanDongHoiTheoQ10: false,
    duocBoTatCaKy: false,
    duocKetLuanNgay: false,
    phamVi: 'Q5_BON_YEU_TO_NGUON_Q10_PC31_CHUA_KHOA_DONG_HOI',
  };
}
