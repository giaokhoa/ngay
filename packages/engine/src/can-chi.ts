/**
 * Quyển 1: 十干, 十二支. Vòng chạy bằng số thứ tự, không bằng
 * phép dịch chuỗi hay bảng 60 can chi viết sẵn.
 */
export enum ThienCan {
  GIAP = 'GIAP',
  AT = 'AT',
  BINH = 'BINH',
  DINH = 'DINH',
  MAU = 'MAU',
  KY = 'KY',
  CANH = 'CANH',
  TAN = 'TAN',
  NHAM = 'NHAM',
  QUY = 'QUY',
}

export enum DiaChi {
  TY = 'TY',
  SUU = 'SUU',
  DAN = 'DAN',
  MAO = 'MAO',
  THIN = 'THIN',
  TI = 'TI',
  NGO = 'NGO',
  MUI = 'MUI',
  THAN = 'THAN',
  DAU = 'DAU',
  TUAT = 'TUAT',
  HOI = 'HOI',
}

export interface CanChi {
  can: ThienCan;
  chi: DiaChi;
}

export const THIEN_CAN: readonly ThienCan[] = [
  ThienCan.GIAP,
  ThienCan.AT,
  ThienCan.BINH,
  ThienCan.DINH,
  ThienCan.MAU,
  ThienCan.KY,
  ThienCan.CANH,
  ThienCan.TAN,
  ThienCan.NHAM,
  ThienCan.QUY,
];

export const DIA_CHI: readonly DiaChi[] = [
  DiaChi.TY,
  DiaChi.SUU,
  DiaChi.DAN,
  DiaChi.MAO,
  DiaChi.THIN,
  DiaChi.TI,
  DiaChi.NGO,
  DiaChi.MUI,
  DiaChi.THAN,
  DiaChi.DAU,
  DiaChi.TUAT,
  DiaChi.HOI,
];

export function chiaDuDuong(x: number, mau: number): number {
  return ((x % mau) + mau) % mau;
}

export function soThuTuCan(can: ThienCan): number {
  const i = THIEN_CAN.indexOf(can);
  if (i < 0) throw new RangeError('Thiên Can không hợp lệ');
  return i;
}

export function soThuTuChi(chi: DiaChi): number {
  const i = DIA_CHI.indexOf(chi);
  if (i < 0) throw new RangeError('Địa Chi không hợp lệ');
  return i;
}

export function xungChi(chi: DiaChi): DiaChi {
  return DIA_CHI[(soThuTuChi(chi) + 6) % 12]!;
}
