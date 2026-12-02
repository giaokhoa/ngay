/**
 * Original Q10 WYG_010-62b..63a / T1 printed pp821–822, matching
 * original Q11 §§20–22 and §38. These are STRICTLY individual source
 * taboo predicates that survive 德合, never whole-day Yi/Ji decisions.
 *
 * The original book gives distinct conditions for 大煞: 赦願 does not
 * coincide with this factor. Do not merge it into the 兵禁 rule.
 */
const SOURCE = [
  {
    factor: '兵禁',
    ids: ['Q11:SECTION_20', 'Q11:SECTION_21', 'Q11:SECTION_22'],
    han: '兵禁忌安撫邊境選將訓兵出師與德合赦願併猶忌',
    folio: '62b',
    viet: 821,
    exception: 'DUC_HOP_XA_NGUYEN_VAN_KY',
  },
  {
    factor: '大煞',
    ids: ['Q11:SECTION_20', 'Q11:SECTION_21', 'Q11:SECTION_22'],
    han: '大煞忌安撫邊境選將訓兵出師與德合併猶忌(赦願不得/與大煞併)',
    folio: '63a',
    viet: 821,
    exception: 'DUC_HOP_VAN_KY_XA_NGUYEN_KHONG_DONG_HOI',
  },
  {
    factor: '血忌',
    ids: ['Q11:SECTION_38'],
    han: '血忌忌針刺與德合赦願併猶忌',
    folio: '63a',
    viet: 822,
    exception: 'DUC_HOP_XA_NGUYEN_VAN_KY',
  },
] as const;

const STATUS = ['KHOP_DIEU_KIEN', 'KHONG_KHOP_DIEU_KIEN', 'CHUA_DU_CHUNG_CU'] as const;
const CONCLUSION = [
  'KHOP_KY_CHUYEN_BIET_NGUON_VAN_GIU_KHI_GAP_DUC',
  'KHONG_KHOP_NHAN_TO_NAY_KHONG_SUY_NGAY_TOT',
  'CHUA_DU_CHUNG_CU_TRON_NGAY',
] as const;

export interface VetKyKhongHoaGiaiQ10Api {
  maMucNguon: string;
  tenHan: string;
  nhanToKy: '兵禁' | '大煞' | '血忌';
  ketQuaMenhDeQ11: (typeof STATUS)[number];
  ketQuaKiemChungQ10: (typeof CONCLUSION)[number];
  folioQ10: '62b' | '63a';
  trangVietQ10: 821 | 822;
  chuHanQ10: string;
  ngoaiLe: 'DUC_HOP_XA_NGUYEN_VAN_KY' | 'DUC_HOP_VAN_KY_XA_NGUYEN_KHONG_DONG_HOI';
  duocPhepPhoChu: false;
  duocKetLuanNgay: false;
}

export interface ChungCuKyKhongHoaGiaiQ10Api {
  ngayDanSu: string;
  phamVi: 'Q10_NHAN_TO_KY_CHUYEN_BIET_GAP_DUC_VAN_GIU_CHUA_CAN_CAT_HUNG';
  bonNhomViecVaBayDieuKien: readonly VetKyKhongHoaGiaiQ10Api[];
  soDieuKienKhop: number;
  soDieuKienKhongKhop: number;
  soDieuKienChuaDuNguon: number;
  duocPhepPhoChu: false;
  duocKetLuanNgay: false;
}

function kiemVet(
  value: unknown,
  expected: (typeof SOURCE)[number],
  id: string,
): value is VetKyKhongHoaGiaiQ10Api {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
  const row = value as Partial<VetKyKhongHoaGiaiQ10Api>;
  const status = row.ketQuaMenhDeQ11;
  const expectedResult =
    status === 'KHOP_DIEU_KIEN'
      ? CONCLUSION[0]
      : status === 'KHONG_KHOP_DIEU_KIEN'
        ? CONCLUSION[1]
        : CONCLUSION[2];
  return (
    row.maMucNguon === id &&
    row.tenHan === HEADINGS[id] &&
    row.nhanToKy === expected.factor &&
    STATUS.some((s) => s === status) &&
    row.ketQuaKiemChungQ10 === expectedResult &&
    row.folioQ10 === expected.folio &&
    row.trangVietQ10 === expected.viet &&
    row.chuHanQ10 === expected.han &&
    row.ngoaiLe === expected.exception &&
    row.duocPhepPhoChu === false &&
    row.duocKetLuanNgay === false
  );
}

const HEADINGS: Readonly<Record<string, string>> = {
  'Q11:SECTION_20': '安撫邊境',
  'Q11:SECTION_21': '選將訓兵',
  'Q11:SECTION_22': '出師',
  'Q11:SECTION_38': '針刺',
};
const ALL_ROWS = SOURCE.flatMap((rule) => rule.ids.map((id) => ({ rule, id })));

/** Full original 7-edge certificate, cross-checks every source identity and count. */
export function kiemTraKyKhongHoaGiaiQ10(
  value: unknown,
  ngayDanSu: string,
): value is ChungCuKyKhongHoaGiaiQ10Api {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
  const row = value as Partial<ChungCuKyKhongHoaGiaiQ10Api>;
  if (
    row.ngayDanSu !== ngayDanSu ||
    row.phamVi !== 'Q10_NHAN_TO_KY_CHUYEN_BIET_GAP_DUC_VAN_GIU_CHUA_CAN_CAT_HUNG' ||
    row.duocPhepPhoChu !== false ||
    row.duocKetLuanNgay !== false ||
    !Array.isArray(row.bonNhomViecVaBayDieuKien) ||
    row.bonNhomViecVaBayDieuKien.length !== 7
  )
    return false;
  const lines = row.bonNhomViecVaBayDieuKien;
  const valid = ALL_ROWS.every((original, i) => kiemVet(lines[i], original.rule, original.id));
  if (!valid) return false;
  return (
    row.soDieuKienKhop === lines.filter((r) => r.ketQuaMenhDeQ11 === STATUS[0]).length &&
    row.soDieuKienKhongKhop === lines.filter((r) => r.ketQuaMenhDeQ11 === STATUS[1]).length &&
    row.soDieuKienChuaDuNguon === lines.filter((r) => r.ketQuaMenhDeQ11 === STATUS[2]).length
  );
}

/** Selected Q11 activity view MUST be an exact subset of a validated day certificate. */
export function kiemTraKyKhongHoaGiaiTheoViecQ10(
  value: unknown,
  maMucNguon: string,
  full?: ChungCuKyKhongHoaGiaiQ10Api,
): value is readonly VetKyKhongHoaGiaiQ10Api[] {
  if (!Array.isArray(value)) return false;
  if (full)
    return (
      JSON.stringify(value) ===
      JSON.stringify(full.bonNhomViecVaBayDieuKien.filter((row) => row.maMucNguon === maMucNguon))
    );
  const expected = ALL_ROWS.filter((x) => x.id === maMucNguon);
  return (
    value.length === expected.length && expected.every((x, i) => kiemVet(value[i], x.rule, x.id))
  );
}
