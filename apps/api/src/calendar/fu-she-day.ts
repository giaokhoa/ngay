import { congNgayDanSu, NgayDanSu, phanTichNgayDanSu } from './civil-date';
import { tinhNgayDanSuTaiMuiGio } from './civil-date-timezone';
import { ThienCan } from './domain/heavenly-stem';
import { TietKhi } from './domain/solar-term';
import { tinhCanChiNgay } from './sexagenary-day';
import { TinhTietKhiService } from './solar-term.service';

export interface CacNgayPhucXa {
  soPhuc: NgayDanSu;
  trungPhuc: NgayDanSu;
  matPhuc: NgayDanSu;
  xuanXa: NgayDanSu;
  thuXa: NgayDanSu;
}

/**
 * 伏社 theo lịch pháp truyền thống:
 * - 夏至後第三庚 = sơ phục, 第四庚 = trung phục;
 * - 立秋後第一庚 = mạt phục;
 * - 立春後第五戊 = xuân xã, 立秋後第五戊 = thu xã.
 *
 * Quy ước lịch pháp: Tam Phục đếm gồm cả ngày giao tiết nếu ngày ấy là Canh
 * (ví dụ Hạ Chí 2021, 2023), còn Xuân/Thu Xã đếm Mậu từ hôm sau giao tiết.
 * Ngày giao tiết được quy về ngày dân sự tại múi giờ đang xem.
 */
export function tinhCacNgayPhucXa(
  nam: number,
  muiGio: string,
  tietKhi: TinhTietKhiService,
): CacNgayPhucXa {
  const ngayHaChi = ngayTietKhi(nam, TietKhi.HA_CHI, muiGio, tietKhi);
  const ngayLapXuan = ngayTietKhi(nam, TietKhi.LAP_XUAN, muiGio, tietKhi);
  const ngayLapThu = ngayTietKhi(nam, TietKhi.LAP_THU, muiGio, tietKhi);

  return {
    soPhuc: timCanThuN(ngayHaChi, ThienCan.CANH, 3, true),
    trungPhuc: timCanThuN(ngayHaChi, ThienCan.CANH, 4, true),
    matPhuc: timCanThuN(ngayLapThu, ThienCan.CANH, 1, true),
    xuanXa: timCanThuN(ngayLapXuan, ThienCan.MAU, 5),
    thuXa: timCanThuN(ngayLapThu, ThienCan.MAU, 5),
  };
}

export function laNgayPhucXa(
  ngayDanSu: NgayDanSu,
  muiGio: string,
  tietKhi: TinhTietKhiService,
): boolean {
  const { nam } = phanTichNgayDanSu(ngayDanSu);
  const cacNgay = tinhCacNgayPhucXa(nam, muiGio, tietKhi);
  return Object.values(cacNgay).includes(ngayDanSu);
}

function ngayTietKhi(
  nam: number,
  tiet: TietKhi,
  muiGio: string,
  service: TinhTietKhiService,
): NgayDanSu {
  return tinhNgayDanSuTaiMuiGio(service.tinhThoiDiemTietKhi(nam, tiet), muiGio);
}

function timCanThuN(
  sauNgay: NgayDanSu,
  can: ThienCan,
  lanThu: number,
  baoGomNgayMoc = false,
): NgayDanSu {
  if (!Number.isInteger(lanThu) || lanThu < 1) {
    throw new RangeError(`Lần thứ phải là số nguyên dương: ${lanThu}`);
  }

  let dem = 0;
  for (let offset = baoGomNgayMoc ? 0 : 1; offset <= 60; offset += 1) {
    const ngay = congNgayDanSu(sauNgay, offset);
    if (tinhCanChiNgay(ngay).can !== can) continue;
    dem += 1;
    if (dem === lanThu) return ngay;
  }

  throw new Error(`Không tìm được can ${can} lần ${lanThu} sau ${sauNgay}`);
}
