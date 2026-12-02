/** Original Q10 死氣 WYG_010-55a..56a, Viet I printed p814 / PDF821.
 * Only four Đức may waive the exact Ji 死氣 for non-military/medical use,
 * unless 辰戌月值月厭. No general lucky-day conclusion.
 */
export interface NgoaiLeTuKhiBonDucNguyetYemQ10Api {
  ngayDanSu: string;
  muiGio: string;
  maMucNguonQ11: string;
  maNguon: 'Q10:WYG_010-55a..56a';
  trangViet: readonly [814];
  chiThangTheoTiet: string;
  ducQ5: readonly {
    chuHanQ11: '天徳' | '月徳' | '天徳合' | '月徳合';
    maYeuToQ5: 'THIEN_DUC' | 'NGUYET_DUC' | 'THIEN_DUC_HOP' | 'NGUYET_DUC_HOP';
    ketQuaNguon: 'KHOP_DIEU_KIEN' | 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';
  }[];
  coBonDucNguonKhop: boolean;
  ketQuaNguyetYemQ11: 'KHOP_DIEU_KIEN' | 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';
  trangThaiNgoaiLe:
    | 'GIAO_TIET_CHUA_KHOA_CA_NGAY'
    | 'THIN_TUAT_GAP_NGUYET_YEM_VAN_KY'
    | 'THIN_TUAT_CHUA_KHOA_NGUYET_YEM'
    | 'KHONG_PHAM_NGUYET_YEM_THEO_Q10';
  ketQuaKyTuKhiQ11:
    'MUC_KHONG_CO_KY_TU_KHI' | 'TU_KHI_KHOP_GOC' | 'TU_KHI_KHONG_KHOP' | 'TU_KHI_CHUA_KHOA';
  phepDieuChinh:
    | 'KHONG_DU_CAN_CU_BO_KY'
    | 'GIU_KY_QUAN_SU_Y_TE'
    | 'GIU_KY_NGUYET_YEM_DU_CO_DUC'
    | 'CHUA_KHOA_PHAM_VI_VIEC_CON'
    | 'BO_RIENG_KY_TU_KHI';
  duocBoRiengKyTuKhiQ11: boolean;
  duocPhepBoKyKhac: false;
  duocPhepPhoChu: false;
  duocKetLuanNgay: false;
}
const DE = [
  ['天徳', 'THIEN_DUC'],
  ['月徳', 'NGUYET_DUC'],
  ['天徳合', 'THIEN_DUC_HOP'],
  ['月徳合', 'NGUYET_DUC_HOP'],
] as const;
const SOURCE = ['KHOP_DIEU_KIEN', 'KHONG_KHOP_DIEU_KIEN', 'CHUA_DU_CHUNG_CU'];
const KEEP = new Set(['Q11:SECTION_20', 'Q11:SECTION_21', 'Q11:SECTION_22', 'Q11:SECTION_36']);
export function kiemTraTuKhiBonDucNguyetYemNguonQ10(
  p: NgoaiLeTuKhiBonDucNguyetYemQ10Api,
  date: string,
  zone: string,
  id: string,
): boolean {
  if (
    !p ||
    p.ngayDanSu !== date ||
    p.muiGio !== zone ||
    p.maMucNguonQ11 !== id ||
    p.maNguon !== 'Q10:WYG_010-55a..56a' ||
    !Array.isArray(p.trangViet) ||
    p.trangViet.join(',') !== '814' ||
    p.duocPhepBoKyKhac !== false ||
    p.duocPhepPhoChu !== false ||
    p.duocKetLuanNgay !== false ||
    !Array.isArray(p.ducQ5) ||
    p.ducQ5.length !== 4 ||
    !SOURCE.includes(p.ketQuaNguyetYemQ11) ||
    ![
      'MUC_KHONG_CO_KY_TU_KHI',
      'TU_KHI_KHOP_GOC',
      'TU_KHI_KHONG_KHOP',
      'TU_KHI_CHUA_KHOA',
    ].includes(p.ketQuaKyTuKhiQ11)
  )
    return false;
  for (let i = 0; i < 4; i++) {
    const e = p.ducQ5[i]!;
    if (e.chuHanQ11 !== DE[i]![0] || e.maYeuToQ5 !== DE[i]![1] || !SOURCE.includes(e.ketQuaNguon))
      return false;
  }
  const matched = p.ducQ5.some((x) => x.ketQuaNguon === 'KHOP_DIEU_KIEN');
  if (p.coBonDucNguonKhop !== matched) return false;
  const seasonal = ['THIN', 'TUAT'].includes(p.chiThangTheoTiet);
  const yan = p.ketQuaNguyetYemQ11,
    st = p.trangThaiNgoaiLe;
  if (
    ![
      'GIAO_TIET_CHUA_KHOA_CA_NGAY',
      'THIN_TUAT_GAP_NGUYET_YEM_VAN_KY',
      'THIN_TUAT_CHUA_KHOA_NGUYET_YEM',
      'KHONG_PHAM_NGUYET_YEM_THEO_Q10',
    ].includes(st)
  )
    return false;
  if (st === 'THIN_TUAT_GAP_NGUYET_YEM_VAN_KY' && (!seasonal || yan !== 'KHOP_DIEU_KIEN'))
    return false;
  if (st === 'THIN_TUAT_CHUA_KHOA_NGUYET_YEM' && (!seasonal || yan !== 'CHUA_DU_CHUNG_CU'))
    return false;
  if (st === 'KHONG_PHAM_NGUYET_YEM_THEO_Q10' && seasonal && yan !== 'KHONG_KHOP_DIEU_KIEN')
    return false;
  if (
    seasonal &&
    yan === 'KHOP_DIEU_KIEN' &&
    !['GIAO_TIET_CHUA_KHOA_CA_NGAY', 'THIN_TUAT_GAP_NGUYET_YEM_VAN_KY'].includes(st)
  )
    return false;
  const hasMatch =
    matched && p.ketQuaKyTuKhiQ11 === 'TU_KHI_KHOP_GOC' && st !== 'GIAO_TIET_CHUA_KHOA_CA_NGAY';
  const blocked = hasMatch && st === 'THIN_TUAT_GAP_NGUYET_YEM_VAN_KY';
  const unknown = hasMatch && st === 'THIN_TUAT_CHUA_KHOA_NGUYET_YEM';
  const canWaive =
    hasMatch && !blocked && !unknown && st === 'KHONG_PHAM_NGUYET_YEM_THEO_Q10' && !KEEP.has(id);
  const flag = p.duocBoRiengKyTuKhiQ11;
  if (flag && !canWaive) return false;
  if (flag !== (p.phepDieuChinh === 'BO_RIENG_KY_TU_KHI')) return false;
  if (!hasMatch) return p.phepDieuChinh === 'KHONG_DU_CAN_CU_BO_KY';
  if (blocked) return p.phepDieuChinh === 'GIU_KY_NGUYET_YEM_DU_CO_DUC';
  if (unknown) return p.phepDieuChinh === 'KHONG_DU_CAN_CU_BO_KY';
  if (KEEP.has(id)) return p.phepDieuChinh === 'GIU_KY_QUAN_SU_Y_TE';
  return flag || p.phepDieuChinh === 'CHUA_KHOA_PHAM_VI_VIEC_CON';
}
