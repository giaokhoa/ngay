import { DiaChi } from '../calendar/domain/earthly-branch';
import { CanChi } from '../calendar/domain/sexagenary-cycle';
import { LoaiNguon, ThamChieuNguon } from '../sources/source-reference';
import { DINH_NGHIA_DIA_NANG } from './earthwork-factor-definitions';
import { YeuToNgay } from './domain/day-factor';
import { MaYeuTo } from './domain/factor-code';
import { DinhNghiaYeuToTapCanChiTheoChiThang } from './factor-definition';

/**
 * Q6 地囊: the book itself REJECTS the transmitted 歴例 month table.
 * Hán WYG_006-55a..58a, at 按: 四十八字中誤二十三字.
 * Việt T1 pp540–541 confirms the corrected 納甲 table (2 days / month).
 *
 * This witness is distinct from 12×12 Chi-only month tables and must not
 * "verify" the 23 corrupted characters just because they are printed first.
 */
export interface DacTaDiaNangQ6NguonDaSua {
  ma: MaYeuTo.DIA_NANG;
  tenHan: '地囊';
  phuongPhap: 'HAI_CAN_CHI_THEO_CHI_THANG_BANG_AN_DINH_CHINH';
  dinhNghia: DinhNghiaYeuToTapCanChiTheoChiThang;
}

export function layDacTaDiaNangQ6DaKhoa(ma: MaYeuTo): DacTaDiaNangQ6NguonDaSua | null {
  return ma === MaYeuTo.DIA_NANG
    ? {
        ma,
        tenHan: '地囊',
        phuongPhap: 'HAI_CAN_CHI_THEO_CHI_THANG_BANG_AN_DINH_CHINH',
        dinhNghia: DINH_NGHIA_DIA_NANG,
      }
    : null;
}

export interface ChungCuQ6DiaNangChinhSua {
  coYeuTo: boolean;
  nguonYeuTo: readonly ThamChieuNguon[];
  daKhoaNguon: boolean;
}

function viTriCanChiKhongSuyDien(a: Readonly<CanChi>, b: Readonly<CanChi>): boolean {
  return a.can === b.can && a.chi === b.chi;
}

/**
 * Match against the corrected Q6 按 table already audited in the Hán oracle.
 * The factor service is a separate input and must agree with that table.
 * Only proof of this one fact is returned; no Yi/Ji date assessment.
 */
export function kiemTraDiaNangQ6TheoBangDinhChinh(
  spec: Readonly<DacTaDiaNangQ6NguonDaSua>,
  factors: readonly YeuToNgay[],
  month: DiaChi,
  day: Readonly<CanChi>,
): ChungCuQ6DiaNangChinhSua {
  if (spec.ma !== MaYeuTo.DIA_NANG || spec.tenHan !== '地囊') {
    throw new Error('Q6 Địa Nang sai tên nguồn gốc');
  }
  const table = spec.dinhNghia.tapCanChiNgayTheoChiThang[month];
  if (!table || table.length !== 2) {
    throw new Error('Q6 Địa Nang chưa có bảng 按 hai Can Chi đúng tháng');
  }
  const coYeuTo = table.some((value) => viTriCanChiKhongSuyDien(value, day));
  const matched = factors.filter((fact) => fact.ma === MaYeuTo.DIA_NANG);
  if (matched.length > 1) throw new Error('Trùng factor Địa Nang Q6');
  if (Boolean(matched[0]) !== coYeuTo) {
    throw new Error('Địa Nang Q6 không khớp bảng đính chính 按');
  }
  const refs = spec.dinhNghia.nguon;
  const daKhoaNguon =
    refs.length === 2 &&
    refs.every(
      (ref) =>
        ref.quyen === 6 &&
        ref.tenGoc === '地囊' &&
        ref.daXacMinh &&
        Boolean(ref.ghiChu?.includes('48 chữ nhầm 23 chữ')),
    ) &&
    refs.some((ref) => ref.loaiNguon === LoaiNguon.BAN_VIET && ref.trang === 540) &&
    refs.some((ref) => ref.loaiNguon === LoaiNguon.HAN_BAN) &&
    (!matched[0] || JSON.stringify(matched[0].nguon) === JSON.stringify(refs));
  return { coYeuTo, nguonYeuTo: refs, daKhoaNguon };
}
