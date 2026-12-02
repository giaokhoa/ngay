import { TinhLichService } from '../calendar/calendar.service';
import { NgayDanSu, congNgayDanSu, phanTichNgayDanSu } from '../calendar/civil-date';
import { taoThoiDiemGiuaNgayTaiMuiGio, tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { DiaChi } from '../calendar/domain/earthly-branch';
import { TietKhi } from '../calendar/domain/solar-term';
import { doiChieuHaiXaNguonQ12 } from '../calendar/q12-two-she-source-proof';
import { lapBaMocTamPhucNguyenThuQ12 } from '../calendar/q12-three-fu-original-source';
import { ThienCan } from '../calendar/domain/heavenly-stem';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { type BoChungCuQ10Q11TheoNgay } from './q10-q11-source-day-bundle';

/**
 * A3 M3: a READ-ONLY adapter over the actual Q10/Q11 day-source kernel.
 * Q9 WYG_009-33a..34b distinguishes day facts indexed by year, lunar
 * month and solar terms; it does NOT authorize identifying Q11 §33 Ji.
 * Q12 WYG_012-10b pins named Fu onsets and nearest-Wu She candidates
 * with an unresolved Vietnamese editorial alternative (T1 p870/PDF877).
 *
 * The adapter intentionally owns NO calendar, lunar algorithm, hour engine,
 * result DTO, or new production rule. In particular it never changes the
 * canonical original §33 result and never computes another factor pass.
 */
export interface ChungCuMocLienQuyenQ9Q12 {
  ngayDanSu: NgayDanSu;
  muiGio: string;
  maMucNguon: 'Q11:SECTION_33';
  nguon: readonly ['HAN:Q9:WYG_009-33a..34b', 'HAN:Q12:WYG_012-10b', 'VIET:T1:Q12:IN870:PDF877'];
  canNgay: ThienCan;
  chiNgay: DiaChi;
  chiThangTaiGiuaNgay: DiaChi;
  cacTietDoiThangTrongNgay: readonly TietKhi[];
  tinhTrangThangCaNgay: 'CHUA_DU_CHUNG_CU_GIAO_TIET' | 'CHI_GHI_NHAN_THANG_GIUA_NGAY';
  /** Q9 does NOT license guessing the civil-year or lunar-month epoch. */
  tinhTrangMocNamAmQ9: 'CHUA_DU_CHUNG_CU_MOC_NAM_THANG_AM';
  /** Q9 WYG_009-34a: 四離 precedes four named solar terms by one day.
   * These are calendar-model candidates, not a book-certified timezone.
   */
  ungVienTuLyQ9: readonly {
    tiet: TietKhi.DONG_CHI | TietKhi.HA_CHI | TietKhi.XUAN_PHAN | TietKhi.THU_PHAN;
    ngayTietTaiMuiGio: NgayDanSu;
    ngayTruocTheoLichSo: NgayDanSu;
    quyUocNgayNguyenThu: 'CHUA_DU_CHUNG_CU';
  }[];
  baMocBatDauTamPhuc: Readonly<{
    soPhuc: NgayDanSu;
    trungPhuc: NgayDanSu;
    matPhuc: NgayDanSu;
  }>;
  ungVienHaiXa: Readonly<{
    xuanXa: readonly NgayDanSu[];
    thuXa: readonly NgayDanSu[];
    xuanXaHoa: boolean;
    thuXaHoa: boolean;
    chuThichVietChuaPhanXu: true;
  }>;
  ketQuaNguonQ11PhucXa: 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';
  ketQuaKyDuongTinh: 'CHUA_DU_CHUNG_CU';
  duocKetLuanNgay: false;
  duocChonGio: false;
}

/**
 * Guard origin independently of the witness. Do not silently reconcile
 * the two Q12 She readings or flatten a Jie-day into a whole-day month.
 */
export function lapChungCuMocLienQuyenQ9Q12(
  ngayDanSu: NgayDanSu,
  muiGio: string,
  bo: Readonly<BoChungCuQ10Q11TheoNgay>,
  lich: TinhLichService,
  tietKhi: TinhTietKhiService,
): Readonly<ChungCuMocLienQuyenQ9Q12> {
  const { nam } = phanTichNgayDanSu(ngayDanSu);
  if (nam < 1900 || nam > 2100 || !muiGio.trim()) {
    throw new RangeError('A3 Q9/Q12 ngoài miền kiểm toán hoặc thiếu IANA');
  }
  if (
    bo.q10.ngay.ngayDanSu !== ngayDanSu ||
    bo.q10.ngay.muiGio !== muiGio ||
    bo.phuDinhPhucXaQ12.ngayDanSu !== ngayDanSu ||
    bo.phuDinhPhucXaQ12.muiGio !== muiGio ||
    bo.phuDinhPhucXaQ12.maMucNguon !== 'Q11:SECTION_33' ||
    bo.phuDinhPhucXaQ12.duocKetLuanNgay !== false ||
    bo.soLanTinhYeuToNgay !== 1
  ) {
    throw new Error('A3 Q9/Q12 sai snapshot chung/ngày/múi giờ/quyền nguồn');
  }
  const section = bo.q11.theoMuc[32];
  const clause = section?.chungNhanTronMenhDeNguon;
  const ji = clause?.cacMenhDeKy.find((item) => item.chuHan === '伏社');
  if (
    section?.maMucNguon !== 'Q11:SECTION_33' ||
    !ji || !clause || clause.duocKetLuanNgay !== false ||
    ji.ketQuaDieuKien !== bo.phuDinhPhucXaQ12.ketQuaDieuKien ||
    ji.ketQuaDieuKien === 'KHOP_DIEU_KIEN'
  ) {
    throw new Error('A3 Q12 §33 không đồng nhất Kị gốc hoặc bị nâng positive');
  }
  const namNguon = lapBaMocTamPhucNguyenThuQ12(nam, muiGio, lich);
  const xa = doiChieuHaiXaNguonQ12(nam, muiGio, tietKhi);
  const day = lich.tinhCanChiNgay(ngayDanSu);
  if (
    day.can !== bo.phuDinhPhucXaQ12.canNgay ||
    (day.can === ThienCan.MAU) !==
      (bo.phuDinhPhucXaQ12.ketQuaCanMauCanThietChoXa ===
        'CAN_MAU_CHI_DU_DIEU_KIEN_CAN_THIET_CHUA_XAC_NHAN_XA')
  ) {
    throw new Error('A3 Q9/Q12 Can Mậu Q12 khác cùng Can ngày Q9');
  }
  const tietTuLy = [
    TietKhi.DONG_CHI,
    TietKhi.HA_CHI,
    TietKhi.XUAN_PHAN,
    TietKhi.THU_PHAN,
  ] as const;
  const ungVienTuLyQ9 = tietTuLy.map((tiet) => {
    const ngayTietTaiMuiGio = tinhNgayDanSuTaiMuiGio(
      lich.tinhThoiDiemTietKhi(nam, tiet),
      muiGio,
    );
    return {
      tiet,
      ngayTietTaiMuiGio,
      ngayTruocTheoLichSo: congNgayDanSu(ngayTietTaiMuiGio, -1),
      quyUocNgayNguyenThu: 'CHUA_DU_CHUNG_CU' as const,
    };
  });
  const jies = bo.q10.ngay.tietKhiDoiChiThangTrongNgay;
  // Same shared calendar context; detect a forged midday month branch.
  if (
    bo.q10.ngay.chiThangTaiGiuaNgay !==
    lich.tinhChiThangTaiThoiDiem(taoThoiDiemGiuaNgayTaiMuiGio(ngayDanSu, muiGio))
  ) {
    throw new Error('A3 Q9/Q12 Chi tháng nguồn bị sửa khỏi giữa ngày dân sự');
  }
  const actualJies = lich.tinhTietKhiTrongNgay(ngayDanSu, muiGio);
  if (jies.some((item) => !actualJies.includes(item))) {
    throw new Error('A3 Q9/Q12 mốc giao tiết không thuộc cùng ngày nguồn');
  }
  return {
    ngayDanSu,
    muiGio,
    maMucNguon: 'Q11:SECTION_33',
    nguon: [
      'HAN:Q9:WYG_009-33a..34b',
      'HAN:Q12:WYG_012-10b',
      'VIET:T1:Q12:IN870:PDF877',
    ],
    canNgay: day.can,
    chiNgay: day.chi,
    chiThangTaiGiuaNgay: bo.q10.ngay.chiThangTaiGiuaNgay,
    cacTietDoiThangTrongNgay: [...jies],
    tinhTrangThangCaNgay: jies.length
      ? 'CHUA_DU_CHUNG_CU_GIAO_TIET'
      : 'CHI_GHI_NHAN_THANG_GIUA_NGAY',
    tinhTrangMocNamAmQ9: 'CHUA_DU_CHUNG_CU_MOC_NAM_THANG_AM',
    ungVienTuLyQ9,
    baMocBatDauTamPhuc: {
      soPhuc: namNguon.soPhucNguon,
      trungPhuc: namNguon.trungPhucNguon,
      matPhuc: namNguon.matPhucNguon,
    },
    ungVienHaiXa: {
      xuanXa: [...xa.haiXa[0].cacNgayMauGanNhat],
      thuXa: [...xa.haiXa[1].cacNgayMauGanNhat],
      xuanXaHoa: xa.haiXa[0].trangThai === 'HAI_NGAY_MAU_CACH_BANG_NHAU',
      thuXaHoa: xa.haiXa[1].trangThai === 'HAI_NGAY_MAU_CACH_BANG_NHAU',
      chuThichVietChuaPhanXu: true,
    },
    ketQuaNguonQ11PhucXa: ji.ketQuaDieuKien,
    ketQuaKyDuongTinh: 'CHUA_DU_CHUNG_CU',
    duocKetLuanNgay: false,
    duocChonGio: false,
  };
}

/** Witness is compared against the independently supplied original request,
 * not against the witness's own mutable date/zone. Source-only admission
 * for a prospective read-only API; never enables the publication gate. */
export function kiemTraChungCuMocLienQuyenQ9Q12(
  chungCu: Readonly<ChungCuMocLienQuyenQ9Q12>,
  ngayGoc: NgayDanSu,
  muiGioGoc: string,
  bo: Readonly<BoChungCuQ10Q11TheoNgay>,
  lich: TinhLichService,
  tietKhi: TinhTietKhiService,
): boolean {
  if (
    !chungCu ||
    chungCu.ngayDanSu !== ngayGoc ||
    chungCu.muiGio !== muiGioGoc ||
    chungCu.duocKetLuanNgay !== false ||
    chungCu.duocChonGio !== false ||
    chungCu.ketQuaKyDuongTinh !== 'CHUA_DU_CHUNG_CU'
  ) return false;
  try {
    return JSON.stringify(chungCu) ===
      JSON.stringify(lapChungCuMocLienQuyenQ9Q12(ngayGoc, muiGioGoc, bo, lich, tietKhi));
  } catch {
    return false;
  }
}
