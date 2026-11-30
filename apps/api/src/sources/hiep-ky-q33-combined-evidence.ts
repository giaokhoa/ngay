import {
  traCapTuongChuTrongBangQ33,
  type CapBangXungTuongChuQ33,
} from './hiep-ky-q33-60-tuong-chu-pairs';
import {
  MENH_DE_MO_BANG_TUONG_CHU_Q33,
  type MenhDeMoBangQ33,
} from './hiep-ky-q33-opening-conditions';

/**
 * One source lookup over TWO ORIGINAL Q33 layers.
 *
 * The 60-row printed table is deliberately not a complete set of the
 * relations stated immediately before it. Every result below describes
 * the *existence of a particular textual witness*, never all hazards
 * or a final day-selection result.
 */
export interface TraDauVetTuongChuQ33 {
  namSinhCanChi: string;
  canChiDangXet: string;
  trangThai:
    | 'CAN_CHI_KHONG_HOP_LE'
    | 'CO_DAU_VET_NGUON_DA_KHOA'
    | 'CHUA_TIM_THAY_DAU_VET_TRONG_PHAM_VI_DA_NHAP';
  /** Matching literal line on printed pages 739–740. */
  dongBang60: CapBangXungTuongChuQ33 | null;
  /** Matching worked examples / conditional statements on p739. Not general calculators. */
  menhDeTruocBang: readonly MenhDeMoBangQ33[];
  /** No evidence is NOT evidence of safety. */
  duocPhepKetLuanNgay: false;
}

/**
 * Exact source evidence only; do not infer examples from branch opposition.
 * Results never say this is a good day, a bad day, or a rule applicable to
 * each of the four calendrical pillars.
 */
export function traDauVetTuongChuQ33(
  namSinhCanChi: string,
  canChiDangXet: string,
): TraDauVetTuongChuQ33 {
  const table = traCapTuongChuTrongBangQ33(namSinhCanChi, canChiDangXet);
  if (table.loai === 'CAN_CHI_KHONG_HOP_LE') {
    return {
      namSinhCanChi,
      canChiDangXet,
      trangThai: 'CAN_CHI_KHONG_HOP_LE',
      dongBang60: null,
      menhDeTruocBang: [],
      duocPhepKetLuanNgay: false,
    };
  }
  const dongBang60 = table.loai === 'CO_CAP_TRONG_VAN_BAN_Q33' ? table.dong : null;
  const menhDeTruocBang = MENH_DE_MO_BANG_TUONG_CHU_Q33.filter(
    (x) => x.viDu?.canChiMenh === namSinhCanChi && x.viDu.canChiDangXet === canChiDangXet,
  );
  return {
    namSinhCanChi,
    canChiDangXet,
    trangThai:
      dongBang60 || menhDeTruocBang.length
        ? 'CO_DAU_VET_NGUON_DA_KHOA'
        : 'CHUA_TIM_THAY_DAU_VET_TRONG_PHAM_VI_DA_NHAP',
    dongBang60,
    menhDeTruocBang,
    duocPhepKetLuanNgay: false,
  };
}
