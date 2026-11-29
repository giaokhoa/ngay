import { MaYeuTo } from './domain/factor-code';
import { DinhNghiaYeuToTheoTruc } from './factor-definition';
import { DINH_NGHIA_YEU_TO_THEO_TRUC } from './q4-shared-position-definitions';

/**
 * Only the 22 Q4 建除 shared-position factors with independent 12×12 Hán
 * officer oracle in q4-shared-position-factors.spec.ts. This is not a
 * new factor calculator and not a blanket admission of every star name.
 *
 * Keep expected Hán names separate from the refs being verified.
 * 月破 is deliberately EXCLUDED: its present source definition mixes
 * Q10 and Q20 table evidence, not a pure Q4 officer ref.
 */
const Q4_OFFICER_HAN_IDENTITIES: Readonly<Partial<Record<MaYeuTo, string>>> = {
  [MaYeuTo.BINH_PHUC]: '兵福',
  [MaYeuTo.TIEU_THOI]: '小時',
  [MaYeuTo.THO_PHU]: '土府',
  [MaYeuTo.CAT_KY]: '吉期',
  [MaYeuTo.BINH_BAO]: '兵寶',
  [MaYeuTo.PHUC_DUC]: '福德',
  [MaYeuTo.THIEN_VU]: '天巫',
  [MaYeuTo.THIEN_CUONG]: '天罡',
  [MaYeuTo.HA_KHOI]: '河魁',
  [MaYeuTo.TU_THAN]: '死神',
  [MaYeuTo.THOI_AM]: '時陰',
  [MaYeuTo.QUAN_PHU]: '官符',
  [MaYeuTo.TU_KHI]: '死氣',
  [MaYeuTo.CHI_DUC]: '枝德',
  [MaYeuTo.TIEU_HAO]: '小耗',
  [MaYeuTo.DAI_HAO]: '大耗',
  [MaYeuTo.THIEN_Y]: '天醫',
  [MaYeuTo.THIEN_HY]: '天喜',
  [MaYeuTo.THOI_DUONG]: '時陽',
  [MaYeuTo.SINH_KHI]: '生氣',
  [MaYeuTo.HUYET_CHI]: '血支',
  [MaYeuTo.NGUYET_KIEN]: '月建',
};

export interface DacTaNguonYeuToTheoTrucQ11 {
  ma: MaYeuTo;
  quyen: 4;
  tenHan: string;
  danhMuc: readonly DinhNghiaYeuToTheoTruc[];
}

export function layDacTaYeuToTrucDaKhoaQ11(ma: MaYeuTo): DacTaNguonYeuToTheoTrucQ11 | null {
  const tenHan = Q4_OFFICER_HAN_IDENTITIES[ma];
  if (!tenHan) return null;
  return { ma, quyen: 4, tenHan, danhMuc: DINH_NGHIA_YEU_TO_THEO_TRUC };
}

export const MA_22_YEU_TO_TRUC_QUYEN_4_DA_CO_ORACLE: readonly MaYeuTo[] = Object.freeze(
  Object.keys(Q4_OFFICER_HAN_IDENTITIES) as MaYeuTo[],
);
