/** Q10 WYG_010-36b..37a: month-specific 滿日 source facts.
 * Specific §1 TianGou Ji survives Đức; never a whole-day verdict.
 */
export interface ManNhatQ10Api {
  ngayDanSu: string;
  muiGio: string;
  maMucNguonQ11: string;
  maNguon: 'Q10:WYG_010-36b..37a';
  trangViet: readonly [796, 797];
  chiThangTheoTiet: string;
  trucTaiGiuaNgay: string;
  trangThai:
    | 'KHONG_PHAI_NGAY_MAN'
    | 'MAN_GIAO_TIET_CHUA_KHOA_CA_NGAY'
    | 'MAN_CO_THU_NHAT_GOC_CHUA_KHOA_DU'
    | 'MAN_CO_TUONG_NHAT_VA_NGOAI_LE_DUC_CHUA_KHOA_DU'
    | 'MAN_THEO_TAI_SAT'
    | 'MAN_THEO_NGUYET_YEM';
  nhanToCanXet: '守日' | '相日' | '災煞' | '月厭' | null;
  ketQuaNguonTheoViec:
    | 'KHONG_CO_NHAN_TO_DIEU_KIEN'
    | 'CHUA_CO_ORACLE_NEN_GOC_DU_THANG'
    | 'KHOP_KY_Q11'
    | 'KHONG_KHOP_KY_Q11'
    | 'CHUA_KHOA_KY_Q11'
    | 'Q11_KHONG_CO_NHAN_TO_KY_NAY';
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

const MONTH: Readonly<
  Record<string, readonly [ManNhatQ10Api['trangThai'], ManNhatQ10Api['nhanToCanXet']]>
> = {
  DAN: ['MAN_CO_THU_NHAT_GOC_CHUA_KHOA_DU', '守日'],
  MAO: ['MAN_CO_TUONG_NHAT_VA_NGOAI_LE_DUC_CHUA_KHOA_DU', '相日'],
  THIN: ['MAN_THEO_TAI_SAT', '災煞'],
  TI: ['MAN_THEO_NGUYET_YEM', '月厭'],
  NGO: ['MAN_CO_TUONG_NHAT_VA_NGOAI_LE_DUC_CHUA_KHOA_DU', '相日'],
  MUI: ['MAN_THEO_TAI_SAT', '災煞'],
  THAN: ['MAN_CO_THU_NHAT_GOC_CHUA_KHOA_DU', '守日'],
  DAU: ['MAN_CO_TUONG_NHAT_VA_NGOAI_LE_DUC_CHUA_KHOA_DU', '相日'],
  TUAT: ['MAN_THEO_TAI_SAT', '災煞'],
  HOI: ['MAN_THEO_NGUYET_YEM', '月厭'],
  TY: ['MAN_CO_TUONG_NHAT_VA_NGOAI_LE_DUC_CHUA_KHOA_DU', '相日'],
  SUU: ['MAN_THEO_TAI_SAT', '災煞'],
};

export function kiemTraManNhatNguonQ10TheoViec(
  p: ManNhatQ10Api,
  date: string,
  zone: string,
  id: string,
): boolean {
  if (
    !p ||
    p.ngayDanSu !== date ||
    p.muiGio !== zone ||
    p.maMucNguonQ11 !== id ||
    p.maNguon !== 'Q10:WYG_010-36b..37a' ||
    !Array.isArray(p.trangViet) ||
    p.trangViet.join(',') !== '796,797' ||
    !Object.prototype.hasOwnProperty.call(MONTH, p.chiThangTheoTiet) ||
    ![
      'KHOP_KY_GOC',
      'KHONG_KHOP',
      'CHUA_DU_CHUNG_CU',
      'KHONG_THUOC_VIEC_TE_TU_HOAC_KHONG_PHAI_MAN_THAN',
    ].includes(p.chungCuThienCauQ11) ||
    p.duocPhepBoKyTeTu !== false ||
    p.duocPhepPhoChu !== false ||
    p.duocKetLuanNgay !== false
  )
    return false;

  const relevant =
    p.chiThangTheoTiet === 'THAN' &&
    id === 'Q11:SECTION_01' &&
    p.trucTaiGiuaNgay === 'MAN' &&
    p.trangThai === 'MAN_CO_THU_NHAT_GOC_CHUA_KHOA_DU';
  if (
    (p.chungCuThienCauQ11 === 'KHOP_KY_GOC') !== p.kyTeTuThienCauGapDucVanKy ||
    (relevant
      ? p.chungCuThienCauQ11 !== 'KHOP_KY_GOC'
      : p.chungCuThienCauQ11 !== 'KHONG_THUOC_VIEC_TE_TU_HOAC_KHONG_PHAI_MAN_THAN')
  )
    return false;

  if (p.trangThai === 'MAN_GIAO_TIET_CHUA_KHOA_CA_NGAY') {
    return p.nhanToCanXet === null && p.ketQuaNguonTheoViec === 'KHONG_CO_NHAN_TO_DIEU_KIEN';
  }
  if (p.trucTaiGiuaNgay !== 'MAN') {
    return (
      p.trangThai === 'KHONG_PHAI_NGAY_MAN' &&
      p.nhanToCanXet === null &&
      p.ketQuaNguonTheoViec === 'KHONG_CO_NHAN_TO_DIEU_KIEN'
    );
  }
  const expected = MONTH[p.chiThangTheoTiet]!;
  if (p.trangThai !== expected[0] || p.nhanToCanXet !== expected[1]) return false;
  if (['守日', '相日'].includes(p.nhanToCanXet!)) {
    return p.ketQuaNguonTheoViec === 'CHUA_CO_ORACLE_NEN_GOC_DU_THANG';
  }
  return [
    'KHOP_KY_Q11',
    'KHONG_KHOP_KY_Q11',
    'CHUA_KHOA_KY_Q11',
    'Q11_KHONG_CO_NHAN_TO_KY_NAY',
  ].includes(p.ketQuaNguonTheoViec);
}
