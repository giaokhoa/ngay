import { DIA_CHI_THEO_THU_TU, DiaChi } from './domain/earthly-branch';
import { THIEN_CAN_THEO_THU_TU, ThienCan } from './domain/heavenly-stem';

/**
 * Quyển 1, Bản nguyên I, 五行生旺, Việt T1 trang in 84–87
 * (PDF pp85–88), table & commentary pp84–87.
 *
 * Source algorithm: ten stems each enter 長生 at an anchor branch;
 * the sequence advances in order for 陽干 and in reverse for 陰干.
 * Stage is not a good/bad-day judgment and cannot replace Q10/Q11.
 *
 * Crucially, 戊/己 follows 丙/丁 respectively in this source's
 * ten-stem table, rather than inventing another Earth cycle.
 */
export enum GiaiDoanSinhVuong {
  TRUONG_SINH = 'TRUONG_SINH',
  MOC_DUC = 'MOC_DUC',
  QUAN_DOI = 'QUAN_DOI',
  LAM_QUAN = 'LAM_QUAN',
  DE_VUONG = 'DE_VUONG',
  SUY = 'SUY',
  BENH = 'BENH',
  TU = 'TU',
  MO = 'MO',
  TUYET = 'TUYET',
  THAI = 'THAI',
  DUONG = 'DUONG',
}

const VONG_SINH_VUONG: readonly GiaiDoanSinhVuong[] = [
  GiaiDoanSinhVuong.TRUONG_SINH,
  GiaiDoanSinhVuong.MOC_DUC,
  GiaiDoanSinhVuong.QUAN_DOI,
  GiaiDoanSinhVuong.LAM_QUAN,
  GiaiDoanSinhVuong.DE_VUONG,
  GiaiDoanSinhVuong.SUY,
  GiaiDoanSinhVuong.BENH,
  GiaiDoanSinhVuong.TU,
  GiaiDoanSinhVuong.MO,
  GiaiDoanSinhVuong.TUYET,
  GiaiDoanSinhVuong.THAI,
  GiaiDoanSinhVuong.DUONG,
];

/**
 * Anchors of 長生 / Trường sinh, read from Viet T1 p87 text
 * and cross-checked with the 12x10 printed table pp84–86.
 * Never store each of the 120 table cells as a production lookup.
 */
/**
 * Five-element 體 / thể is not the same as the ten-stem 陰陽選擇 用 / dụng.
 * Q1 original explicitly: 土生於申 (body), 寄生於寅 (application).
 * See Viet T1 p86–87 (PDF 87–88), Hán Q1 五行生旺.
 */
export type NguHanhCanBan = 'MOC' | 'HOA' | 'THO' | 'KIM' | 'THUY';

const NGU_HANH_TRUONG_SINH_THEO_THE: Readonly<Record<NguHanhCanBan, DiaChi>> = {
  MOC: DiaChi.HOI,
  HOA: DiaChi.DAN,
  THO: DiaChi.THAN,
  KIM: DiaChi.TI,
  THUY: DiaChi.THAN,
};

const CHI_TRUONG_SINH: Readonly<Record<ThienCan, DiaChi>> = {
  [ThienCan.GIAP]: DiaChi.HOI,
  [ThienCan.AT]: DiaChi.NGO,
  [ThienCan.BINH]: DiaChi.DAN,
  [ThienCan.DINH]: DiaChi.DAU,
  [ThienCan.MAU]: DiaChi.DAN,
  [ThienCan.KY]: DiaChi.DAU,
  [ThienCan.CANH]: DiaChi.TI,
  [ThienCan.TAN]: DiaChi.TY,
  [ThienCan.NHAM]: DiaChi.THAN,
  [ThienCan.QUY]: DiaChi.MAO,
};

function phanDuDuong(value: number, modulus: number): number {
  return ((value % modulus) + modulus) % modulus;
}

/**
 * Pure Q1 calculation: a CAN (one of ten) at a CHI (one of twelve)
 * -> exactly one of the twelve growth/decline phases.
 * Yin stem moves backward one phase for each forward Chi.
 */
export function tinhSinhVuongCanTaiChi(can: ThienCan, chi: DiaChi): GiaiDoanSinhVuong {
  const iCan = THIEN_CAN_THEO_THU_TU.indexOf(can);
  const iChi = DIA_CHI_THEO_THU_TU.indexOf(chi);
  if (iCan < 0 || iChi < 0) {
    throw new RangeError('Can/Chi không hợp lệ cho Ngũ hành sinh vượng Quyển 1');
  }
  const chiSinh = DIA_CHI_THEO_THU_TU.indexOf(CHI_TRUONG_SINH[can]);
  const chieu = iCan % 2 === 0 ? 1 : -1;
  const iGiaiDoan = phanDuDuong((iChi - chiSinh) * chieu, VONG_SINH_VUONG.length);
  return VONG_SINH_VUONG[iGiaiDoan]!;
}

/**
 * Five-element body cycle (陰陽未分): always moves forward in 12-branch order.
 * For THO, starts at THÂN; never reuse MẬU/KỶ application anchors.
 * This is a separate foundational output, not a day-selection result.
 */
export function tinhSinhVuongNguHanhTheoThe(hanh: NguHanhCanBan, chi: DiaChi): GiaiDoanSinhVuong {
  const iChi = DIA_CHI_THEO_THU_TU.indexOf(chi);
  if (!Object.hasOwn(NGU_HANH_TRUONG_SINH_THEO_THE, hanh) || iChi < 0) {
    throw new RangeError('Ngũ hành/Địa Chi không hợp lệ để tính sinh vượng theo Thể');
  }
  const iGoc = DIA_CHI_THEO_THU_TU.indexOf(NGU_HANH_TRUONG_SINH_THEO_THE[hanh]);
  return VONG_SINH_VUONG[phanDuDuong(iChi - iGoc, VONG_SINH_VUONG.length)]!;
}
