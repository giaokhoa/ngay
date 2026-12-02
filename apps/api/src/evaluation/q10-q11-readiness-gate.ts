import { NgayDanSu } from '../calendar/civil-date';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { MUC_NGUON_PHO_CHU_Q10 } from '../sources/hiep-ky-q10-pho-chu';
import { BoChungCuQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { BaoCaoKiemKeQ11 } from './q11-source-coverage-audit';
import { sourceRuleQ11DaKhoa } from './q11-native-fact-witness';
import { MaChanNguonRuleQ11 } from './q11-unread-source-blockers';
import { canhBaoNguPhapNguonQ11 } from './q11-original-grammar-ledger';
import type {
  PhepCanBinhThangHoiQ10,
  VetBinhThangHoiQ10,
} from './q10-ping-hai-month-balanced-source-day';

/**
 * The Q11 individual-rule proof and the Q10 clause inventory are necessary,
 * not sufficient, for a day annotation/selection. There is no Q11
 * full-section source oracle outside explicitly certified cases, nor complete Q10 balance oracle.
 * These CLOSED types intentionally contain no successful branch.
 */
export type LyDoChanPhepKetLuanQ10Q11 =
  | 'Q11_CHUA_CO_CROSSWALK'
  | 'Q11_CHUA_KHOA_TOAN_BO_MENH_DE'
  | 'Q11_CON_RULE_KHONG_THUOC_NGUON_GOC'
  | 'Q11_CON_RULE_CHUA_CO_PHEP_DOC'
  | 'Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE'
  | 'GIAO_TIET_CHUA_THE_XAC_NHAN_CA_NGAY'
  | MaChanNguonRuleQ11
  | 'Q11_NGUON_CO_TO_HOP_CHUA_CO_ORACLE'
  | 'Q11_NGUON_CO_PHAM_VI_VIEC_CHUA_KHOA'
  | 'Q11_NGUON_CO_MOC_SAU_THO_VUONG_CHUA_KHOA'
  | 'Q11_NGUON_CO_KHOANG_TIET_KHI_CHUA_CO_ORACLE'
  | 'Q11_NGUON_CHIEU_PHO_CHU_Q10_CHUA_KHOA'
  | 'Q11_NGUON_KHONG_CO_DONG_NEN_RIENG_XEM_LOI_KET'
  | 'Q11_SECTION_38_HUYET_KI_CHUA_CO_ORACLE_NGAY'
  | 'Q11_NGUON_KHONG_CO_DONG_KI_RIENG_KHONG_PHAI_NGAY_TOT';

export interface TinhTrangDuNguonTheoMucQ10Q11 {
  ngayDanSu: NgayDanSu;
  maMucNguon: string;
  tenHan: string;
  soRuleCoNenNguonTungDieuKien: number;
  soRuleCoKyNguonTungDieuKien: number;
  soRuleCoNguonQ11DaKhoaTrongCode: number;
  soRuleCoPhepDocTrongCode: number;
  maRuleKhongThuocNguonGoc: readonly string[];
  maRuleChuaCoPhepDoc: readonly string[];
  lyDoChan: readonly LyDoChanPhepKetLuanQ10Q11[];
  /** Scoped Q10 actual Bình/Hợi exception, never a whole-day Yi/Ji grade. */
  canBinhThangHoiQ10: Readonly<{
    phepCan: PhepCanBinhThangHoiQ10;
    cacKyNhanToNguon: readonly VetBinhThangHoiQ10[];
    soKyNguonDuocGiaiRieng: number;
    soKyNguonVanGiu: number;
    duocKetLuanNgay: false;
  }>;
  /** No conversion into DuKienPhoChuQ10 or chosen-day verdict. */
  duocPhepPhoChu: false;
  duocKetLuanNgay: false;
  trangThai: 'CHUA_DU_CHUNG_CU_KET_LUAN_THEO_SACH';
}

export interface BienBanCongNguonQ10Q11 {
  ngayDanSu: NgayDanSu;
  theoMuc: readonly TinhTrangDuNguonTheoMucQ10Q11[];
  soKhoanQ10ChuaCoOracleDayDu: number;
  /** Global source-admission blockers, not a claim every use is affected. */
  maKhoanQ10BiChanNguon: readonly string[];
  phamVi: 'SHADOW_GATE_Q10_Q11_KHONG_PHO_CHU_KHONG_CHON_NGAY';
}

/**
 * One date bundle -> one book-ordered readiness certificate for the SAME
 * 73 identities. Q10's 31 source clauses are distinct from Q11 raw Yi/Ji
 * witnesses. This method never invokes the calendar or factor service.
 * The Q11 code inventory is supplied once per query, not once per date.
 */
export function lapCongNguonKetLuanQ10Q11(
  bundle: Readonly<BoChungCuQ10Q11TheoNgay>,
  audit: Readonly<BaoCaoKiemKeQ11>,
): BienBanCongNguonQ10Q11 {
  if (
    audit.soMucGoc !== 73 ||
    audit.theoMuc.length !== 73 ||
    bundle.q11.theoMuc.length !== 73 ||
    bundle.soLanTinhYeuToNgay !== 1 ||
    bundle.q11.phamVi !== 'Q11_SOURCE_POSITIVE_ONLY_NOT_CALENDAR_ANNOTATION' ||
    bundle.phamVi !== 'D4_SOURCE_EVIDENCE_ONLY_NO_Q10_BALANCE_OR_DATE_VERDICT'
  ) {
    throw new Error('Nguồn Q10/Q11 không phải một bundle 73 mục cùng ngày đã được kiểm');
  }
  const chuaDuQ10 = MUC_NGUON_PHO_CHU_Q10.filter(
    (clause) => clause.trangThai !== 'DA_TEST_ORACLE' || !clause.maOracleTests?.length,
  );
  if (MUC_NGUON_PHO_CHU_Q10.length !== 31) {
    throw new Error('Bộ khoản phô chú Q10 phải đủ 31 mục nguồn');
  }
  const biChanNguon = MUC_NGUON_PHO_CHU_Q10.filter(
    (clause) => clause.trangThai === 'BI_CHAN_NGUON',
  ).map((clause) => clause.ma);
  const ngayDanSu = bundle.q10.ngay.ngayDanSu;
  if (bundle.ngayAm.ngayDanSu !== ngayDanSu || bundle.thoVuong.ngayDanSu !== ngayDanSu) {
    throw new Error('Chứng cứ Q10/Q11 không cùng một ngày dân sự');
  }
  const doiChiThang = bundle.q10.ngay.tietKhiDoiChiThangTrongNgay.length > 0;
  const theoMuc = DANH_MUC_73_DUNG_SU_Q11.map((muc, index): TinhTrangDuNguonTheoMucQ10Q11 => {
    const witness = bundle.q11.theoMuc[index];
    const coverage = audit.theoMuc[index];
    if (
      !witness ||
      !coverage ||
      witness.maMucNguon !== muc.maMucNguon ||
      witness.tenHan !== muc.tenHan ||
      coverage.maMucNguon !== muc.maMucNguon ||
      coverage.tenHan !== muc.tenHan
    ) {
      throw new Error('Mục Q11 sai thứ tự hoặc mất định danh nguồn 73 đề mục');
    }
    // A caller may not forge a "complete" proof by changing an internal
    // flag while the independently audited original book is incomplete.
    if (
      witness.daKhoaToanBoMucQ11 !== false ||
      witness.tinhTrang !== 'CHUNG_CU_DUONG_TINH_TUNG_RULE_CHUA_KHOA_PHEP_CAN'
    ) {
      throw new Error('Không được tự thăng cấp witness Q11 từng rule thành toàn mục đã khóa');
    }
    for (const trace of [...witness.nenCoChungCu, ...witness.kyCoChungCu]) {
      if (!trace.maRule || !sourceRuleQ11DaKhoa(trace.nguonQ11, muc.tenHan)) {
        throw new Error('Dấu vết Q11 không có nguồn nguyên bản Việt–Hán hợp lệ');
      }
    }
    const daKhoaMenhDeNguonQ11TrongNgay =
      witness.chungNhanTronMenhDeNguon?.daKhoaToanBoMucQ11TrongNgay === true;
    // Q11-only source certification does NOT unlock Q10 final annotation.
    // For a whole source-certified heading, no longer claim its source text
    // is incomplete; explicitly preserve Q10 balance and exception blocker.
    const lyDoChan: LyDoChanPhepKetLuanQ10Q11[] = [
      ...(daKhoaMenhDeNguonQ11TrongNgay ? [] : ['Q11_CHUA_KHOA_TOAN_BO_MENH_DE' as const]),
      'Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE',
    ];
    if (!coverage.maVerticalHienTai) lyDoChan.push('Q11_CHUA_CO_CROSSWALK');
    // §38 Huyết Kị has a SOURCE-DAY 12-month position oracle in Q6/Q9.
    // Only a civil day containing month-changing Jie stays UNKNOWN.
    // Q10 balance/crosswalk remain blocked even when Q11 source closes.
    if (muc.maMucNguon === 'Q11:SECTION_38' && !daKhoaMenhDeNguonQ11TrongNgay) {
      lyDoChan.push('Q11_SECTION_38_HUYET_KI_CHUA_CO_ORACLE_NGAY');
    }
    if (coverage.maRuleKhongThuocNguonQ11.length > 0) {
      lyDoChan.push('Q11_CON_RULE_KHONG_THUOC_NGUON_GOC');
    }
    if (coverage.maRuleChuaCoPhepDoc.length > 0 || witness.soRuleChuaDuPhuongPhap > 0) {
      lyDoChan.push('Q11_CON_RULE_CHUA_CO_PHEP_DOC');
    }
    // ORIGINAL Hán source grammar is checked for all 73 headings, even
    // the 35 without a legacy vertical. These are source-only blockers,
    // not inferred Nên/Kị or a claim that all grammar has been parsed.
    const sourceGrammarReasons = {
      TO_HOP_DIEU_KIEN_VOI_NHAU: 'Q11_NGUON_CO_TO_HOP_CHUA_CO_ORACLE',
      GIOI_HAN_CHI_RIENG_VIEC: 'Q11_NGUON_CO_PHAM_VI_VIEC_CHUA_KHOA',
      SAU_THO_VUONG: 'Q11_NGUON_CO_MOC_SAU_THO_VUONG_CHUA_KHOA',
      KHOANG_TIET_KHI: 'Q11_NGUON_CO_KHOANG_TIET_KHI_CHUA_CO_ORACLE',
      GHI_CHU_CHIEU_Q10: 'Q11_NGUON_CHIEU_PHO_CHU_Q10_CHUA_KHOA',
      KHONG_CO_DONG_NEN_RIENG: 'Q11_NGUON_KHONG_CO_DONG_NEN_RIENG_XEM_LOI_KET',
      KHONG_CO_DONG_KI_RIENG: 'Q11_NGUON_KHONG_CO_DONG_KI_RIENG_KHONG_PHAI_NGAY_TOT',
    } as const;
    for (const syntax of canhBaoNguPhapNguonQ11(muc.maMucNguon)) {
      const reason = sourceGrammarReasons[syntax];
      if (!lyDoChan.includes(reason)) lyDoChan.push(reason);
    }

    // Source-specific blockers are attached only to sections whose coded
    // original Q11 rules actually use that factor; they are not global bans.
    for (const maChan of coverage.maChanNguonPhepDoc) {
      if (!lyDoChan.includes(maChan)) lyDoChan.push(maChan);
    }
    const ping = bundle.binhThangHoiCanKyQ10;
    if (
      ping.ngayDanSu !== ngayDanSu ||
      ping.duocPhepKetLuanCaNgay !== false ||
      ping.duocPhepGhiNenKy !== false ||
      ping.soMenhDeNguonCoKyBinhTuThan !== ping.cacMenhDeKy.length
    ) {
      throw new Error('Q10 Bình Hợi: không đủ chứng thư phân cấp Kị theo ngày');
    }
    const cacKyNhanToNguon = ping.cacMenhDeKy.filter((r) => r.maMucNguon === muc.maMucNguon);
    const soKyNguonDuocGiaiRieng = cacKyNhanToNguon.filter((r) => r.daGiaiRiengKyCuaNhanTo).length;
    const soKyNguonVanGiu = cacKyNhanToNguon.filter(
      (r) => r.ketQuaTheoNguonQ10 === 'KY_BINH_TU_THAN_NGUON_VAN_GIU_RIENG',
    ).length;
    if (
      cacKyNhanToNguon.some(
        (r) =>
          r.tenHan !== muc.tenHan ||
          r.duocPhepGhiNenKy !== false ||
          r.duocPhepKetLuanCaNgay !== false,
      ) ||
      (soKyNguonDuocGiaiRieng > 0 &&
        (ping.phepCan !== 'BINH_NHAT_THANG_HOI_DA_KHOA_PHEP_RIENG' || soKyNguonVanGiu > 0))
    )
      throw new Error('Q10 Bình Hợi: Kị được giải riêng bị nhầm cả ngày/việc');
    if (doiChiThang) lyDoChan.push('GIAO_TIET_CHUA_THE_XAC_NHAN_CA_NGAY');
    return {
      ngayDanSu,
      maMucNguon: muc.maMucNguon,
      tenHan: muc.tenHan,
      soRuleCoNenNguonTungDieuKien: witness.nenCoChungCu.length,
      soRuleCoKyNguonTungDieuKien: witness.kyCoChungCu.length,
      soRuleCoNguonQ11DaKhoaTrongCode: coverage.soRuleCoNguonQ11DaKhoa,
      soRuleCoPhepDocTrongCode: coverage.soRuleCoPhepDocTungDieuKien,
      maRuleKhongThuocNguonGoc: coverage.maRuleKhongThuocNguonQ11,
      maRuleChuaCoPhepDoc: coverage.maRuleChuaCoPhepDoc,
      canBinhThangHoiQ10: {
        phepCan: ping.phepCan,
        cacKyNhanToNguon,
        soKyNguonDuocGiaiRieng,
        soKyNguonVanGiu,
        duocKetLuanNgay: false,
      },
      lyDoChan,
      duocPhepPhoChu: false,
      duocKetLuanNgay: false,
      trangThai: 'CHUA_DU_CHUNG_CU_KET_LUAN_THEO_SACH',
    };
  });
  const matchedNen = theoMuc
    .filter((item) => item.soRuleCoNenNguonTungDieuKien > 0)
    .map((item) => item.maMucNguon);
  const matchedKy = theoMuc
    .filter((item) => item.soRuleCoKyNguonTungDieuKien > 0)
    .map((item) => item.maMucNguon);
  if (
    JSON.stringify(matchedNen) !== JSON.stringify(bundle.q11.maMucCoNenChungCu) ||
    JSON.stringify(matchedKy) !== JSON.stringify(bundle.q11.maMucCoKyChungCu)
  ) {
    throw new Error('Chỉ mục source-positive Nên/Kị Q11 sai với dấu vết từng rule');
  }
  return {
    ngayDanSu,
    theoMuc,
    soKhoanQ10ChuaCoOracleDayDu: chuaDuQ10.length,
    maKhoanQ10BiChanNguon: biChanNguon,
    phamVi: 'SHADOW_GATE_Q10_Q11_KHONG_PHO_CHU_KHONG_CHON_NGAY',
  };
}
