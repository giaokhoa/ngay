/** Q10 月刑 WYG_010-43b..44b; Viet T1 802–803.
 * Actual Ti-month Binh officer virtue-conditioned original Ji waiver.
 */
export interface NgoaiLeNguyetHinhTiBinhQ10Api {
  ngayDanSu: string;
  muiGio: string;
  maMucNguonQ11: string;
  maNguon: 'Q10:WYG_010-43b..44b';
  trangViet: readonly [802, 803];
  chiThangTheoTiet: string;
  trucTaiGiuaNgay: string;
  trangThaiNgay:
    'KHONG_PHAI_BINH_THANG_TI' | 'GIAO_TIET_CHUA_KHOA_CA_NGAY' | 'BINH_THANG_TI_TUONG_NHAT_LUC_HOP';
  nguyetDucQ5: 'KHOP_DIEU_KIEN' | 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';
  thienDucHopQ5: 'KHOP_DIEU_KIEN' | 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';
  thienNguyenQ5: 'KHOP_DIEU_KIEN' | 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';
  coDucNguyenKhop: boolean;
  ketQuaKyNguyetHinhQ11:
    | 'KHONG_CO_KY_NGUYET_HINH'
    | 'NGUYET_HINH_KHOP_GOC'
    | 'NGUYET_HINH_KHONG_KHOP'
    | 'NGUYET_HINH_CHUA_KHOA';
  phepDieuChinh:
    | 'KHONG_DU_CAN_CU_BO_KY'
    | 'GIU_KY_QUAN_SU_Y_TE'
    | 'CHUA_KHOA_VIEC_CON'
    | 'BO_RIENG_KY_NGUYET_HINH';
  duocBoRiengKyNguyetHinhQ11: boolean;
  duocPhepBoKyKhac: false;
  duocPhepPhoChu: false;
  duocKetLuanNgay: false;
}
const KEEP = new Set(['Q11:SECTION_20', 'Q11:SECTION_21', 'Q11:SECTION_22', 'Q11:SECTION_36']);
const source = ['KHOP_DIEU_KIEN', 'KHONG_KHOP_DIEU_KIEN', 'CHUA_DU_CHUNG_CU'];
export function kiemTraNguyetHinhTiBinhNguonQ10(
  e: NgoaiLeNguyetHinhTiBinhQ10Api,
  date: string,
  zone: string,
  id: string,
): boolean {
  if (
    !e ||
    e.ngayDanSu !== date ||
    e.muiGio !== zone ||
    e.maMucNguonQ11 !== id ||
    e.maNguon !== 'Q10:WYG_010-43b..44b' ||
    !Array.isArray(e.trangViet) ||
    e.trangViet.join(',') !== '802,803' ||
    !source.includes(e.nguyetDucQ5) ||
    !source.includes(e.thienDucHopQ5) ||
    !source.includes(e.thienNguyenQ5) ||
    e.coDucNguyenKhop !==
      (e.nguyetDucQ5 === 'KHOP_DIEU_KIEN' ||
        e.thienDucHopQ5 === 'KHOP_DIEU_KIEN' ||
        e.thienNguyenQ5 === 'KHOP_DIEU_KIEN') ||
    e.duocPhepBoKyKhac !== false ||
    e.duocPhepPhoChu !== false ||
    e.duocKetLuanNgay !== false
  )
    return false;
  const applicable = e.trangThaiNgay === 'BINH_THANG_TI_TUONG_NHAT_LUC_HOP';
  if (applicable && (e.chiThangTheoTiet !== 'TI' || e.trucTaiGiuaNgay !== 'BINH')) return false;
  if (
    ![
      'BINH_THANG_TI_TUONG_NHAT_LUC_HOP',
      'KHONG_PHAI_BINH_THANG_TI',
      'GIAO_TIET_CHUA_KHOA_CA_NGAY',
    ].includes(e.trangThaiNgay)
  )
    return false;
  if (
    ![
      'KHONG_CO_KY_NGUYET_HINH',
      'NGUYET_HINH_KHOP_GOC',
      'NGUYET_HINH_KHONG_KHOP',
      'NGUYET_HINH_CHUA_KHOA',
    ].includes(e.ketQuaKyNguyetHinhQ11)
  )
    return false;
  const canApply =
    applicable && e.coDucNguyenKhop && e.ketQuaKyNguyetHinhQ11 === 'NGUYET_HINH_KHOP_GOC';
  const keep = canApply && KEEP.has(id);
  const drop = e.phepDieuChinh === 'BO_RIENG_KY_NGUYET_HINH';
  if (drop && (!canApply || KEEP.has(id))) return false;
  if (e.duocBoRiengKyNguyetHinhQ11 !== drop) return false;
  if (keep) return e.phepDieuChinh === 'GIU_KY_QUAN_SU_Y_TE';
  if (!canApply) return e.phepDieuChinh === 'KHONG_DU_CAN_CU_BO_KY';
  return drop || e.phepDieuChinh === 'CHUA_KHOA_VIEC_CON';
}
