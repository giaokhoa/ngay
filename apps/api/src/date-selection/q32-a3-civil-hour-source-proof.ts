import { NgayDanSu, phanTichNgayDanSu } from '../calendar/civil-date';
import { DiaChi, DIA_CHI_THEO_THU_TU } from '../calendar/domain/earthly-branch';
import { CanChi } from '../calendar/domain/sexagenary-cycle';
import { tinhCanChiNgay } from '../calendar/sexagenary-day';
import { kiemTraPhu60DongQ32, lay60DongQ32PhuNguon } from './q32-all-narrow-hour-coverage';
import { TenThanHoangHac } from './hoang-hac-dao';
import { HAI_DONG_12_GIO_NGUON_Q32 } from './q32-two-hour-rows-original-proof';

/**
 * A3 M4 — read-only, source-scoped bridge from one UTC instant to a
 * modern IANA civil date/hour slot and the existing sixty Q32 day rows.
 * NEVER a new hour selector. Q32 WYG_031-1a explicitly requires
 * selection of the DAY first; the Q10/Q11 day gate remains unfinished.
 *
 * Hán Q32 KR3g0051_031 SHA256:
 * 6924cd0e4087bdf2f3f85293b44f21448550472b5a0371895b1e0695ceeaf4ce
 * WYG_031-23a omits the entire 壬子 row, present in Việt T2 in671–672/
 * PDF674–675; WYG_031-17a transcribes 己亥 as 巳亥, present in Việt
 * T2 in667–668/PDF670–671. Two rows have independent Vietnamese
 * hour-cell witnesses; others retain narrow table coverage only.
 */
export interface ChungCuGioNguonHepQ32A3 {
  thoiDiemUtc: string;
  muiGio: string;
  ngayDanSuTaiMuiGio: NgayDanSu;
  gioDanSu: number;
  chiGioTheoDongHo: DiaChi;
  canChiNgayTheoLichDanSu: Readonly<CanChi>;
  soHangNguonHep: 60;
  soOGioNguonHep: 720;
  folioHan: 'WYG_031-1a..45a';
  maNguonHan: 'KR3g0051_031:SHA256:6924cd0e4087bdf2f3f85293b44f21448550472b5a0371895b1e0695ceeaf4ce';
  nguonQ9: 'WYG_009-34b..36b:THOI_THAN';
  nguonDongViet: 'T2_Q32_IN667-668_PDF670-671' | 'T2_Q32_IN671-672_PDF674-675' | null;
  saiKhacHan: 'Q32_KY_HOI_KANRIPO_JI_AS_SI' | 'Q32_NHAM_TY_KANRIPO_ROW_OMITTED' | null;
  thanGioNguonDaDoi: TenThanHoangHac | null;
  nguBatNgoNguonDaDoi: boolean | null;
  /** Near 23:00–00:59 a civil day does not settle which sexagenary day
   * is assigned to 子 without an original-book rollover convention. */
  tinhTrangRanhCanChiNgay:
    'CHUA_DU_CHUNG_CU_RANH_GIO_TY' | 'CHI_CO_CAN_CHI_NGAY_DAN_SU_THEO_PHAN_MEM';
  quyDangThienMon: 'CHUA_DU_CHUNG_CU_NGUYET_TUONG_NGAY_DEM_VI_TRI';
  tuDaiCat: 'CHUA_DU_CHUNG_CU_TIEU_PHA_24_VI_TRI_KHAC';
  ketQuaNguonGio: 'CHUA_DU_CHUNG_CU';
  duocKetLuanGio: false;
  duocKetLuanNgay: false;
  duocPhepChonGio: false;
}

const PIN_Q32 =
  'KR3g0051_031:SHA256:6924cd0e4087bdf2f3f85293b44f21448550472b5a0371895b1e0695ceeaf4ce' as const;

function phanNgayGioTaiMuiGio(thoiDiem: Date, muiGio: string): { ngay: string; gio: number } {
  if (!Number.isFinite(thoiDiem.getTime()) || !muiGio.trim()) {
    throw new RangeError('Q32 A3 thiếu UTC instant hoặc IANA');
  }
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: muiGio,
    calendar: 'gregory',
    numberingSystem: 'latn',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    hourCycle: 'h23',
  });
  const parts = formatter.formatToParts(thoiDiem);
  const part = (kind: Intl.DateTimeFormatPartTypes): string => {
    const value = parts.find((item) => item.type === kind)?.value;
    if (!value) throw new Error('Q32 A3 IANA không đủ thành phần ngày giờ');
    return value;
  };
  const ngay = [part('year').padStart(4, '0'), part('month'), part('day')].join('-');
  phanTichNgayDanSu(ngay);
  const gio = Number(part('hour'));
  if (!Number.isInteger(gio) || gio < 0 || gio > 23) {
    throw new RangeError('Q32 A3 giờ địa phương không hợp lệ');
  }
  return { ngay, gio };
}

export function lapChungCuGioNguonHepQ32A3(
  thoiDiemUtc: Date,
  muiGio: string,
): Readonly<ChungCuGioNguonHepQ32A3> {
  const { ngay, gio } = phanNgayGioTaiMuiGio(thoiDiemUtc, muiGio);
  const { nam } = phanTichNgayDanSu(ngay);
  if (nam < 1900 || nam > 2100) {
    throw new RangeError('Q32 A3 chỉ đối chiếu ngày dân sự 1900–2100');
  }
  if (kiemTraPhu60DongQ32().length !== 0 || lay60DongQ32PhuNguon().length !== 60) {
    throw new Error('Q32 A3 thiếu 60/60 hàng hoặc 720/720 ô nguồn hẹp');
  }
  const canChiNgayTheoLichDanSu = tinhCanChiNgay(ngay);
  const chiGioTheoDongHo = DIA_CHI_THEO_THU_TU[Math.floor(((gio + 1) % 24) / 2)];
  if (!chiGioTheoDongHo) throw new RangeError('Q32 A3 không có chi giờ');
  const direct = HAI_DONG_12_GIO_NGUON_Q32.find(
    (row) =>
      row.ngayCanChi.can === canChiNgayTheoLichDanSu.can &&
      row.ngayCanChi.chi === canChiNgayTheoLichDanSu.chi,
  );
  // Never attach a row-specific Hoàng/Hắc name across the disputed 子 day rollover.
  const cell =
    gio === 23 || gio === 0
      ? undefined
      : direct?.oGio.find((item) => item.chiGio === chiGioTheoDongHo);
  return {
    thoiDiemUtc: thoiDiemUtc.toISOString(),
    muiGio,
    ngayDanSuTaiMuiGio: ngay,
    gioDanSu: gio,
    chiGioTheoDongHo,
    canChiNgayTheoLichDanSu,
    soHangNguonHep: 60,
    soOGioNguonHep: 720,
    folioHan: 'WYG_031-1a..45a',
    maNguonHan: PIN_Q32,
    nguonQ9: 'WYG_009-34b..36b:THOI_THAN',
    nguonDongViet:
      direct?.maNguon === 'Q32:GIO_KY_HOI'
        ? 'T2_Q32_IN667-668_PDF670-671'
        : direct?.maNguon === 'Q32:GIO_NHAM_TY'
          ? 'T2_Q32_IN671-672_PDF674-675'
          : null,
    saiKhacHan: direct?.saiKhacId ?? null,
    thanGioNguonDaDoi: cell?.thanGio ?? null,
    nguBatNgoNguonDaDoi: cell?.nguBatNgo ?? null,
    tinhTrangRanhCanChiNgay:
      gio === 23 || gio === 0
        ? 'CHUA_DU_CHUNG_CU_RANH_GIO_TY'
        : 'CHI_CO_CAN_CHI_NGAY_DAN_SU_THEO_PHAN_MEM',
    quyDangThienMon: 'CHUA_DU_CHUNG_CU_NGUYET_TUONG_NGAY_DEM_VI_TRI',
    tuDaiCat: 'CHUA_DU_CHUNG_CU_TIEU_PHA_24_VI_TRI_KHAC',
    ketQuaNguonGio: 'CHUA_DU_CHUNG_CU',
    duocKetLuanGio: false,
    duocKetLuanNgay: false,
    duocPhepChonGio: false,
  };
}

/** Origin is supplied separately to detect witness tampering with day/zone. */
export function kiemTraChungCuGioNguonHepQ32A3(
  evidence: Readonly<ChungCuGioNguonHepQ32A3>,
  thoiDiemGoc: Date,
  muiGioGoc: string,
): boolean {
  if (
    !evidence ||
    evidence.thoiDiemUtc !== thoiDiemGoc.toISOString() ||
    evidence.muiGio !== muiGioGoc ||
    evidence.duocKetLuanGio !== false ||
    evidence.duocKetLuanNgay !== false ||
    evidence.duocPhepChonGio !== false
  )
    return false;
  try {
    return (
      JSON.stringify(evidence) ===
      JSON.stringify(lapChungCuGioNguonHepQ32A3(thoiDiemGoc, muiGioGoc))
    );
  } catch {
    return false;
  }
}
