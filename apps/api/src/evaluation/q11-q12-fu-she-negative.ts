import {
  NgayDanSu,
  congNgayDanSu,
  phanTichNgayDanSu,
  soSanhNgayDanSu,
} from '../calendar/civil-date';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { TinhLichService } from '../calendar/calendar.service';
import { TietKhi } from '../calendar/domain/solar-term';

/**
 * Negative-only original Q11 §33 伏社日 evidence. Original Q12:
 * WYG_012-10b 二社: 二分前後近戊為社; 三伏: 夏至後三庚...立秋後初庚.
 * Vietnamese Tập I printed 870/PDF877 records both prescriptions.
 *
 * Q12's three named 伏 dates may denote beginnings of longer periods;
 * the text here does not source-verify their lengths. Therefore we
 * conservatively leave UNKNOWN for a very broad entire potential Fu
 * envelope, from Ha Chi minus one to Lap Thu PLUS SIXTY full civil days.
 * Similarly the nearest-Wu She candidates (including ties) always lie
 * within ±5 days of each Fen; use ±8 to cover localization uncertainty.
 *
 * NO positive 伏社 result; NO fifth-Wu-after-Lap legacy She witness.
 * These intervals are deliberately OVERinclusive, not source-certified
 * "dates of Phuc/Xa", and cannot issue Ji, Yi, or day selection.
 */
export interface ChungCuPhuDinhPhucXaQ12 {
  ngayDanSu: NgayDanSu;
  muiGio: string;
  maMucNguon: 'Q11:SECTION_33';
  chuHanKiNguon: '忌伏社日';
  phamVi: 'CHI_PHU_DINH_NGOAI_MOI_KHOANG_Q12_KHONG_XAC_NHAN_NGAY_PHUC_XA';
  khoangCoThePhuc: { tuNgay: NgayDanSu; denNgay: NgayDanSu };
  khoangCoTheXuanXa: { tuNgay: NgayDanSu; denNgay: NgayDanSu };
  khoangCoTheThuXa: { tuNgay: NgayDanSu; denNgay: NgayDanSu };
  ketQuaDieuKien: 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';
  duocKetLuanNgay: false;
}

type CalendarQ12 = Pick<TinhLichService, 'tinhThoiDiemTietKhi'>;

function inRange(ngay: NgayDanSu, left: NgayDanSu, right: NgayDanSu): boolean {
  return soSanhNgayDanSu(left, ngay) <= 0 && soSanhNgayDanSu(ngay, right) <= 0;
}

export function phuDinhPhucXaNgoaiKhoangNguonQ12(
  ngayDanSu: NgayDanSu,
  muiGio: string,
  lich: CalendarQ12,
): Readonly<ChungCuPhuDinhPhucXaQ12> {
  const { nam } = phanTichNgayDanSu(ngayDanSu);
  if (!muiGio.trim()) throw new RangeError('Thiếu múi giờ Q12 Hai Xã/Tam Phục');
  const solarDate = (term: TietKhi) =>
    tinhNgayDanSuTaiMuiGio(lich.tinhThoiDiemTietKhi(nam, term), muiGio);
  const haChi = solarDate(TietKhi.HA_CHI);
  const lapThu = solarDate(TietKhi.LAP_THU);
  const xuanPhan = solarDate(TietKhi.XUAN_PHAN);
  const thuPhan = solarDate(TietKhi.THU_PHAN);

  // Overinclusive windows are computed only from Q12's explicit named
  // seasonal markers and Q1's SAME source calendar. They are *not*
  // the disputed positive Fu/She dates; no arbitrary Mậu tie-break.
  const khoangCoThePhuc = {
    tuNgay: congNgayDanSu(haChi, -1),
    denNgay: congNgayDanSu(lapThu, 60),
  };
  const khoangCoTheXuanXa = {
    tuNgay: congNgayDanSu(xuanPhan, -8),
    denNgay: congNgayDanSu(xuanPhan, 8),
  };
  const khoangCoTheThuXa = {
    tuNgay: congNgayDanSu(thuPhan, -8),
    denNgay: congNgayDanSu(thuPhan, 8),
  };
  const coThe =
    inRange(ngayDanSu, khoangCoThePhuc.tuNgay, khoangCoThePhuc.denNgay) ||
    inRange(ngayDanSu, khoangCoTheXuanXa.tuNgay, khoangCoTheXuanXa.denNgay) ||
    inRange(ngayDanSu, khoangCoTheThuXa.tuNgay, khoangCoTheThuXa.denNgay);
  return {
    ngayDanSu,
    muiGio,
    maMucNguon: 'Q11:SECTION_33',
    chuHanKiNguon: '忌伏社日',
    phamVi: 'CHI_PHU_DINH_NGOAI_MOI_KHOANG_Q12_KHONG_XAC_NHAN_NGAY_PHUC_XA',
    khoangCoThePhuc,
    khoangCoTheXuanXa,
    khoangCoTheThuXa,
    ketQuaDieuKien: coThe ? 'CHUA_DU_CHUNG_CU' : 'KHONG_KHOP_DIEU_KIEN',
    duocKetLuanNgay: false,
  };
}
