import { DiaChi, ThienCan, chiaDuDuong, soThuTuCan, soThuTuChi } from './can-chi';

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
const VONG: readonly GiaiDoanSinhVuong[] = Object.values(GiaiDoanSinhVuong);

/** Q1 五行生旺, Việt T1 trang in 84–87, bảng 10 Can × 12 Chi. */
const TRUONG_SINH_THEO_CAN: Readonly<Record<ThienCan, DiaChi>> = {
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

/**
 * Can dương tiến một bậc cho mỗi Chi, Can âm lùi một bậc.
 * Mậu/Kỷ ở đây dùng phép 10 Can DỤNG, KHÁC Thổ theo THỂ.
 */
export function tinhSinhVuongCanTaiChi(can: ThienCan, chi: DiaChi): GiaiDoanSinhVuong {
  const iCan = soThuTuCan(can);
  const iChi = soThuTuChi(chi);
  const iGoc = soThuTuChi(TRUONG_SINH_THEO_CAN[can]);
  return VONG[chiaDuDuong((iChi - iGoc) * (iCan % 2 === 0 ? 1 : -1), 12)]!;
}
