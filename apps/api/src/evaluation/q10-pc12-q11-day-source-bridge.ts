import type { ChungCuUngVienVoLocQ5Q9AmTinh } from './q11-q5-q9-vo-loc-candidate-negative';
import type { ChungCuThuongSocQ6Q9Nguon } from './q11-q6-q9-shangshuo-original-source';
import type { NgayDanSu } from '../calendar/civil-date';
import { DIEU_LE_PHO_CHU_Q10, MUC_NGUON_PHO_CHU_Q10 } from '../sources/hiep-ky-q10-pho-chu';
import { LoaiNguon } from '../sources/source-reference';
import { LIEN_KET_PHO_CHU_THEO_MUC_NGUON_Q11 } from './q10-q11-source-link-graph';
import type { BoChungCuQ10Q11TheoNgay } from './q10-q11-source-day-bundle';

/** A PC12 cross-volume certificate, NOT a Q10 cát/hung balance oracle.
 * It links one day/one source bundle to the authentic one-way text relation.
 * The book's remaining 30 clauses and the Q10 balancing operation are NOT
 * encoded here. This deliberately cannot authorize annotations or verdicts.
 */
export interface ChungCuPC12CauPhucCauTuTrongNgay {
  ngayDanSu: NgayDanSu;
  maKhoan: 'Q10:PHO_CHU_12';
  trangVietQ10: 836;
  trangHanQ10: '74b';
  maMucNguon: 'Q11:SECTION_02';
  maMucDich: 'Q11:SECTION_03';
  /** Q11 source headings are fully transcribed, NOT necessarily day-predicate-complete. */
  daKhoaVanBanNguonDichQ11: true;
  /** Q5/Q9 source only: named 禄空 necessarily ABSENT if CanChi not among ten candidates. */
  voLocNguon: Readonly<ChungCuUngVienVoLocQ5Q9AmTinh>;
  /** One Q6/Q9 source operand 上朔, NOT §2's full (禄空上朔等日) note. */
  thuongSocNguon: Readonly<ChungCuThuongSocQ6Q9Nguon>;
  /** Absence of a validated Q10 吉凶相抵 oracle makes omission indeterminate. */
  tinhTrangCanBang: 'CHUA_CO_ORACLE_CAN_CAT_HUNG_Q10';
  chuKyCauTu: 'GIU_NGUYEN_CHUA_DU_CHUNG_CU_PHO_CHU';
  duocPhepPhoChu: false;
  duocKetLuanNgay: false;
}

export function doiChieuPC12CauPhucCauTuTheoNgayNguon(
  bundle: Readonly<
    Pick<
      BoChungCuQ10Q11TheoNgay,
      'q10' | 'q11' | 'thuongSocQ6Q9' | 'voLocUngVienQ5Q9' | 'soLanTinhYeuToNgay' | 'phamVi'
    >
  >,
): ChungCuPC12CauPhucCauTuTrongNgay {
  const q10 = DIEU_LE_PHO_CHU_Q10[11];
  const record = MUC_NGUON_PHO_CHU_Q10[11];
  const sourceLinks = LIEN_KET_PHO_CHU_THEO_MUC_NGUON_Q11.filter(
    (link) => link.maKhoanQ10 === 'Q10:PHO_CHU_12',
  );
  if (
    q10?.so !== 12 ||
    q10.ma !== 'Q10:PHO_CHU_12' ||
    q10.trangViet !== 836 ||
    q10.trangHan.length !== 1 ||
    q10.trangHan[0] !== '74b' ||
    q10.nguyenVanHan !== '凡吉凶相抵不註忌祈福亦不註忌求嗣' ||
    record?.ma !== q10.ma ||
    record.trangThai !== 'DA_DOI_CHIEU_VIET_HAN' ||
    record.thamChieu.length !== 2 ||
    !record.thamChieu.some(
      (ref) =>
        ref.loaiNguon === LoaiNguon.BAN_VIET &&
        ref.quyen === 10 &&
        ref.tap === 1 &&
        ref.trang === 836 &&
        ref.daXacMinh,
    ) ||
    !record.thamChieu.some(
      (ref) =>
        ref.loaiNguon === LoaiNguon.HAN_BAN &&
        ref.quyen === 10 &&
        ref.ghiChu?.includes('WYG_010-74b') &&
        ref.daXacMinh,
    ) ||
    sourceLinks.length !== 1 ||
    sourceLinks[0]?.maDungSuNguon !== 'Q11:SECTION_02' ||
    sourceLinks[0]?.maDungSuDich !== 'Q11:SECTION_03' ||
    sourceLinks[0]?.dieuKien !== 'CAT_HUNG_CAN_BANG_KHONG_CHU_KY' ||
    sourceLinks[0]?.phep !== 'LUOC_CHU_KY_CUA_VIEC_LIEN_QUAN' ||
    sourceLinks[0]?.choPhepRuntime !== false ||
    sourceLinks[0]?.ngoaiLe !== undefined
  ) {
    throw new Error(
      'Q10 PC12: nguyên văn Hán/Việt hoặc hướng Cầu phúc → Cầu tự không còn đúng nguồn',
    );
  }
  if (
    bundle.phamVi !== 'D4_SOURCE_EVIDENCE_ONLY_NO_Q10_BALANCE_OR_DATE_VERDICT' ||
    bundle.soLanTinhYeuToNgay !== 1 ||
    bundle.q11.phamVi !== 'Q11_SOURCE_POSITIVE_ONLY_NOT_CALENDAR_ANNOTATION' ||
    bundle.q11.theoMuc.length !== 73 ||
    bundle.q10.phamVi !== 'CHUNG_CU_LICH_Q10_PC15_PC16_PC27_CHUA_PHO_CHU_Q11' ||
    bundle.thuongSocQ6Q9.ngayDanSu !== bundle.q10.ngay.ngayDanSu ||
    bundle.thuongSocQ6Q9.muiGio !== bundle.q10.ngay.muiGio ||
    bundle.thuongSocQ6Q9.maNguon !== 'Q6_Q9_THUONG_SOC_YEAR_DAY' ||
    bundle.thuongSocQ6Q9.phamViCanNam !==
      'CHI_KHOA_CAN_NAM_THANG_3_12_CHI_PHU_DINH_NGOAI_10_CAN_CHI_Q9' ||
    bundle.voLocUngVienQ5Q9.ngayDanSu !== bundle.q10.ngay.ngayDanSu ||
    bundle.voLocUngVienQ5Q9.muiGio !== bundle.q10.ngay.muiGio ||
    bundle.voLocUngVienQ5Q9.maNguon !== 'Q5_Q9_VO_LOC_10_CAN_CHI_CAN_THIET' ||
    bundle.voLocUngVienQ5Q9.ngoaiLeDienThucTheoNamThang !== 'CHUA_DU_CHUNG_CU' ||
    bundle.voLocUngVienQ5Q9.phuChuGocQ11Muc02 !== 'CHUA_DU_CHUNG_CU' ||
    bundle.voLocUngVienQ5Q9.duocPhepPhoChu !== false ||
    bundle.voLocUngVienQ5Q9.duocKetLuanNgay !== false ||
    bundle.thuongSocQ6Q9.phuChuGocQ11Muc02 !== 'CHUA_DU_CHUNG_CU' ||
    bundle.thuongSocQ6Q9.duocPhepPhoChu !== false ||
    bundle.thuongSocQ6Q9.duocKetLuanNgay !== false
  ) {
    throw new Error('Q10 PC12: cần một bundle chứng cứ cùng ngày, không phải verdict Q10');
  }
  const nguon = bundle.q11.theoMuc[1];
  const dich = bundle.q11.theoMuc[2];
  const c2 = nguon?.chungNhanTronMenhDeNguon;
  const c3 = dich?.chungNhanTronMenhDeNguon;
  if (
    nguon?.maMucNguon !== 'Q11:SECTION_02' ||
    dich?.maMucNguon !== 'Q11:SECTION_03' ||
    nguon.tenHan !== '祈福' ||
    dich.tenHan !== '求嗣' ||
    c2?.maMucNguon !== nguon.maMucNguon ||
    c3?.maMucNguon !== dich.maMucNguon ||
    c2?.tenHan !== nguon.tenHan ||
    c3?.tenHan !== dich.tenHan ||
    !c2.daKhoaVanBanHaiChungBan ||
    !c3.daKhoaVanBanHaiChungBan ||
    c2.trangViet !== 844 ||
    c3.trangViet !== 844 ||
    c2.trangHanMoDau !== '6a' ||
    c3.trangHanMoDau !== '6b' ||
    c2.cacMenhDeNen.length !== 16 ||
    c2.cacMenhDeKy.length !== 15 ||
    c2.soMenhDeKyGoc !== 14 ||
    c3.cacMenhDeNen.length !== 12 ||
    c3.cacMenhDeKy.length !== 14 ||
    c3.soMenhDeKyGoc !== 14 ||
    c2.cacMenhDeKy[14]?.loai !== 'CHUA_KHOA' ||
    c2.cacMenhDeKy[14]?.maDieuKienNguon !== 'Q11:SECTION_02:PHU_CHU_Q10_CHUA_KHOA' ||
    c2.cacMenhDeKy[14]?.ketQuaDieuKien !== 'CHUA_DU_CHUNG_CU' ||
    c3.cacMenhDeKy.some((clause) => clause.loai === 'CHUA_KHOA') ||
    c2.duocKetLuanNgay !== false ||
    c3.duocKetLuanNgay !== false ||
    nguon.daKhoaToanBoMucQ11 !== false ||
    dich.daKhoaToanBoMucQ11 !== false
  ) {
    throw new Error('Q10 PC12: chứng cứ nguyên thư Q11 §2/§3 thiếu hoặc bị mạo danh phụ chú');
  }
  return {
    ngayDanSu: bundle.q10.ngay.ngayDanSu,
    maKhoan: 'Q10:PHO_CHU_12',
    trangVietQ10: 836,
    trangHanQ10: '74b',
    maMucNguon: 'Q11:SECTION_02',
    maMucDich: 'Q11:SECTION_03',
    daKhoaVanBanNguonDichQ11: true,
    thuongSocNguon: bundle.thuongSocQ6Q9,
    voLocNguon: bundle.voLocUngVienQ5Q9,
    tinhTrangCanBang: 'CHUA_CO_ORACLE_CAN_CAT_HUNG_Q10',
    chuKyCauTu: 'GIU_NGUYEN_CHUA_DU_CHUNG_CU_PHO_CHU',
    duocPhepPhoChu: false,
    duocKetLuanNgay: false,
  };
}
