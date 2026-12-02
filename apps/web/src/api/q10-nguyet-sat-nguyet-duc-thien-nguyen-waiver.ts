/** Q10 月煞(月虛/) WYG_010-41b..42b, Viet I 801.
 * Waives ONLY Ji 月煞 when matched Q5 月德 or 天願 on a genuine
 * Mao/Dau month 危 / 六合 day, never gives a whole-day verdict.
 */
export interface NgoaiLeNguyetSatDucNguyenQ10Api {
  ngayDanSu: string;
  muiGio: string;
  maMucNguonQ11: string;
  maNguon: 'Q10:WYG_010-41b..42b';
  trangViet: readonly [801];
  chiThangTheoTiet: string;
  trucTaiGiuaNgay: string;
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
const KEEP = new Set(['Q11:SECTION_20', 'Q11:SECTION_21', 'Q11:SECTION_22', 'Q11:SECTION_36']);
const VALID = ['KHOP_DIEU_KIEN', 'KHONG_KHOP_DIEU_KIEN', 'CHUA_DU_CHUNG_CU'];
export function kiemTraNguyetSatDucNguyenNguonQ10(
  e: NgoaiLeNguyetSatDucNguyenQ10Api,
  date: string,
  zone: string,
  id: string,
): boolean {
  if (
    !e ||
    e.ngayDanSu !== date ||
    e.muiGio !== zone ||
    e.maMucNguonQ11 !== id ||
    e.maNguon !== 'Q10:WYG_010-41b..42b' ||
    !Array.isArray(e.trangViet) ||
    e.trangViet.join(',') !== '801' ||
    !VALID.includes(e.nguyetDucQ5) ||
    !VALID.includes(e.thienNguyenQ5) ||
    e.coDucHoacNguyenNguonKhop !==
      (e.nguyetDucQ5 === 'KHOP_DIEU_KIEN' || e.thienNguyenQ5 === 'KHOP_DIEU_KIEN') ||
    e.duocPhepBoKyKhac !== false ||
    e.duocPhepPhoChu !== false ||
    e.duocKetLuanNgay !== false
  )
    return false;
  const eligible = e.trangThaiNgay === 'MAO_DAU_NGUY_LUC_HOP';
  if (eligible && (!['MAO', 'DAU'].includes(e.chiThangTheoTiet) || e.trucTaiGiuaNgay !== 'NGUY'))
    return false;
  if (
    ![
      'MAO_DAU_NGUY_LUC_HOP',
      'GIAO_TIET_CHUA_CHUNG_MINH_CA_NGAY',
      'KHONG_THUOC_MAO_DAU_NGUY',
    ].includes(e.trangThaiNgay)
  )
    return false;
  if (
    ![
      'KHONG_CO_LA_KY_NGUYET_SAT',
      'NGUYET_SAT_KHOP_GOC',
      'NGUYET_SAT_KHONG_KHOP',
      'NGUYET_SAT_CHUA_KHOA',
    ].includes(e.ketQuaKyNguyetSatQ11)
  )
    return false;
  const canAct =
    eligible && e.coDucHoacNguyenNguonKhop && e.ketQuaKyNguyetSatQ11 === 'NGUYET_SAT_KHOP_GOC';
  const keep = canAct && KEEP.has(id);
  const drop = e.phepDieuChinh === 'BO_RIENG_KY_NGUYET_SAT';
  if (drop && (!canAct || KEEP.has(id))) return false;
  if (e.duocBoRiengKyNguyetSatQ11 !== drop) return false;
  if (keep) return e.phepDieuChinh === 'GIU_KY_QUAN_SU_Y_TE';
  if (!canAct) return e.phepDieuChinh === 'CHUA_CO_CAN_CU_BO_KY';
  return drop || e.phepDieuChinh === 'CHUA_KHOA_VIEC_CON';
}
