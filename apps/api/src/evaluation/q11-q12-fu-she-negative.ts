import {
  NgayDanSu,
  congNgayDanSu,
  phanTichNgayDanSu,
  soSanhNgayDanSu,
} from '../calendar/civil-date';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { TinhLichService } from '../calendar/calendar.service';
import { TietKhi } from '../calendar/domain/solar-term';
import { ThienCan } from '../calendar/domain/heavenly-stem';
import { tinhCanChiNgay } from '../calendar/sexagenary-day';

/**
 * Negative-only original Q11 §33 伏社日 evidence. Original Q12:
 * WYG_012-10b 二社: 二分前後近戊為社; 三伏: 夏至後三庚...立秋後初庚.
 * Vietnamese Tập I printed 870/PDF877 records both prescriptions.
 *
 * Q12's three named 伏 dates may denote beginnings of longer periods;
 * the text here does not source-verify their lengths. Therefore we
 * conservatively leave UNKNOWN for a very broad potential-Fu period
 * AFTER the EARLIEST possible third Geng from summer solstice (with a
 * one-day buffer), through Lap Thu PLUS SIXTY full civil days. Before
 * the earliest possible THIRD Geng, however, the FIRST Fu cannot have
 * started under the original Q12 rule, even though the duration of each
 * Fu remains unknown. That is a certified NECESSARY negative only.
 * Similarly the nearest-Wu She candidates (including ties) always lie
 * within ±5 days of each Fen; use ±8 to cover localization uncertainty.
 *
 * CRITICAL bilingual margin: the exact original Vietnamese T1 Q12 p870,
 * PDF877, has an EDITORIAL PARENTHESIS after this main 二社 rule
 * ("Có chú thích của Thiên Chủ ... ngày Mậu trước sau Lập Xuân năm
 * ngày là Xuân Xã, ngày Mậu sau Lập Thu năm ngày là Thu Xã.
 * Cần khảo cứu thêm ND"). This is NOT in pinned Hán WYG_012-10b;
 * we MUST NOT secretly replace the main rule with that annotation.
 * Until independently resolved, dates near both named Lap terms must
 * stay UNKNOWN too, rather than being falsely marked source-negative.
 * Use a deliberately overinclusive ±8-day civil window around each Lap,
 * regardless of whether "năm ngày" means five civil days or a fifth-Wu
 * count. Fifth Wu after Lap happens near the Fen window already.
 *
 * A new, INDEPENDENT NECESSARY condition narrows only She: both the
 * original Hán main rule and the distinct Vietnamese editor's alternatives
 * expressly require a 戊 (Mậu) day. A non-Mậu day outside the entire
 * broad possible-FU period is source-NEGATIVE for 伏社, even if it falls
 * inside an uncertain She/equinox/Lập window. This is not a chosen She day.
 *
 * NO positive 伏社 result; NO fifth-Wu-after-Lap legacy She witness.
 * The original WYG_012-10b explicitly says if the summer solstice DAY
 * is a 庚 day, THAT day is counted as the first Geng. To avoid guessing
 * when a different historical local-day boundary was chosen, count the
 * third Geng inclusive from ALL of solstice day−1/day/day+1, keep the
 * EARLIEST third Geng minus one day as the FU envelope lower bound.
 * This can safely refute an overly wide summer UNKNOWN without claiming
 * the exact first-Fu date, the durations, or a §33 Ji.
 *
 * The Fu interval remains deliberately OVERinclusive because the lengths
 * of original 伏 periods are unproven. Never infer a Ji from a Mậu day.
 */
export interface ChungCuPhuDinhPhucXaQ12 {
  ngayDanSu: NgayDanSu;
  muiGio: string;
  maMucNguon: 'Q11:SECTION_33';
  chuHanKiNguon: '忌伏社日';
  phamVi: 'CHI_PHU_DINH_NGOAI_MOI_KHOANG_Q12_KHONG_XAC_NHAN_NGAY_PHUC_XA';
  khoangCoThePhuc: { tuNgay: NgayDanSu; denNgay: NgayDanSu };
  /** Hán WYG_012-10b 三伏: 夏至後三庚為初伏. If the solar-term
   * civil day itself is 庚, the source expressly counts it as first 庚.
   * We take the earliest THIRD Geng over ±1 local-day uncertainty.
   */
  chuNguonCanhThuBa: '夏至後三庚為初伏';
  ngayHaChiNguon: NgayDanSu;
  baUngVienNgayCanhThuBa: readonly [NgayDanSu, NgayDanSu, NgayDanSu];
  ngayCanhThuBaSomNhat: NgayDanSu;
  /** Lower bound is one civil day BEFORE the earliest possible onset;
   * do NOT claim the first-Fu onset or end of last-Fu period is known.
   */
  nguonRanTruocPhuc: 'CHUAN_CANH_THU_BA_SOM_NHAT_TRU_MOT_NGAY_CHI_PHU_DINH_TRUOC';
  khoangCoTheXuanXa: { tuNgay: NgayDanSu; denNgay: NgayDanSu };
  khoangCoTheThuXa: { tuNgay: NgayDanSu; denNgay: NgayDanSu };
  /** Original Vietnamese EDITORIAL (not Hán main rule): Lập Xuân alternative. */
  khoangChuThichVietXuanXaGanLapXuan: { tuNgay: NgayDanSu; denNgay: NgayDanSu };
  /** Original Vietnamese EDITORIAL (not Hán main rule): Lập Thu alternative. */
  khoangChuThichVietThuXaGanLapThu: { tuNgay: NgayDanSu; denNgay: NgayDanSu };
  tinhTrangChuThichHaiXa: 'CHU_THICH_VIET_KHAC_CHINH_VAN_HAN_CHUA_PHAN_XU';
  nguonChuThichViet: 'T1_Q12_870_PDF877_CHU_THICH_THIEN_CHU';
  /** Source-independent fixed calendar stem. Every interpretation of She
   * demands 戊; this must not be used to classify possible Fu intervals. */
  canNgay: ThienCan;
  ketQuaCanMauCanThietChoXa:
    'CAN_MAU_CHI_DU_DIEU_KIEN_CAN_THIET_CHUA_XAC_NHAN_XA' | 'KHONG_PHAI_CAN_MAU_KHONG_THE_LA_XA';
  trongKhoangCoThePhuc: boolean;
  trongMotKhoangCoTheXa: boolean;
  ketQuaDieuKien: 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';
  duocKetLuanNgay: false;
}

type CalendarQ12 = Pick<TinhLichService, 'tinhThoiDiemTietKhi'>;

function inRange(ngay: NgayDanSu, left: NgayDanSu, right: NgayDanSu): boolean {
  return soSanhNgayDanSu(left, ngay) <= 0 && soSanhNgayDanSu(ngay, right) <= 0;
}

/**
 * Original Q12 first-Fu onset is the THIRD Geng date from the Ha Chi
 * civil date inclusive. The Hán book explicitly counts a Geng Ha Chi
 * itself as FIRST Geng. This helper performs no new factor calculation.
 * The Geng day stem repeats every ten civil days in the authenticated
 * sexagenary cycle; only source text + a calendar day are used.
 */
export function ngayCanhThuBaTinhTuHaChiNguonQ12(ngayHaChi: NgayDanSu): NgayDanSu {
  let gengCount = 0;
  for (let i = 0; i <= 30; i++) {
    const civil = congNgayDanSu(ngayHaChi, i);
    if (tinhCanChiNgay(civil).can === ThienCan.CANH) {
      gengCount++;
      if (gengCount === 3) return civil;
    }
  }
  throw new Error('Q12 Tam Phục: chưa tìm thấy ba ngày Canh sau ngày Hạ chí');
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
  const lapXuan = solarDate(TietKhi.LAP_XUAN);
  const lapThu = solarDate(TietKhi.LAP_THU);
  const xuanPhan = solarDate(TietKhi.XUAN_PHAN);
  const thuPhan = solarDate(TietKhi.THU_PHAN);

  // Q12 original Hán explicitly counts a 庚 夏至 civil day as the FIRST
  // Geng; the THIRD such Geng is necessarily later than three Geng day
  // occurrences including the first. Historical local-day boundaries
  // can differ at the solar-term instant, so test all three nearby
  // potential solstice civil dates and protect one day BEFORE the EARLIEST
  // third Geng. No positive third-Geng/Ji, no Fu duration claim.
  const baUngVienNgayCanhThuBa = [
    ngayCanhThuBaTinhTuHaChiNguonQ12(congNgayDanSu(haChi, -1)),
    ngayCanhThuBaTinhTuHaChiNguonQ12(haChi),
    ngayCanhThuBaTinhTuHaChiNguonQ12(congNgayDanSu(haChi, 1)),
  ] as const;
  const ngayCanhThuBaSomNhat = [...baUngVienNgayCanhThuBa].sort()[0]!;
  const khoangCoThePhuc = {
    tuNgay: congNgayDanSu(ngayCanhThuBaSomNhat, -1),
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
  // The Vietnamese TRANSLATOR/EDITOR'S note points to Lap Xuan/Lap Thu,
  // distinct from the Hán main 二分 rule. Neither version is silently
  // "corrected" here; both regions are retained solely as uncertainty.
  const khoangChuThichVietXuanXaGanLapXuan = {
    tuNgay: congNgayDanSu(lapXuan, -8),
    denNgay: congNgayDanSu(lapXuan, 8),
  };
  const khoangChuThichVietThuXaGanLapThu = {
    tuNgay: congNgayDanSu(lapThu, -8),
    denNgay: congNgayDanSu(lapThu, 8),
  };
  const trongKhoangCoThePhuc = inRange(ngayDanSu, khoangCoThePhuc.tuNgay, khoangCoThePhuc.denNgay);
  const trongMotKhoangCoTheXa =
    inRange(ngayDanSu, khoangCoTheXuanXa.tuNgay, khoangCoTheXuanXa.denNgay) ||
    inRange(ngayDanSu, khoangCoTheThuXa.tuNgay, khoangCoTheThuXa.denNgay) ||
    inRange(
      ngayDanSu,
      khoangChuThichVietXuanXaGanLapXuan.tuNgay,
      khoangChuThichVietXuanXaGanLapXuan.denNgay,
    ) ||
    inRange(
      ngayDanSu,
      khoangChuThichVietThuXaGanLapThu.tuNgay,
      khoangChuThichVietThuXaGanLapThu.denNgay,
    );
  // Q12 Hán 二分前後近戊 and Vietnamese note both require 戊 for SHE.
  // They DO NOT establish the length of FU, so never narrow Fu this way.
  const canNgay = tinhCanChiNgay(ngayDanSu).can;
  const coCanMauChoXa = canNgay === ThienCan.MAU;
  const coThe = trongKhoangCoThePhuc || (trongMotKhoangCoTheXa && coCanMauChoXa);
  return {
    ngayDanSu,
    muiGio,
    maMucNguon: 'Q11:SECTION_33',
    chuHanKiNguon: '忌伏社日',
    phamVi: 'CHI_PHU_DINH_NGOAI_MOI_KHOANG_Q12_KHONG_XAC_NHAN_NGAY_PHUC_XA',
    khoangCoThePhuc,
    chuNguonCanhThuBa: '夏至後三庚為初伏',
    ngayHaChiNguon: haChi,
    baUngVienNgayCanhThuBa,
    ngayCanhThuBaSomNhat,
    nguonRanTruocPhuc: 'CHUAN_CANH_THU_BA_SOM_NHAT_TRU_MOT_NGAY_CHI_PHU_DINH_TRUOC',
    khoangCoTheXuanXa,
    khoangCoTheThuXa,
    khoangChuThichVietXuanXaGanLapXuan,
    khoangChuThichVietThuXaGanLapThu,
    tinhTrangChuThichHaiXa: 'CHU_THICH_VIET_KHAC_CHINH_VAN_HAN_CHUA_PHAN_XU',
    nguonChuThichViet: 'T1_Q12_870_PDF877_CHU_THICH_THIEN_CHU',
    canNgay,
    ketQuaCanMauCanThietChoXa: coCanMauChoXa
      ? 'CAN_MAU_CHI_DU_DIEU_KIEN_CAN_THIET_CHUA_XAC_NHAN_XA'
      : 'KHONG_PHAI_CAN_MAU_KHONG_THE_LA_XA',
    trongKhoangCoThePhuc,
    trongMotKhoangCoTheXa,
    ketQuaDieuKien: coThe ? 'CHUA_DU_CHUNG_CU' : 'KHONG_KHOP_DIEU_KIEN',
    duocKetLuanNgay: false,
  };
}
