/** Q10 閉日(血支/) WYG_010-37a..38a / Vietnamese T1 797–798.
 * A confirmed original Q11 §38 acupuncture Ji is source-scoped, never all-day.
 */
export interface BeNhatNguonQ10Api {
  ngayDanSu: string;
  muiGio: string;
  maMucNguonQ11: string;
  maNguon: 'Q10:WYG_010-37a..38a';
  trangViet: readonly [797, 798];
  chiThangTheoTiet: string;
  trucTaiGiuaNgay: string;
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
  kyHuyetChiChuyenKham: boolean;
  chungCuHuyetChiQ11:
    'KHOP_KY_GOC' | 'KHONG_KHOP' | 'CHUA_DU_CHUNG_CU' | 'KHONG_THUOC_CHAM_CUU_HOAC_KHONG_PHAI_BE';
  duocPhepBoKyHuyetChi: false;
  daKhoaDucNgoaiLe: false;
  duocPhepPhoChu: false;
  duocKetLuanNgay: false;
}
const MONTH: Readonly<
  Record<string, readonly [BeNhatNguonQ10Api['trangThai'], BeNhatNguonQ10Api['nhanToCanXet']]>
> = {
  DAN: ['BE_THEO_NGUYET_SAT', '月煞'],
  MAO: ['BE_THEO_VUONG_NHAT_CHUA_KHOA_DUC', '王日'],
  THIN: ['BE_THEO_QUAN_NHAT_THIEN_LAI_CHUA_KHOA_DUC', '官日天吏'],
  TI: ['BE_THEO_NGUYET_SAT', '月煞'],
  NGO: ['BE_THEO_VUONG_NHAT_CHUA_KHOA_DUC', '王日'],
  MUI: ['BE_THEO_QUAN_NHAT_THIEN_LAI_CHUA_KHOA_DUC', '官日天吏'],
  THAN: ['BE_THEO_NGUYET_SAT', '月煞'],
  DAU: ['BE_THEO_VUONG_NHAT_CHUA_KHOA_DUC', '王日'],
  TUAT: ['BE_THEO_QUAN_NHAT_THIEN_LAI_CHUA_KHOA_DUC', '官日天吏'],
  HOI: ['BE_THEO_NGUYET_SAT', '月煞'],
  TY: ['BE_THEO_VUONG_NHAT_CHUA_KHOA_DUC', '王日'],
  SUU: ['BE_THEO_QUAN_NHAT_THIEN_LAI_CHUA_KHOA_DUC', '官日天吏'],
};

export function kiemTraBeNhatNguonQ10TheoViec(
  row: BeNhatNguonQ10Api,
  date: string,
  zone: string,
  id: string,
): boolean {
  if (
    !row ||
    row.ngayDanSu !== date ||
    row.muiGio !== zone ||
    row.maMucNguonQ11 !== id ||
    row.maNguon !== 'Q10:WYG_010-37a..38a' ||
    !Array.isArray(row.trangViet) ||
    row.trangViet.join(',') !== '797,798' ||
    !Object.prototype.hasOwnProperty.call(MONTH, row.chiThangTheoTiet) ||
    row.duocPhepBoKyHuyetChi !== false ||
    row.daKhoaDucNgoaiLe !== false ||
    row.duocPhepPhoChu !== false ||
    row.duocKetLuanNgay !== false
  )
    return false;

  const scoped =
    row.trucTaiGiuaNgay === 'BE' &&
    row.trangThai !== 'BE_GIAO_TIET_CHUA_CHUNG_MINH_CA_NGAY' &&
    id === 'Q11:SECTION_38';
  if (
    row.kyHuyetChiChuyenKham !== scoped ||
    row.chungCuHuyetChiQ11 !== (scoped ? 'KHOP_KY_GOC' : 'KHONG_THUOC_CHAM_CUU_HOAC_KHONG_PHAI_BE')
  )
    return false;
  if (row.trangThai === 'BE_GIAO_TIET_CHUA_CHUNG_MINH_CA_NGAY') {
    return row.nhanToCanXet === null && row.ketQuaNguonTheoViec === 'KHONG_CO_NHAN_TO_DIEU_KIEN';
  }
  if (row.trucTaiGiuaNgay !== 'BE') {
    return (
      row.trangThai === 'KHONG_PHAI_NGAY_BE' &&
      row.nhanToCanXet === null &&
      row.ketQuaNguonTheoViec === 'KHONG_CO_NHAN_TO_DIEU_KIEN'
    );
  }
  const source = MONTH[row.chiThangTheoTiet]!;
  if (row.trangThai !== source[0] || row.nhanToCanXet !== source[1]) return false;
  return source[1] === '月煞'
    ? [
        'KHOP_KY_Q11',
        'KHONG_KHOP_KY_Q11',
        'CHUA_KHOA_KY_Q11',
        'Q11_KHONG_CO_NHAN_TO_KY_NAY',
      ].includes(row.ketQuaNguonTheoViec)
    : row.ketQuaNguonTheoViec === 'CHUA_CO_ORACLE_DUC_GHEP_NEN_KY';
}
