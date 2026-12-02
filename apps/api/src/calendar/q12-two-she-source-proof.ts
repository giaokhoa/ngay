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

/**
 * Two explicitly HYPOTHETICAL readings of the later Vietnamese editorial
 * note at T1 printed 870 / PDF 877. They are NOT replacements for Hán
 * 二分前後近戊為社 and NOT original-book certified She dates.
 *
 * The note says 5 days around Lập Xuân / after Lập Thu, but never
 * determines whether '5 days' are literal civil days or fifth 戊.
 * In the fifth-Wu scenario we show the EXISTING legacy calculator ONLY as
 * a contrast, never using it to validate original-book language.
 */
export interface ChuThichHaiXaVietChuaPhanXuQ12 {
  nguonChuThichViet: 'VIET:T1:Q12:IN870:PDF877:CHU_THICH_THIEN_CHU';
  ngayLap: NgayDanSu;
  tietKhiLap: TietKhi.LAP_XUAN | TietKhi.LAP_THU;
  /** Possible 戊 days in ±5 CIVIL days around Lập Xuân,
   * or from Lập Thu through +5 days (inclusive for ambiguity).
   * This is merely ONE possible reading, not a selected She date.
   */
  cacNgayMauNeuDocNamNgayDanSu: readonly NgayDanSu[];
  /** Fifth 戊 STRICTLY after Lap, as computed by the legacy code
   * (which the Hán main clause does not license).
   */
  ngayMauThuNamNeuDemLan: NgayDanSu;
  tinhTrang: 'CHU_THICH_VIET_NAM_NGAY_CHUA_RO_CACH_DEM_KHONG_NHAP_LICH';
  duocChonNgayXa: false;
}

export interface ChungCuXaQ12 {
  loaiXa: 'XUAN_XA' | 'THU_XA';
  ngayPhan: NgayDanSu;
  tietKhi: TietKhi.XUAN_PHAN | TietKhi.THU_PHAN;
  cacNgayMauGanNhat: readonly NgayDanSu[];
  khoangCachNgay: number;
  ngayXaHienTaiSauLap: NgayDanSu;
  chuThichVietChuaPhanXu: Readonly<ChuThichHaiXaVietChuaPhanXuQ12>;
  trangThai: KetQuaGanMauQ12;
  doiChieuLichHienTai: QuanHeVoiLichHienTaiQ12;
}

export interface BaoCaoHaiXaNguonQ12 {
  nam: number;
  muiGio: string;
  haiXa: readonly [ChungCuXaQ12, ChungCuXaQ12];
  nguon: readonly ['HAN:Q12:WYG_012-10b:二社', 'VIET:T1:Q12:p870:HAI_XA'];
  phamVi: 'SHADOW_Q12_HAI_XA_NGUON_KHONG_SUA_PHUC_XA_PRODUCTION';
  tinhTrangChuThich: 'CHU_THICH_VIET_HAI_LAP_KHAC_HAN_HAI_PHAN_KHONG_DU_KET_LUAN';
  duocKetLuanNgay: false;
}

function chungCuMotXa(
  loaiXa: 'XUAN_XA' | 'THU_XA',
  tiet: TietKhi.XUAN_PHAN | TietKhi.THU_PHAN,
  nam: number,
  muiGio: string,
  lich: Pick<TinhTietKhiService, 'tinhThoiDiemTietKhi'>,
  ngayXaHienTaiSauLap: NgayDanSu,
): ChungCuXaQ12 {
  const lap = loaiXa === 'XUAN_XA' ? TietKhi.LAP_XUAN : TietKhi.LAP_THU;
  const ngayLap = tinhNgayDanSuTaiMuiGio(lich.tinhThoiDiemTietKhi(nam, lap), muiGio);
  const mauTrongNamNgay: NgayDanSu[] = [];
  // The parenthetical note has NO independent calendar tie-break. These
  // deliberately overinclusive candidate intervals merely make the two
  // possible interpretations inspectable alongside original 二分.
  for (let offset = loaiXa === 'XUAN_XA' ? -5 : 0; offset <= 5; offset++) {
    const date = congNgayDanSu(ngayLap, offset);
    if (tinhCanChiNgay(date).can === ThienCan.MAU) mauTrongNamNgay.push(date);
  }
  const chuThichVietChuaPhanXu: ChuThichHaiXaVietChuaPhanXuQ12 = {
    nguonChuThichViet: 'VIET:T1:Q12:IN870:PDF877:CHU_THICH_THIEN_CHU',
    ngayLap,
    tietKhiLap: lap,
    cacNgayMauNeuDocNamNgayDanSu: mauTrongNamNgay,
    ngayMauThuNamNeuDemLan: ngayXaHienTaiSauLap,
    tinhTrang: 'CHU_THICH_VIET_NAM_NGAY_CHUA_RO_CACH_DEM_KHONG_NHAP_LICH',
    duocChonNgayXa: false,
  };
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
    chuThichVietChuaPhanXu,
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
    tinhTrangChuThich: 'CHU_THICH_VIET_HAI_LAP_KHAC_HAN_HAI_PHAN_KHONG_DU_KET_LUAN',
    duocKetLuanNgay: false,
  };
}

/** Authenticate a source-only report against an INDEPENDENT civil
 * request identity; never use this comparator as a positive Q11 Ji.
 */
export function kiemTraHaiXaNguonQ12(
  witness: Readonly<BaoCaoHaiXaNguonQ12>,
  origin: Readonly<Pick<BaoCaoHaiXaNguonQ12, 'nam' | 'muiGio'>>,
  lich: TinhTietKhiService,
): boolean {
  if (
    !witness ||
    witness.nam !== origin.nam ||
    witness.muiGio !== origin.muiGio ||
    witness.duocKetLuanNgay !== false
  )
    return false;
  try {
    return (
      JSON.stringify(witness) ===
      JSON.stringify(doiChieuHaiXaNguonQ12(origin.nam, origin.muiGio, lich))
    );
  } catch {
    return false;
  }
}
