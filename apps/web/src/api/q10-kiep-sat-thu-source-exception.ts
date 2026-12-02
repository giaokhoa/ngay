/**
 * Q10 WYG_010-39a..40a: a genuine per-use original Ji exception
 * for 刼煞 on 申/寅 month 收. NEVER permits removing OTHER Ji.
 */
export interface NgoaiLeKiepSatThuQ10Api {
  ngayDanSu: string;
  muiGio: string;
  maMucNguonQ11: string;
  maNguon: 'Q10:WYG_010-39a..40a';
  trangViet: readonly [798, 799];
  chiThangTheoTiet: string;
  trucTaiGiuaNgay: string;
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
  ketQuaKyThuNhatNguonQ11:
    'MUC_KHONG_CO_KY_THU' | 'KY_THU_KHOP_GOC' | 'KY_THU_KHONG_KHOP_GOC' | 'KY_THU_CHUA_KHOA';
  duocBoRiengKyThuNhatQ11: boolean;
  duocBoRiengKyKiepSatQ11: boolean;
  kyKiepSatVanGiuTheoQ10: boolean;
  duocPhepBoKyKhac: false;
  duocPhepPhoChu: false;
  duocKetLuanNgay: false;
}
const RETAINED = new Set(['Q11:SECTION_20', 'Q11:SECTION_21', 'Q11:SECTION_22', 'Q11:SECTION_36']);

export function kiemTraKiepSatThuNgoaiLeQ10(
  p: NgoaiLeKiepSatThuQ10Api,
  date: string,
  zone: string,
  use: string,
): boolean {
  if (
    !p ||
    p.ngayDanSu !== date ||
    p.muiGio !== zone ||
    p.maMucNguonQ11 !== use ||
    p.maNguon !== 'Q10:WYG_010-39a..40a' ||
    !Array.isArray(p.trangViet) ||
    p.trangViet.join(',') !== '798,799' ||
    !['DAN', 'MAO', 'THIN', 'TI', 'NGO', 'MUI', 'THAN', 'DAU', 'TUAT', 'HOI', 'TY', 'SUU'].includes(
      p.chiThangTheoTiet,
    ) ||
    p.duocPhepBoKyKhac !== false ||
    p.duocPhepPhoChu !== false ||
    p.duocKetLuanNgay !== false
  )
    return false;
  const eligible = p.trangThaiNgay === 'DA_CHUNG_MINH_THU_THANG_DAN_THAN_LUC_HOP';
  if (eligible && (!['DAN', 'THAN'].includes(p.chiThangTheoTiet) || p.trucTaiGiuaNgay !== 'THU'))
    return false;
  if (
    p.trangThaiNgay !== 'THAY_DOI_THANG_TIET_KHONG_CHUNG_MINH_CA_NGAY' &&
    p.trangThaiNgay !== 'KHONG_THUOC_THU_THANG_DAN_THAN' &&
    !eligible
  )
    return false;

  if (
    ![
      'MUC_KHONG_CO_KY_THU',
      'KY_THU_KHOP_GOC',
      'KY_THU_KHONG_KHOP_GOC',
      'KY_THU_CHUA_KHOA',
    ].includes(p.ketQuaKyThuNhatNguonQ11) ||
    (p.duocBoRiengKyThuNhatQ11 && (!eligible || p.ketQuaKyThuNhatNguonQ11 !== 'KY_THU_KHOP_GOC'))
  )
    return false;
  const sourceMatch = p.ketQuaKyKiepSatNguonQ11 === 'KY_KIEP_SAT_KHOP_GOC';
  const scope = p.phepDieuChinh;
  const keep = eligible && sourceMatch && RETAINED.has(use);
  const remove =
    eligible &&
    sourceMatch &&
    !RETAINED.has(use) &&
    scope === 'KHONG_CON_KY_BOI_RIENG_KIEP_SAT_CHO_VIEC_NAY';
  if (p.duocBoRiengKyKiepSatQ11 !== remove || p.kyKiepSatVanGiuTheoQ10 !== keep) return false;
  if (!eligible) return scope === 'CHUA_CO_DIEU_KIEN_XET_NGOAI_LE';
  if (!sourceMatch) return scope === 'NGUON_KIEP_SAT_KHONG_KHOP_HOAC_KHONG_CO';
  if (keep) return scope === 'GIU_NGUYEN_KY_KIEP_SAT_CHO_QUAN_SU_Y_TE';
  if (scope === 'CHUA_KHOA_PHAM_VI_VIEC_CON') return !RETAINED.has(use) && !remove;
  return remove;
}
