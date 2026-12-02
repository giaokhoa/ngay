import {
  CanChi,
  DiaChi,
  ThienCan,
  DIA_CHI,
  THIEN_CAN,
  chiaDuDuong,
  soThuTuCan,
  soThuTuChi,
} from './can-chi';

/**
 * Q1 Ngũ Hổ Độn, Việt T1 trang in 104 (PDF p105).
 * 年甲己月丙寅, 乙庚戊寅, 丙辛庚寅, 丁壬壬寅, 戊癸甲寅.
 * Can tháng Dần = (2 + 2 × (index Can năm mod 5)) mod 10.
 * Các tháng còn lại tiến 1 can trên 12 chi bắt đầu từ Dần.
 *
 * chiThang phải được tính từ NGUYỆT KIẾN sau giao tiết;
 * không được suy từ số tháng âm lịch.
 */
export function tinhCanChiThang(canNam: ThienCan, chiThang: DiaChi): CanChi {
  const iNam = soThuTuCan(canNam);
  const iThang = chiaDuDuong(soThuTuChi(chiThang) - soThuTuChi(DiaChi.DAN), 12);
  return {
    can: THIEN_CAN[(2 + 2 * (iNam % 5) + iThang) % 10]!,
    chi: chiThang,
  };
}

/**
 * Q1 Ngũ Thử Độn, Việt T1 trang in 102–103 (PDF pp103–104).
 * 日甲己時甲子, 乙庚丙子, 丙辛戊子, 丁壬庚子, 戊癸壬子.
 * Giờ Tý = 2 × (Can ngày index mod 5), tiếp tục tiến theo Chi giờ.
 */
export function tinhCanChiGio(canNgay: ThienCan, chiGio: DiaChi): CanChi {
  const iNgay = soThuTuCan(canNgay);
  const iGio = soThuTuChi(chiGio);
  return {
    can: THIEN_CAN[(2 * (iNgay % 5) + iGio) % 10]!,
    chi: DIA_CHI[iGio]!,
  };
}
