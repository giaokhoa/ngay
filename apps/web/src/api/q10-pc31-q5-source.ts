/**
 * Public Q10 PC31 × Q5 source DAY operands only.
 * ORIGINAL authority: Q5 WYG_005-12b..13a and Vietnamese T1 pp398–399
 * (PDF405–406); Q10 PC31 WYG_010-77a / T1 p837 (PDF844).
 *
 * Source-only: Q5 四仲 directional 天徳合 is NOT a Can-day false; always
 * UNKNOWN. Neither a matching factor nor missing factor can waive Q10 Ji.
 */
const STEMS = ['GIAP', 'AT', 'BINH', 'DINH', 'MAU', 'KY', 'CANH', 'TAN', 'NHAM', 'QUY'] as const;
const BRANCHES = [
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
const DIRECTIONAL = ['MAO', 'NGO', 'DAU', 'TY'] as const;
const ORIGINAL_FOUR = [
  { ma: 'THIEN_DUC_HOP', han: '天德合', folio: 'WYG_005-12b', viet: 398 },
  { ma: 'NGUYET_DUC_HOP', han: '月德合', folio: 'WYG_005-14b', viet: 400 },
  { ma: 'THIEN_XA', han: '天赦', folio: 'WYG_005-20b', viet: 407 },
  { ma: 'THIEN_NGUYEN', han: '天願', folio: 'WYG_005-23b', viet: 411 },
] as const;

export type KetQuaNguonQ5PC31 = 'KHOP_DIEU_KIEN' | 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';

export interface ChungCuQ5PC31NguonNgayApi {
  ngayDanSu: string;
  muiGio: string;
  maKhoan: 'Q10:PHO_CHU_31';
  chiThangTheoTiet: string;
  canChiNgay: { can: string; chi: string };
  cacYeuTo: readonly {
    ma: string;
    tenGoc: string;
    folioHanQ5: string;
    trangVietQ5: number;
    coPhepDocNgayNguonQ5: boolean;
    ketQuaDieuKien: KetQuaNguonQ5PC31;
  }[];
  tinhTrangPhepDongHoi: 'CHUA_XAC_DINH_Y_NGHIA_DUC_HOP_CUNG_XA_NGUYEN_TU_Q10';
  duocXacNhanDongHoiTheoQ10: false;
  duocBoTatCaKy: false;
  duocKetLuanNgay: false;
  phamVi: 'Q5_BON_YEU_TO_NGUON_Q10_PC31_CHUA_KHOA_DONG_HOI';
}

export function kiemTraQ5PC31NguonNgay(
  value: unknown,
  ngayDanSu: string,
  muiGio: string,
): value is ChungCuQ5PC31NguonNgayApi {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
  const row = value as Partial<ChungCuQ5PC31NguonNgayApi>;
  if (
    row.ngayDanSu !== ngayDanSu ||
    row.muiGio !== muiGio ||
    row.maKhoan !== 'Q10:PHO_CHU_31' ||
    !BRANCHES.some((x) => x === row.chiThangTheoTiet) ||
    !row.canChiNgay ||
    !STEMS.some((x) => x === row.canChiNgay?.can) ||
    !BRANCHES.some((x) => x === row.canChiNgay?.chi) ||
    !Array.isArray(row.cacYeuTo) ||
    row.cacYeuTo.length !== 4 ||
    row.tinhTrangPhepDongHoi !== 'CHUA_XAC_DINH_Y_NGHIA_DUC_HOP_CUNG_XA_NGUYEN_TU_Q10' ||
    row.duocXacNhanDongHoiTheoQ10 !== false ||
    row.duocBoTatCaKy !== false ||
    row.duocKetLuanNgay !== false ||
    row.phamVi !== 'Q5_BON_YEU_TO_NGUON_Q10_PC31_CHUA_KHOA_DONG_HOI'
  )
    return false;

  const firstDayReadable = !DIRECTIONAL.some((x) => x === row.chiThangTheoTiet);
  return row.cacYeuTo.every((item, index) => {
    const original = ORIGINAL_FOUR[index]!;
    const readable = index !== 0 || firstDayReadable;
    return (
      item?.ma === original.ma &&
      item.tenGoc === original.han &&
      item.folioHanQ5 === original.folio &&
      item.trangVietQ5 === original.viet &&
      item.coPhepDocNgayNguonQ5 === readable &&
      ['CHUA_DU_CHUNG_CU', 'KHOP_DIEU_KIEN', 'KHONG_KHOP_DIEU_KIEN'].includes(
        item.ketQuaDieuKien,
      ) &&
      (readable || item.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU')
    );
  });
}
