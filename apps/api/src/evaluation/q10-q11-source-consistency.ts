import { lapChungCuChuyenKyKhacKhongHoaGiaiQ10TheoNgay } from './q10-other-nonwaivable-ji-source-day';
import { xetKhongChuNenQ10TheoNgay } from './q10-no-yi-day-annotations';
import { doiChieuThuTuMauThuongQ10TheoNgay } from './q10-q5-mau-thuong-relative-source';
import { lapChungCuPhuChuThoVuongQ20Q31 } from './q11-after-earth-four-month-month-table';
import { phuDinhVoLocNgoaiMuoUngVienQ5Q9 } from './q11-q5-q9-vo-loc-candidate-negative';
import {
  lapChungCuThuongSocQ6Q9TheoNgay,
  phuDinhThuongSocNgoaiMuoiCanNamQ6Q9,
} from './q11-q6-q9-shangshuo-original-source';
import { doiChieuBonYeuToNguonQ5ChoPC31 } from './q10-pc31-four-factor-source-presence';
import { doiChieuHaiCanNamGiaDinhThuongSocQ6Q9 } from './q11-q6-q9-shangshuo-epoch-counterfactual';
import { phuDinhKySocHuyenVongNgoaiPhaNguonQ10Q11 } from './q11-q10-lunar-phase-negative';
import {
  phuDinhPhucXaNgoaiKhoangNguonQ12,
  ngayCanhThuBaTinhTuHaChiNguonQ12,
} from './q11-q12-fu-she-negative';
import { lapGioiHanNguonBatTuongQ4TheoNgay } from '../factors/q4-bat-tuong-12-original-han-months';
import {
  xetRanhSauThoVuongNguonQ5,
  NGUON_MAU_THUONG_Q5,
} from '../factors/q5-mau-thuong-after-earth-source';
import { CanChi } from '../calendar/domain/sexagenary-cycle';
import { TinhLichService } from '../calendar/calendar.service';
import { tinhCanChiNgay } from '../calendar/sexagenary-day';
import { ThienCan } from '../calendar/domain/heavenly-stem';
import { congNgayDanSu, soSanhNgayDanSu } from '../calendar/civil-date';
import { QUY_TAC_NHAP_HOC } from '../activities/nhap-hoc-rules';
import { QUY_TAC_TAM_GOI } from '../activities/tam-goi-rules';
import { QUY_TAC_SUA_SANG_DUONG_SA } from '../activities/sua-sang-duong-sa-rules';
import { QUY_TAC_PHA_NHA_HUY_TUONG } from '../activities/pha-nha-huy-tuong-rules';
import { QUY_TAC_DAT_COI_XAY_GIA } from '../activities/dat-coi-xay-gia-rules';
import { QUY_TAC_SUA_BUONG_SAN_PHU } from '../activities/sua-buong-san-phu-rules';
import { QUY_TAC_MO_KHO_XUAT_HANG_TIEN } from '../activities/mo-kho-xuat-hang-tien-rules';
import { QUY_TAC_TRANG_TRI_TUONG } from '../activities/trang-tri-tuong-rules';
import { QUY_TAC_TE_TU } from '../activities/te-tu-rules';
import { QUY_TAC_GIAI_TRU } from '../activities/giai-tru-rules';
import { QUY_TAC_CAI_TANG_KHAI_TOAN } from '../activities/cai-tang-khai-toan-rules';
import { QUY_TAC_AN_TANG } from '../activities/an-tang-rules';
import { QUY_TAC_PHA_VO_DAT } from '../activities/pha-vo-dat-rules';
import { QUY_TAC_TRONG_TROT } from '../activities/trong-trot-rules';
import { QUY_TAC_DI_CHUYEN } from '../activities/di-chuyen-rules';
import { QUY_TAC_CUOI_HOI } from '../activities/cuoi-hoi-rules';
import { QUY_TAC_CAU_PHUC } from '../activities/cau-phuc-rules';
import { QUY_TAC_CAU_TU } from '../activities/cau-tu-rules';
import { QUY_TAC_CAU_Y_TRI_BENH } from '../activities/cau-y-tri-benh-rules';
import { QUY_TAC_XUAT_HANH } from '../activities/xuat-hanh-rules';
import { QUY_TAC_CHINH_DUNG_CAT_TOC } from '../activities/chinh-dung-cat-toc-rules';
import { QUY_TAC_SUA_MONG_TAY_CHAN } from '../activities/sua-mong-tay-chan-rules';
import { QUY_TAC_DONG_THO, QUY_TAC_SUA_CUNG_THAT } from '../activities/earthwork-rules';
import { QUY_TAC_QUAN_DAI } from '../activities/quan-dai-rules';
import { QUY_TAC_MAY_DO } from '../activities/may-do-rules';
import { QUY_TAC_KHAI_TRUONG } from '../activities/khai-truong-rules';
import { QUY_TAC_NAP_TAI } from '../activities/nap-tai-rules';
import { QUY_TAC_CHAN_THA_GIA_SUC_GIA_CAM } from '../activities/chan-tha-gia-suc-gia-cam-rules';
import { QUY_TAC_NHAN_NAP_GIA_SUC } from '../activities/nhan-nap-gia-suc-rules';
import { QUY_TAC_LAP_KHE_UOC_GIAO_DICH } from '../activities/lap-khe-uoc-giao-dich-rules';
import { QUY_TAC_KHANH_THUONG } from '../activities/khanh-thuong-rules';
import { QUY_TAC_YEN_HOI } from '../activities/yen-hoi-rules';
import { QUY_TAC_AN_GIUONG } from '../activities/an-giuong-rules';
import { QUY_TAC_CHUA_MAT } from '../activities/chua-mat-rules';
import { QUY_TAC_DI_THUYEN_VUOT_SONG_NUOC } from '../activities/di-thuyen-vuot-song-nuoc-rules';
import { QUY_TAC_QUET_DON_NHA_CUA } from '../activities/quet-don-nha-cua-rules';
import { QUY_TAC_TROC_NA_BAT_BO } from '../activities/troc-na-bat-bo-rules';
import { QuyTacDungSu } from '../activities/activity-rule';
import { ThapNhiTruc } from '../calendar/domain/twelve-officer';
import { MaYeuTo } from '../factors/domain/factor-code';
import {
  kiemTraTapCanChiTheoChiThangQ11,
  layDacTaTapCanChiTheoChiThangQ11,
} from '../factors/q4-monthly-can-chi-set-source-proof';
import {
  kiemTraDiaNangQ6TheoBangDinhChinh,
  layDacTaDiaNangQ6DaKhoa,
} from '../factors/q6-dianang-corrected-source-proof';
import { kiemTraNguonQ5MoRong, layDacTaNguonQ5MoRong } from '../factors/q5-extended-source-proof';
import {
  kiemTraNguyetPhaTheoNguyetBieuQ20,
  layDacTaNguyetPhaLienQuyenQ11,
} from '../factors/q20-cross-volume-monthly-break-proof';
import {
  kiemTraYeuToTheoCanChiQ5DaKhoa,
  layDacTaCanChiQ5DaKhoaQ11,
} from '../factors/q5-source-can-chi-proof';
import { layDacTaYeuToThangDaKhoaQ11 } from '../factors/q11-monthly-verified-registry';
import { layDacTaYeuToTrucDaKhoaQ11 } from '../factors/q11-officer-verified-registry';
import { YeuToNgay } from '../factors/domain/day-factor';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import { timLyDoChuaDuNguPhapNguonQ11 } from './q11-source-grammar-boundary';
import type { BoChungCuQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { layCauGhepNguonQ11 } from './q11-compound-source-proposition';
import { phuDinhNghiMuaVuQ11TheoNguon } from './q11-seasonal-necessary-predicate';
import {
  kiemTraHinhThucKhoangTietNguonQ11,
  lapChungCuKhoangTietNguonQ11,
} from './q11-seasonal-source-interval';
import { danhGiaCauNguonCoPhamViQ11 } from './q11-source-proposition';
import {
  chungNhanTronMenhDeNguonQ11,
  gopDiDanhDuongTinhNguonQ11,
  laMaRulePhoChuQ10CauPhucCauTu,
} from './q11-original-section-closure';
import { sourceRuleQ11DaKhoa } from './q11-native-fact-witness';
import { doiChieuQuanHePhamViQ10Q11 } from './q10-q11-scoped-clause-crosswalk';
import { kiemTraChuNguonCuaCacThaoTacQ10 } from './q10-original-action-proof';
import { doiChieuPC09PC11TheoNgayNguonQ10Q11 } from './q10-q11-pc09-pc11-source-day-clauses';
import { doiChieuPC12CauPhucCauTuTheoNgayNguon } from './q10-pc12-q11-day-source-bridge';
import { doiChieuPC07TeTuCauPhucCauTuTheoNgay } from './q10-pc07-q11-prayer-source-day';
import { doiChieuPC10YenHoiKhanhThuongTheoNgay } from './q10-pc10-q11-banquet-awards-source-day';
import { doiChieuPC13PC14HanhChinhTheoNgay } from './q10-pc13-pc14-administrative-source-day';
import { doiChieuPC17PC20NguonTheoNgay } from './q10-pc17-pc20-source-day-bridge';
import { doiChieuPC19DiChuyenAnGiuongTheoNgay } from './q10-pc19-relocation-bed-source-day';
import { doiChieuPC24PC25NguonTheoNgay } from './q10-pc24-pc25-livestock-burial-source-day';
import { doiChieuPC22ThuongMaiTheoNgay } from './q10-pc22-commercial-source-day';
import { doiChieuPC26BoTuongLapLoTheoNgay } from './q10-pc26-wall-activity-scope-day';
import { doiChieuPC02PC03UuTienNghiTheoNgay } from './q10-pc02-pc03-priority-source-day';
import { doiChieuPC18NgoaiLeCuoiHoiTheoNgay } from './q10-pc18-wedding-exception-source-day';
import { doiChieuPC04PC06NgoaiLeNguonTheoNgay } from './q10-pc04-pc06-exception-source-day';
import { lapChungCuKyKhongHoaGiaiQ10TheoNgay } from './q10-scoped-nonwaivable-ji-source-day';
import { doiChieuBinhThangHoiQ10 } from './q10-ping-hai-month-balanced-source-day';
import { doiChieuPC21XayDungNguonTheoNgay } from './q10-pc21-construction-source-day';
import { doiChieuSauKhoanNguonConLaiQ10TheoNgay } from './q10-remaining-source-day-bridges';

/**
 * Verifies that a single-day source bundle cannot contradict itself across
 * Q10 calendar guards and original Q11 per-rule witnesses.
 *
 * Fail CLOSED. This does not decide auspiciousness, prove missing original
 * Q11 rules, calculate 吉凶, admit Q10 鋪註條例 or issue a user verdict.
 */
export function kiemTraTinhNhatQuanNguonQ10Q11(
  bundle: Readonly<BoChungCuQ10Q11TheoNgay>,
  canChiNgay: Readonly<CanChi>,
  factors: readonly YeuToNgay[],
  lich?: Pick<TinhLichService, 'tinhThoiDiemTietKhi'>,
): void {
  const { q10, q11, ngayAm, thoVuong } = bundle;
  if (
    bundle.phamVi !== 'D4_SOURCE_EVIDENCE_ONLY_NO_Q10_BALANCE_OR_DATE_VERDICT' ||
    bundle.soLanTinhYeuToNgay !== 1 ||
    q11.phamVi !== 'Q11_SOURCE_POSITIVE_ONLY_NOT_CALENDAR_ANNOTATION'
  ) {
    throw new Error('Q10/Q11 mất cổng chỉ-chứng-cứ, không thể cấp phán quyết');
  }
  if (
    q10.ngay.ngayDanSu !== ngayAm.ngayDanSu ||
    q10.ngay.ngayDanSu !== thoVuong.ngayDanSu ||
    q10.ngay.muiGio !== ngayAm.muiGio ||
    q10.ngay.muiGio !== thoVuong.muiGio ||
    q10.ngay.chiNgay !== canChiNgay.chi
  ) {
    throw new Error('Ngày/múi giờ nguồn Q10/Q11 mâu thuẫn');
  }

  if (!kiemTraHinhThucKhoangTietNguonQ11(q10.ngay.ngayDanSu, bundle.khoangTietNguonQ11)) {
    throw new Error('Q11 bị giả khoảng tiết khí nguồn hoặc kết quả thời gian');
  }
  if (
    lich &&
    JSON.stringify(bundle.khoangTietNguonQ11) !==
      JSON.stringify(lapChungCuKhoangTietNguonQ11(q10.ngay.ngayDanSu, q10.ngay.muiGio, lich))
  ) {
    throw new Error('Q11 khoảng tiết khí nguồn không khớp lịch dùng chung');
  }
  const giaoTiet = q10.ngay.tietKhiDoiChiThangTrongNgay.length > 0;
  // Independently recompute the restricted negative-only seasonal proof
  // from the already authenticated interval and day facts. Refuse tampering
  // with either FALSE/UNKNOWN or invented positive Yi, even on no-CI runs.
  // Independent original Q5 + Q9 ten-day list. No year/month/virtue
  // exception is ever inferred from absence of the legacy factor.
  const originalVoLoc = bundle.voLocUngVienQ5Q9;
  const expectedVoLoc = phuDinhVoLocNgoaiMuoUngVienQ5Q9(
    q10.ngay.ngayDanSu,
    q10.ngay.muiGio,
    canChiNgay,
  );
  if (JSON.stringify(originalVoLoc) !== JSON.stringify(expectedVoLoc)) {
    throw new Error('Q5/Q9 無禄 bị giả 10 cặp nguồn, năm ngày hoặc vượt chứng âm tính');
  }
  const originalThuongSoc = bundle.thuongSocQ6Q9;
  if (
    originalThuongSoc.ngayDanSu !== q10.ngay.ngayDanSu ||
    originalThuongSoc.muiGio !== q10.ngay.muiGio ||
    originalThuongSoc.maNguon !== 'Q6_Q9_THUONG_SOC_YEAR_DAY' ||
    originalThuongSoc.chuHan !== '上朔' ||
    originalThuongSoc.phamViCanNam !== 'CHI_KHOA_THANG_3_DEN_12_GIU_UNKNOWN_THANG_1_2' ||
    originalThuongSoc.nguonViet !== 'T1_Q6_556_557' ||
    originalThuongSoc.nguonHanQ6 !== 'WYG_006-70b..71a' ||
    originalThuongSoc.nguonHanQ9 !== 'WYG_009-33a..33b' ||
    originalThuongSoc.canChiNgay.can !== canChiNgay.can ||
    originalThuongSoc.canChiNgay.chi !== canChiNgay.chi ||
    JSON.stringify(originalThuongSoc.phuDinhNgoaiMuoiCanNam) !==
      JSON.stringify(phuDinhThuongSocNgoaiMuoiCanNamQ6Q9(canChiNgay)) ||
    originalThuongSoc.phuDinhNgoaiMuoiCanNam.duocQuyetDinhCanNamGoc !== false ||
    originalThuongSoc.phuDinhNgoaiMuoiCanNam.duocKetLuanMenhDeKyQ11Muc02 !== false ||
    originalThuongSoc.phuChuGocQ11Muc02 !== 'CHUA_DU_CHUNG_CU' ||
    originalThuongSoc.duocPhepPhoChu !== false ||
    originalThuongSoc.duocKetLuanNgay !== false ||
    !['KHOP_DIEU_KIEN', 'KHONG_KHOP_DIEU_KIEN', 'CHUA_DU_CHUNG_CU'].includes(
      originalThuongSoc.ketQuaDieuKien,
    )
  ) {
    throw new Error('Q6/Q9 上朔 bị giả source operand, năm ngày hoặc cấp phép Q10');
  }
  // Re-evaluate the 10-entry original Hán Q9 table using the authenticated
  // calendar's SAME Lập Xuân instant, never a second factor calculation.
  if (
    lich &&
    JSON.stringify(originalThuongSoc) !==
      JSON.stringify(
        lapChungCuThuongSocQ6Q9TheoNgay(q10.ngay.ngayDanSu, q10.ngay.muiGio, canChiNgay, lich),
      )
  ) {
    throw new Error('Q6/Q9 上朔 bị giả Can năm theo Lập Xuân hoặc kết quả ngày');
  }
  // Jan/Feb counterfactual is *never* an authorized year-stem decision:
  // reconstruct it from independent date + CanChi instead of trusting a
  // user-supplied source witness. March–Dec must expose precisely null.
  const expectedShangShadow = doiChieuHaiCanNamGiaDinhThuongSocQ6Q9(
    q10.ngay.ngayDanSu,
    q10.ngay.muiGio,
    canChiNgay,
  );
  if (
    JSON.stringify(bundle.giaDinhRanhCanNamThuongSocQ6Q9) !== JSON.stringify(expectedShangShadow) ||
    (expectedShangShadow !== null &&
      (originalThuongSoc.ketQuaDieuKien !== 'CHUA_DU_CHUNG_CU' ||
        expectedShangShadow.duocQuyetDinhCanNamGoc !== false ||
        expectedShangShadow.duocKetLuanNgay !== false))
  ) {
    throw new Error('Q6/Q9 上朔 bị giả hai giả thuyết Can năm hoặc nâng UNKNOWN tháng 1–2');
  }
  // Independent replay of the four Q5 originals from ONE authenticated
  // day factor snapshot. A forged negative Tian-Duc-Hop in a quẻ month
  // and all forged Q10 PC31 Ji waivers fail closed.
  const expectedPC31Q5 = doiChieuBonYeuToNguonQ5ChoPC31(
    q10.ngay.chiThangTaiGiuaNgay,
    canChiNgay,
    giaoTiet,
    factors,
  );
  if (
    JSON.stringify(bundle.bonYeuToNguonQ5ChoPC31) !== JSON.stringify(expectedPC31Q5) ||
    expectedPC31Q5.duocXacNhanDongHoiTheoQ10 !== false ||
    expectedPC31Q5.duocBoTatCaKy !== false ||
    expectedPC31Q5.duocKetLuanNgay !== false
  ) {
    throw new Error('Q10 PC31/Q5 forged directional TianDucHop or forged Ji waiver');
  }
  const expectedBatTuongQ4 = lapGioiHanNguonBatTuongQ4TheoNgay(
    q10.ngay.chiThangTaiGiuaNgay,
    canChiNgay.can,
    canChiNgay.chi,
    giaoTiet,
  );
  if (JSON.stringify(bundle.gioiHanBatTuongQ4) !== JSON.stringify(expectedBatTuongQ4)) {
    throw new Error('Q4/Q11 nguồn Bất Tương bị giả lý do hoặc mệnh đề Nên chưa được phép');
  }
  // Source-only Q5 day-boundary proof MUST be replayable from this
  // authenticated Q1 calendar bundle. A forged source-positive Yi
  // cannot be inserted into the existing Q11 day query.
  const expectedQ5 = xetRanhSauThoVuongNguonQ5(thoVuong.ngayDanSu, thoVuong.muiGio, {
    tinhCacKhoangThoVuong: () => thoVuong.khoangThoVuong,
  });
  if (
    JSON.stringify(bundle.ranhMauThuongQ5) !== JSON.stringify(expectedQ5) ||
    expectedQ5.dangThoVuongQ1 !== thoVuong.dangThoVuong ||
    expectedQ5.maChan !== NGUON_MAU_THUONG_Q5.maChan ||
    expectedQ5.duocPhepGhiNhanNhanToQ11 !== false ||
    expectedQ5.duocPhepKetLuanNgay !== false
  )
    throw new Error('Q5 Mẫu Thương bị giả ranh sau Thổ Vượng hoặc cấp phép luận ngày');
  const expectedRank = doiChieuThuTuMauThuongQ10TheoNgay(
    q10.ngay.ngayDanSu,
    q10.ngay.chiThangTaiGiuaNgay,
    canChiNgay.chi,
    giaoTiet,
    expectedQ5,
  );
  if (JSON.stringify(bundle.thuTuMauThuongQ10) !== JSON.stringify(expectedRank)) {
    throw new Error('Q10/Q5 Mẫu Thương bị giả thứ tự Chi, chữ Hán/Việt hoặc quyền chấm Nên/Kị');
  }
  const expectedSeasonalNecessary = phuDinhNghiMuaVuQ11TheoNguon(
    bundle.khoangTietNguonQ11,
    canChiNgay,
    q10.ngay.chiThangTaiGiuaNgay,
    giaoTiet,
  );
  if (JSON.stringify(bundle.phuDinhNghiMuaVuQ11) !== JSON.stringify(expectedSeasonalNecessary)) {
    throw new Error('Q11 Nghi mùa vụ bị sửa dấu vết phủ định hoặc giả chứng nhận Nên');
  }
  // A caller with the calendar can independently replay both date
  // envelopes. Existing call sites without a calendar may only check the
  // internal negative-only shape; they cannot certify the season itself.
  const expectedMonthlyEarthNote = lapChungCuPhuChuThoVuongQ20Q31(
    q10.ngay.chiThangTaiGiuaNgay,
    giaoTiet,
  );
  if (
    JSON.stringify(bundle.phuChuThoVuongNguyetBieu) !== JSON.stringify(expectedMonthlyEarthNote) ||
    bundle.phuChuThoVuongNguyetBieu.duocKetLuanNgay !== false ||
    bundle.phuChuThoVuongNguyetBieu.duocPhepGanKyTuTaoDongTho !== false ||
    bundle.phuChuThoVuongNguyetBieu.duocPhepGanMauThuongQ5 !== false ||
    bundle.phuChuThoVuongNguyetBieu.ketQuaMenhDeQ11ThoVuongDungSuHau !== 'CHUA_DU_CHUNG_CU'
  ) {
    throw new Error('Q20–31 bốn phú chú Thổ Vượng bị sửa thành oracle ngày Q11/Q10');
  }
  const seasonalSource = bundle.phuDinhPhucXaQ12;
  const fitsWindow = (p: { tuNgay: string; denNgay: string }) =>
    soSanhNgayDanSu(p.tuNgay, q10.ngay.ngayDanSu) <= 0 &&
    soSanhNgayDanSu(q10.ngay.ngayDanSu, p.denNgay) <= 0;
  const inFu = fitsWindow(seasonalSource.khoangCoThePhuc);
  const inShe =
    fitsWindow(seasonalSource.khoangCoTheXuanXa) ||
    fitsWindow(seasonalSource.khoangCoTheThuXa) ||
    fitsWindow(seasonalSource.khoangChuThichVietXuanXaGanLapXuan) ||
    fitsWindow(seasonalSource.khoangChuThichVietThuXaGanLapThu);
  const originalCan = tinhCanChiNgay(q10.ngay.ngayDanSu).can;
  if (originalCan !== canChiNgay.can) {
    throw new Error('Q12 Phục/Xã Can ngày không khớp lịch Can Chi dùng chung');
  }
  const canMauCanThietChoXa = originalCan === ThienCan.MAU;
  // Only SHE requires the fixed 戊 stem. Fu may cover entire periods,
  // and remains UNKNOWN within the conservative summer envelope.
  const mayBeFuShe = inFu || (inShe && canMauCanThietChoXa);
  if (
    seasonalSource.ngayDanSu !== q10.ngay.ngayDanSu ||
    seasonalSource.muiGio !== q10.ngay.muiGio ||
    seasonalSource.maMucNguon !== 'Q11:SECTION_33' ||
    seasonalSource.chuHanKiNguon !== '忌伏社日' ||
    seasonalSource.phamVi !== 'CHI_PHU_DINH_NGOAI_MOI_KHOANG_Q12_KHONG_XAC_NHAN_NGAY_PHUC_XA' ||
    seasonalSource.nguonChuThichViet !== 'T1_Q12_870_PDF877_CHU_THICH_THIEN_CHU' ||
    seasonalSource.tinhTrangChuThichHaiXa !== 'CHU_THICH_VIET_KHAC_CHINH_VAN_HAN_CHUA_PHAN_XU' ||
    seasonalSource.chuNguonCanhThuBa !== '夏至後三庚為初伏' ||
    seasonalSource.nguonRanTruocPhuc !==
      'CHUAN_CANH_THU_BA_SOM_NHAT_TRU_MOT_NGAY_CHI_PHU_DINH_TRUOC' ||
    seasonalSource.baUngVienNgayCanhThuBa.length !== 3 ||
    seasonalSource.baUngVienNgayCanhThuBa.some((d, i) => {
      const expected = ngayCanhThuBaTinhTuHaChiNguonQ12(
        congNgayDanSu(seasonalSource.ngayHaChiNguon, i - 1),
      );
      return d !== expected;
    }) ||
    seasonalSource.ngayCanhThuBaSomNhat !== [...seasonalSource.baUngVienNgayCanhThuBa].sort()[0] ||
    seasonalSource.khoangCoThePhuc.tuNgay !==
      congNgayDanSu(seasonalSource.ngayCanhThuBaSomNhat, -1) ||
    seasonalSource.canNgay !== originalCan ||
    seasonalSource.ketQuaCanMauCanThietChoXa !==
      (canMauCanThietChoXa
        ? 'CAN_MAU_CHI_DU_DIEU_KIEN_CAN_THIET_CHUA_XAC_NHAN_XA'
        : 'KHONG_PHAI_CAN_MAU_KHONG_THE_LA_XA') ||
    seasonalSource.trongKhoangCoThePhuc !== inFu ||
    seasonalSource.trongMotKhoangCoTheXa !== inShe ||
    seasonalSource.duocKetLuanNgay !== false ||
    seasonalSource.ketQuaDieuKien !== (mayBeFuShe ? 'CHUA_DU_CHUNG_CU' : 'KHONG_KHOP_DIEU_KIEN')
  )
    throw new Error('Q12 Phục/Xã mất cổng phủ định hẹp nguồn nguyên thư');
  const expectedFuSheNegative = lich
    ? phuDinhPhucXaNgoaiKhoangNguonQ12(q10.ngay.ngayDanSu, q10.ngay.muiGio, lich)
    : seasonalSource;
  if (JSON.stringify(bundle.phuDinhPhucXaQ12) !== JSON.stringify(expectedFuSheNegative)) {
    throw new Error('Q12 Phục/Xã bị sửa chứng cứ phủ định hoặc bịa Kị theo ngày');
  }
  // Recompute four phase-angle candidates from the SAME shared
  // ephemeris, independently of any mutable Q11 factor list. A faked
  // source-negative or fabricated phase-positive must fail.
  const expectedPhaseNegative = phuDinhKySocHuyenVongNgoaiPhaNguonQ10Q11(
    q10.ngay.ngayDanSu,
    q10.ngay.muiGio,
  );
  if (JSON.stringify(bundle.phuDinhKyPhaQ10) !== JSON.stringify(expectedPhaseNegative)) {
    throw new Error('Q10/Q11 朔弦望 giả chứng cứ thiên văn hoặc giả nguồn Kị');
  }
  const sourceMa = new Set(factors.map((factor) => factor.ma));
  const vangVong = q10.vangVong.tinhTrang === 'DA_XAC_MINH_VANG_VONG';
  const nguyetYem = q10.nguyetYem.tinhTrang === 'DA_XAC_MINH_NGUYET_YEM';
  if (
    (vangVong && !sourceMa.has(MaYeuTo.VANG_VONG)) ||
    (nguyetYem && !sourceMa.has(MaYeuTo.NGUYET_YEM)) ||
    (giaoTiet && (vangVong || nguyetYem))
  ) {
    throw new Error('Chứng cứ thần sát tháng Q10 không khớp nguồn cùng ngày');
  }
  const pc15 = q10.nguCan.doiNhan?.some((x) => x.maKhoan === 'Q10:PHO_CHU_15' && x.daKhoaVangVong);
  if (Boolean(pc15) !== vangVong) {
    throw new Error('Nguồn Vãng vong Q10 không khớp cờ đổi nhãn PC15');
  }
  const q10Pc16 = q10.nguCan.nguyetYemPC16?.tinhTrang;
  const expectedPc16 =
    giaoTiet || q10.nguyetYem.tinhTrang === 'CHUA_KHOA_NGUON_YEU_TO'
      ? 'CHUA_XAC_MINH'
      : nguyetYem
        ? 'DA_XAC_MINH_NGUYET_YEM_KY_HANH_HANH_THUONG_QUAN'
        : 'DA_XAC_MINH_KHONG_PHAM';
  if (q10Pc16 !== expectedPc16) {
    throw new Error('Nguồn Nguyệt yếm Q10 không khớp ngữ cảnh PC16');
  }
  const expectedPc27 = giaoTiet
    ? 'CHUA_XAC_MINH'
    : q10.ngay.trucTaiGiuaNgay === ThapNhiTruc.KHAI
      ? 'DA_XAC_MINH_NGAY_KHAI'
      : 'DA_XAC_MINH_KHONG_KHAI';
  if (q10.nguCan.ngayKhaiPC27?.tinhTrang !== expectedPc27) {
    throw new Error('Nguồn Trực Khai Q10 không khớp ngữ cảnh PC27');
  }

  if (q11.theoMuc.length !== DANH_MUC_73_DUNG_SU_Q11.length) {
    throw new Error('Chỉ mục Q11 phải giữ đủ 73 mục nguồn');
  }

  for (const [i, row] of q11.theoMuc.entries()) {
    const original = DANH_MUC_73_DUNG_SU_Q11[i]!;
    const compoundOriginal = layCauGhepNguonQ11(row.maMucNguon);
    if (JSON.stringify(row.menhDeToHop) !== JSON.stringify(compoundOriginal)) {
      throw new Error('Q11 bị giả câu ghép nguyên thư hoặc tráo nhóm 又/與/併');
    }
    const expectedScopes = danhGiaCauNguonCoPhamViQ11(row.maMucNguon, { canChiNgay });
    if (JSON.stringify(row.menhDeCoPhamVi) !== JSON.stringify(expectedScopes)) {
      throw new Error('Q11 bị giả mệnh đề có phạm vi trong nguyên thư');
    }
    if (
      row.maMucNguon !== original.maMucNguon ||
      row.tenHan !== original.tenHan ||
      row.daKhoaToanBoMucQ11 !== false ||
      row.tinhTrang !== 'CHUNG_CU_DUONG_TINH_TUNG_RULE_CHUA_KHOA_PHEP_CAN'
    ) {
      throw new Error('Q11 thay nguồn 73 mục hoặc tự thăng cấp chứng cứ chưa đủ');
    }
    if (
      q11.maMucCoNenChungCu.includes(row.maMucNguon) !== row.nenCoChungCu.length > 0 ||
      q11.maMucCoKyChungCu.includes(row.maMucNguon) !== row.kyCoChungCu.length > 0
    ) {
      throw new Error('Chỉ mục chứng cứ Q11 không đồng bộ với từng mục');
    }
    for (const trace of [...row.nenCoChungCu, ...row.kyCoChungCu]) {
      const lexical = trace.chuHanCuaDieuKien;
      const originalText = layNguyenVanHanMucQ11(row.maMucNguon);
      const sourceSide = trace.tacDong === 'NEN' ? originalText?.nenHan : originalText?.kyHan;
      if (
        !lexical ||
        !sourceSide ||
        lexical.maMucNguon !== row.maMucNguon ||
        lexical.tacDong !== trace.tacDong ||
        lexical.phamVi !== 'TRICH_CHU_NGUON_HAN_CHUA_PHAI_DU_PHEP_LUAN' ||
        !Number.isInteger(lexical.viTriTrongDoan) ||
        lexical.viTriTrongDoan < 0 ||
        sourceSide.slice(
          lexical.viTriTrongDoan,
          lexical.viTriTrongDoan + lexical.chuNguonHan.length,
        ) !== lexical.chuNguonHan ||
        timLyDoChuaDuNguPhapNguonQ11(row.maMucNguon, trace.tacDong, trace.loaiDieuKien, lexical) !==
          null
      ) {
        throw new Error('Q11 raw witness vượt cổng ngữ pháp nguyên thư');
      }
      // Same strict bilingual test as the Q11 witness; §18 丑日 can
      // retain the ONE independently verified Q10 百忌日 cross-reference.
      if (!sourceRuleQ11DaKhoa(trace.nguonQ11, row.tenHan)) {
        throw new Error('Quy tắc Q11 không giữ nguồn gốc riêng');
      }
      switch (trace.loaiDieuKien) {
        case 'YEU_TO': {
          if (!trace.maYeuTo || !sourceMa.has(trace.maYeuTo)) {
            throw new Error('Chứng cứ thần sát Q11 không tồn tại trong lần tính chung');
          }
          if (
            (trace.maYeuTo === MaYeuTo.NGUYET_YEM && !nguyetYem) ||
            (trace.maYeuTo === MaYeuTo.VANG_VONG && !vangVong) ||
            (giaoTiet &&
              (layDacTaYeuToThangDaKhoaQ11(trace.maYeuTo) !== null ||
                layDacTaYeuToTrucDaKhoaQ11(trace.maYeuTo) !== null ||
                layDacTaCanChiQ5DaKhoaQ11(trace.maYeuTo)?.canChiThangRequired ||
                layDacTaNguonQ5MoRong(trace.maYeuTo)?.canChiThangRequired ||
                layDacTaTapCanChiTheoChiThangQ11(trace.maYeuTo) !== null ||
                layDacTaDiaNangQ6DaKhoa(trace.maYeuTo) !== null ||
                layDacTaNguyetPhaLienQuyenQ11(trace.maYeuTo) !== null))
          ) {
            throw new Error('Q10/Q11 mâu thuẫn chứng cứ thần sát tháng');
          }
          const q4CanChiSet = layDacTaTapCanChiTheoChiThangQ11(trace.maYeuTo);
          if (q4CanChiSet) {
            const proof = kiemTraTapCanChiTheoChiThangQ11(
              q4CanChiSet,
              factors,
              q10.ngay.chiThangTaiGiuaNgay,
              canChiNgay,
            );
            if (!proof.coYeuTo || !proof.daKhoaNguon) {
              throw new Error('Q10/Q11 mâu thuẫn nguồn Âm Dương Bất Tương Q4');
            }
          }
          const diaNangQ6 = layDacTaDiaNangQ6DaKhoa(trace.maYeuTo);
          if (diaNangQ6) {
            const proof = kiemTraDiaNangQ6TheoBangDinhChinh(
              diaNangQ6,
              factors,
              q10.ngay.chiThangTaiGiuaNgay,
              canChiNgay,
            );
            if (!proof.coYeuTo || !proof.daKhoaNguon) {
              throw new Error('Q10/Q11 mâu thuẫn Địa Nang Q6 theo bảng đính chính');
            }
          }
          const sourceQ20 = layDacTaNguyetPhaLienQuyenQ11(trace.maYeuTo);
          if (sourceQ20) {
            const proof = kiemTraNguyetPhaTheoNguyetBieuQ20(
              sourceQ20,
              factors,
              q10.ngay.chiThangTaiGiuaNgay,
              canChiNgay.chi,
            );
            if (!proof.coYeuTo || !proof.daKhoaNguon) {
              throw new Error('Q10/Q11 mâu thuẫn nguồn Nguyệt Phá Nguyệt biểu Q20');
            }
          }
          const q5Extended = layDacTaNguonQ5MoRong(trace.maYeuTo);
          if (q5Extended) {
            const proof = kiemTraNguonQ5MoRong(
              q5Extended,
              factors,
              canChiNgay,
              q10.ngay.chiThangTaiGiuaNgay,
            );
            if (!proof.coPhepDocNgay || !proof.coYeuTo || !proof.daKhoaNguon) {
              throw new Error('Q10/Q11 mâu thuẫn nguồn Q5 Can Chi / Tứ Tướng / Thời Đức');
            }
          }
          const q5Spec = layDacTaCanChiQ5DaKhoaQ11(trace.maYeuTo);
          if (q5Spec) {
            const proof = kiemTraYeuToTheoCanChiQ5DaKhoa(
              q5Spec,
              factors,
              canChiNgay,
              q10.ngay.chiThangTaiGiuaNgay,
            );
            if (!proof.coYeuTo || !proof.daKhoaNguon) {
              throw new Error('Q10/Q11 mâu thuẫn chứng cứ mùa/Can Chi Q5');
            }
          }
          const officerSpec = layDacTaYeuToTrucDaKhoaQ11(trace.maYeuTo);
          if (officerSpec) {
            const definitions = officerSpec.danhMuc.filter((def) => def.ma === trace.maYeuTo);
            if (
              definitions.length !== 1 ||
              !definitions[0]!.viTri.some(
                (position) =>
                  position.truc === q10.ngay.trucTaiGiuaNgay &&
                  (!position.chiThangApDung ||
                    position.chiThangApDung.includes(q10.ngay.chiThangTaiGiuaNgay)),
              )
            ) {
              throw new Error('Q10/Q11 mâu thuẫn sao nguồn Q4 theo Thập nhị Trực');
            }
          }
          break;
        }
        case 'TRUC':
          if (giaoTiet || trace.maTruc !== q10.ngay.trucTaiGiuaNgay) {
            throw new Error('Q10/Q11 mâu thuẫn Thập nhị Trực');
          }
          break;
        case 'CAN_NGAY':
          if (trace.maCanNgay !== canChiNgay.can) {
            throw new Error('Q11 Can ngày không khớp lịch nguồn');
          }
          break;
        case 'CHI_NGAY':
          if (trace.maChiNgay !== canChiNgay.chi) {
            throw new Error('Q11 Chi ngày không khớp lịch nguồn');
          }
          break;
        case 'NGAY_AM':
          if (trace.maNgayAm !== ngayAm.ngayTrongThang) {
            throw new Error('Q11 ngày âm không khớp Sóc nguồn');
          }
          break;
        case 'THO_VUONG':
          if (!thoVuong.dangThoVuong || trace.dangThoVuong !== true) {
            throw new Error('Q11 Thổ Vượng không khớp lịch nguồn');
          }
          break;
        default:
          throw new Error('Q11 có loại chứng cứ chưa khóa');
      }
    }
    // Only explicitly and independently certified original-source headings
    // can carry full-clause proof; all other Q11 headings MUST remain null.
    const bookContracts: Readonly<Record<string, readonly QuyTacDungSu[]>> = {
      'Q11:SECTION_02': QUY_TAC_CAU_PHUC, // 16 Yi/14 original Ji + Q10 marginal annotation, 5 supplements
      'Q11:SECTION_03': QUY_TAC_CAU_TU, // 12 Yi/14 original Ji; inherited Q10 items NOT original §3 Ji
      'Q11:SECTION_36': QUY_TAC_CAU_Y_TRI_BENH, // 15 Yi/22 Ji; 天后=驛馬, 朔弦望 != lunar 15
      'Q11:SECTION_01': QUY_TAC_TE_TU, // 16 Yi: 15 bilingual + one Hán-only 福生 (Q6 corroboration); two Ji
      'Q11:SECTION_19': QUY_TAC_XUAT_HANH, // Hán 16 Yi/16 Ji; 月厭 Hán-only and Q10 bilateral corroboration
      'Q11:SECTION_27': QUY_TAC_CUOI_HOI, // 10 Yi/20 Ji; Q4 不將 full CanChi sets, 厭對 separate
      'Q11:SECTION_29': QUY_TAC_DI_CHUYEN, // 14 Yi/15 Ji; Q6 驛馬 ≠ 天馬 and 歸忌 independent
      'Q11:SECTION_32': QUY_TAC_GIAI_TRU, // Hán 12 Yi/15 Ji; Việt extra 天願 is excluded by original Q11 + Q10
      'Q11:SECTION_68': QUY_TAC_TRONG_TROT, // 13 Yi/21 Ji, 母倉 and 後 Thổ Vượng UNKNOWN
      'Q11:SECTION_71': QUY_TAC_PHA_VO_DAT, // Hán 2 Yi/18 Ji, both 鳴吠/鳴吠對; 土王用事後 UNKNOWN
      'Q11:SECTION_72': QUY_TAC_AN_TANG, // Hán 8 Yi/16 Ji, Q5 鳴吠 13 CanChi DISTINCT from §73
      'Q11:SECTION_73': QUY_TAC_CAI_TANG_KHAI_TOAN, // Hán 1 Yi/14 Ji, Q5 鳴吠對 11 CanChi and 復日≠重日
      'Q11:SECTION_34': QUY_TAC_CHINH_DUNG_CAT_TOC, // 3 Yi/10 Ji with 12,15 lunar days
      'Q11:SECTION_35': QUY_TAC_SUA_MONG_TAY_CHAN, // 3 Yi/13 Ji with 1,6,15,19,21,23 lunar days
      'Q11:SECTION_04': [], // 上冊進表章 one unknown 臨日 Yi
      'Q11:SECTION_05': [], // 上表章 adds 月空/解神 Q5, 臨日 still unknown
      'Q11:SECTION_06': [], // ban chiếu: 8 independent Yi + 1 joined group
      'Q11:SECTION_08': [], // 14 Yi + scoped three 官/守/相日 for investiture only
      'Q11:SECTION_09': [], // chiếu công khanh: 9 Yi + 1 original joined group
      'Q11:SECTION_12': [], // tuyên chính sự: independent Yi plus joined group
      'Q11:SECTION_07': [], // 覃恩肆赦, nine Yi, no Ji; seven unknown Q5 day oracles
      'Q11:SECTION_10': [], // 舉正直 14 Yi + 13 Ji, Q5 trigrams four months UNKNOWN
      'Q11:SECTION_11': [], // chẩn cấp cô nhi; 11 Yi, no Ji, two Yi oracles absent
      'Q11:SECTION_13': [],
      'Q11:SECTION_14': [],
      'Q11:SECTION_20': [], // 安撫邊境, 13 Yi/25 Ji; 兵吉,兵禁,專日 unknown
      'Q11:SECTION_21': [], // 選將訓兵, 11 Yi/25 Ji source-only military
      'Q11:SECTION_22': [], // 出師, 7 Yi/26 Ji with extra 閉日
      'Q11:SECTION_23': [], // 官/守/相/臨 Yi source-only, distinct unknown
      'Q11:SECTION_24': [],
      'Q11:SECTION_25': [], // marriage betrothal, 14 original Yi/20 Ji
      'Q11:SECTION_26': [],
      'Q11:SECTION_28': [], // 進人口 7 Yi, 17 Ji, distinct 死神/九空/天倉 // marriage inquiry, 12 Yi/20 Ji // same + 六儀 Q4 source method // 行惠愛雪寃枉緩刑獄 shares exactly same Q11 Yi, 忌無 // Q11 布政事, source-only 1 Yi + 10 Ji; no legacy vertical
      'Q11:SECTION_15': QUY_TAC_KHANH_THUONG, // PC10 remains cross-section source-only
      'Q11:SECTION_16': QUY_TAC_YEN_HOI, // 酉日 Ji independently fixed day branch
      'Q11:SECTION_17': QUY_TAC_NHAP_HOC,
      'Q11:SECTION_18': QUY_TAC_QUAN_DAI, // Hán-only exact Bế discrepancy; Q10 百忌日 Sửu preserved
      'Q11:SECTION_31': QUY_TAC_AN_GIUONG, // Q11 安牀 one Yi + 14 Ji, includes 申日
      'Q11:SECTION_33': QUY_TAC_TAM_GOI, // 伏社日 source-locked but Q12 tie-break UNKNOWN
      'Q11:SECTION_30': [], // source-only 遠迴; Q4 月厭, Q6 歸忌 verified without vertical
      'Q11:SECTION_37': QUY_TAC_CHUA_MAT,
      'Q11:SECTION_38': [],
      'Q11:SECTION_41': QUY_TAC_SUA_CUNG_THAT, // original Hán WYG_011-17b / 6 Yi 18 Ji
      'Q11:SECTION_44': QUY_TAC_DONG_THO, // original Hán full alias 興造動土(修造同/) / 11 Yi 18 Ji
      'Q11:SECTION_40': [], // building palaces: 6 Yi, 18 Ji, after Thổ Vượng UNKNOWN
      'Q11:SECTION_42': [], // repairing city walls: 12 Yi/17 Ji source only
      'Q11:SECTION_43': [], // repairing dikes: 2 Yi/15 Ji source only
      'Q11:SECTION_46': [], // repair storehouses: joined Yi + 24 root Ji source only
      'Q11:SECTION_56': [], // open channel/dig well: TWO scoped Ji + 14 common Ji source only
      'Q11:SECTION_45': [], // 豎柱上梁: 11 Yi/14 Ji, two trigram-month UNKNOWN
      'Q11:SECTION_47': [], // 鼓鑄; Q4/Q5/Q6/Q20 ten original Ji, no vertical
      'Q11:SECTION_48': [],
      'Q11:SECTION_49': [], // 經絡, 5 Yi/11 Ji, last 庚日 stable Can-day
      'Q11:SECTION_50': [], // 醞釀, 4 Yi/11 Ji, last 辛日 stable Can-day // 苫蓋, Q10 天火=Q6 災煞 plus 午日; no vertical
      'Q11:SECTION_39': QUY_TAC_MAY_DO, // 裁製(裁衣同/), 14 Yi/9 Ji, 復日 Q5 p464
      'Q11:SECTION_53': QUY_TAC_NAP_TAI, // 母倉 UNKNOWN on all days until Q5 土王後 independently verified
      'Q11:SECTION_51': QUY_TAC_KHAI_TRUONG, // 6 Yi / 19 Ji source-locked raw rules
      'Q11:SECTION_52': QUY_TAC_LAP_KHE_UOC_GIAO_DICH, // 7 Yi / 19 Ji with fixed 五合/五離
      'Q11:SECTION_59': QUY_TAC_QUET_DON_NHA_CUA,
      'Q11:SECTION_64': QUY_TAC_TROC_NA_BAT_BO,
      'Q11:SECTION_67': QUY_TAC_DI_THUYEN_VUOT_SONG_NUOC,
      'Q11:SECTION_54': QUY_TAC_MO_KHO_XUAT_HANG_TIEN, // 月煞+月虚 Q10 same source factor; 23 Ji/22 rules
      'Q11:SECTION_55': QUY_TAC_SUA_BUONG_SAN_PHU, // 1 Khai / 21 Ji, 死神 != 死氣; AFTER UNKNOWN
      'Q11:SECTION_57': QUY_TAC_DAT_COI_XAY_GIA, // Q6 三合 + Q4 開, 11 Ji; AFTER 土王 UNKNOWN
      'Q11:SECTION_58': [], // 止忌補垣 scoped subactivity and 土王後 UNKNOWN, no vertical
      'Q11:SECTION_60': QUY_TAC_TRANG_TRI_TUONG, // Hán Q11+Q10 Bình Yi, Việt omits Yi; after 土王 UNKNOWN
      'Q11:SECTION_61': QUY_TAC_SUA_SANG_DUONG_SA, // Q4 土府, Q6 土符/地囊; AFTER 土王 UNKNOWN
      'Q11:SECTION_62': QUY_TAC_PHA_NHA_HUY_TUONG, // 壊/壞 glyph, Q20 月破 Yi, 後 UNKNOWN
      'Q11:SECTION_63': [], // 立冬後立春前 AND 危/午/申: source-only composite UNKNOWN
      'Q11:SECTION_65': [], // 霜降後立春前 AND 執/危/收 remains a SOURCE-only composite
      'Q11:SECTION_66': [], // 雨水後立夏前 AND 執/危/收 remains source-only UNKNOWN
      'Q11:SECTION_69': QUY_TAC_CHAN_THA_GIA_SUC_GIA_CAM, // 母倉 Q5 土王後 remains UNKNOWN
      'Q11:SECTION_70': QUY_TAC_NHAN_NAP_GIA_SUC, // 母倉 Q5 土王後 remains UNKNOWN
    };
    const bookRules = bookContracts[row.maMucNguon];
    const expectedWholeSource = bookRules
      ? chungNhanTronMenhDeNguonQ11(original, bookRules, {
          chiThangTheoTiet: q10.ngay.chiThangTaiGiuaNgay,
          tietKhiDoiChiThangTrongNgay: q10.ngay.tietKhiDoiChiThangTrongNgay,
          canChiNgay,
          yeuTo: factors,
          ngayAm, // independent verification of SAME lunar source witness,
          phuDinhNghiMuaVuQ11: expectedSeasonalNecessary,
          phuDinhPhucXaQ12: expectedFuSheNegative,
          phuDinhKyPhaQ10: expectedPhaseNegative,
        })
      : null;
    if (JSON.stringify(row.chungNhanTronMenhDeNguon) !== JSON.stringify(expectedWholeSource)) {
      throw new Error('Q11 có chứng nhận toàn mệnh đề giả hoặc mất chứng cứ hai bản');
    }
    if (expectedWholeSource) {
      const expected = (
        clauses: readonly import('./q11-original-section-closure').MenhDeDaDoiChieuGocQ11[],
      ) =>
        clauses
          .filter((c) => c.ketQuaDieuKien === 'KHOP_DIEU_KIEN')
          .map((c) =>
            c.loai === 'TRUC'
              ? 'TRUC:' + c.truc
              : c.loai === 'YEU_TO'
                ? 'YEU_TO:' + c.maYeuTo
                : c.loai === 'CHI_NGAY'
                  ? 'CHI_NGAY:' + c.chi
                  : c.loai === 'CAN_NGAY'
                    ? 'CAN_NGAY:' + c.can
                    : c.loai === 'NGAY_AM'
                      ? 'NGAY_AM:' + c.ngay
                      : 'CHUA_KHOA:' + c.maDieuKienNguon,
          )
          .sort();
      const actual = (traces: readonly (typeof row.nenCoChungCu)[number][]) =>
        traces
          .filter((trace) => !laMaRulePhoChuQ10CauPhucCauTu(row.maMucNguon, trace.maRule))
          .map((c) =>
            c.loaiDieuKien === 'TRUC'
              ? 'TRUC:' + c.maTruc
              : c.loaiDieuKien === 'YEU_TO'
                ? 'YEU_TO:' + c.maYeuTo
                : c.loaiDieuKien === 'CHI_NGAY'
                  ? 'CHI_NGAY:' + c.maChiNgay
                  : c.loaiDieuKien === 'CAN_NGAY'
                    ? 'CAN_NGAY:' + c.maCanNgay
                    : c.loaiDieuKien === 'NGAY_AM'
                      ? 'NGAY_AM:' + c.maNgayAm
                      : 'OTHER:' + c.maRule,
          )
          .sort();
      if (
        [
          'Q11:SECTION_04',
          'Q11:SECTION_05',
          'Q11:SECTION_06', // standalone original source-only joined Yi
          'Q11:SECTION_07',
          'Q11:SECTION_08', // independent scoped appointment-only Yi
          'Q11:SECTION_09',
          'Q11:SECTION_10',
          'Q11:SECTION_11',
          'Q11:SECTION_12', // original source-only joined Yi
          'Q11:SECTION_13',
          'Q11:SECTION_14',
          'Q11:SECTION_20',
          'Q11:SECTION_21',
          'Q11:SECTION_22',
          'Q11:SECTION_23',
          'Q11:SECTION_24',
          'Q11:SECTION_25',
          'Q11:SECTION_26',
          'Q11:SECTION_28',
          'Q11:SECTION_30',
          'Q11:SECTION_38',
          'Q11:SECTION_40', // no vertical, source-only after Thổ Vượng unknown
          'Q11:SECTION_42',
          'Q11:SECTION_43',
          'Q11:SECTION_45',
          'Q11:SECTION_46', // source-only joined Yi
          'Q11:SECTION_47',
          'Q11:SECTION_48',
          'Q11:SECTION_49',
          'Q11:SECTION_50',
          'Q11:SECTION_56', // source-only two scoped subactivity Ji
          'Q11:SECTION_58', // scoped Ji 止忌補垣, source-only no legacy vertical
          'Q11:SECTION_63', // seasonal compound unknown, no vertical
          'Q11:SECTION_65', // temporal Yi stays a whole-season UNKNOWN; no source Yi raw adapter
          'Q11:SECTION_66', // temporal Yi stays a whole-season UNKNOWN; no source Yi raw adapter
        ].includes(row.maMucNguon)
      ) {
        // This original heading has NO legacy activity adapter. A source
        // certificate is allowed, but any rule Yi/Ji witness is fabricated.
        if (
          original.coVerticalHienTai !== false ||
          original.maVerticalHienTai !== undefined ||
          row.nenCoChungCu.length ||
          row.kyCoChungCu.length
        ) {
          throw new Error(
            'Q11 §7/11/13/14/30/38/47/48/49/50 nguồn không vertical không thể giả rule hoặc phô chú',
          );
        }
      } else if (
        JSON.stringify(
          gopDiDanhDuongTinhNguonQ11(row.maMucNguon, expected(expectedWholeSource.cacMenhDeNen)),
        ) !== JSON.stringify(actual(row.nenCoChungCu)) ||
        JSON.stringify(
          gopDiDanhDuongTinhNguonQ11(row.maMucNguon, expected(expectedWholeSource.cacMenhDeKy)),
        ) !== JSON.stringify(actual(row.kyCoChungCu))
      ) {
        throw new Error('Q11 chứng nhận toàn mục lệch chứng cứ Nên/Kị cùng ngày');
      }
    }
  }
  // PC23 lacks a Vietnamese clause. PC31 is an unapproved all-Ji override;
  // neither Q11 raw witnesses nor lunar names license a day verdict.
  const six = doiChieuSauKhoanNguonConLaiQ10TheoNgay(bundle);
  if (JSON.stringify(six) !== JSON.stringify(bundle.nguonSauKhoanConLaiQ10)) {
    throw new Error('Q10 PC01/23/28–31 giả dữ liệu 31 khoản nguồn hoặc quyền xóa Kị');
  }
  // PC21 lists fourteen lexical targets but thirteen Q11 headings.
  // Never grant automatic Ji suppression to either grouped source/target.
  const pc21 = doiChieuPC21XayDungNguonTheoNgay(bundle);
  if (JSON.stringify(pc21) !== JSON.stringify(bundle.nhomXayDungPC21)) {
    throw new Error('Q10 PC21 giả 2 nguồn, 14 tên/13 mục hoặc tự lược Kị');
  }
  // Q10 explicit Hợi-month Bình/Tử Thần source-level precedence: never
  // upgrade a scoped factor waiver to a real all-day Yi or Ji decision.
  const ping = doiChieuBinhThangHoiQ10(bundle);
  if (JSON.stringify(ping) !== JSON.stringify(bundle.binhThangHoiCanKyQ10)) {
    throw new Error('Q10 Bình Hợi: giả phép cân, nguồn Q11, ngày hoặc quyền phô chú');
  }
  // Q10 original-specific nonwaivable taboos: verify all seven
  // source-day pairs from the SAME Q11 certificates; no extra factor pass.
  const retained = lapChungCuKyKhongHoaGiaiQ10TheoNgay(bundle);
  if (JSON.stringify(retained) !== JSON.stringify(bundle.kyChuyenBietKhongHoaGiaiQ10)) {
    throw new Error('Q10 Kị chuyên biệt gặp Đức bị giả nhân tố/ngày/phạm vi hoặc quyền phán ngày');
  }
  // PC04/05/06: raw Ji and virtue names are not Q10 balancing
  // evidence. Check against forged suppression/override permissions.
  const pc04pc06 = doiChieuPC04PC06NgoaiLeNguonTheoNgay(bundle);
  if (JSON.stringify(pc04pc06) !== JSON.stringify(bundle.ngoaiLeGiuKyPC04PC06)) {
    throw new Error('Q10 PC04/05/06 giả tiền đề cân, 8 đích hoặc quyền ghi Kị');
  }
  // PC18 has six target Ji links AND three special wedding exceptions.
  // Never suppress Ji using a raw 不將 Yi or any original Ji status.
  const pc18 = doiChieuPC18NgoaiLeCuoiHoiTheoNgay(bundle);
  if (JSON.stringify(pc18) !== JSON.stringify(bundle.ngoaiLeCuoiHoiPC18)) {
    throw new Error('Q10 PC18 giả sáu đích, năm Kị, ngoại lệ hoặc quyền lược Kị');
  }
  // PC02/03 can prioritize final annotated Yi only. Source Yi never
  // means both Yi survived Q10 balancing. No suppression here.
  const pc02pc03 = doiChieuPC02PC03UuTienNghiTheoNgay(bundle);
  if (JSON.stringify(pc02pc03) !== JSON.stringify(bundle.uuTienChuNenPC02PC03)) {
    throw new Error('Q10 PC02/03 sai nguồn gộp Nghi hoặc quyền lược Nghi');
  }
  // PC26 says Ji only for wall repair and no annotated Yi for sealing
  // holes; §58 is ONE grouped Hán heading, not two new activities.
  const pc26 = doiChieuPC26BoTuongLapLoTheoNgay(bundle);
  if (JSON.stringify(pc26) !== JSON.stringify(bundle.phamViTuongVaLoPC26)) {
    throw new Error('Q10 PC26 bị giả phạm vi Bổ viên/Sắc huyệt hoặc quyền ghi Nghi/Kị');
  }
  // PC22 transmits NO source-only Ji to a day verdict. PC23 is a
  // distinct Hán-only, Việt-omitted clause and MUST remain barred.
  const pc22 = doiChieuPC22ThuongMaiTheoNgay(bundle);
  if (JSON.stringify(pc22) !== JSON.stringify(bundle.quanHeThuongMaiPC22)) {
    throw new Error('Q10 PC22 có giả sáu liên kết thương mại hoặc phán quyết phô chú');
  }
  // PC24 uses balanced-no-Ji, PC25 balanced-WITH-Yi; neither
  // has a certified Q10 whole-day ranking. Check against forged output.
  const pc24pc25 = doiChieuPC24PC25NguonTheoNgay(bundle);
  if (JSON.stringify(pc24pc25) !== JSON.stringify(bundle.quanHePC24PC25)) {
    throw new Error('Q10 PC24/25 bị giả Nghi/Kị hoặc đổi điều kiện cân phô chú');
  }
  // PC19 two-way sources never imply a day favorable to BOTH
  // moving and installing a bed; Q10 cát–hung + 德猶忌 remain UNKNOWN.
  const pc19 = doiChieuPC19DiChuyenAnGiuongTheoNgay(bundle);
  if (JSON.stringify(pc19) !== JSON.stringify(bundle.quanHeDiChuyenAnGiuongPC19)) {
    throw new Error('Q10 PC19 có giả chiều, ngày Thân hoặc quyền bỏ Kị');
  }
  // PC17/20 involve original exceptions "Đức vẫn Kị" and the
  // missing Q10 吉凶相抵 oracle, so no date-real annotation is permitted.
  const pc17pc20 = doiChieuPC17PC20NguonTheoNgay(bundle);
  if (JSON.stringify(pc17pc20) !== JSON.stringify(bundle.quanHePC17PC20)) {
    throw new Error('Q10 PC17/20 bị giả nguồn, ngoại lệ Đức vẫn Kị hoặc lệnh lược Kị');
  }
  // PC13 & PC14 preserve three whole Hán–Việt source headings,
  // including the scoped §8 alias and joined §9 Yi.
  const pc13pc14 = doiChieuPC13PC14HanhChinhTheoNgay(bundle);
  if (JSON.stringify(pc13pc14) !== JSON.stringify(bundle.quanHePhongChucPC13PC14)) {
    throw new Error('Q10 PC13/14 nguồn giả, chiều phản ảnh hoặc quyền lược Nên giả');
  }
  // PC10 酉日 is a fixed-day original Ji, but the Q10 Yi-suppression
  // output is still blocked until all precedence/exception rules exist.
  const pc10 = doiChieuPC10YenHoiKhanhThuongTheoNgay(bundle);
  if (JSON.stringify(pc10) !== JSON.stringify(bundle.quanHeYenHoiKhanhThuongPC10)) {
    throw new Error('Q10 PC10 bị giả chứng Kị ngày Dậu hoặc quyền lược Nên khánh thưởng');
  }
  // PC07 has two *separate* genuine Q11 Ji predicates, but its
  // undelimited Q10 天狗寅日 grammar is still UNKNOWN: never invent AND/OR.
  const pc07 = doiChieuPC07TeTuCauPhucCauTuTheoNgay(bundle);
  if (JSON.stringify(pc07) !== JSON.stringify(bundle.quanHeTeTuCauPhucCauTuPC07)) {
    throw new Error('Q10 PC07 bị giả điều kiện Thiên Cẩu/ngày Dần hoặc quyền lược Nên');
  }
  // Q10 PC12 links two complete original Q11 headings, but the relation
  // is a one-way SOURCE proof; it never grants balance/annotation output.
  const pc12 = doiChieuPC12CauPhucCauTuTheoNgayNguon(bundle);
  if (JSON.stringify(pc12) !== JSON.stringify(bundle.quanHeCauPhucCauTuPC12)) {
    throw new Error('Q10 PC12 có quan hệ nguồn Cầu phúc → Cầu tự sai hoặc giả kết luận phô chú');
  }
  // First validate ALL Q11 raw/scoped source clauses, then their Q10 cross-link.
  const section56 = q11.theoMuc[55]!;
  if (section56.maMucNguon !== 'Q11:SECTION_56') {
    throw new Error('Q10 PC08 có sai danh tính Q11 §56');
  }
  const q10Scope = doiChieuQuanHePhamViQ10Q11({ canChiNgay }, section56.menhDeCoPhamVi);
  const q10DayClauses = doiChieuPC09PC11TheoNgayNguonQ10Q11({ canChiNgay });
  if (JSON.stringify(bundle.lienHeNgayCanChiQ10Q11) !== JSON.stringify(q10DayClauses)) {
    throw new Error('Q10 PC09/10/11 giả hoặc mất dấu vết điều kiện Can/Chi nguyên bản');
  }
  if (JSON.stringify(bundle.lienHePhamViQ10Q11) !== JSON.stringify(q10Scope)) {
    throw new Error('Q10/Q11 thiếu hoặc giả mạo liên hệ nguồn PC08');
  }

  // A scoped Q10 suppression verb must ALSO have exact original Hán lexical
  // provenance: §56 has TWO different verbs in ONE heading; PC09 spans
  // TWO original Q11 sections; PC11 is a single subaction of §34.
  // This reuses the ALREADY source-audited one-day link rows. It is NOT
  // a Q10 balance/annotation rule and NEVER adds a second factor pass.
  const lexicalSubActions = [
    ...q10Scope.map((row) => ({
      maKhoan: row.maKhoanQ10,
      maMucNguon: row.maMucNguonQ11,
      lyDo: 'LUOC_CHU_NEN_KHI_KY_NGUON' as const,
      viecConDichHan: row.viecConDichKhongChuNenHan,
      expected: row.chuHanKhoanQ10,
    })),
    ...q10DayClauses.flatMap((row) => {
      if (row.maKhoanQ10 === 'Q10:PHO_CHU_10') return [];
      if (row.viecConDichKhongChuNenHan === '慶賜賞賀')
        throw new Error('Q10 PC09/11 không được mượn việc con của PC10');
      return [
        {
          maKhoan: row.maKhoanQ10,
          maMucNguon: row.maMucDichQ11,
          lyDo: 'LUOC_CHU_NEN_KHI_KY_NGUON' as const,
          viecConDichHan: row.viecConDichKhongChuNenHan,
          expected: row.chuThaoTacQ10Han,
        },
      ];
    }),
  ];
  const originalLexical = kiemTraChuNguonCuaCacThaoTacQ10(lexicalSubActions);
  if (
    originalLexical.length !== 5 ||
    originalLexical.some(
      (row, i) =>
        row.chuThaoTacHan !== lexicalSubActions[i]?.expected ||
        row.viecConDichHan !== lexicalSubActions[i]?.viecConDichHan ||
        row.duocPhepPhoChu !== false,
    )
  ) {
    throw new Error('Q10 PC08/09/11 giả chữ Hán hoặc phạm vi việc con lược Nên');
  }
  // Q10 WYG_010-62a..63a: independent anti-forgery for 50 more
  // source-scoped non-waivable Ji predicates. Especially §58 is 補垣 ONLY.
  const extraSpecial = lapChungCuChuyenKyKhacKhongHoaGiaiQ10TheoNgay(bundle);
  if (JSON.stringify(bundle.kyChuyenBietBoSungQ10) !== JSON.stringify(extraSpecial)) {
    throw new Error('Q10: giả 50 chứng thư Quy Kị/Thổ Phù/Địa Nang hoặc việc con §58');
  }
  // Only after ALL independently sourced Q10 and Q11 predicates were
  // checked above do we replay the assembled no-Yi annotation restrictions.
  // This preserves the precise provenance error (PC26, Nguyệt Yếm, etc.)
  // rather than masking it with the aggregate no-Yi consistency gate.
  if (JSON.stringify(bundle.khongChuNenQ10) !== JSON.stringify(xetKhongChuNenQ10TheoNgay(bundle)))
    throw new Error('Q10 PC08/09/10/11/16/26/27: chứng cứ không chú Nên bị giả');
}
