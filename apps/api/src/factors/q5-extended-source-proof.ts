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
  DinhNghiaYeuToCanNgayTheoMua,
  DinhNghiaYeuToChiNgayTheoMua,
  DinhNghiaYeuToTheoCanNgay,
} from './factor-definition';
import {
  DINH_NGHIA_THIEN_AN,
  DINH_NGHIA_THIEN_NGUYEN,
  DINH_NGHIA_THIEN_XA,
  DINH_NGHIA_TU_TUONG,
  DINH_NGHIA_THOI_DUC,
} from './fixed-seasonal-factor-definitions';
import { DinhNghiaThienDuc, DINH_NGHIA_THIEN_DUC } from './heavenly-virtue-definition';
import { DINH_NGHIA_YEU_TO_THEO_CAN_NGAY } from './monthly-stem-factor-definitions';
import { DINH_NGHIA_DAN_NHAT, DINH_NGHIA_VUONG_NHAT } from './moving-factor-definitions';
import { DINH_NGHIA_TU_HAO } from './khai-truong-factor-definitions';
import { DINH_NGHIA_NGU_HU } from './q5-ngu-hu-definition';
import {
  DINH_NGHIA_BAT_PHONG,
  DINH_NGHIA_XUC_THUY_LONG,
  DinhNghiaYeuToTapCanChiTheoMua,
} from './q5-water-travel-factor-definitions';
import { DINH_NGHIA_PHUC_NHAT } from './an-tang-factor-definitions';

/**
 * Ten Q5 definitions from FIVE different source-data shapes share the same
 * Q11 provenance and verification gate. The four Zhong months of 天德
 * represent DIRECTIONS (坤乾艮巽), NOT day stems. Do not manufacture
 * a day fact or infer absence of a Yi day from those positions.
 */
export type DacTaNguonQ5MoRong =
  | {
      ma: MaYeuTo.THIEN_DUC;
      tenHan: '天德';
      phuongPhap: 'CAN_NGAY_VA_PHUONG_QUAI';
      canChiThangRequired: true;
      dinhNghia: DinhNghiaThienDuc;
    }
  | {
      ma:
        | MaYeuTo.NGUYET_DUC
        | MaYeuTo.THIEN_DUC_HOP
        | MaYeuTo.NGUYET_DUC_HOP
        | MaYeuTo.NGUYET_AN
        | MaYeuTo.NGUYET_KHONG
        | MaYeuTo.PHUC_NHAT;
      tenHan: string;
      phuongPhap: 'CAN_NGAY_THEO_CHI_THANG';
      canChiThangRequired: true;
      dinhNghia: DinhNghiaYeuToTheoCanNgay;
    }
  | {
      ma: MaYeuTo.THIEN_NGUYEN;
      tenHan: '天願';
      phuongPhap: 'CAN_CHI_THEO_CHI_THANG';
      canChiThangRequired: true;
      dinhNghia: DinhNghiaYeuToCanChiTheoChiThang;
    }
  | {
      ma: MaYeuTo.THIEN_XA | MaYeuTo.TU_HAO;
      tenHan: '天赦' | '四耗';
      phuongPhap: 'CAN_CHI_THEO_MUA';
      canChiThangRequired: true;
      dinhNghia: DinhNghiaYeuToCanChiTheoMua;
    }
  | {
      ma: MaYeuTo.TU_TUONG;
      tenHan: '四相';
      phuongPhap: 'TAP_CAN_NGAY_THEO_MUA';
      canChiThangRequired: true;
      dinhNghia: DinhNghiaYeuToCanNgayTheoMua;
    }
  | {
      ma: MaYeuTo.THOI_DUC | MaYeuTo.DAN_NHAT | MaYeuTo.VUONG_NHAT;
      tenHan: '時德' | '民日' | '王日';
      phuongPhap: 'CHI_NGAY_THEO_MUA';
      canChiThangRequired: true;
      dinhNghia: DinhNghiaYeuToChiNgayTheoMua;
    }
  | {
      ma: MaYeuTo.THIEN_AN | MaYeuTo.XUC_THUY_LONG;
      tenHan: '天恩' | '觸水龍';
      phuongPhap: 'CAN_CHI_CO_DINH';
      canChiThangRequired: false;
      dinhNghia: DinhNghiaYeuToCanChiCoDinh;
    }
  | {
      ma: MaYeuTo.BAT_PHONG;
      tenHan: '八風';
      phuongPhap: 'TAP_CAN_CHI_THEO_MUA';
      canChiThangRequired: true;
      dinhNghia: DinhNghiaYeuToTapCanChiTheoMua;
    }
  | {
      ma: MaYeuTo.NGU_HU;
      tenHan: '五虚';
      phuongPhap: 'TAP_CHI_NGAY_THEO_MUA';
      canChiThangRequired: true;
      dinhNghia: typeof DINH_NGHIA_NGU_HU;
    };

const FOUR_MONTH_STEMS = [
  { ma: MaYeuTo.NGUYET_DUC, tenHan: '月德' },
  { ma: MaYeuTo.THIEN_DUC_HOP, tenHan: '天德合' },
  { ma: MaYeuTo.NGUYET_DUC_HOP, tenHan: '月德合' },
  { ma: MaYeuTo.NGUYET_AN, tenHan: '月恩' },
] as const;

export const MA_Q5_MO_RONG_DA_CO_ORACLE: readonly MaYeuTo[] = Object.freeze([
  MaYeuTo.THIEN_DUC,
  ...FOUR_MONTH_STEMS.map((spec) => spec.ma),
  MaYeuTo.THIEN_NGUYEN,
  MaYeuTo.THIEN_XA,
  MaYeuTo.TU_TUONG,
  MaYeuTo.THOI_DUC,
  MaYeuTo.THIEN_AN,
]);

/** Four additional source-verified formula identities; not a second evaluator. */
export const MA_Q5_BON_BANG_DA_CO_ORACLE: readonly MaYeuTo[] = Object.freeze([
  MaYeuTo.DAN_NHAT,
  MaYeuTo.VUONG_NHAT,
  MaYeuTo.PHUC_NHAT,
  MaYeuTo.TU_HAO,
]);

export const MA_Q5_DUONG_THUY_DA_CO_ORACLE: readonly MaYeuTo[] = Object.freeze([
  MaYeuTo.CUU_KHAM,
  MaYeuTo.BAT_PHONG,
  MaYeuTo.XUC_THUY_LONG,
  MaYeuTo.NGU_HU,
]);

/** Exact original-book identities, not a blanket admission of the factor service. */
export function layDacTaNguonQ5MoRong(ma: MaYeuTo): DacTaNguonQ5MoRong | null {
  if (ma === MaYeuTo.THIEN_DUC) {
    return {
      ma,
      tenHan: '天德',
      phuongPhap: 'CAN_NGAY_VA_PHUONG_QUAI',
      canChiThangRequired: true,
      dinhNghia: DINH_NGHIA_THIEN_DUC,
    };
  }
  const canSpec = FOUR_MONTH_STEMS.find((x) => x.ma === ma);
  if (canSpec) {
    const dinhNghia = DINH_NGHIA_YEU_TO_THEO_CAN_NGAY.find((item) => item.ma === ma);
    if (!dinhNghia) throw new Error('Mất định nghĩa Hán Q5 theo Can ngày: ' + ma);
    return {
      ma: ma as
        MaYeuTo.NGUYET_DUC | MaYeuTo.THIEN_DUC_HOP | MaYeuTo.NGUYET_DUC_HOP | MaYeuTo.NGUYET_AN,
      tenHan: canSpec.tenHan,
      phuongPhap: 'CAN_NGAY_THEO_CHI_THANG',
      canChiThangRequired: true,
      dinhNghia,
    };
  }
  // 月空 is added to the existing source-verifier for original
  // Q11 §5 上表章. It is NOT an extra independently implemented
  // date selector and is not silently merged into the Q5 base inventory.
  if (ma === MaYeuTo.NGUYET_KHONG) {
    const source = DINH_NGHIA_YEU_TO_THEO_CAN_NGAY.find((x) => x.ma === ma);
    if (!source) throw new Error('Q5 月空 p402 mất bảng Can tháng gốc');
    return {
      ma,
      tenHan: '月空',
      phuongPhap: 'CAN_NGAY_THEO_CHI_THANG',
      canChiThangRequired: true,
      dinhNghia: source,
    };
  }
  switch (ma) {
    case MaYeuTo.BAT_PHONG:
      return {
        ma,
        tenHan: '八風',
        phuongPhap: 'TAP_CAN_CHI_THEO_MUA',
        canChiThangRequired: true,
        dinhNghia: DINH_NGHIA_BAT_PHONG,
      };
    case MaYeuTo.NGU_HU:
      return {
        ma,
        tenHan: '五虚',
        phuongPhap: 'TAP_CHI_NGAY_THEO_MUA',
        canChiThangRequired: true,
        dinhNghia: DINH_NGHIA_NGU_HU,
      };
    case MaYeuTo.XUC_THUY_LONG:
      return {
        ma,
        tenHan: '觸水龍',
        phuongPhap: 'CAN_CHI_CO_DINH',
        canChiThangRequired: false,
        dinhNghia: DINH_NGHIA_XUC_THUY_LONG,
      };

    case MaYeuTo.PHUC_NHAT:
      return {
        ma,
        tenHan: '復日',
        phuongPhap: 'CAN_NGAY_THEO_CHI_THANG',
        canChiThangRequired: true,
        dinhNghia: DINH_NGHIA_PHUC_NHAT,
      };
    case MaYeuTo.TU_HAO:
      return {
        ma,
        tenHan: '四耗',
        phuongPhap: 'CAN_CHI_THEO_MUA',
        canChiThangRequired: true,
        dinhNghia: DINH_NGHIA_TU_HAO,
      };
    case MaYeuTo.DAN_NHAT:
      return {
        ma,
        tenHan: '民日',
        phuongPhap: 'CHI_NGAY_THEO_MUA',
        canChiThangRequired: true,
        dinhNghia: DINH_NGHIA_DAN_NHAT,
      };
    case MaYeuTo.VUONG_NHAT:
      return {
        ma,
        tenHan: '王日',
        phuongPhap: 'CHI_NGAY_THEO_MUA',
        canChiThangRequired: true,
        dinhNghia: DINH_NGHIA_VUONG_NHAT,
      };

    case MaYeuTo.THIEN_NGUYEN:
      return {
        ma,
        tenHan: '天願',
        phuongPhap: 'CAN_CHI_THEO_CHI_THANG',
        canChiThangRequired: true,
        dinhNghia: DINH_NGHIA_THIEN_NGUYEN,
      };
    case MaYeuTo.THIEN_XA:
      return {
        ma,
        tenHan: '天赦',
        phuongPhap: 'CAN_CHI_THEO_MUA',
        canChiThangRequired: true,
        dinhNghia: DINH_NGHIA_THIEN_XA,
      };
    case MaYeuTo.TU_TUONG:
      return {
        ma,
        tenHan: '四相',
        phuongPhap: 'TAP_CAN_NGAY_THEO_MUA',
        canChiThangRequired: true,
        dinhNghia: DINH_NGHIA_TU_TUONG,
      };
    case MaYeuTo.THOI_DUC:
      return {
        ma,
        tenHan: '時德',
        phuongPhap: 'CHI_NGAY_THEO_MUA',
        canChiThangRequired: true,
        dinhNghia: DINH_NGHIA_THOI_DUC,
      };
    case MaYeuTo.THIEN_AN:
      return {
        ma,
        tenHan: '天恩',
        phuongPhap: 'CAN_CHI_CO_DINH',
        canChiThangRequired: false,
        dinhNghia: DINH_NGHIA_THIEN_AN,
      };
    default:
      return null;
  }
}

const khopCanChi = (a: Readonly<CanChi>, b: Readonly<CanChi>) => a.can === b.can && a.chi === b.chi;

export interface ChungCuNguonQ5MoRong {
  coYeuTo: boolean;
  /** False for four Thiên Đức quẻ-months, which are directions, not day facts. */
  coPhepDocNgay: boolean;
  nguonYeuTo: readonly ThamChieuNguon[];
  daKhoaNguon: boolean;
}

/**
 * Validate ONE shared day-fact against its Q5 source table. A missing or
 * forged result fails closed; a source month whose rule describes a quẻ
 * instead of a day is explicitly UNKNOWN, never interpreted as "no Yi".
 */
export function kiemTraNguonQ5MoRong(
  spec: Readonly<DacTaNguonQ5MoRong>,
  facts: readonly YeuToNgay[],
  day: Readonly<CanChi>,
  month: DiaChi | undefined,
): ChungCuNguonQ5MoRong {
  if (spec.canChiThangRequired && !month) {
    throw new Error('Thiếu Chi tháng tiết khí cho nguồn Q5: ' + spec.ma);
  }
  const found = facts.filter((item) => item.ma === spec.ma);
  if (found.length > 1) throw new Error('Trùng factor nguồn Q5: ' + spec.ma);
  const mua = month ? tinhMuaTheoChiThang(month) : null;
  let coPhepDocNgay = true;
  let coYeuTo: boolean;
  switch (spec.phuongPhap) {
    case 'CAN_NGAY_VA_PHUONG_QUAI':
      if (spec.dinhNghia.quaiTheoChiThang[month!]) {
        // Four quẻ have a directional identity but NO corresponding day stem.
        coPhepDocNgay = false;
        coYeuTo = false;
      } else {
        const can = spec.dinhNghia.canNgayTheoChiThang[month!];
        if (!can) throw new Error('Tháng Thiên Đức không có Can hoặc quẻ nguồn');
        coYeuTo = day.can === can;
      }
      break;
    case 'CAN_NGAY_THEO_CHI_THANG': {
      const canGoc = spec.dinhNghia.canNgayTheoChiThang[month!];
      // Q5 Thiên Đức Hợp has NO day stem in the four months where
      // Thiên Đức is defined as a directional trigram, not a day.
      // A missing month→stem key cannot certify a negative Yi.
      if (canGoc === undefined) {
        coPhepDocNgay = false;
        coYeuTo = false;
      } else {
        coYeuTo = canGoc === day.can;
      }
      break;
    }
    case 'CAN_CHI_THEO_CHI_THANG':
      coYeuTo = khopCanChi(spec.dinhNghia.canChiNgayTheoChiThang[month!], day);
      break;
    case 'CAN_CHI_THEO_MUA':
      coYeuTo = khopCanChi(spec.dinhNghia.canChiNgayTheoMua[mua!], day);
      break;
    case 'TAP_CAN_NGAY_THEO_MUA':
      coYeuTo = spec.dinhNghia.canNgayTheoMua[mua!].includes(day.can);
      break;
    case 'CHI_NGAY_THEO_MUA':
      coYeuTo = spec.dinhNghia.chiNgayTheoMua[mua!] === day.chi;
      break;
    case 'CAN_CHI_CO_DINH':
      coYeuTo = spec.dinhNghia.canChiNgay.some((value) => khopCanChi(value, day));
      break;
    case 'TAP_CAN_CHI_THEO_MUA':
      coYeuTo = spec.dinhNghia.tapCanChiNgayTheoMua[mua!].some((value) => khopCanChi(value, day));
      break;
    case 'TAP_CHI_NGAY_THEO_MUA':
      coYeuTo = spec.dinhNghia.chiNgayTheoMua[mua!].includes(day.chi);
      break;
  }
  if (Boolean(found[0]) !== coYeuTo) {
    throw new Error('Nguồn Q5 không khớp phép đọc nguyên bản: ' + spec.ma);
  }
  const nguonYeuTo = spec.dinhNghia.nguon;
  const daKhoaNguon =
    nguonYeuTo.length >= 2 &&
    nguonYeuTo.every((ref) => ref.daXacMinh && ref.quyen === 5 && ref.tenGoc === spec.tenHan) &&
    nguonYeuTo.some((ref) => ref.loaiNguon === LoaiNguon.BAN_VIET) &&
    nguonYeuTo.some((ref) => ref.loaiNguon === LoaiNguon.HAN_BAN) &&
    (!found.length || JSON.stringify(found[0]!.nguon) === JSON.stringify(nguonYeuTo));
  return { coYeuTo, coPhepDocNgay, nguonYeuTo, daKhoaNguon };
}
