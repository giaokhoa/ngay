/** Q10 月害, WYG_010-45b..46a, Vietnamese T1 pp804–805.
 * Only the original 月害 Ji leaf can be waived on certified dates/uses.
 */
export interface NgoaiLeNguyetHaiHaiDucQ10Api {
  ngayDanSu: string;
  muiGio: string;
  maMucNguonQ11: string;
  maNguon: 'Q10:WYG_010-45b..46a';
  trangViet: readonly [804, 805];
  chiThangTheoTiet: string;
  trucTaiGiuaNgay: string;
  trangThaiNgay:
    | 'NGOAI_NHOM_TRU_CHAP'
    | 'GIAO_TIET_CHUA_KHOA_CA_NGAY'
    | 'MAO_DAU_TRU_THU_NHAT'
    | 'SUU_MUI_CHAP_DAI_THOI';
  thienDucQ5: 'KHOP_DIEU_KIEN' | 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';
  nguyetDucQ5: 'KHOP_DIEU_KIEN' | 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';
  coMotTrongHaiDucKhop: boolean;
  ketQuaThuNhatQ5: 'KHOP_DIEU_KIEN' | 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';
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

const KEEP = new Set(['Q11:SECTION_20', 'Q11:SECTION_21', 'Q11:SECTION_22', 'Q11:SECTION_36']);
const SOURCE = ['KHOP_DIEU_KIEN', 'KHONG_KHOP_DIEU_KIEN', 'CHUA_DU_CHUNG_CU'];

export function kiemTraNguyetHaiHaiDucNguonQ10(
  x: NgoaiLeNguyetHaiHaiDucQ10Api,
  ngay: string,
  zone: string,
  id: string,
): boolean {
  if (
    !x ||
    x.ngayDanSu !== ngay ||
    x.muiGio !== zone ||
    x.maMucNguonQ11 !== id ||
    x.maNguon !== 'Q10:WYG_010-45b..46a' ||
    !Array.isArray(x.trangViet) ||
    x.trangViet.join(',') !== '804,805' ||
    !SOURCE.includes(x.thienDucQ5) ||
    !SOURCE.includes(x.nguyetDucQ5) ||
    !SOURCE.includes(x.ketQuaThuNhatQ5) ||
    !SOURCE.includes(x.ketQuaDaiThoiQ11) ||
    x.coMotTrongHaiDucKhop !==
      (x.thienDucQ5 === 'KHOP_DIEU_KIEN' || x.nguyetDucQ5 === 'KHOP_DIEU_KIEN') ||
    x.duocPhepBoKyKhac !== false ||
    x.duocPhepPhoChu !== false ||
    x.duocKetLuanNgay !== false
  )
    return false;

  const maodau = x.trangThaiNgay === 'MAO_DAU_TRU_THU_NHAT';
  const suumui = x.trangThaiNgay === 'SUU_MUI_CHAP_DAI_THOI';
  if (maodau && (!['MAO', 'DAU'].includes(x.chiThangTheoTiet) || x.trucTaiGiuaNgay !== 'TRU'))
    return false;
  if (suumui && (!['SUU', 'MUI'].includes(x.chiThangTheoTiet) || x.trucTaiGiuaNgay !== 'CHAP'))
    return false;
  if (
    ![
      'NGOAI_NHOM_TRU_CHAP',
      'GIAO_TIET_CHUA_KHOA_CA_NGAY',
      'MAO_DAU_TRU_THU_NHAT',
      'SUU_MUI_CHAP_DAI_THOI',
    ].includes(x.trangThaiNgay)
  )
    return false;
  if (
    ![
      'MUC_KHONG_CO_KY_NGUYET_HAI',
      'NGUYET_HAI_KHOP_GOC',
      'NGUYET_HAI_KHONG_KHOP',
      'NGUYET_HAI_CHUA_KHOA',
    ].includes(x.ketQuaKyNguyetHaiQ11)
  )
    return false;
  const allowed =
    ((maodau && x.ketQuaThuNhatQ5 === 'KHOP_DIEU_KIEN') ||
      (suumui && x.ketQuaDaiThoiQ11 === 'KHOP_DIEU_KIEN')) &&
    x.coMotTrongHaiDucKhop &&
    x.ketQuaKyNguyetHaiQ11 === 'NGUYET_HAI_KHOP_GOC';
  const drop = x.phepDieuChinh === 'BO_RIENG_KY_NGUYET_HAI';
  if (drop !== x.duocBoRiengKyNguyetHaiQ11) return false;
  if (drop && (!allowed || KEEP.has(id))) return false;
  if (!allowed) return x.phepDieuChinh === 'KHONG_DU_CAN_CU_BO_KY';
  if (KEEP.has(id)) return x.phepDieuChinh === 'GIU_KY_QUAN_SU_Y_TE';
  return drop || x.phepDieuChinh === 'CHUA_KHOA_PHAM_VI_VIEC_CON';
}
