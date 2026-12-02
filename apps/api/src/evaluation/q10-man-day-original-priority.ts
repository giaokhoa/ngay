import { DiaChi } from '../calendar/domain/earthly-branch';
import { ThapNhiTruc } from '../calendar/domain/twelve-officer';
import { MaYeuTo } from '../factors/domain/factor-code';
import { HAN_CORPUS_MANIFEST } from '../sources/han-source-manifest';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import type { BoChungCuQ10Q11TheoNgay } from './q10-q11-source-day-bundle';

/**
 * Q10 滿日 (天狗), Hán WYG_010-36b..37a, Việt T1 p796–797.
 * Month-specific weighing BEFORE 6 generic grades, by ORIGINAL use.
 * §1 sacrifice TianGou is explicitly non-waivable on 申-month 滿.
 * Q10 PC07's ambiguous 天狗寅日 is a DIFFERENT provision.
 */
export interface ChungCuManNhatQ10TheoViec {
  ngayDanSu: string;
  muiGio: string;
  maMucNguonQ11: string;
  maNguon: 'Q10:WYG_010-36b..37a';
  trangViet: readonly [796, 797];
  chiThangTheoTiet: DiaChi;
  trucTaiGiuaNgay: ThapNhiTruc;
  trangThai:
    | 'KHONG_PHAI_NGAY_MAN'
    | 'MAN_GIAO_TIET_CHUA_KHOA_CA_NGAY'
    | 'MAN_CO_THU_NHAT_GOC_CHUA_KHOA_DU'
    | 'MAN_CO_TUONG_NHAT_VA_NGOAI_LE_DUC_CHUA_KHOA_DU'
    | 'MAN_THEO_TAI_SAT'
    | 'MAN_THEO_NGUYET_YEM';
  nhanToCanXet: '守日' | '相日' | '災煞' | '月厭' | null;
  /**
   * Yi source 守日/相日 are NOT promoted: original Q11 still has
   * CHUA_KHOA grammar for these. Ji 災煞/月厭 use actual Q11 leaves.
   */
  ketQuaNguonTheoViec:
    | 'KHONG_CO_NHAN_TO_DIEU_KIEN'
    | 'CHUA_CO_ORACLE_NEN_GOC_DU_THANG'
    | 'KHOP_KY_Q11'
    | 'KHONG_KHOP_KY_Q11'
    | 'CHUA_KHOA_KY_Q11'
    | 'Q11_KHONG_CO_NHAN_TO_KY_NAY';
  /**
   * ONLY §1 祭祀: 申-month 满 = Q4 天狗 申月戌日;
   * Q10 explicitly reads 忌祭祀與德合併猶忌, not any all-day Ji.
   */
  kyTeTuThienCauGapDucVanKy: boolean;
  chungCuThienCauQ11:
    | 'KHOP_KY_GOC'
    | 'KHONG_KHOP'
    | 'CHUA_DU_CHUNG_CU'
    | 'KHONG_THUOC_VIEC_TE_TU_HOAC_KHONG_PHAI_MAN_THAN';
  duocPhepBoKyTeTu: false;
  duocPhepPhoChu: false;
  duocKetLuanNgay: false;
}

const SHA_Q10 = '48327766b9f9b1acaaac986e7f86a653d06a15e532d835dce9316ef40d8acdd5';
const SHA_Q11 = 'b81db33eba341b0de0e2cc36b704db8e6d89200fb8182b6cb85e69df619df1be';

export function doiChieuManNhatQ10TheoViec(
  b: Readonly<Pick<BoChungCuQ10Q11TheoNgay, 'q10' | 'q11' | 'phamVi' | 'soLanTinhYeuToNgay'>>,
  maMucNguonQ11: string,
): Readonly<ChungCuManNhatQ10TheoViec> {
  const q10 = HAN_CORPUS_MANIFEST.find((x) => x.quyen === 10);
  const q11 = HAN_CORPUS_MANIFEST.find((x) => x.quyen === 11);
  const section = b.q11.theoMuc.find((x) => x.maMucNguon === maMucNguonQ11);
  const cert = section?.chungNhanTronMenhDeNguon;
  const original = layNguyenVanHanMucQ11(maMucNguonQ11);
  if (
    q10?.sha256 !== SHA_Q10 ||
    q11?.sha256 !== SHA_Q11 ||
    b.phamVi !== 'D4_SOURCE_EVIDENCE_ONLY_NO_Q10_BALANCE_OR_DATE_VERDICT' ||
    b.soLanTinhYeuToNgay !== 1 ||
    b.q11.theoMuc.length !== 73 ||
    !section ||
    !cert ||
    !original ||
    !/^Q11:SECTION_(0[1-9]|[1-6][0-9]|7[0-3])$/.test(maMucNguonQ11) ||
    cert.maMucNguon !== maMucNguonQ11 ||
    cert.chuHanKy !== original.kyHan ||
    !cert.daKhoaVanBanHaiChungBan ||
    cert.duocKetLuanNgay !== false
  )
    throw new Error('Q10 Mãn nhật: không khớp nguyên thư Q10/Q11 một ngày đúng việc');

  const day = b.q10.ngay,
    month = day.chiThangTaiGiuaNgay,
    officer = day.trucTaiGiuaNgay;
  const jie = day.tietKhiDoiChiThangTrongNgay.length > 0;
  let status: ChungCuManNhatQ10TheoViec['trangThai'] = 'KHONG_PHAI_NGAY_MAN';
  let factor: ChungCuManNhatQ10TheoViec['nhanToCanXet'] = null;
  if (jie) status = 'MAN_GIAO_TIET_CHUA_KHOA_CA_NGAY';
  else if (officer === ThapNhiTruc.MAN) {
    if ([DiaChi.DAN, DiaChi.THAN].includes(month)) {
      status = 'MAN_CO_THU_NHAT_GOC_CHUA_KHOA_DU';
      factor = '守日';
    } else if ([DiaChi.TY, DiaChi.NGO, DiaChi.MAO, DiaChi.DAU].includes(month)) {
      status = 'MAN_CO_TUONG_NHAT_VA_NGOAI_LE_DUC_CHUA_KHOA_DU';
      factor = '相日';
    } else if ([DiaChi.THIN, DiaChi.TUAT, DiaChi.SUU, DiaChi.MUI].includes(month)) {
      status = 'MAN_THEO_TAI_SAT';
      factor = '災煞';
    } else if ([DiaChi.TI, DiaChi.HOI].includes(month)) {
      // Original Hán transcribes 己亥 here; Vietnamese p796 says Tị/Hợi.
      status = 'MAN_THEO_NGUYET_YEM';
      factor = '月厭';
    } else throw new Error('Q10 Mãn nhật: thiếu tháng tiết trong 12 tháng');
  }
  const factorCode =
    factor === '災煞' ? MaYeuTo.TAI_SAT : factor === '月厭' ? MaYeuTo.NGUYET_YEM : null;
  const ky = factorCode ? cert.cacMenhDeKy.filter((x) => x.chuHan === factor) : [];
  if (
    ky.length > 1 ||
    ky.some(
      (x) =>
        x.loai !== 'YEU_TO' ||
        x.maYeuTo !== factorCode ||
        !['KHOP_DIEU_KIEN', 'KHONG_KHOP_DIEU_KIEN', 'CHUA_DU_CHUNG_CU'].includes(x.ketQuaDieuKien),
    )
  )
    throw new Error('Q10 Mãn nhật: Kị Q11 đã bị tráo nhân tố');
  const result: ChungCuManNhatQ10TheoViec['ketQuaNguonTheoViec'] =
    factor === null
      ? 'KHONG_CO_NHAN_TO_DIEU_KIEN'
      : factorCode === null
        ? 'CHUA_CO_ORACLE_NEN_GOC_DU_THANG'
        : !ky.length
          ? 'Q11_KHONG_CO_NHAN_TO_KY_NAY'
          : ky[0]!.ketQuaDieuKien === 'KHOP_DIEU_KIEN'
            ? 'KHOP_KY_Q11'
            : ky[0]!.ketQuaDieuKien === 'KHONG_KHOP_DIEU_KIEN'
              ? 'KHONG_KHOP_KY_Q11'
              : 'CHUA_KHOA_KY_Q11';

  let ritual: ChungCuManNhatQ10TheoViec['chungCuThienCauQ11'] =
    'KHONG_THUOC_VIEC_TE_TU_HOAC_KHONG_PHAI_MAN_THAN';
  if (
    !jie &&
    officer === ThapNhiTruc.MAN &&
    month === DiaChi.THAN &&
    maMucNguonQ11 === 'Q11:SECTION_01'
  ) {
    const rit = cert.cacMenhDeKy.filter((x) => x.chuHan === '天狗');
    if (
      cert.chuHanKy !== '忌天狗寅日' ||
      rit.length !== 1 ||
      rit[0]!.loai !== 'YEU_TO' ||
      rit[0]!.maYeuTo !== MaYeuTo.THIEN_CAU ||
      !['KHOP_DIEU_KIEN', 'KHONG_KHOP_DIEU_KIEN', 'CHUA_DU_CHUNG_CU'].includes(
        rit[0]!.ketQuaDieuKien,
      )
    )
      throw new Error('Q10 Mãn nhật: Kị 天狗 tế tự Q11 §1 không cùng nguồn Q4');
    ritual =
      rit[0]!.ketQuaDieuKien === 'KHOP_DIEU_KIEN'
        ? 'KHOP_KY_GOC'
        : rit[0]!.ketQuaDieuKien === 'KHONG_KHOP_DIEU_KIEN'
          ? 'KHONG_KHOP'
          : 'CHUA_DU_CHUNG_CU';
    // On a stable Shen-month Man day Q4 TianGou 申月戌日 MUST match.
    if (ritual !== 'KHOP_KY_GOC' || day.chiNgay !== DiaChi.TUAT)
      throw new Error('Q10 Mãn nhật: Thân+Mãn trái bảng Q4 天狗 申月戌日');
  }
  return {
    ngayDanSu: day.ngayDanSu,
    muiGio: day.muiGio,
    maMucNguonQ11,
    maNguon: 'Q10:WYG_010-36b..37a',
    trangViet: [796, 797],
    chiThangTheoTiet: month,
    trucTaiGiuaNgay: officer,
    trangThai: status,
    nhanToCanXet: factor,
    ketQuaNguonTheoViec: result,
    kyTeTuThienCauGapDucVanKy: ritual === 'KHOP_KY_GOC',
    chungCuThienCauQ11: ritual,
    duocPhepBoKyTeTu: false,
    duocPhepPhoChu: false,
    duocKetLuanNgay: false,
  };
}
