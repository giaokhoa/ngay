import { CanChi } from '../calendar/domain/sexagenary-cycle';
import { DiaChi } from '../calendar/domain/earthly-branch';
import { LoaiNguon, ThamChieuNguon } from '../sources/source-reference';
import { DINH_NGHIA_BAT_TUONG } from './bat-tuong-definition';
import { YeuToNgay } from './domain/day-factor';
import { MaYeuTo } from './domain/factor-code';
import { DinhNghiaYeuToTapCanChiTheoChiThang } from './factor-definition';

/**
 * Source Q4 陰陽不將 has a LIST of CanChi per monthly branch, unlike the
 * Q4/Q6 month->Chi day registry or Q6 地囊 corrected exactly-two-pair rule.
 * This verifier is a reusable fact METHOD, never an activity evaluator.
 */
export interface DacTaTapCanChiTheoChiThangQ11 {
  ma: MaYeuTo.BAT_TUONG;
  quyen: 4;
  tenHan: '陰陽不將';
  phuongPhap: 'TAP_CAN_CHI_THEO_CHI_THANG';
  canChiThangRequired: true;
  dinhNghia: DinhNghiaYeuToTapCanChiTheoChiThang;
}

export function layDacTaTapCanChiTheoChiThangQ11(
  ma: MaYeuTo,
): DacTaTapCanChiTheoChiThangQ11 | null {
  return ma === MaYeuTo.BAT_TUONG
    ? {
        ma,
        quyen: 4,
        tenHan: '陰陽不將',
        phuongPhap: 'TAP_CAN_CHI_THEO_CHI_THANG',
        canChiThangRequired: true,
        dinhNghia: DINH_NGHIA_BAT_TUONG,
      }
    : null;
}

export interface ChungCuTapCanChiTheoChiThang {
  coYeuTo: boolean;
  nguonYeuTo: readonly ThamChieuNguon[];
  daKhoaNguon: boolean;
}

const khopCanChi = (a: Readonly<CanChi>, b: Readonly<CanChi>) => a.can === b.can && a.chi === b.chi;

/**
 * Only a matching positive fact may be used to read an original Q11 Yi.
 * No missing factor becomes a negative Yi, and Q10 balancing is not inferred.
 */
export function kiemTraTapCanChiTheoChiThangQ11(
  spec: Readonly<DacTaTapCanChiTheoChiThangQ11>,
  factors: readonly YeuToNgay[],
  month: DiaChi,
  day: Readonly<CanChi>,
): ChungCuTapCanChiTheoChiThang {
  if (spec.ma !== MaYeuTo.BAT_TUONG || spec.tenHan !== '陰陽不將') {
    throw new Error('Sai danh tính nguyên nguồn 陰陽不將');
  }
  const table = spec.dinhNghia.tapCanChiNgayTheoChiThang[month];
  if (!table?.length) throw new Error('Thiếu bảng Can Chi Âm Dương Bất Tương theo tháng');
  const keys = table.map(({ can, chi }) => can + ':' + chi);
  if (new Set(keys).size !== keys.length) {
    throw new Error('Bảng gốc Âm Dương Bất Tương có Can Chi bị trùng');
  }
  const coYeuTo = table.some((entry) => khopCanChi(entry, day));
  const matched = factors.filter((factor) => factor.ma === spec.ma);
  if (matched.length > 1) throw new Error('Trùng factor Âm Dương Bất Tương Q4');
  if (Boolean(matched[0]) !== coYeuTo) {
    throw new Error('Factor Q4 Âm Dương Bất Tương không khớp bảng Can Chi');
  }
  const source = spec.dinhNghia.nguon;
  const daKhoaNguon =
    source.length === 2 &&
    source.every((ref) => ref.quyen === 4 && ref.tenGoc === '陰陽不將' && ref.daXacMinh) &&
    source.some((ref) => ref.loaiNguon === LoaiNguon.BAN_VIET && ref.trang === 356) &&
    source.some((ref) => ref.loaiNguon === LoaiNguon.HAN_BAN) &&
    (!matched[0] || JSON.stringify(matched[0].nguon) === JSON.stringify(source));
  return { coYeuTo, nguonYeuTo: source, daKhoaNguon };
}
