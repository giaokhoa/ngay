import { NgayDanSu, phanTichNgayDanSu } from '../calendar/civil-date';
import { CanChi } from '../calendar/domain/sexagenary-cycle';
import { ThienCan, THIEN_CAN_THEO_THU_TU } from '../calendar/domain/heavenly-stem';
import { tinhCanChiNgay } from '../calendar/sexagenary-day';
import { layBangThuongSocQ9GhimNguon } from './q11-q6-q9-shangshuo-original-source';

/**
 * Q6 WYG_006-70b/71a says 年干 but does not specify the CIVIL-day
 * annual-stem rollover. Its ten-row result is pinned in Q9 WYG_009-33a/b.
 * Vietnamese Tập I printed pp556–557 / original PDF pp563–564 confirms
 * the annual-stem usage without fixing that epoch.
 *
 * This shadow is intentionally NOT a claim that the two adjacent Gregorian
 * stems exhaust historical calendar possibilities; they are merely two
 * reproducible counterfactuals for source research. Even when BOTH say
 * nonmatch, Q6/Q9 actual Jan/Feb source operand must remain UNKNOWN.
 */
export interface GiaDinhCanNamQ6Q9 {
  namDuongLichGiaDinh: number;
  canNamGiaDinh: ThienCan;
  canChiThuongSocBangGoc: Readonly<CanChi>;
  /** Counterfactual comparison, NOT a source-positive or negative Ji. */
  trungCanChiNgayNeuGiaDinh: boolean;
}

export interface ChungCuHaiCanNamGiaDinhThuongSocQ6Q9 {
  ngayDanSu: NgayDanSu;
  muiGio: string;
  chuHan: '上朔';
  nguonHanQ6: 'WYG_006-70b..71a';
  nguonHanQ9: 'WYG_009-33a..33b';
  nguonVietQ6: 'T1_Q6_IN556_557_PDF563_564';
  canChiNgay: Readonly<CanChi>;
  giaDinhCanNamTruoc: Readonly<GiaDinhCanNamQ6Q9>;
  giaDinhCanNamHienTai: Readonly<GiaDinhCanNamQ6Q9>;
  /** A counterexample means the interpretations differ ON THIS day. */
  haiGiaDinhChoKetQuaKhacNhau: boolean;
  phamVi: 'CHI_DOI_CHIEU_HAI_CAN_NAM_GIA_DINH_THANG_1_2_KHONG_DINH_NGHIA_MOC_NAM_GOC';
  ketQuaMenhDeNguon: 'CHUA_DU_CHUNG_CU';
  phuChuQ11Muc02: 'CHUA_DU_CHUNG_CU';
  duocQuyetDinhCanNamGoc: false;
  duocPhepPhoChu: false;
  duocKetLuanNgay: false;
}

function canNamGiaDinh(nam: number): ThienCan {
  return THIEN_CAN_THEO_THU_TU[(((nam - 1984) % 10) + 10) % 10]!;
}

export function doiChieuHaiCanNamGiaDinhThuongSocQ6Q9(
  ngayDanSu: NgayDanSu,
  muiGio: string,
  canChiNgay: Readonly<CanChi>,
): Readonly<ChungCuHaiCanNamGiaDinhThuongSocQ6Q9> | null {
  const { nam, thang } = phanTichNgayDanSu(ngayDanSu);
  if (!muiGio.trim()) throw new RangeError('Q6/Q9 上朔 thiếu múi giờ giả thuyết nguồn');
  // Beyond supported years (and outside Jan/Feb) there is NO authorized
  // counterfactual, no false inference about original 上朔.
  if (nam < 1900 || nam > 2100 || thang > 2) return null;
  const genuineDay = tinhCanChiNgay(ngayDanSu);
  if (genuineDay.can !== canChiNgay.can || genuineDay.chi !== canChiNgay.chi) {
    throw new Error('Q6/Q9 上朔 Can Chi ngày giả thuyết không đúng lịch dùng chung');
  }
  const original = layBangThuongSocQ9GhimNguon();
  const hypothesis = (year: number): Readonly<GiaDinhCanNamQ6Q9> => {
    const canNam = canNamGiaDinh(year);
    const pair = original[canNam];
    return {
      namDuongLichGiaDinh: year,
      canNamGiaDinh: canNam,
      canChiThuongSocBangGoc: { ...pair },
      trungCanChiNgayNeuGiaDinh: pair.can === canChiNgay.can && pair.chi === canChiNgay.chi,
    };
  };
  const before = hypothesis(nam - 1);
  const current = hypothesis(nam);
  return {
    ngayDanSu,
    muiGio,
    chuHan: '上朔',
    nguonHanQ6: 'WYG_006-70b..71a',
    nguonHanQ9: 'WYG_009-33a..33b',
    nguonVietQ6: 'T1_Q6_IN556_557_PDF563_564',
    canChiNgay: { ...canChiNgay },
    giaDinhCanNamTruoc: before,
    giaDinhCanNamHienTai: current,
    haiGiaDinhChoKetQuaKhacNhau:
      before.trungCanChiNgayNeuGiaDinh !== current.trungCanChiNgayNeuGiaDinh,
    phamVi: 'CHI_DOI_CHIEU_HAI_CAN_NAM_GIA_DINH_THANG_1_2_KHONG_DINH_NGHIA_MOC_NAM_GOC',
    ketQuaMenhDeNguon: 'CHUA_DU_CHUNG_CU',
    phuChuQ11Muc02: 'CHUA_DU_CHUNG_CU',
    duocQuyetDinhCanNamGoc: false,
    duocPhepPhoChu: false,
    duocKetLuanNgay: false,
  };
}
