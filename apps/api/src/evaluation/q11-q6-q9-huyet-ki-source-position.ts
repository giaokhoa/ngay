import { DIA_CHI_THEO_THU_TU, DiaChi } from '../calendar/domain/earthly-branch';
import { YeuToNgay } from '../factors/domain/day-factor';
import { MaYeuTo } from '../factors/domain/factor-code';
import { DINH_NGHIA_CAC_THAN_TE_TU_QUYEN_6 } from '../factors/q6-ritual-factor-definitions';
import { LoaiNguon } from '../sources/source-reference';

/**
 * Q6/Q9 source POSITION, NOT a global renaming of the positive 續世
 * factor to the negative 血忌 factor.
 *
 * Directly inspected:
 *  - Việt T1 Q6 printed p522/PDF529: "TỤC THẾ / Huyết Kị" and 12-cell diagram;
 *  - Việt T1 Q9 printed p747/PDF754: original table's actual line
 *    "Tục thế - Huyết kị" under 月建陰陽順行六時;
 *  - Hán Q6 WYG_006-2b: 續世(血忌/) original parenthesized label;
 *    WYG_006-44b..45a: 歴例曰續世者正月丑二月未...
 *  - Hán Q10 WYG_010-63a..63b: independent 血忌 忌針刺 與德合赦願併猶忌;
 *  - Hán Q11 WYG_011-16b: 針刺 忌血支血忌.
 *
 * Two names share the same MONTH/DAY position in the original Q9
 * table; their ACTIVITY-SPECIFIC Yi/Ji are distinct in Q10. Consequently
 * never add "血忌" to the global TUC_THE aliases or invent a raw Ji
 * factor for other activities. Only the Q11 §38 original source clause
 * may compare the position here; Q10 balancing/annotations remain CLOSED.
 */
const Q9_CHI_NGAY_HUYET_KI_THEO_CHI_THANG: Readonly<Record<DiaChi, DiaChi>> = Object.freeze({
  [DiaChi.DAN]: DiaChi.SUU, // January solar-month / Dần
  [DiaChi.MAO]: DiaChi.MUI,
  [DiaChi.THIN]: DiaChi.DAN,
  [DiaChi.TI]: DiaChi.THAN,
  [DiaChi.NGO]: DiaChi.MAO,
  [DiaChi.MUI]: DiaChi.DAU,
  [DiaChi.THAN]: DiaChi.THIN,
  [DiaChi.DAU]: DiaChi.TUAT,
  [DiaChi.TUAT]: DiaChi.TI,
  [DiaChi.HOI]: DiaChi.HOI,
  [DiaChi.TY]: DiaChi.NGO,
  [DiaChi.SUU]: DiaChi.TY,
});

export type KetQuaViTriHuyetKiQ6Q9 = 'KHOP_DIEU_KIEN' | 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';

export function layBangViTriHuyetKiQ9DaKhoa(): Readonly<Record<DiaChi, DiaChi>> {
  return Q9_CHI_NGAY_HUYET_KI_THEO_CHI_THANG;
}

/**
 * Whole LOCAL CIVIL DATE source-day predicate. A Jie that changes the
 * month branch in that date invalidates both positive AND negative claims.
 *
 * Whenever factors are passed (from ONE existing Q10/Q11 factor pass),
 * verify that original positive Q6 續世 has exactly the same date
 * POSITION and exact verified Q6 bilingual refs. Source positional match
 * is NOT a transfer of positive/negative effects across uses.
 */
export function doiChieuViTriHuyetKiQ6Q9ChoMuc38(
  chiThangTheoTiet: DiaChi | undefined,
  chiNgay: DiaChi | undefined,
  ngayKhongGiaoTietDoiChiThang: boolean,
  yeuToNguon?: readonly YeuToNgay[],
): KetQuaViTriHuyetKiQ6Q9 {
  const defs = DINH_NGHIA_CAC_THAN_TE_TU_QUYEN_6.filter((x) => x.ma === MaYeuTo.TUC_THE);
  const entry = defs[0];
  if (
    defs.length !== 1 ||
    !entry ||
    entry.nguon.length !== 2 ||
    !entry.nguon.every((ref) => ref.daXacMinh && ref.quyen === 6 && ref.tenGoc === '續世') ||
    !entry.nguon.some(
      (ref) => ref.loaiNguon === LoaiNguon.BAN_VIET && ref.tap === 1 && ref.trang === 522,
    ) ||
    !entry.nguon.some(
      (ref) => ref.loaiNguon === LoaiNguon.HAN_BAN && ref.ghiChu?.includes('WYG_006-44b..45a'),
    ) ||
    DIA_CHI_THEO_THU_TU.some(
      (month) =>
        entry.chiNgayTheoChiThang[month]?.length !== 1 ||
        entry.chiNgayTheoChiThang[month]?.[0] !== Q9_CHI_NGAY_HUYET_KI_THEO_CHI_THANG[month],
    )
  ) {
    throw new Error('Q11 §38 Huyết Kị: vị trí Q9 không khớp Q6 續世 trong hai chứng bản');
  }

  if (!chiThangTheoTiet || !chiNgay || !ngayKhongGiaoTietDoiChiThang) return 'CHUA_DU_CHUNG_CU';

  const expected = Q9_CHI_NGAY_HUYET_KI_THEO_CHI_THANG[chiThangTheoTiet] === chiNgay;

  if (yeuToNguon) {
    const raw = yeuToNguon.filter((x) => x.ma === MaYeuTo.TUC_THE);
    if (
      raw.length > 1 ||
      (raw.length === 1) !== expected ||
      (raw.length === 1 && JSON.stringify(raw[0]?.nguon) !== JSON.stringify(entry.nguon))
    ) {
      throw new Error('Q11 §38 Huyết Kị: nguồn Q9 và Tục Thế Q6 cùng vị trí bị sửa sai');
    }
  }

  return expected ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN';
}
