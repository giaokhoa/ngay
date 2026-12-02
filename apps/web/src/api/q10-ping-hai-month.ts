/**
 * Q10 WYG_010-31a..33b / Vietnamese T1 pp790–793 (PDF797–800).
 * Original 平日(死神) Hợi-month source-grade branch, not a complete
 * Yin/Yang balance and NEVER a medical or date recommendation.
 */
export type TinhTrangBinhHoiQ10Api =
  | 'KHONG_PHAI_BINH_NHAT'
  | 'CHUA_DU_CHUNG_CU_GIAO_TIET'
  | 'BINH_NHAT_NGOAI_THANG_HOI_CHUA_KHOA_NHANH_KHAC'
  | 'BINH_NHAT_THANG_HOI_DA_KHOA_PHEP_RIENG';
export type KetQuaBinhHoiQ10Api =
  | 'KY_BINH_TU_THAN_NGUON_DA_MIEN_RIENG'
  | 'KY_BINH_TU_THAN_NGUON_VAN_GIU_RIENG'
  | 'KHONG_CO_KY_BINH_TU_THAN_DANG_KHOP'
  | 'CHUA_KHOA_TOAN_NGAY_HOAC_NHANH_KHAC';
type RawCondition = 'KHOP_DIEU_KIEN' | 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';

export interface VetBinhHoiQ10Api {
  maMucNguon: string;
  tenHan: string;
  maNhanToKy: '平日' | '死神';
  ketQuaNguonQ11: RawCondition;
  ketQuaTheoNguonQ10: KetQuaBinhHoiQ10Api;
  daGiaiRiengKyCuaNhanTo: boolean;
  laViecKyConLai: boolean;
  trangHan: 'WYG_010-32a..33b';
  trangViet: 'T1:791–793/PDF798–800';
  duocPhepKetLuanCaNgay: false;
  duocPhepGhiNenKy: false;
}

export interface BinhHoiQ10Api {
  ngayDanSu: string;
  chiThangTheoTiet: string;
  trucTheoNgay: string;
  phepCan: TinhTrangBinhHoiQ10Api;
  soMenhDeNguonCoKyBinhTuThan: number;
  soKyNhanToDuocGiaiRieng: number;
  soKyNhanToVanGiu: number;
  cacMenhDeKy: readonly VetBinhHoiQ10Api[];
  phamVi: 'Q10_BINH_TU_THAN_HOI_THANG_CAN_KY_RIENG_KHONG_KET_LUAN_NGAY';
  duocPhepKetLuanCaNgay: false;
  duocPhepGhiNenKy: false;
}

export interface CanBinhHoiTheoViecApi {
  phepCan: TinhTrangBinhHoiQ10Api;
  cacKyNhanToNguon: readonly VetBinhHoiQ10Api[];
  soKyNguonDuocGiaiRieng: number;
  soKyNguonVanGiu: number;
  duocKetLuanNgay: false;
}

const RESIDUAL: Readonly<Record<string, string>> = {
  'Q11:SECTION_20': '安撫邊境',
  'Q11:SECTION_21': '選將訓兵',
  'Q11:SECTION_22': '出師',
  'Q11:SECTION_36': '求醫療病',
};
const MONTH = [
  'TY',
  'SUU',
  'DAN',
  'MAO',
  'THIN',
  'TI',
  'NGO',
  'MUI',
  'THAN',
  'DAU',
  'TUAT',
  'HOI',
] as const;
const OFFICERS = [
  'KIEN',
  'TRU',
  'MAN',
  'BINH',
  'DINH',
  'CHAP',
  'PHA',
  'NGUY',
  'THANH',
  'THU',
  'KHAI',
  'BE',
] as const;
const STATUS: readonly TinhTrangBinhHoiQ10Api[] = [
  'KHONG_PHAI_BINH_NHAT',
  'CHUA_DU_CHUNG_CU_GIAO_TIET',
  'BINH_NHAT_NGOAI_THANG_HOI_CHUA_KHOA_NHANH_KHAC',
  'BINH_NHAT_THANG_HOI_DA_KHOA_PHEP_RIENG',
];
const STATUS_JI: readonly RawCondition[] = [
  'KHOP_DIEU_KIEN',
  'KHONG_KHOP_DIEU_KIEN',
  'CHUA_DU_CHUNG_CU',
];
const TARGET = /^Q11:SECTION_(?:0[1-9]|[1-6]\d|7[0-3])$/;

function kiemMotVet(v: unknown, status: TinhTrangBinhHoiQ10Api): v is VetBinhHoiQ10Api {
  if (!v || typeof v !== 'object' || Array.isArray(v)) return false;
  const r = v as Partial<VetBinhHoiQ10Api>;
  const isResidual = Object.prototype.hasOwnProperty.call(RESIDUAL, r.maMucNguon ?? '');
  const waived = status === 'BINH_NHAT_THANG_HOI_DA_KHOA_PHEP_RIENG' && !isResidual;
  const matched = r.ketQuaNguonQ11 === 'KHOP_DIEU_KIEN';
  const branch =
    status === 'CHUA_DU_CHUNG_CU_GIAO_TIET' ||
    status === 'BINH_NHAT_NGOAI_THANG_HOI_CHUA_KHOA_NHANH_KHAC';
  const expected = branch
    ? 'CHUA_KHOA_TOAN_NGAY_HOAC_NHANH_KHAC'
    : !matched
      ? 'KHONG_CO_KY_BINH_TU_THAN_DANG_KHOP'
      : isResidual
        ? 'KY_BINH_TU_THAN_NGUON_VAN_GIU_RIENG'
        : 'KY_BINH_TU_THAN_NGUON_DA_MIEN_RIENG';
  return (
    TARGET.test(r.maMucNguon ?? '') &&
    typeof r.tenHan === 'string' &&
    r.tenHan.length > 0 &&
    (!isResidual || r.tenHan === RESIDUAL[r.maMucNguon!]) &&
    (r.maNhanToKy === '平日' || r.maNhanToKy === '死神') &&
    STATUS_JI.some((k) => k === r.ketQuaNguonQ11) &&
    r.ketQuaTheoNguonQ10 === expected &&
    r.daGiaiRiengKyCuaNhanTo === waived &&
    r.laViecKyConLai === isResidual &&
    (!waived || matched) &&
    (status !== 'BINH_NHAT_THANG_HOI_DA_KHOA_PHEP_RIENG' || matched) &&
    r.trangHan === 'WYG_010-32a..33b' &&
    r.trangViet === 'T1:791–793/PDF798–800' &&
    r.duocPhepGhiNenKy === false &&
    r.duocPhepKetLuanCaNgay === false
  );
}

export function kiemTraBinhHoiQ10(v: unknown, ngay: string): v is BinhHoiQ10Api {
  if (!v || typeof v !== 'object' || Array.isArray(v)) return false;
  const r = v as Partial<BinhHoiQ10Api>;
  if (
    r.ngayDanSu !== ngay ||
    r.phamVi !== 'Q10_BINH_TU_THAN_HOI_THANG_CAN_KY_RIENG_KHONG_KET_LUAN_NGAY' ||
    r.duocPhepKetLuanCaNgay !== false ||
    r.duocPhepGhiNenKy !== false ||
    !MONTH.some((x) => x === r.chiThangTheoTiet) ||
    !OFFICERS.some((x) => x === r.trucTheoNgay) ||
    !STATUS.some((x) => x === r.phepCan) ||
    !Array.isArray(r.cacMenhDeKy) ||
    r.cacMenhDeKy.length > 146 ||
    r.soMenhDeNguonCoKyBinhTuThan !== r.cacMenhDeKy.length ||
    (r.phepCan === 'BINH_NHAT_THANG_HOI_DA_KHOA_PHEP_RIENG' &&
      (r.chiThangTheoTiet !== 'HOI' || r.trucTheoNgay !== 'BINH')) ||
    (r.phepCan === 'BINH_NHAT_NGOAI_THANG_HOI_CHUA_KHOA_NHANH_KHAC' &&
      (r.chiThangTheoTiet === 'HOI' || r.trucTheoNgay !== 'BINH')) ||
    (r.phepCan === 'KHONG_PHAI_BINH_NHAT' && r.trucTheoNgay === 'BINH')
  )
    return false;
  const rows = r.cacMenhDeKy;
  const seen = new Set<string>();
  let prev = -1;
  for (const row of rows) {
    if (!kiemMotVet(row, r.phepCan!)) return false;
    const id = Number(row.maMucNguon.slice(-2));
    if (id < prev || (id === prev && row.maNhanToKy === '平日')) return false;
    prev = id;
    const key = row.maMucNguon + row.maNhanToKy;
    if (seen.has(key)) return false;
    seen.add(key);
  }
  return (
    r.soKyNhanToDuocGiaiRieng === rows.filter((x) => x.daGiaiRiengKyCuaNhanTo).length &&
    r.soKyNhanToVanGiu ===
      rows.filter(
        (x) =>
          r.phepCan === 'BINH_NHAT_THANG_HOI_DA_KHOA_PHEP_RIENG' &&
          x.ketQuaNguonQ11 === 'KHOP_DIEU_KIEN' &&
          x.laViecKyConLai,
      ).length
  );
}

export function kiemTraCanBinhHoiTheoViec(
  v: unknown,
  id: string,
  full?: BinhHoiQ10Api,
): v is CanBinhHoiTheoViecApi {
  if (!v || typeof v !== 'object' || Array.isArray(v)) return false;
  const r = v as Partial<CanBinhHoiTheoViecApi>;
  if (
    !STATUS.some((s) => s === r.phepCan) ||
    !Array.isArray(r.cacKyNhanToNguon) ||
    r.cacKyNhanToNguon.length > 2 ||
    r.duocKetLuanNgay !== false ||
    r.cacKyNhanToNguon.some((x) => x.maMucNguon !== id || !kiemMotVet(x, r.phepCan!)) ||
    r.soKyNguonDuocGiaiRieng !==
      r.cacKyNhanToNguon.filter((x) => x.daGiaiRiengKyCuaNhanTo).length ||
    r.soKyNguonVanGiu !==
      r.cacKyNhanToNguon.filter(
        (x) => x.ketQuaTheoNguonQ10 === 'KY_BINH_TU_THAN_NGUON_VAN_GIU_RIENG',
      ).length
  )
    return false;
  if (full)
    return (
      r.phepCan === full.phepCan &&
      JSON.stringify(r.cacKyNhanToNguon) ===
        JSON.stringify(full.cacMenhDeKy.filter((x) => x.maMucNguon === id))
    );
  return true;
}
