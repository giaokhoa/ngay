import { tinhMuaTheoChiThang } from '../calendar/season';
import { DiaChi } from '../calendar/domain/earthly-branch';
import { CanChi } from '../calendar/domain/sexagenary-cycle';
import { LoaiNguon, ThamChieuNguon } from '../sources/source-reference';
import { YeuToNgay } from './domain/day-factor';
import { MaYeuTo } from './domain/factor-code';
import {
  DinhNghiaYeuToCanChiCoDinh,
  DinhNghiaYeuToCanChiTheoChiThang,
  DinhNghiaYeuToCanChiTheoMua,
} from './factor-definition';
import {
  DINH_NGHIA_BAT_CHUYEN,
  DINH_NGHIA_NGU_MO,
  DINH_NGHIA_TU_CUNG,
  DINH_NGHIA_TU_KY,
  DINH_NGHIA_TU_PHE,
  DinhNghiaYeuToTapCanChiTheoMua,
} from './q5-wedding-blocker-definitions';

/**
 * Five already independently Hán-oracled Q5 identity/formula families:
 * WYG_005-41a..45a + Việt T1 printed p435,439,440,453.
 *
 * These are data definitions SHARED by the calendar factor service and
 * every original Q11 source-section reader, never a new activity evaluator.
 */
export type DacTaCanChiQ5Q11 =
  | {
      ma: MaYeuTo.TU_PHE;
      tenHan: '四廢';
      loai: 'TAP_CAN_CHI_THEO_MUA';
      canChiThangRequired: true;
      dinhNghia: DinhNghiaYeuToTapCanChiTheoMua;
    }
  | {
      ma: MaYeuTo.TU_KY | MaYeuTo.TU_CUNG;
      tenHan: '四忌' | '四窮';
      loai: 'CAN_CHI_THEO_MUA';
      canChiThangRequired: true;
      dinhNghia: DinhNghiaYeuToCanChiTheoMua;
    }
  | {
      ma: MaYeuTo.NGU_MO;
      tenHan: '五墓';
      loai: 'CAN_CHI_THEO_CHI_THANG';
      canChiThangRequired: true;
      dinhNghia: DinhNghiaYeuToCanChiTheoChiThang;
    }
  | {
      ma: MaYeuTo.BAT_CHUYEN;
      tenHan: '八專';
      loai: 'CAN_CHI_CO_DINH';
      canChiThangRequired: false;
      dinhNghia: DinhNghiaYeuToCanChiCoDinh;
    };

const CAC_NGUON_Q5: readonly DacTaCanChiQ5Q11[] = [
  {
    ma: MaYeuTo.TU_PHE,
    tenHan: '四廢',
    loai: 'TAP_CAN_CHI_THEO_MUA',
    canChiThangRequired: true,
    dinhNghia: DINH_NGHIA_TU_PHE,
  },
  {
    ma: MaYeuTo.TU_KY,
    tenHan: '四忌',
    loai: 'CAN_CHI_THEO_MUA',
    canChiThangRequired: true,
    dinhNghia: DINH_NGHIA_TU_KY,
  },
  {
    ma: MaYeuTo.TU_CUNG,
    tenHan: '四窮',
    loai: 'CAN_CHI_THEO_MUA',
    canChiThangRequired: true,
    dinhNghia: DINH_NGHIA_TU_CUNG,
  },
  {
    ma: MaYeuTo.NGU_MO,
    tenHan: '五墓',
    loai: 'CAN_CHI_THEO_CHI_THANG',
    canChiThangRequired: true,
    dinhNghia: DINH_NGHIA_NGU_MO,
  },
  {
    ma: MaYeuTo.BAT_CHUYEN,
    tenHan: '八專',
    loai: 'CAN_CHI_CO_DINH',
    canChiThangRequired: false,
    dinhNghia: DINH_NGHIA_BAT_CHUYEN,
  },
] as const;

export const MA_YEU_TO_Q5_CAN_CHI_DA_CO_ORACLE_Q11: readonly MaYeuTo[] = Object.freeze(
  CAC_NGUON_Q5.map((spec) => spec.ma),
);

export function layDacTaCanChiQ5DaKhoaQ11(ma: MaYeuTo): DacTaCanChiQ5Q11 | null {
  return CAC_NGUON_Q5.find((spec) => spec.ma === ma) ?? null;
}

function khopNgayCanChi(a: Readonly<CanChi>, b: Readonly<CanChi>): boolean {
  return a.can === b.can && a.chi === b.chi;
}

export interface ChungCuYeuToCanChiQ5 {
  coYeuTo: boolean;
  nguonYeuTo: readonly ThamChieuNguon[];
  daKhoaNguon: boolean;
}

/**
 * Compares ONE shared calendar/factor result with independently source-pinned
 * Q5 conditions. This is an origin-rule witness only, never a Yi/Ji
 * balancing rule or a decision that all Q11 conditions were considered.
 */
export function kiemTraYeuToTheoCanChiQ5DaKhoa(
  spec: Readonly<DacTaCanChiQ5Q11>,
  yeuTo: readonly YeuToNgay[],
  canChiNgay: Readonly<CanChi>,
  chiThang: DiaChi | undefined,
): ChungCuYeuToCanChiQ5 {
  const mua = chiThang ? tinhMuaTheoChiThang(chiThang) : null;
  if (spec.canChiThangRequired && (!chiThang || !mua)) {
    throw new Error('Thiếu Chi tháng nguồn Q5 theo mùa/tháng: ' + spec.ma);
  }
  let coYeuTo: boolean;
  switch (spec.loai) {
    case 'TAP_CAN_CHI_THEO_MUA':
      coYeuTo = spec.dinhNghia.tapCanChiNgayTheoMua[mua!].some((cc) =>
        khopNgayCanChi(cc, canChiNgay),
      );
      break;
    case 'CAN_CHI_THEO_MUA':
      coYeuTo = khopNgayCanChi(spec.dinhNghia.canChiNgayTheoMua[mua!], canChiNgay);
      break;
    case 'CAN_CHI_THEO_CHI_THANG':
      coYeuTo = khopNgayCanChi(spec.dinhNghia.canChiNgayTheoChiThang[chiThang!], canChiNgay);
      break;
    case 'CAN_CHI_CO_DINH':
      coYeuTo = spec.dinhNghia.canChiNgay.some((cc) => khopNgayCanChi(cc, canChiNgay));
      break;
  }
  const found = yeuTo.filter((fact) => fact.ma === spec.ma);
  if (found.length > 1) throw new Error('Nguồn Q5 Can Chi trùng factor: ' + spec.ma);
  if (Boolean(found[0]) !== coYeuTo) {
    throw new Error('Nguồn Q5 Can Chi không khớp bảng nguyên sách: ' + spec.ma);
  }
  const nguonYeuTo = spec.dinhNghia.nguon;
  const daKhoaNguon =
    nguonYeuTo.length >= 2 &&
    nguonYeuTo.every((ref) => ref.quyen === 5 && ref.tenGoc === spec.tenHan && ref.daXacMinh) &&
    nguonYeuTo.some((ref) => ref.loaiNguon === LoaiNguon.BAN_VIET) &&
    nguonYeuTo.some((ref) => ref.loaiNguon === LoaiNguon.HAN_BAN) &&
    (found.length === 0 || JSON.stringify(found[0]!.nguon) === JSON.stringify(nguonYeuTo));

  return { coYeuTo, nguonYeuTo, daKhoaNguon };
}
