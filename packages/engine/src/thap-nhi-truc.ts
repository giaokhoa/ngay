import { DiaChi, chiaDuDuong, soThuTuChi } from './can-chi';

export enum ThapNhiTruc {
  KIEN = 'KIEN',
  TRU = 'TRU',
  MAN = 'MAN',
  BINH = 'BINH',
  DINH = 'DINH',
  CHAP = 'CHAP',
  PHA = 'PHA',
  NGUY = 'NGUY',
  THANH = 'THANH',
  THU = 'THU',
  KHAI = 'KHAI',
  BE = 'BE',
}

const VONG_TRUC: readonly ThapNhiTruc[] = [
  ThapNhiTruc.KIEN,
  ThapNhiTruc.TRU,
  ThapNhiTruc.MAN,
  ThapNhiTruc.BINH,
  ThapNhiTruc.DINH,
  ThapNhiTruc.CHAP,
  ThapNhiTruc.PHA,
  ThapNhiTruc.NGUY,
  ThapNhiTruc.THANH,
  ThapNhiTruc.THU,
  ThapNhiTruc.KHAI,
  ThapNhiTruc.BE,
];

/**
 * Q4 建除十二神, Việt T1 trang in 303 ff.,
 * Hán WYG_004-3b: 寅日起建順行十二辰, mỗi tháng giao tiết
 * thì đổi chi khởi Kiến. Không dùng Trực để tự kết luận ngày tốt.
 */
export function tinhTruc(chiThang: DiaChi, chiNgay: DiaChi): ThapNhiTruc {
  return VONG_TRUC[chiaDuDuong(soThuTuChi(chiNgay) - soThuTuChi(chiThang), 12)]!;
}
