import { DIA_CHI_THEO_THU_TU, DiaChi } from '../calendar/domain/earthly-branch';
import { ThapNhiTruc } from '../calendar/domain/twelve-officer';
import { tinhThapNhiTruc } from '../calendar/twelve-officer';
import { LoaiNguon, ThamChieuNguon } from '../sources/source-reference';
import { YeuToNgay } from './domain/day-factor';
import { MaYeuTo } from './domain/factor-code';
import { DINH_NGHIA_NGUYET_PHA } from './monthly-break-definition';

/**
 * Cross-volume Q4/Q10/Q20 月破, deliberately NOT in the pure Q4
 * officer-source registry. Q4 WYG_004-26b defines opposition to 月建;
 * Q20 WYG_019-2a + Việt T2 printed p311 independently pin month Dần/申.
 * Q10 WYG_010-29a..30b retains distinct Yi/Ji/exception semantics.
 *
 * This SOURCE FACT checker never decides whether a use is prohibited:
 * Q10 explicitly has exceptions and combinations, so Q11 raw source
 * witnesses may NOT be promoted straight into an annotation verdict.
 */
export interface DacTaNguyetPhaLienQuyenQ11 {
  ma: MaYeuTo.NGUYET_PHA;
  tenHan: '月破';
  phuongPhap: 'CHONG_CHI_THANG_THEO_NGUYET_BIEU';
  nguon: readonly ThamChieuNguon[];
}

export function layDacTaNguyetPhaLienQuyenQ11(ma: MaYeuTo): DacTaNguyetPhaLienQuyenQ11 | null {
  return ma === MaYeuTo.NGUYET_PHA
    ? {
        ma,
        tenHan: '月破',
        phuongPhap: 'CHONG_CHI_THANG_THEO_NGUYET_BIEU',
        nguon: DINH_NGHIA_NGUYET_PHA.nguon,
      }
    : null;
}

function kiemTraBoNguonNguyetPha(refs: readonly ThamChieuNguon[]): boolean {
  // 3 matching anchors in the existing source definition are deliberate:
  // the factor's Hán Q10 identity is NOT a permission to use Q10's
  // complex 月破 Yi/Ji clauses as simple Q11 original-taboo assertions.
  return (
    refs.length === 3 &&
    refs.every((ref) => ref.tenGoc === '月破' && ref.daXacMinh) &&
    refs.some(
      (ref) =>
        ref.loaiNguon === LoaiNguon.BAN_VIET &&
        ref.tap === 2 &&
        ref.quyen === 20 &&
        ref.trang === 311 &&
        ref.muc === 'Nguyệt biểu tháng Giêng',
    ) &&
    refs.some(
      (ref) =>
        ref.loaiNguon === LoaiNguon.HAN_BAN && ref.quyen === 10 && ref.muc === '月破〈大耗〉',
    ) &&
    refs.some(
      (ref) => ref.loaiNguon === LoaiNguon.HAN_BAN && ref.quyen === 20 && ref.muc === '月表一',
    )
  );
}

export interface ChungCuNguyetPhaLienQuyenQ11 {
  coYeuTo: boolean;
  nguonYeuTo: readonly ThamChieuNguon[];
  daKhoaNguon: boolean;
}

export function kiemTraNguyetPhaTheoNguyetBieuQ20(
  spec: Readonly<DacTaNguyetPhaLienQuyenQ11>,
  yeuTo: readonly YeuToNgay[],
  chiThang: DiaChi,
  chiNgay: DiaChi,
): ChungCuNguyetPhaLienQuyenQ11 {
  if (spec.ma !== MaYeuTo.NGUYET_PHA || spec.tenHan !== '月破') {
    throw new Error('Nguồn Nguyệt Phá Q20 sai định danh');
  }
  const i = DIA_CHI_THEO_THU_TU.indexOf(chiThang);
  if (i < 0 || !DIA_CHI_THEO_THU_TU.includes(chiNgay)) {
    throw new Error('Thiếu Chi tháng hoặc Chi ngày hợp lệ Nguyệt Phá Q20');
  }
  const chiXung = DIA_CHI_THEO_THU_TU[(i + 6) % 12]!;
  const coYeuTo = chiNgay === chiXung;
  if (coYeuTo !== (tinhThapNhiTruc(chiThang, chiNgay) === ThapNhiTruc.PHA)) {
    throw new Error('Q4 Kiến trừ và Q20 Nguyệt biểu mâu thuẫn vị trí Nguyệt Phá');
  }
  const matches = yeuTo.filter((factor) => factor.ma === MaYeuTo.NGUYET_PHA);
  if (matches.length > 1) throw new Error('Nguồn Nguyệt Phá Q20 trùng factor');
  if (Boolean(matches[0]) !== coYeuTo) {
    throw new Error('Nguồn Nguyệt Phá không khớp Nguyệt biểu Q20');
  }
  const daKhoaNguon =
    kiemTraBoNguonNguyetPha(spec.nguon) &&
    (matches.length === 0 || JSON.stringify(matches[0]!.nguon) === JSON.stringify(spec.nguon));
  return { coYeuTo, nguonYeuTo: spec.nguon, daKhoaNguon };
}
