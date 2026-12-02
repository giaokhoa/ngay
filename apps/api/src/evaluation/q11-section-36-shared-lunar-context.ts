import { type TinhLichService } from '../calendar/calendar.service';
import { type NgayDanSu, phanTichNgayDanSu } from '../calendar/civil-date';
import { tinhThangAmTuSocDongChi } from '../calendar/lunar-month';
import type { BoChungCuQ10Q11TheoNgay } from './q10-q11-source-day-bundle';

/**
 * A3 M2 — read-only §36 bridge over the SAME REAL source-day bundle.
 *
 * Original book sources: Việt T1 Q10 in829/PDF836 (朔弦朢),
 * Q11 §36 in853/PDF860 (十五日 is a SEPARATE lexeme from 朔弦望);
 * Hán WYG_010-71a and WYG_011-16a..16b.
 *
 * Modern lunisolar leap-month classification is displayed ONLY as
 * technical calendar metadata. It cannot authenticate a Qing-calendar
 * civil-day rule, the phase date, or the complete Q10 Yi/Ji gate.
 */
export interface ChungCuHaiDieuKienLichQ11M36A3 {
  ngayDanSu: NgayDanSu;
  muiGio: string;
  maMucNguon: 'Q11:SECTION_36';
  nguon: readonly ['HAN:WYG_010-71a:朔弦朢', 'HAN:WYG_011-16a..16b:十五日朔弦望'];
  ngayTrongThangTheoSocPhanMem: number;
  ngaySocTheoPhanMem: NgayDanSu;
  ngaySocKeTiepTheoPhanMem: NgayDanSu;
  dieuKien15TheoNguonQ11: 'KHOP_DIEU_KIEN' | 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';
  dieuKienPhaTheoNguonQ11: 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';
  thangNhuanTheoQuyUocHienDai: boolean | null;
  thangAmTheoQuyUocHienDai: number | null;
  nguonThangNhuan: 'THAM_KHAO_THIEN_VAN_HIEN_DAI_KHONG_PHAI_LICH_HIEP_KY' | 'NGOAI_MIEN_THAM_KHAO';
  phamViQuyUocNgayPhaNguyenThu: 'CHUA_DU_CHUNG_CU';
  phamViThangNhuanNguyenThu: 'CHUA_DU_CHUNG_CU';
  ketQuaKyDuongTinh: 'CHUA_DU_CHUNG_CU';
  duocKetLuanNgay: false;
  duocPhepChonNgay: false;
}

export function lapChungCuHaiDieuKienLichQ11M36A3(
  ngayDanSu: NgayDanSu,
  muiGio: string,
  bundle: Readonly<BoChungCuQ10Q11TheoNgay>,
  lich: TinhLichService,
): Readonly<ChungCuHaiDieuKienLichQ11M36A3> {
  const { nam } = phanTichNgayDanSu(ngayDanSu);
  if (nam < 1900 || nam > 2100 || !muiGio.trim()) {
    throw new RangeError('A3 §36 ngoài miền 1900–2100 hoặc thiếu IANA');
  }
  const cert = bundle.q11.theoMuc[35]?.chungNhanTronMenhDeNguon;
  const lastTwo = cert?.cacMenhDeKy.slice(-2);
  const day15 = lastTwo?.[0];
  const phase = lastTwo?.[1];
  const lunar = bundle.ngayAm;
  if (
    bundle.q10.ngay.ngayDanSu !== ngayDanSu ||
    bundle.q10.ngay.muiGio !== muiGio ||
    bundle.soLanTinhYeuToNgay !== 1 ||
    cert?.maMucNguon !== 'Q11:SECTION_36' ||
    cert.duocKetLuanNgay !== false ||
    day15?.chuHan !== '十五日' ||
    phase?.chuHan !== '朔弦望' ||
    phase.ketQuaDieuKien !== bundle.phuDinhKyPhaQ10.ketQuaDieuKien ||
    !(['KHONG_KHOP_DIEU_KIEN', 'CHUA_DU_CHUNG_CU'] as readonly string[]).includes(
      phase.ketQuaDieuKien,
    ) ||
    lunar.ngayDanSu !== ngayDanSu ||
    lunar.muiGio !== muiGio ||
    lunar.ngayTrongThang < 1 ||
    lunar.ngayTrongThang > 30 ||
    (day15.ketQuaDieuKien === 'KHOP_DIEU_KIEN') !== (lunar.ngayTrongThang === 15)
  ) {
    throw new Error('A3 §36 bị tráo ngày, múi giờ, chữ Kị hoặc trộn 15 với pha');
  }

  const thangHienDai =
    nam >= 1902 && nam <= 2098 ? tinhThangAmTuSocDongChi(ngayDanSu, muiGio, lich) : null;
  if (
    thangHienDai &&
    (thangHienDai.ngaySoc !== lunar.ngaySoc ||
      thangHienDai.ngaySocKeTiep !== lunar.ngaySocKeTiep ||
      thangHienDai.duocKetLuanNgay !== false ||
      thangHienDai.duocXacNhanThangGocQ10PC31 !== false)
  ) {
    throw new Error('A3 §36 tháng âm tham khảo mâu thuẫn Sóc trong cùng bundle');
  }
  return {
    ngayDanSu,
    muiGio,
    maMucNguon: 'Q11:SECTION_36',
    nguon: ['HAN:WYG_010-71a:朔弦朢', 'HAN:WYG_011-16a..16b:十五日朔弦望'],
    ngayTrongThangTheoSocPhanMem: lunar.ngayTrongThang,
    ngaySocTheoPhanMem: lunar.ngaySoc,
    ngaySocKeTiepTheoPhanMem: lunar.ngaySocKeTiep,
    dieuKien15TheoNguonQ11: day15.ketQuaDieuKien,
    dieuKienPhaTheoNguonQ11: phase.ketQuaDieuKien,
    thangNhuanTheoQuyUocHienDai: thangHienDai?.laThangNhuan ?? null,
    thangAmTheoQuyUocHienDai: thangHienDai?.thang ?? null,
    nguonThangNhuan: thangHienDai
      ? 'THAM_KHAO_THIEN_VAN_HIEN_DAI_KHONG_PHAI_LICH_HIEP_KY'
      : 'NGOAI_MIEN_THAM_KHAO',
    phamViQuyUocNgayPhaNguyenThu: 'CHUA_DU_CHUNG_CU',
    phamViThangNhuanNguyenThu: 'CHUA_DU_CHUNG_CU',
    ketQuaKyDuongTinh: 'CHUA_DU_CHUNG_CU',
    duocKetLuanNgay: false,
    duocPhepChonNgay: false,
  };
}

/** Re-authenticate against original civil request, same bundle and calendar. */
export function kiemTraChungCuHaiDieuKienLichQ11M36A3(
  chungCu: Readonly<ChungCuHaiDieuKienLichQ11M36A3>,
  ngayGoc: NgayDanSu,
  muiGioGoc: string,
  bundle: Readonly<BoChungCuQ10Q11TheoNgay>,
  lich: TinhLichService,
): boolean {
  if (
    !chungCu ||
    chungCu.ngayDanSu !== ngayGoc ||
    chungCu.muiGio !== muiGioGoc ||
    chungCu.duocPhepChonNgay !== false ||
    chungCu.duocKetLuanNgay !== false
  )
    return false;
  try {
    return (
      JSON.stringify(chungCu) ===
      JSON.stringify(lapChungCuHaiDieuKienLichQ11M36A3(ngayGoc, muiGioGoc, bundle, lich))
    );
  } catch {
    return false;
  }
}
