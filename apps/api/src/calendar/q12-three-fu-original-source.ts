import { NgayDanSu, congNgayDanSu } from './civil-date';
import { tinhNgayDanSuTaiMuiGio } from './civil-date-timezone';
import { ThienCan } from './domain/heavenly-stem';
import { TietKhi } from './domain/solar-term';
import { tinhCanChiNgay } from './sexagenary-day';
import { TinhLichService } from './calendar.service';

/**
 * Q12 WYG_012-10b source day definitions of 三伏 (three named onsets).
 *
 * Original user Vietnamese Tập I Q12 printed p870 / PDF p877:
 * "Sau Hạ Chí Canh 3 là sơ phục, Canh 4 là trung phục, sau Lập Thu
 * sơ Canh là mạt phục. Như ngày Canh Hạ chí lấy làm sơ Canh,
 * ngày Canh Lập Thu lấy làm mạt Canh."
 *
 * Pinned Hán KR3g0051_012.txt WYG_012-10b:
 * "夏至後三庚為初伏四庚為中伏立秋後初庚為末伏"
 * "伏如庚日夏至即為初庚庚日立秋即為末伏".
 *
 * This evidence ONLY identifies the START DAYS named in Q12.
 * Neither the length of the three Fu periods nor the scope of
 * Q11 §33 忌伏社日 is certified. In particular, NEVER pass these
 * onsets into raw MaYeuTo.PHUC_XA or emit a positive source Ji.
 * Q12 二社 has a distinct nearest-Wu-to-equinox rule and tie issue;
 * do NOT borrow fifth-Wu-after-Lap convention from legacy.
 */

export interface ChungCuTamPhucQ12Nguon {
  nam: number;
  muiGio: string;
  nguonViet: 'T1_Q12_IN870_PDF877';
  nguonHan: 'WYG_012-10b';
  chuHan: '三伏';
  ngayHaChi: NgayDanSu;
  ngayLapThu: NgayDanSu;
  /** Third 庚 on or following LOCAL civil day containing 夏至. */
  soPhucNguon: NgayDanSu;
  /** Fourth 庚 on or following LOCAL civil day containing 夏至. */
  trungPhucNguon: NgayDanSu;
  /** First 庚 on or following LOCAL civil day containing 立秋. */
  matPhucNguon: NgayDanSu;
  phamVi: 'CHI_KHOA_BA_NGAY_BAT_DAU_PHUC_Q12_KHONG_KHOA_THOI_HAN_KY_Q11';
  duocPhepNhapKyQ11: false;
  duocKetLuanNgay: false;
}

/** Only the shared solar-term calendar; no second astronomy engine. */
type LichTietNguonQ12 = Pick<TinhLichService, 'tinhThoiDiemTietKhi'>;

/**
 * Use original ordinal 庚, including the Jie-local civil date if it is
 * a 庚 day. Fixed 10-day stem cycle makes the first event 0..9 days
 * after the term, the third 20..29 days, and fourth 30..39 days.
 * This source operation is independent of production Fu/She aliases.
 */
function canhThuNKeTuNgayTiet(ngayChuaTiet: NgayDanSu, n: 1 | 3 | 4): NgayDanSu {
  let count = 0;
  for (let day = 0; day <= 49; day++) {
    const candidate = congNgayDanSu(ngayChuaTiet, day);
    if (tinhCanChiNgay(candidate).can !== ThienCan.CANH) continue;
    count++;
    if (count === n) return candidate;
  }
  throw new Error('Q12 三伏 thiếu Canh thứ ' + n + ' tính cả ngày giao tiết');
}

export function lapBaMocTamPhucNguyenThuQ12(
  nam: number,
  muiGio: string,
  lich: LichTietNguonQ12,
): Readonly<ChungCuTamPhucQ12Nguon> {
  if (!Number.isInteger(nam) || nam < 1900 || nam > 2100) {
    throw new RangeError('Q12 三伏 chỉ chứng nguồn thiên văn 1900–2100');
  }
  if (!muiGio.trim()) throw new RangeError('Thiếu múi giờ chứng nguồn 三伏');
  const ngayHaChi = tinhNgayDanSuTaiMuiGio(lich.tinhThoiDiemTietKhi(nam, TietKhi.HA_CHI), muiGio);
  const ngayLapThu = tinhNgayDanSuTaiMuiGio(lich.tinhThoiDiemTietKhi(nam, TietKhi.LAP_THU), muiGio);
  const soPhucNguon = canhThuNKeTuNgayTiet(ngayHaChi, 3);
  const trungPhucNguon = canhThuNKeTuNgayTiet(ngayHaChi, 4);
  const matPhucNguon = canhThuNKeTuNgayTiet(ngayLapThu, 1);
  if (
    soPhucNguon >= trungPhucNguon ||
    trungPhucNguon >= matPhucNguon ||
    tinhCanChiNgay(soPhucNguon).can !== ThienCan.CANH ||
    tinhCanChiNgay(trungPhucNguon).can !== ThienCan.CANH ||
    tinhCanChiNgay(matPhucNguon).can !== ThienCan.CANH
  ) {
    throw new Error('Q12 三伏 thứ tự Canh nguyên thư không hợp lệ');
  }
  return {
    nam,
    muiGio,
    nguonViet: 'T1_Q12_IN870_PDF877',
    nguonHan: 'WYG_012-10b',
    chuHan: '三伏',
    ngayHaChi,
    ngayLapThu,
    soPhucNguon,
    trungPhucNguon,
    matPhucNguon,
    phamVi: 'CHI_KHOA_BA_NGAY_BAT_DAU_PHUC_Q12_KHONG_KHOA_THOI_HAN_KY_Q11',
    duocPhepNhapKyQ11: false,
    duocKetLuanNgay: false,
  };
}

/**
 * Fail closed against fabricated source date or permission. This is
 * only a source-only comparator, and NEVER an authorization to
 * issue Kị/Q10 day annotations or to alter the legacy Fu/She service.
 */
export function kiemTraBaMocTamPhucNguyenThuQ12(
  witness: Readonly<ChungCuTamPhucQ12Nguon>,
  lich: LichTietNguonQ12,
  origin: Readonly<Pick<ChungCuTamPhucQ12Nguon, 'nam' | 'muiGio'>>,
): boolean {
  // Authenticate the CIVIL request's year/zone independently from the
  // witness. Two IANA zones can legitimately have IDENTICAL solar-term
  // civil dates, so replaying only a forged witness.muiGio is insufficient.
  if (
    !witness ||
    witness.nam !== origin.nam ||
    witness.muiGio !== origin.muiGio ||
    witness.duocKetLuanNgay !== false ||
    witness.duocPhepNhapKyQ11 !== false
  )
    return false;
  try {
    return (
      JSON.stringify(witness) ===
      JSON.stringify(lapBaMocTamPhucNguyenThuQ12(witness.nam, witness.muiGio, lich))
    );
  } catch {
    return false;
  }
}
