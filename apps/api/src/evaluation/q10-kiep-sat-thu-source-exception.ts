import { DiaChi } from '../calendar/domain/earthly-branch';
import { ThapNhiTruc } from '../calendar/domain/twelve-officer';
import { MaYeuTo } from '../factors/domain/factor-code';
import { HAN_CORPUS_MANIFEST } from '../sources/han-source-manifest';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import type { BoChungCuQ10Q11TheoNgay } from './q10-q11-source-day-bundle';

/**
 * Original Q10 刼煞 WYG_010-39a..40a / Vietnamese I 798-799:
 * 寅申月又值六合止忌安撫邊境選將訓兵出師求醫療病餘皆不忌
 *
 * This is a RARE source-certified Q10 amendment to one ORIGINAL
 * Q11 Ji leaf (劫煞). It is NOT the same as selecting a good date:
 * other Q11 Ji leaves remain, and a restricted sub-use remains unknown.
 */
export interface NgoaiLeKiepSatThuTheoViecQ10 {
  ngayDanSu: string;
  muiGio: string;
  maMucNguonQ11: string;
  maNguon: 'Q10:WYG_010-39a..40a';
  trangViet: readonly [798, 799];
  chiThangTheoTiet: DiaChi;
  trucTaiGiuaNgay: ThapNhiTruc;
  trangThaiNgay:
    | 'KHONG_THUOC_THU_THANG_DAN_THAN'
    | 'THAY_DOI_THANG_TIET_KHONG_CHUNG_MINH_CA_NGAY'
    | 'DA_CHUNG_MINH_THU_THANG_DAN_THAN_LUC_HOP';
  ketQuaKyKiepSatNguonQ11:
    | 'MUC_KHONG_CO_KY_KIEP_SAT'
    | 'KY_KIEP_SAT_KHOP_GOC'
    | 'KY_KIEP_SAT_KHONG_KHOP_GOC'
    | 'KY_KIEP_SAT_CHUA_KHOA';
  phepDieuChinh:
    | 'CHUA_CO_DIEU_KIEN_XET_NGOAI_LE'
    | 'NGUON_KIEP_SAT_KHONG_KHOP_HOAC_KHONG_CO'
    | 'GIU_NGUYEN_KY_KIEP_SAT_CHO_QUAN_SU_Y_TE'
    | 'CHUA_KHOA_PHAM_VI_VIEC_CON'
    | 'KHONG_CON_KY_BOI_RIENG_KIEP_SAT_CHO_VIEC_NAY';
  /** Hán commentary WYG_010-40a explicitly says 而收日更不足言矣.
   * This is an independent source Ji leaf (TRUC:THU), not 劫煞.
   */
  ketQuaKyThuNhatNguonQ11:
    'MUC_KHONG_CO_KY_THU' | 'KY_THU_KHOP_GOC' | 'KY_THU_KHONG_KHOP_GOC' | 'KY_THU_CHUA_KHOA';
  duocBoRiengKyThuNhatQ11: boolean;
  /** Real narrow source permission for KiepSat alone (separate from Thu). */

  duocBoRiengKyKiepSatQ11: boolean;
  /** A real Kị factor remains for exactly 4 original Q11 work headings. */
  kyKiepSatVanGiuTheoQ10: boolean;
  /** Other Ji factors and source Yi/Ji weighting remain untouched. */
  duocPhepBoKyKhac: false;
  duocPhepPhoChu: false;
  duocKetLuanNgay: false;
}

const CAN_KIEP_SAT = [
  'Q11:SECTION_20',
  'Q11:SECTION_21',
  'Q11:SECTION_22',
  'Q11:SECTION_36',
] as const;

export function dieuChinhKyKiepSatNgayThuNguonQ10(
  b: Readonly<Pick<BoChungCuQ10Q11TheoNgay, 'q10' | 'q11' | 'phamVi' | 'soLanTinhYeuToNgay'>>,
  maMucNguonQ11: string,
): Readonly<NgoaiLeKiepSatThuTheoViecQ10> {
  const q10 = HAN_CORPUS_MANIFEST.find((x) => x.quyen === 10);
  const q11 = HAN_CORPUS_MANIFEST.find((x) => x.quyen === 11);
  const row = b.q11.theoMuc.find((x) => x.maMucNguon === maMucNguonQ11);
  const cert = row?.chungNhanTronMenhDeNguon;
  const original = layNguyenVanHanMucQ11(maMucNguonQ11);
  if (
    q10?.sha256 !== '48327766b9f9b1acaaac986e7f86a653d06a15e532d835dce9316ef40d8acdd5' ||
    q11?.sha256 !== 'b81db33eba341b0de0e2cc36b704db8e6d89200fb8182b6cb85e69df619df1be' ||
    b.phamVi !== 'D4_SOURCE_EVIDENCE_ONLY_NO_Q10_BALANCE_OR_DATE_VERDICT' ||
    b.soLanTinhYeuToNgay !== 1 ||
    b.q11.theoMuc.length !== 73 ||
    !/^Q11:SECTION_(0[1-9]|[1-6][0-9]|7[0-3])$/.test(maMucNguonQ11) ||
    !row ||
    !cert ||
    !original ||
    cert.maMucNguon !== maMucNguonQ11 ||
    cert.chuHanKy !== original.kyHan ||
    !cert.daKhoaVanBanHaiChungBan ||
    cert.duocKetLuanNgay !== false
  )
    throw new Error('Q10 Kiếp Sát: sai nguồn Hán Q10/Q11 hoặc ngày/việc');

  const day = b.q10.ngay;
  const month = day.chiThangTaiGiuaNgay;
  const changing = day.tietKhiDoiChiThangTrongNgay.length > 0;
  const eligible =
    !changing &&
    day.trucTaiGiuaNgay === ThapNhiTruc.THU &&
    [DiaChi.DAN, DiaChi.THAN].includes(month);

  let sourceStatus: NgoaiLeKiepSatThuTheoViecQ10['ketQuaKyKiepSatNguonQ11'] =
    'MUC_KHONG_CO_KY_KIEP_SAT';
  const kiep = cert.cacMenhDeKy.filter((x) => x.chuHan === '劫煞');
  if (
    kiep.length > 1 ||
    kiep.some(
      (x) =>
        x.loai !== 'YEU_TO' ||
        x.maYeuTo !== MaYeuTo.KIEP_SAT ||
        !['KHOP_DIEU_KIEN', 'KHONG_KHOP_DIEU_KIEN', 'CHUA_DU_CHUNG_CU'].includes(x.ketQuaDieuKien),
    )
  )
    throw new Error('Q10 Kiếp Sát: Q11 có lá Kiếp Sát giả');
  if (kiep.length === 1)
    sourceStatus =
      kiep[0]!.ketQuaDieuKien === 'KHOP_DIEU_KIEN'
        ? 'KY_KIEP_SAT_KHOP_GOC'
        : kiep[0]!.ketQuaDieuKien === 'KHONG_KHOP_DIEU_KIEN'
          ? 'KY_KIEP_SAT_KHONG_KHOP_GOC'
          : 'KY_KIEP_SAT_CHUA_KHOA';

  if (eligible && sourceStatus === 'KY_KIEP_SAT_KHOP_GOC' && day.chiNgay === undefined)
    throw new Error('Q10 Kiếp Sát: không có Chi ngày gốc Q4');

  // The same Hán author's reasoning, WYG_010-40a:
  // 其吉已足勝凶故止忌軍事療病餘皆不忌而收日更不足言矣.
  // The Q11 original 收日 is a TRUC Ji leaf, NOT a Kiếp Sát factor.
  // Scope it to exactly a stable 寅/申 month 收 civil day and avoid sub-use
  // uncertainty. Its source Ji is not silently erased from Q11 provenance.
  const rawThu = cert.cacMenhDeKy.filter((r) => r.chuHan === '收日');
  if (
    rawThu.length > 1 ||
    rawThu.some(
      (r) =>
        r.loai !== 'TRUC' ||
        r.truc !== ThapNhiTruc.THU ||
        !['KHOP_DIEU_KIEN', 'KHONG_KHOP_DIEU_KIEN', 'CHUA_DU_CHUNG_CU'].includes(r.ketQuaDieuKien),
    )
  )
    throw new Error('Q10 Kiếp Sát: lá Kị 收日 Q11 không đúng nguyên văn Trực Thu');
  const thuSource: NgoaiLeKiepSatThuTheoViecQ10['ketQuaKyThuNhatNguonQ11'] = !rawThu.length
    ? 'MUC_KHONG_CO_KY_THU'
    : rawThu[0]!.ketQuaDieuKien === 'KHOP_DIEU_KIEN'
      ? 'KY_THU_KHOP_GOC'
      : rawThu[0]!.ketQuaDieuKien === 'KHONG_KHOP_DIEU_KIEN'
        ? 'KY_THU_KHONG_KHOP_GOC'
        : 'KY_THU_CHUA_KHOA';

  const retains = CAN_KIEP_SAT.includes(maMucNguonQ11 as (typeof CAN_KIEP_SAT)[number]);
  const restricted = Boolean(row.menhDeCoPhamVi?.length);
  const adjust: NgoaiLeKiepSatThuTheoViecQ10['phepDieuChinh'] = !eligible
    ? 'CHUA_CO_DIEU_KIEN_XET_NGOAI_LE'
    : sourceStatus !== 'KY_KIEP_SAT_KHOP_GOC'
      ? 'NGUON_KIEP_SAT_KHONG_KHOP_HOAC_KHONG_CO'
      : retains
        ? 'GIU_NGUYEN_KY_KIEP_SAT_CHO_QUAN_SU_Y_TE'
        : restricted
          ? 'CHUA_KHOA_PHAM_VI_VIEC_CON'
          : 'KHONG_CON_KY_BOI_RIENG_KIEP_SAT_CHO_VIEC_NAY';

  return {
    ngayDanSu: day.ngayDanSu,
    muiGio: day.muiGio,
    maMucNguonQ11,
    maNguon: 'Q10:WYG_010-39a..40a',
    trangViet: [798, 799],
    chiThangTheoTiet: month,
    trucTaiGiuaNgay: day.trucTaiGiuaNgay,
    trangThaiNgay: changing
      ? 'THAY_DOI_THANG_TIET_KHONG_CHUNG_MINH_CA_NGAY'
      : eligible
        ? 'DA_CHUNG_MINH_THU_THANG_DAN_THAN_LUC_HOP'
        : 'KHONG_THUOC_THU_THANG_DAN_THAN',
    ketQuaKyKiepSatNguonQ11: sourceStatus,
    phepDieuChinh: adjust,
    ketQuaKyThuNhatNguonQ11: thuSource,
    duocBoRiengKyThuNhatQ11: eligible && !restricted && thuSource === 'KY_THU_KHOP_GOC',
    duocBoRiengKyKiepSatQ11: adjust === 'KHONG_CON_KY_BOI_RIENG_KIEP_SAT_CHO_VIEC_NAY',
    kyKiepSatVanGiuTheoQ10: adjust === 'GIU_NGUYEN_KY_KIEP_SAT_CHO_QUAN_SU_Y_TE',
    duocPhepBoKyKhac: false,
    duocPhepPhoChu: false,
    duocKetLuanNgay: false,
  };
}
