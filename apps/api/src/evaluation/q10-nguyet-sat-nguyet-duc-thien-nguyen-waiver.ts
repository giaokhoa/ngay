import { DiaChi } from '../calendar/domain/earthly-branch';
import { ThapNhiTruc } from '../calendar/domain/twelve-officer';
import { MaYeuTo } from '../factors/domain/factor-code';
import { HAN_CORPUS_MANIFEST } from '../sources/han-source-manifest';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import type { BoChungCuQ10Q11TheoNgay } from './q10-q11-source-day-bundle';

/**
 * Q10 月煞(月虛/) WYG_010-41b..42b / Viet T1 p801.
 * 夘酉月值六合與月德天願併止忌安撫邊境選將訓兵出師求醫療病餘皆不忌
 * This only removes the original Ji 月煞 when an original Q5 月徳
 * or 天願 certificate agrees; it does not remove 月虛 special Ji,
 * other factors, or grant an auspicious day.
 */
export interface NgoaiLeNguyetSatDucNguyenQ10 {
  ngayDanSu: string;
  muiGio: string;
  maMucNguonQ11: string;
  maNguon: 'Q10:WYG_010-41b..42b';
  trangViet: readonly [801];
  chiThangTheoTiet: DiaChi;
  trucTaiGiuaNgay: ThapNhiTruc;
  trangThaiNgay:
    'KHONG_THUOC_MAO_DAU_NGUY' | 'GIAO_TIET_CHUA_CHUNG_MINH_CA_NGAY' | 'MAO_DAU_NGUY_LUC_HOP';
  nguyetDucQ5: 'KHOP_DIEU_KIEN' | 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';
  thienNguyenQ5: 'KHOP_DIEU_KIEN' | 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';
  coDucHoacNguyenNguonKhop: boolean;
  ketQuaKyNguyetSatQ11:
    | 'KHONG_CO_LA_KY_NGUYET_SAT'
    | 'NGUYET_SAT_KHOP_GOC'
    | 'NGUYET_SAT_KHONG_KHOP'
    | 'NGUYET_SAT_CHUA_KHOA';
  phepDieuChinh:
    | 'CHUA_CO_CAN_CU_BO_KY'
    | 'GIU_KY_QUAN_SU_Y_TE'
    | 'CHUA_KHOA_VIEC_CON'
    | 'BO_RIENG_KY_NGUYET_SAT';
  duocBoRiengKyNguyetSatQ11: boolean;
  duocPhepBoKyKhac: false;
  duocPhepPhoChu: false;
  duocKetLuanNgay: false;
}
const FOUR_RETAINED = new Set([
  'Q11:SECTION_20',
  'Q11:SECTION_21',
  'Q11:SECTION_22',
  'Q11:SECTION_36',
]);
const SOURCE_Q10 = '48327766b9f9b1acaaac986e7f86a653d06a15e532d835dce9316ef40d8acdd5';
const SOURCE_Q11 = 'b81db33eba341b0de0e2cc36b704db8e6d89200fb8182b6cb85e69df619df1be';

export function apDungNgoaiLeNguyetSatDucNguyenQ10(
  b: Readonly<
    Pick<
      BoChungCuQ10Q11TheoNgay,
      'q10' | 'q11' | 'bonYeuToNguonQ5ChoPC31' | 'phamVi' | 'soLanTinhYeuToNgay'
    >
  >,
  id: string,
): Readonly<NgoaiLeNguyetSatDucNguyenQ10> {
  const q10 = HAN_CORPUS_MANIFEST.find((x) => x.quyen === 10);
  const q11 = HAN_CORPUS_MANIFEST.find((x) => x.quyen === 11);
  const section = b.q11.theoMuc.find((x) => x.maMucNguon === id);
  const cert = section?.chungNhanTronMenhDeNguon;
  const original = layNguyenVanHanMucQ11(id);
  const q5 = b.q11.theoMuc[8]?.chungNhanTronMenhDeNguon;
  if (
    q10?.sha256 !== SOURCE_Q10 ||
    q11?.sha256 !== SOURCE_Q11 ||
    b.phamVi !== 'D4_SOURCE_EVIDENCE_ONLY_NO_Q10_BALANCE_OR_DATE_VERDICT' ||
    b.soLanTinhYeuToNgay !== 1 ||
    b.q11.theoMuc.length !== 73 ||
    !/^Q11:SECTION_(0[1-9]|[1-6][0-9]|7[0-3])$/.test(id) ||
    !cert ||
    !section ||
    !original ||
    !q5 ||
    cert.maMucNguon !== id ||
    cert.chuHanKy !== original.kyHan ||
    !cert.daKhoaVanBanHaiChungBan ||
    cert.duocKetLuanNgay !== false ||
    q5.maMucNguon !== 'Q11:SECTION_09' ||
    !q5.daKhoaVanBanHaiChungBan ||
    q5.duocKetLuanNgay !== false
  )
    throw new Error('Q10 Nguyệt Sát: thiếu chứng thư Q11/Q5 gốc');

  const day = b.q10.ngay,
    month = day.chiThangTaiGiuaNgay,
    officer = day.trucTaiGiuaNgay;
  const jie = day.tietKhiDoiChiThangTrongNgay.length > 0;
  const dayEligible =
    !jie && [DiaChi.MAO, DiaChi.DAU].includes(month) && officer === ThapNhiTruc.NGUY;

  const evidence = (han: string, code: MaYeuTo) => {
    const r = q5.cacMenhDeNen.filter((x) => x.chuHan === han);
    if (
      r.length !== 1 ||
      r[0]!.loai !== 'YEU_TO' ||
      r[0]!.maYeuTo !== code ||
      !['KHOP_DIEU_KIEN', 'KHONG_KHOP_DIEU_KIEN', 'CHUA_DU_CHUNG_CU'].includes(r[0]!.ketQuaDieuKien)
    )
      throw new Error('Q10 Nguyệt Sát: Q5 Đức/Nguyện không khớp Q11 §9');
    return r[0]!.ketQuaDieuKien;
  };
  const de = evidence('月徳', MaYeuTo.NGUYET_DUC);
  const wish = evidence('天願', MaYeuTo.THIEN_NGUYEN);
  const sourceWish = b.bonYeuToNguonQ5ChoPC31;
  const sourceRow = sourceWish.cacYeuTo.filter((x) => x.ma === MaYeuTo.THIEN_NGUYEN);
  if (
    sourceWish.chiThangTheoTiet !== month ||
    sourceRow.length !== 1 ||
    sourceRow[0]!.tenGoc !== '天願' ||
    sourceRow[0]!.trangVietQ5 !== 411 ||
    sourceRow[0]!.ketQuaDieuKien !== wish
  )
    throw new Error('Q10 Nguyệt Sát: Q5 天願 trái chứng thư Q11 §9');
  const coNguon = de === 'KHOP_DIEU_KIEN' || wish === 'KHOP_DIEU_KIEN';

  const ji = cert.cacMenhDeKy.filter((x) => x.chuHan === '月煞');
  if (
    ji.length > 1 ||
    ji.some(
      (x) =>
        x.loai !== 'YEU_TO' ||
        x.maYeuTo !== MaYeuTo.NGUYET_SAT ||
        !['KHOP_DIEU_KIEN', 'KHONG_KHOP_DIEU_KIEN', 'CHUA_DU_CHUNG_CU'].includes(x.ketQuaDieuKien),
    )
  )
    throw new Error('Q10 Nguyệt Sát: lá Kị Q11 月煞 không khớp nguồn');
  const jiStatus: NgoaiLeNguyetSatDucNguyenQ10['ketQuaKyNguyetSatQ11'] = !ji.length
    ? 'KHONG_CO_LA_KY_NGUYET_SAT'
    : ji[0]!.ketQuaDieuKien === 'KHOP_DIEU_KIEN'
      ? 'NGUYET_SAT_KHOP_GOC'
      : ji[0]!.ketQuaDieuKien === 'KHONG_KHOP_DIEU_KIEN'
        ? 'NGUYET_SAT_KHONG_KHOP'
        : 'NGUYET_SAT_CHUA_KHOA';
  const actual = dayEligible && coNguon && jiStatus === 'NGUYET_SAT_KHOP_GOC';
  const subuse = Boolean(section.menhDeCoPhamVi?.length);
  const result: NgoaiLeNguyetSatDucNguyenQ10['phepDieuChinh'] = !actual
    ? 'CHUA_CO_CAN_CU_BO_KY'
    : FOUR_RETAINED.has(id)
      ? 'GIU_KY_QUAN_SU_Y_TE'
      : subuse
        ? 'CHUA_KHOA_VIEC_CON'
        : 'BO_RIENG_KY_NGUYET_SAT';
  return {
    ngayDanSu: day.ngayDanSu,
    muiGio: day.muiGio,
    maMucNguonQ11: id,
    maNguon: 'Q10:WYG_010-41b..42b',
    trangViet: [801],
    chiThangTheoTiet: month,
    trucTaiGiuaNgay: officer,
    trangThaiNgay: jie
      ? 'GIAO_TIET_CHUA_CHUNG_MINH_CA_NGAY'
      : dayEligible
        ? 'MAO_DAU_NGUY_LUC_HOP'
        : 'KHONG_THUOC_MAO_DAU_NGUY',
    nguyetDucQ5: de,
    thienNguyenQ5: wish,
    coDucHoacNguyenNguonKhop: coNguon,
    ketQuaKyNguyetSatQ11: jiStatus,
    phepDieuChinh: result,
    duocBoRiengKyNguyetSatQ11: result === 'BO_RIENG_KY_NGUYET_SAT',
    duocPhepBoKyKhac: false,
    duocPhepPhoChu: false,
    duocKetLuanNgay: false,
  };
}
