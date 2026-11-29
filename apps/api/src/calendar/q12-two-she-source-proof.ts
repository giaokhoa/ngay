import { congNgayDanSu, NgayDanSu } from './civil-date';
import { tinhNgayDanSuTaiMuiGio } from './civil-date-timezone';
import { ThienCan } from './domain/heavenly-stem';
import { TietKhi } from './domain/solar-term';
import { tinhCacNgayPhucXa } from './fu-she-day';
import { tinhCanChiNgay } from './sexagenary-day';
import { TinhTietKhiService } from './solar-term.service';

/**
 * Hiep Ky Q12 二社: 歴例曰二分前後近戊為社 (WYG_012-10b).
 *
 * This SOURCE-ONLY comparator deliberately does not change existing
 * production Fu/She date computations. A nearest-Wu TIE is not resolved
 * by the cited clause, and a difference with the fifth-Wu-after-Lap
 * convention may not silently be reconciled.
 */
export type KetQuaGanMauQ12 = 'MOT_NGAY_MAU_GAN_NHAT' | 'HAI_NGAY_MAU_CACH_BANG_NHAU';

export type QuanHeVoiLichHienTaiQ12 =
  'TRUNG_NGAY' | 'KHAC_NGAY' | 'CHUA_KET_LUAN_KHI_HAI_NGAY_GAN_NHU_NHAU';

export interface ChungCuXaQ12 {
  loaiXa: 'XUAN_XA' | 'THU_XA';
  ngayPhan: NgayDanSu;
  tietKhi: TietKhi.XUAN_PHAN | TietKhi.THU_PHAN;
  cacNgayMauGanNhat: readonly NgayDanSu[];
  khoangCachNgay: number;
  ngayXaHienTaiSauLap: NgayDanSu;
  trangThai: KetQuaGanMauQ12;
  doiChieuLichHienTai: QuanHeVoiLichHienTaiQ12;
}

export interface BaoCaoHaiXaNguonQ12 {
  nam: number;
  muiGio: string;
  haiXa: readonly [ChungCuXaQ12, ChungCuXaQ12];
  nguon: readonly ['HAN:Q12:WYG_012-10b:二社', 'VIET:T1:Q12:p870:HAI_XA'];
  phamVi: 'SHADOW_Q12_HAI_XA_NGUON_KHONG_SUA_PHUC_XA_PRODUCTION';
}

function chungCuMotXa(
  loaiXa: 'XUAN_XA' | 'THU_XA',
  tiet: TietKhi.XUAN_PHAN | TietKhi.THU_PHAN,
  nam: number,
  muiGio: string,
  lich: Pick<TinhTietKhiService, 'tinhThoiDiemTietKhi'>,
  ngayXaHienTaiSauLap: NgayDanSu,
): ChungCuXaQ12 {
  const ngayPhan = tinhNgayDanSuTaiMuiGio(lich.tinhThoiDiemTietKhi(nam, tiet), muiGio);
  const ngayMau: { ngay: NgayDanSu; khoangCach: number }[] = [];
  // The ten-day Heavenly Stem cycle guarantees at least one Wu within
  // five days either side. Both equidistant Wu dates must be preserved.
  for (let offset = -5; offset <= 5; offset += 1) {
    const ngay = congNgayDanSu(ngayPhan, offset);
    if (tinhCanChiNgay(ngay).can === ThienCan.MAU) {
      ngayMau.push({ ngay, khoangCach: Math.abs(offset) });
    }
  }
  if (!ngayMau.length) throw new Error('Không xác định được ngày Mậu quanh hai phân Q12');
  const khoangCachNgay = Math.min(...ngayMau.map((item) => item.khoangCach));
  const cacNgayMauGanNhat = ngayMau
    .filter((item) => item.khoangCach === khoangCachNgay)
    .map((item) => item.ngay);
  if (cacNgayMauGanNhat.length > 2) throw new Error('Không thể có quá hai ngày Mậu cùng gần nhất');
  const trangThai: KetQuaGanMauQ12 =
    cacNgayMauGanNhat.length === 1 ? 'MOT_NGAY_MAU_GAN_NHAT' : 'HAI_NGAY_MAU_CACH_BANG_NHAU';
  const doiChieuLichHienTai: QuanHeVoiLichHienTaiQ12 =
    trangThai !== 'MOT_NGAY_MAU_GAN_NHAT'
      ? 'CHUA_KET_LUAN_KHI_HAI_NGAY_GAN_NHU_NHAU'
      : cacNgayMauGanNhat[0] === ngayXaHienTaiSauLap
        ? 'TRUNG_NGAY'
        : 'KHAC_NGAY';
  return {
    loaiXa,
    ngayPhan,
    tietKhi: tiet,
    cacNgayMauGanNhat,
    khoangCachNgay,
    ngayXaHienTaiSauLap,
    trangThai,
    doiChieuLichHienTai,
  };
}

/**
 * Q12 primary evidence and legacy-code comparison for two She dates.
 * The return value is NOT a verified 伏社 day and must not be fed into
 * factor-day inputs, Q11 original-witness annotations, or production UI.
 */
export function doiChieuHaiXaNguonQ12(
  nam: number,
  muiGio: string,
  tietKhi: TinhTietKhiService,
): BaoCaoHaiXaNguonQ12 {
  if (!Number.isInteger(nam) || nam < 1 || nam > 9999) {
    throw new RangeError('Năm ngoài phạm vi kiểm thử đối chiếu Hai Xã Q12');
  }
  if (!muiGio.trim()) throw new RangeError('Thiếu múi giờ cho đối chiếu Hai Xã Q12');
  const hienTai = tinhCacNgayPhucXa(nam, muiGio, tietKhi);
  return {
    nam,
    muiGio,
    haiXa: [
      chungCuMotXa('XUAN_XA', TietKhi.XUAN_PHAN, nam, muiGio, tietKhi, hienTai.xuanXa),
      chungCuMotXa('THU_XA', TietKhi.THU_PHAN, nam, muiGio, tietKhi, hienTai.thuXa),
    ],
    nguon: ['HAN:Q12:WYG_012-10b:二社', 'VIET:T1:Q12:p870:HAI_XA'],
    phamVi: 'SHADOW_Q12_HAI_XA_NGUON_KHONG_SUA_PHUC_XA_PRODUCTION',
  };
}
