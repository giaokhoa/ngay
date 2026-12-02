import { DiaChi } from '../calendar/domain/earthly-branch';
import { ThapNhiTruc } from '../calendar/domain/twelve-officer';
import { MaYeuTo } from '../factors/domain/factor-code';
import { doiChieuThuNhatHieuDinhQ5 } from '../factors/q5-guard-day-corrected-source';
import { HAN_CORPUS_MANIFEST } from '../sources/han-source-manifest';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import type { BoChungCuQ10Q11TheoNgay } from './q10-q11-source-day-bundle';

/**
 * Q10 月害 WYG_010-45b..46a, Vietnamese T1 printed 804–805:
 * 卯酉月值除日守日丑未月值執日大時與天德月德併
 * 止忌安撫邊境選將訓兵出師求醫療病餘皆不忌.
 * A source-authorized narrow deletion of the original Q11 月害 Ji leaf,
 * never a waiver of 大時, 小耗, 四廢, or an auspicious whole-day verdict.
 */
export interface NgoaiLeNguyetHaiHaiDucQ10 {
  ngayDanSu: string;
  muiGio: string;
  maMucNguonQ11: string;
  maNguon: 'Q10:WYG_010-45b..46a';
  trangViet: readonly [804, 805];
  chiThangTheoTiet: DiaChi;
  trucTaiGiuaNgay: ThapNhiTruc;
  trangThaiNgay:
    | 'NGOAI_NHOM_TRU_CHAP'
    | 'GIAO_TIET_CHUA_KHOA_CA_NGAY'
    | 'MAO_DAU_TRU_THU_NHAT'
    | 'SUU_MUI_CHAP_DAI_THOI';
  thienDucQ5: 'KHOP_DIEU_KIEN' | 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';
  nguyetDucQ5: 'KHOP_DIEU_KIEN' | 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';
  coMotTrongHaiDucKhop: boolean;
  /** Source-proof for 除日守日: corrected Q5 seasonal Earth guard day. */
  ketQuaThuNhatQ5: 'KHOP_DIEU_KIEN' | 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';
  /** Source-proof for 執日大時: the original Q11 §9 Ji factor. */
  ketQuaDaiThoiQ11: 'KHOP_DIEU_KIEN' | 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';
  ketQuaKyNguyetHaiQ11:
    | 'MUC_KHONG_CO_KY_NGUYET_HAI'
    | 'NGUYET_HAI_KHOP_GOC'
    | 'NGUYET_HAI_KHONG_KHOP'
    | 'NGUYET_HAI_CHUA_KHOA';
  phepDieuChinh:
    | 'KHONG_DU_CAN_CU_BO_KY'
    | 'GIU_KY_QUAN_SU_Y_TE'
    | 'CHUA_KHOA_PHAM_VI_VIEC_CON'
    | 'BO_RIENG_KY_NGUYET_HAI';
  duocBoRiengKyNguyetHaiQ11: boolean;
  duocPhepBoKyKhac: false;
  duocPhepPhoChu: false;
  duocKetLuanNgay: false;
}

const QUAN_SU_Y_TE = new Set([
  'Q11:SECTION_20',
  'Q11:SECTION_21',
  'Q11:SECTION_22',
  'Q11:SECTION_36',
]);
const NGUON_Q10 = '48327766b9f9b1acaaac986e7f86a653d06a15e532d835dce9316ef40d8acdd5';
const NGUON_Q11 = 'b81db33eba341b0de0e2cc36b704db8e6d89200fb8182b6cb85e69df619df1be';
const STATUS = ['KHOP_DIEU_KIEN', 'KHONG_KHOP_DIEU_KIEN', 'CHUA_DU_CHUNG_CU'] as const;

export function apDungNgoaiLeNguyetHaiHaiDucQ10(
  b: Readonly<Pick<BoChungCuQ10Q11TheoNgay, 'q10' | 'q11' | 'phamVi' | 'soLanTinhYeuToNgay'>>,
  id: string,
): Readonly<NgoaiLeNguyetHaiHaiDucQ10> {
  const hanQ10 = HAN_CORPUS_MANIFEST.find((x) => x.quyen === 10);
  const hanQ11 = HAN_CORPUS_MANIFEST.find((x) => x.quyen === 11);
  const row = b.q11.theoMuc.find((x) => x.maMucNguon === id);
  const source = layNguyenVanHanMucQ11(id);
  const cert = row?.chungNhanTronMenhDeNguon;
  const duc = b.q11.theoMuc[8]?.chungNhanTronMenhDeNguon;
  if (
    hanQ10?.sha256 !== NGUON_Q10 ||
    hanQ11?.sha256 !== NGUON_Q11 ||
    b.phamVi !== 'D4_SOURCE_EVIDENCE_ONLY_NO_Q10_BALANCE_OR_DATE_VERDICT' ||
    b.soLanTinhYeuToNgay !== 1 ||
    b.q11.theoMuc.length !== 73 ||
    !/^Q11:SECTION_(0[1-9]|[1-6][0-9]|7[0-3])$/.test(id) ||
    !row ||
    !cert ||
    !source ||
    !duc ||
    cert.maMucNguon !== id ||
    cert.chuHanKy !== source.kyHan ||
    !cert.daKhoaVanBanHaiChungBan ||
    cert.duocKetLuanNgay !== false ||
    duc.maMucNguon !== 'Q11:SECTION_09' ||
    !duc.daKhoaVanBanHaiChungBan ||
    duc.duocKetLuanNgay !== false
  )
    throw new Error('Q10 Nguyệt Hại: sai chứng thư nguyên văn Hán Q10/Q11/Q5');

  const day = b.q10.ngay;
  const month = day.chiThangTaiGiuaNgay;
  const truc = day.trucTaiGiuaNgay;
  const giaoTiet = day.tietKhiDoiChiThangTrongNgay.length > 0;
  const maodau = !giaoTiet && [DiaChi.MAO, DiaChi.DAU].includes(month) && truc === ThapNhiTruc.TRU;
  const suumui = !giaoTiet && [DiaChi.SUU, DiaChi.MUI].includes(month) && truc === ThapNhiTruc.CHAP;

  const witness = (han: '天徳' | '月徳', code: MaYeuTo) => {
    const rows = duc.cacMenhDeNen.filter((x) => x.chuHan === han);
    if (
      rows.length !== 1 ||
      rows[0]!.loai !== 'YEU_TO' ||
      rows[0]!.maYeuTo !== code ||
      !STATUS.includes(rows[0]!.ketQuaDieuKien as (typeof STATUS)[number])
    )
      throw new Error('Q10 Nguyệt Hại: chứng thư Đức Q5 thiếu hoặc sai Hán §9');
    return rows[0]!.ketQuaDieuKien;
  };
  const thien = witness('天徳', MaYeuTo.THIEN_DUC);
  const nguyet = witness('月徳', MaYeuTo.NGUYET_DUC);
  const ducKhop = thien === 'KHOP_DIEU_KIEN' || nguyet === 'KHOP_DIEU_KIEN';
  const thuNhatQ5 = doiChieuThuNhatHieuDinhQ5(
    month,
    day.chiNgay,
    !giaoTiet ? true : undefined,
  ).ketQuaDieuKien;
  const daiThoi = duc.cacMenhDeKy.filter((x) => x.chuHan === '大時');
  if (
    daiThoi.length !== 1 ||
    daiThoi[0]!.loai !== 'YEU_TO' ||
    daiThoi[0]!.maYeuTo !== MaYeuTo.DAI_THOI ||
    !STATUS.includes(daiThoi[0]!.ketQuaDieuKien as (typeof STATUS)[number])
  )
    throw new Error('Q10 Nguyệt Hại: nguồn Q11 §9 大時 bị thiếu hoặc giả');
  const daiThoiQ11 = daiThoi[0]!.ketQuaDieuKien;

  const ky = cert.cacMenhDeKy.filter((x) => x.chuHan === '月害');
  if (
    ky.length > 1 ||
    ky.some(
      (x) =>
        x.loai !== 'YEU_TO' ||
        x.maYeuTo !== MaYeuTo.NGUYET_HAI ||
        !STATUS.includes(x.ketQuaDieuKien as (typeof STATUS)[number]),
    )
  )
    throw new Error('Q10 Nguyệt Hại: lá Kị 月害 không đúng nguyên thư Q11');
  const trangThaiKy: NgoaiLeNguyetHaiHaiDucQ10['ketQuaKyNguyetHaiQ11'] =
    ky.length === 0
      ? 'MUC_KHONG_CO_KY_NGUYET_HAI'
      : ky[0]!.ketQuaDieuKien === 'KHOP_DIEU_KIEN'
        ? 'NGUYET_HAI_KHOP_GOC'
        : ky[0]!.ketQuaDieuKien === 'KHONG_KHOP_DIEU_KIEN'
          ? 'NGUYET_HAI_KHONG_KHOP'
          : 'NGUYET_HAI_CHUA_KHOA';

  // Q10 requires BOTH 除日守日 or 執日大時, not merely
  // the month and Twelve Officer. Both source factors are independently attested.
  const coNgayNguon =
    (maodau && thuNhatQ5 === 'KHOP_DIEU_KIEN') || (suumui && daiThoiQ11 === 'KHOP_DIEU_KIEN');
  const coDieuKien = coNgayNguon && ducKhop && trangThaiKy === 'NGUYET_HAI_KHOP_GOC';
  const hasSubUse = Boolean(row.menhDeCoPhamVi?.length);
  const phepDieuChinh: NgoaiLeNguyetHaiHaiDucQ10['phepDieuChinh'] = !coDieuKien
    ? 'KHONG_DU_CAN_CU_BO_KY'
    : QUAN_SU_Y_TE.has(id)
      ? 'GIU_KY_QUAN_SU_Y_TE'
      : hasSubUse
        ? 'CHUA_KHOA_PHAM_VI_VIEC_CON'
        : 'BO_RIENG_KY_NGUYET_HAI';

  return {
    ngayDanSu: day.ngayDanSu,
    muiGio: day.muiGio,
    maMucNguonQ11: id,
    maNguon: 'Q10:WYG_010-45b..46a',
    trangViet: [804, 805],
    chiThangTheoTiet: month,
    trucTaiGiuaNgay: truc,
    trangThaiNgay: giaoTiet
      ? 'GIAO_TIET_CHUA_KHOA_CA_NGAY'
      : maodau
        ? 'MAO_DAU_TRU_THU_NHAT'
        : suumui
          ? 'SUU_MUI_CHAP_DAI_THOI'
          : 'NGOAI_NHOM_TRU_CHAP',
    thienDucQ5: thien,
    nguyetDucQ5: nguyet,
    coMotTrongHaiDucKhop: ducKhop,
    ketQuaThuNhatQ5: thuNhatQ5,
    ketQuaDaiThoiQ11: daiThoiQ11,
    ketQuaKyNguyetHaiQ11: trangThaiKy,
    phepDieuChinh,
    duocBoRiengKyNguyetHaiQ11: phepDieuChinh === 'BO_RIENG_KY_NGUYET_HAI',
    duocPhepBoKyKhac: false,
    duocPhepPhoChu: false,
    duocKetLuanNgay: false,
  };
}
