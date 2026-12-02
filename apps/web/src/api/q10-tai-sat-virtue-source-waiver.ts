/** Q10 災煞 WYG_010-40b..41b, original Q11 §9/Q5 four Đức and Ji.
 * Source-driven per-use waiver of 災煞 ONLY. Not an auspicious date.
 */
export interface NgoaiLeTaiSatDucQ10Api {
  ngayDanSu: string;
  muiGio: string;
  maMucNguonQ11: string;
  maNguon: 'Q10:WYG_010-40b..41b';
  trangViet: readonly [800, 801];
  chiThangTheoTiet: string;
  trucTaiGiuaNgay: string;
  trangThaiNgay:
    | 'KHONG_THUOC_KHAI_HAY_MAN_THEO_THANG'
    | 'GIAO_TIET_CHUA_KHOA_THANG_TRON_NGAY'
    | 'KHAI_THANG_DAN_THAN_TI_HOI'
    | 'MAN_THANG_THIN_TUAT_SUU_MUI';
  ducNguonQ5: readonly {
    chuHanQ11: '天徳' | '月徳' | '天徳合' | '月徳合';
    maYeuToQ5: 'THIEN_DUC' | 'NGUYET_DUC' | 'THIEN_DUC_HOP' | 'NGUYET_DUC_HOP';
    ketQuaNguon: 'KHOP_DIEU_KIEN' | 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';
  }[];
  coDucKhopNguonTrongNgay: boolean;
  ketQuaKyTaiSatQ11:
    'KHONG_CO_LA_KY_TAI_SAT' | 'TAI_SAT_KHOP_GOC' | 'TAI_SAT_KHONG_KHOP' | 'TAI_SAT_CHUA_KHOA';
  phepDieuChinh:
    | 'KHONG_DU_CAN_CU_DE_BO_KY'
    | 'GIU_KY_QUAN_SU_Y_TE'
    | 'CHUA_KHOA_PHAM_VI_VIEC_CON'
    | 'BO_RIENG_KY_TAI_SAT_CHO_DUNG_VIEC';
  duocBoRiengKyTaiSatQ11: boolean;
  duocPhepBoKyKhac: false;
  duocPhepPhoChu: false;
  duocKetLuanNgay: false;
}
const VIRTUE = [
  ['天徳', 'THIEN_DUC'],
  ['月徳', 'NGUYET_DUC'],
  ['天徳合', 'THIEN_DUC_HOP'],
  ['月徳合', 'NGUYET_DUC_HOP'],
] as const;
const RETAIN = new Set(['Q11:SECTION_20', 'Q11:SECTION_21', 'Q11:SECTION_22', 'Q11:SECTION_36']);
export function kiemTraTaiSatDucQ10TheoViec(
  e: NgoaiLeTaiSatDucQ10Api,
  date: string,
  zone: string,
  use: string,
): boolean {
  if (
    !e ||
    e.ngayDanSu !== date ||
    e.muiGio !== zone ||
    e.maMucNguonQ11 !== use ||
    e.maNguon !== 'Q10:WYG_010-40b..41b' ||
    !Array.isArray(e.trangViet) ||
    e.trangViet.join(',') !== '800,801' ||
    !Array.isArray(e.ducNguonQ5) ||
    e.ducNguonQ5.length !== 4 ||
    e.duocPhepBoKyKhac !== false ||
    e.duocPhepPhoChu !== false ||
    e.duocKetLuanNgay !== false
  )
    return false;
  for (let i = 0; i < 4; i++) {
    const d = e.ducNguonQ5[i]!;
    if (
      d.chuHanQ11 !== VIRTUE[i]![0] ||
      d.maYeuToQ5 !== VIRTUE[i]![1] ||
      !['KHOP_DIEU_KIEN', 'KHONG_KHOP_DIEU_KIEN', 'CHUA_DU_CHUNG_CU'].includes(d.ketQuaNguon)
    )
      return false;
  }
  const virtue = e.ducNguonQ5.some((x) => x.ketQuaNguon === 'KHOP_DIEU_KIEN');
  if (e.coDucKhopNguonTrongNgay !== virtue) return false;
  const khai = e.trangThaiNgay === 'KHAI_THANG_DAN_THAN_TI_HOI';
  const man = e.trangThaiNgay === 'MAN_THANG_THIN_TUAT_SUU_MUI';
  const eligible = khai || man;
  if (
    khai &&
    (e.trucTaiGiuaNgay !== 'KHAI' || !['DAN', 'THAN', 'TI', 'HOI'].includes(e.chiThangTheoTiet))
  )
    return false;
  if (
    man &&
    (e.trucTaiGiuaNgay !== 'MAN' || !['THIN', 'TUAT', 'SUU', 'MUI'].includes(e.chiThangTheoTiet))
  )
    return false;
  if (
    ![
      'KHONG_THUOC_KHAI_HAY_MAN_THEO_THANG',
      'GIAO_TIET_CHUA_KHOA_THANG_TRON_NGAY',
      'KHAI_THANG_DAN_THAN_TI_HOI',
      'MAN_THANG_THIN_TUAT_SUU_MUI',
    ].includes(e.trangThaiNgay)
  )
    return false;
  if (
    ![
      'KHONG_CO_LA_KY_TAI_SAT',
      'TAI_SAT_KHOP_GOC',
      'TAI_SAT_KHONG_KHOP',
      'TAI_SAT_CHUA_KHOA',
    ].includes(e.ketQuaKyTaiSatQ11)
  )
    return false;
  const match = eligible && virtue && e.ketQuaKyTaiSatQ11 === 'TAI_SAT_KHOP_GOC';
  const retain = match && RETAIN.has(use);
  const drop = e.phepDieuChinh === 'BO_RIENG_KY_TAI_SAT_CHO_DUNG_VIEC';
  if (drop && (!match || RETAIN.has(use))) return false;
  if (e.duocBoRiengKyTaiSatQ11 !== drop) return false;
  if (retain) return e.phepDieuChinh === 'GIU_KY_QUAN_SU_Y_TE';
  if (!match) return e.phepDieuChinh === 'KHONG_DU_CAN_CU_DE_BO_KY';
  return drop || e.phepDieuChinh === 'CHUA_KHOA_PHAM_VI_VIEC_CON';
}
