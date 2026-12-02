/** Original Q10 大時(大敗)(咸池) WYG_010-52a..53b / Viet I 811–812.
 * Per-source Ji waiver for 大時 / 咸池 only, NOT all Q11 auspicious dates.
 */
export interface NgoaiLeDaiThoiHamTriQ10Api {
  ngayDanSu: string;
  muiGio: string;
  maMucNguonQ11: string;
  maNguon: 'Q10:WYG_010-52a..53b';
  trangViet: readonly [811, 812];
  chiThangTheoTiet: string;
  trucTaiGiuaNgay: string;
  chuHanKyNguon: '大時' | '咸池' | null;
  maYeuToKyNguon: 'DAI_THOI' | null;
  ketQuaQuanNhatQ5: 'KHOP_DIEU_KIEN' | 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';
  ketQuaLucHopQ4Q11: 'KHOP_DIEU_KIEN' | 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';
  ketQuaLucHaiQ4Q11: 'KHOP_DIEU_KIEN' | 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';
  thienDucQ5: 'KHOP_DIEU_KIEN' | 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';
  nguyetDucQ5: 'KHOP_DIEU_KIEN' | 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';
  coMotTrongHaiDucQ5Khop: boolean;
  trangThaiNguon:
    | 'GIAO_TIET_CHUA_KHOA_CA_NGAY'
    | 'TRU_NGAY_QUAN_NHAT_BON_THANG_MANH'
    | 'CHAP_NGAY_LUC_HOP_THANG_THIN_TUAT'
    | 'CHAP_NGAY_LUC_HAI_SUU_MUI_GAP_HAI_DUC'
    | 'CHAP_NGAY_LUC_HAI_SUU_MUI_KHONG_DUC'
    | 'THU_NGAY_TY_NGO_MAO_DAU_KHONG_DUOC_BO_KY'
    | 'KHONG_THUOC_NHOM_GIAM_KY_THEO_Q10';
  /** Source month-day Q5 四廢 plus Q4 嵗薄/逐陣, original Q10 PC29 WYG_010-76b. */
  maNgoaiLePhoChu29Q10: 'Q10:PHO_CHU_29';
  baNgoaiLeTuBaiQ5Q4: readonly ('四廢' | '嵗薄' | '逐陣')[];
  ketQuaNguonNgayPC29: 'KHOP_DIEU_KIEN' | 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';
  duocBoDaiThoiKhiGapPC29: false;
  ketQuaKyGocQ11:
    'KHONG_CO_LA_KY_DAI_THOI' | 'DONG_YEU_TO_KY_KHOP' | 'KY_KHONG_KHOP' | 'KY_CHUA_KHOA';
  phepDieuChinh: 'KHONG_DU_DIEU_KIEN_BO_KY' | 'GIU_KY_QUAN_SU' | 'BO_RIENG_DAI_THOI_HAM_TRI';
  duocBoRiengKyDaiThoiHamTriQ11: boolean;
  duocPhepBoKyKhac: false;
  duocPhepPhoChu: false;
  duocKetLuanNgay: false;
}
const statuses = ['KHOP_DIEU_KIEN', 'KHONG_KHOP_DIEU_KIEN', 'CHUA_DU_CHUNG_CU'];
const MILITARY = new Set(['Q11:SECTION_20', 'Q11:SECTION_21', 'Q11:SECTION_22']);
export function kiemTraDaiThoiHamTriNguonQ10(
  p: NgoaiLeDaiThoiHamTriQ10Api,
  date: string,
  zone: string,
  id: string,
): boolean {
  if (
    !p ||
    p.ngayDanSu !== date ||
    p.muiGio !== zone ||
    p.maMucNguonQ11 !== id ||
    p.maNguon !== 'Q10:WYG_010-52a..53b' ||
    !Array.isArray(p.trangViet) ||
    p.trangViet.join(',') !== '811,812' ||
    p.maNgoaiLePhoChu29Q10 !== 'Q10:PHO_CHU_29' ||
    p.duocBoDaiThoiKhiGapPC29 !== false ||
    !Array.isArray(p.baNgoaiLeTuBaiQ5Q4) ||
    !['KHOP_DIEU_KIEN', 'KHONG_KHOP_DIEU_KIEN', 'CHUA_DU_CHUNG_CU'].includes(
      p.ketQuaNguonNgayPC29,
    ) ||
    p.baNgoaiLeTuBaiQ5Q4.some((x) => !['四廢', '嵗薄', '逐陣'].includes(x)) ||
    new Set(p.baNgoaiLeTuBaiQ5Q4).size !== p.baNgoaiLeTuBaiQ5Q4.length ||
    (p.ketQuaNguonNgayPC29 === 'KHOP_DIEU_KIEN' && p.baNgoaiLeTuBaiQ5Q4.length === 0) ||
    (p.ketQuaNguonNgayPC29 === 'KHONG_KHOP_DIEU_KIEN' && p.baNgoaiLeTuBaiQ5Q4.length !== 0) ||
    p.duocPhepBoKyKhac !== false ||
    p.duocPhepPhoChu !== false ||
    p.duocKetLuanNgay !== false ||
    !statuses.includes(p.ketQuaQuanNhatQ5) ||
    !statuses.includes(p.ketQuaLucHopQ4Q11) ||
    !statuses.includes(p.ketQuaLucHaiQ4Q11) ||
    !statuses.includes(p.thienDucQ5) ||
    !statuses.includes(p.nguyetDucQ5) ||
    p.coMotTrongHaiDucQ5Khop !==
      (p.thienDucQ5 === 'KHOP_DIEU_KIEN' || p.nguyetDucQ5 === 'KHOP_DIEU_KIEN') ||
    !['KHONG_CO_LA_KY_DAI_THOI', 'DONG_YEU_TO_KY_KHOP', 'KY_KHONG_KHOP', 'KY_CHUA_KHOA'].includes(
      p.ketQuaKyGocQ11,
    )
  )
    return false;
  const alias = ['Q11:SECTION_66', 'Q11:SECTION_67'].includes(id);
  if (
    p.chuHanKyNguon !== null &&
    (p.chuHanKyNguon !== (alias ? '咸池' : '大時') || p.maYeuToKyNguon !== 'DAI_THOI')
  )
    return false;
  if (p.chuHanKyNguon === null && p.maYeuToKyNguon !== null) return false;
  if (p.ketQuaKyGocQ11 === 'KHONG_CO_LA_KY_DAI_THOI' && p.chuHanKyNguon !== null) return false;
  const mo = p.chiThangTheoTiet,
    t = p.trucTaiGiuaNgay;
  const meng =
    ['DAN', 'THAN', 'TI', 'HOI'].includes(mo) &&
    t === 'TRU' &&
    p.ketQuaQuanNhatQ5 === 'KHOP_DIEU_KIEN';
  const hop =
    ['THIN', 'TUAT'].includes(mo) && t === 'CHAP' && p.ketQuaLucHopQ4Q11 === 'KHOP_DIEU_KIEN';
  const hai =
    ['SUU', 'MUI'].includes(mo) && t === 'CHAP' && p.ketQuaLucHaiQ4Q11 === 'KHOP_DIEU_KIEN';
  const expected = {
    TRU_NGAY_QUAN_NHAT_BON_THANG_MANH: meng,
    CHAP_NGAY_LUC_HOP_THANG_THIN_TUAT: hop,
    CHAP_NGAY_LUC_HAI_SUU_MUI_GAP_HAI_DUC: hai && p.coMotTrongHaiDucQ5Khop,
    CHAP_NGAY_LUC_HAI_SUU_MUI_KHONG_DUC: hai && !p.coMotTrongHaiDucQ5Khop,
    THU_NGAY_TY_NGO_MAO_DAU_KHONG_DUOC_BO_KY:
      ['TY', 'NGO', 'MAO', 'DAU'].includes(mo) && t === 'THU',
    GIAO_TIET_CHUA_KHOA_CA_NGAY: true,
    KHONG_THUOC_NHOM_GIAM_KY_THEO_Q10: true,
  };
  if (!(p.trangThaiNguon in expected) || !expected[p.trangThaiNguon]) return false;
  const allowed = [
    'TRU_NGAY_QUAN_NHAT_BON_THANG_MANH',
    'CHAP_NGAY_LUC_HOP_THANG_THIN_TUAT',
    'CHAP_NGAY_LUC_HAI_SUU_MUI_GAP_HAI_DUC',
  ].includes(p.trangThaiNguon);
  // Clause 29 controls the subsequent 大時 waiver even for a source-matched
  // 官日 or 六合, and an UNKNOWN civil-day exception must fail closed.
  const pc29Clear =
    p.ketQuaNguonNgayPC29 === 'KHONG_KHOP_DIEU_KIEN' && p.baNgoaiLeTuBaiQ5Q4.length === 0;
  const matched =
    pc29Clear && allowed && p.ketQuaKyGocQ11 === 'DONG_YEU_TO_KY_KHOP' && p.chuHanKyNguon !== null;
  const waive = matched && !MILITARY.has(id);
  const result = waive
    ? 'BO_RIENG_DAI_THOI_HAM_TRI'
    : matched
      ? 'GIU_KY_QUAN_SU'
      : 'KHONG_DU_DIEU_KIEN_BO_KY';
  return p.duocBoRiengKyDaiThoiHamTriQ11 === waive && p.phepDieuChinh === result;
}
