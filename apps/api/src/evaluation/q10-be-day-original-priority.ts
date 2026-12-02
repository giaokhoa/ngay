import { DiaChi } from '../calendar/domain/earthly-branch';
import { ThapNhiTruc } from '../calendar/domain/twelve-officer';
import { MaYeuTo } from '../factors/domain/factor-code';
import { HAN_CORPUS_MANIFEST } from '../sources/han-source-manifest';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import type { BoChungCuQ10Q11TheoNgay } from './q10-q11-source-day-bundle';

/**
 * Q10 閉日(血支/), WYG_010-37a..38a; Viet I pp797-798.
 * The eight 王日/官日 days have conditional original exception
 * source. The four remaining months follow original 月煞 Ji.
 * Q11 §38 acupuncture: 血支 is Q4 閉日 special taboo and MUST
 * not be canceled by hypothetical six-grade balancing.
 */
export interface ChungCuBeNhatNguonQ10 {
  ngayDanSu: string;
  muiGio: string;
  maMucNguonQ11: string;
  maNguon: 'Q10:WYG_010-37a..38a';
  trangViet: readonly [797, 798];
  chiThangTheoTiet: DiaChi;
  trucTaiGiuaNgay: ThapNhiTruc;
  trangThai:
    | 'KHONG_PHAI_NGAY_BE'
    | 'BE_GIAO_TIET_CHUA_CHUNG_MINH_CA_NGAY'
    | 'BE_THEO_VUONG_NHAT_CHUA_KHOA_DUC'
    | 'BE_THEO_QUAN_NHAT_THIEN_LAI_CHUA_KHOA_DUC'
    | 'BE_THEO_NGUYET_SAT';
  nhanToCanXet: '王日' | '官日天吏' | '月煞' | null;
  ketQuaNguonTheoViec:
    | 'KHONG_CO_NHAN_TO_DIEU_KIEN'
    | 'CHUA_CO_ORACLE_DUC_GHEP_NEN_KY'
    | 'KHOP_KY_Q11'
    | 'KHONG_KHOP_KY_Q11'
    | 'CHUA_KHOA_KY_Q11'
    | 'Q11_KHONG_CO_NHAN_TO_KY_NAY';
  /** Source Q10: 又為血支專忌針刺, Q4 Bế = 血支, Q11 §38 original 忌血支血忌. */
  kyHuyetChiChuyenKham: boolean;
  chungCuHuyetChiQ11:
    'KHOP_KY_GOC' | 'KHONG_KHOP' | 'CHUA_DU_CHUNG_CU' | 'KHONG_THUOC_CHAM_CUU_HOAC_KHONG_PHAI_BE';
  duocPhepBoKyHuyetChi: false;
  daKhoaDucNgoaiLe: false;
  duocPhepPhoChu: false;
  duocKetLuanNgay: false;
}

export function doiChieuBeNhatNguonQ10TheoViec(
  b: Readonly<Pick<BoChungCuQ10Q11TheoNgay, 'q10' | 'q11' | 'phamVi' | 'soLanTinhYeuToNgay'>>,
  maMucNguonQ11: string,
): Readonly<ChungCuBeNhatNguonQ10> {
  const textQ10 = HAN_CORPUS_MANIFEST.find((x) => x.quyen === 10);
  const textQ11 = HAN_CORPUS_MANIFEST.find((x) => x.quyen === 11);
  const section = b.q11.theoMuc.find((x) => x.maMucNguon === maMucNguonQ11);
  const cert = section?.chungNhanTronMenhDeNguon;
  const original = layNguyenVanHanMucQ11(maMucNguonQ11);
  if (
    textQ10?.sha256 !== '48327766b9f9b1acaaac986e7f86a653d06a15e532d835dce9316ef40d8acdd5' ||
    textQ11?.sha256 !== 'b81db33eba341b0de0e2cc36b704db8e6d89200fb8182b6cb85e69df619df1be' ||
    b.phamVi !== 'D4_SOURCE_EVIDENCE_ONLY_NO_Q10_BALANCE_OR_DATE_VERDICT' ||
    b.soLanTinhYeuToNgay !== 1 ||
    b.q11.theoMuc.length !== 73 ||
    !/^Q11:SECTION_(0[1-9]|[1-6][0-9]|7[0-3])$/.test(maMucNguonQ11) ||
    !cert ||
    !section ||
    !original ||
    cert.maMucNguon !== maMucNguonQ11 ||
    cert.chuHanKy !== original.kyHan ||
    !cert.daKhoaVanBanHaiChungBan ||
    cert.duocKetLuanNgay !== false
  )
    throw new Error('Q10 Bế nhật: nguồn Q10/Q11 không đúng ngày/việc');

  const day = b.q10.ngay;
  const month = day.chiThangTaiGiuaNgay;
  const officer = day.trucTaiGiuaNgay;
  const changing = day.tietKhiDoiChiThangTrongNgay.length > 0;
  let state: ChungCuBeNhatNguonQ10['trangThai'] = 'KHONG_PHAI_NGAY_BE';
  let factor: ChungCuBeNhatNguonQ10['nhanToCanXet'] = null;
  if (changing) state = 'BE_GIAO_TIET_CHUA_CHUNG_MINH_CA_NGAY';
  else if (officer === ThapNhiTruc.BE) {
    if ([DiaChi.TY, DiaChi.NGO, DiaChi.MAO, DiaChi.DAU].includes(month)) {
      state = 'BE_THEO_VUONG_NHAT_CHUA_KHOA_DUC';
      factor = '王日';
    } else if ([DiaChi.THIN, DiaChi.TUAT, DiaChi.SUU, DiaChi.MUI].includes(month)) {
      state = 'BE_THEO_QUAN_NHAT_THIEN_LAI_CHUA_KHOA_DUC';
      factor = '官日天吏';
    } else if ([DiaChi.DAN, DiaChi.THAN, DiaChi.TI, DiaChi.HOI].includes(month)) {
      state = 'BE_THEO_NGUYET_SAT';
      factor = '月煞';
    } else throw new Error('Q10 Bế nhật: mất tháng nguồn');
  }
  const kys = factor === '月煞' ? cert.cacMenhDeKy.filter((x) => x.chuHan === '月煞') : [];
  if (
    kys.length > 1 ||
    kys.some(
      (x) =>
        x.loai !== 'YEU_TO' ||
        x.maYeuTo !== MaYeuTo.NGUYET_SAT ||
        !['KHOP_DIEU_KIEN', 'KHONG_KHOP_DIEU_KIEN', 'CHUA_DU_CHUNG_CU'].includes(x.ketQuaDieuKien),
    )
  )
    throw new Error('Q10 Bế nhật: Q11 月煞 không khớp yếu tố gốc');
  const result: ChungCuBeNhatNguonQ10['ketQuaNguonTheoViec'] =
    factor === null
      ? 'KHONG_CO_NHAN_TO_DIEU_KIEN'
      : factor !== '月煞'
        ? 'CHUA_CO_ORACLE_DUC_GHEP_NEN_KY'
        : !kys.length
          ? 'Q11_KHONG_CO_NHAN_TO_KY_NAY'
          : kys[0]!.ketQuaDieuKien === 'KHOP_DIEU_KIEN'
            ? 'KHOP_KY_Q11'
            : kys[0]!.ketQuaDieuKien === 'KHONG_KHOP_DIEU_KIEN'
              ? 'KHONG_KHOP_KY_Q11'
              : 'CHUA_KHOA_KY_Q11';
  let blood: ChungCuBeNhatNguonQ10['chungCuHuyetChiQ11'] =
    'KHONG_THUOC_CHAM_CUU_HOAC_KHONG_PHAI_BE';
  if (!changing && officer === ThapNhiTruc.BE && maMucNguonQ11 === 'Q11:SECTION_38') {
    const match = cert.cacMenhDeKy.filter((x) => x.chuHan === '血支');
    if (
      cert.chuHanKy !== '忌血支血忌' ||
      match.length !== 1 ||
      match[0]!.loai !== 'YEU_TO' ||
      match[0]!.maYeuTo !== MaYeuTo.HUYET_CHI ||
      !['KHOP_DIEU_KIEN', 'KHONG_KHOP_DIEU_KIEN', 'CHUA_DU_CHUNG_CU'].includes(
        match[0]!.ketQuaDieuKien,
      )
    )
      throw new Error('Q10 Bế nhật: Q11 §38 mất chuyên Kị 血支 của Q4');
    blood =
      match[0]!.ketQuaDieuKien === 'KHOP_DIEU_KIEN'
        ? 'KHOP_KY_GOC'
        : match[0]!.ketQuaDieuKien === 'KHONG_KHOP_DIEU_KIEN'
          ? 'KHONG_KHOP'
          : 'CHUA_DU_CHUNG_CU';
    if (blood !== 'KHOP_KY_GOC')
      throw new Error('Q10 Bế nhật: 血支 phải khớp Trực Bế trọn ngày Q4');
  }
  return {
    ngayDanSu: day.ngayDanSu,
    muiGio: day.muiGio,
    maMucNguonQ11,
    maNguon: 'Q10:WYG_010-37a..38a',
    trangViet: [797, 798],
    chiThangTheoTiet: month,
    trucTaiGiuaNgay: officer,
    trangThai: state,
    nhanToCanXet: factor,
    ketQuaNguonTheoViec: result,
    kyHuyetChiChuyenKham: blood === 'KHOP_KY_GOC',
    chungCuHuyetChiQ11: blood,
    duocPhepBoKyHuyetChi: false,
    daKhoaDucNgoaiLe: false,
    duocPhepPhoChu: false,
    duocKetLuanNgay: false,
  };
}
