/**
 * Q10 original six-grade day/usage exclusion is a necessary blocker, NOT
 * an eligible-day or good/bad verdict. It must be validated independently
 * of the old legacy TOT labels.
 */
export interface LoaiTruSauDangTheoViecQ10Api {
  maNguon: 'Q10:WYG_010-33b..34a+62a..64a';
  ngayDanSu: string;
  muiGio: string;
  maMucNguonQ11: string;
  lyDoLoTrinhSauDangBiChan: readonly (
    'NGAY_KIEN_PHA_NGOAI_SAU_DANG' | 'KY_CHUYEN_BIET_GAP_DUC_VAN_KY'
  )[];
  nhanToKyChuyenBietTrungNgay: readonly (
    '兵禁' | '大煞' | '血忌' | '歸忌' | '土符' | '地囊' | '往亡' | '天狗' | '血支'
  )[];
  chuyenKyChiViecCon: readonly { nhanToKy: '土符' | '地囊'; viecConHan: '補垣' }[];
  trangThai: 'DA_CHUNG_MINH_NGOAI_DUONG_CAN_SAU_DANG' | 'CHUA_DU_CHUNG_CU_DUOC_DUNG_SAU_DANG';
  duocPhepDungSauDang: false;
  duocPhepBoKyChuyenBiet: false;
  duocKetLuanNgay: false;
}

export function kiemTraLoaiTruSauDangQ10TheoViec(
  row: LoaiTruSauDangTheoViecQ10Api,
  ngayDanSu: string,
  muiGio: string,
  maMucNguonQ11: string,
): boolean {
  if (
    !row ||
    row.maNguon !== 'Q10:WYG_010-33b..34a+62a..64a' ||
    row.ngayDanSu !== ngayDanSu ||
    row.muiGio !== muiGio ||
    row.maMucNguonQ11 !== maMucNguonQ11 ||
    !Array.isArray(row.lyDoLoTrinhSauDangBiChan) ||
    !Array.isArray(row.nhanToKyChuyenBietTrungNgay) ||
    !Array.isArray(row.chuyenKyChiViecCon) ||
    new Set(row.lyDoLoTrinhSauDangBiChan).size !== row.lyDoLoTrinhSauDangBiChan.length ||
    row.lyDoLoTrinhSauDangBiChan.some(
      (x) => !['NGAY_KIEN_PHA_NGOAI_SAU_DANG', 'KY_CHUYEN_BIET_GAP_DUC_VAN_KY'].includes(x),
    ) ||
    row.duocPhepDungSauDang !== false ||
    row.duocPhepBoKyChuyenBiet !== false ||
    row.duocKetLuanNgay !== false ||
    row.trangThai !==
      (row.lyDoLoTrinhSauDangBiChan.length
        ? 'DA_CHUNG_MINH_NGOAI_DUONG_CAN_SAU_DANG'
        : 'CHUA_DU_CHUNG_CU_DUOC_DUNG_SAU_DANG')
  )
    return false;

  const specials = row.nhanToKyChuyenBietTrungNgay;
  const scoped = row.chuyenKyChiViecCon;
  if (
    specials.length > 4 ||
    new Set(specials).size !== specials.length ||
    specials.some(
      (x) => !['兵禁', '大煞', '血忌', '歸忌', '土符', '地囊', '往亡', '天狗', '血支'].includes(x),
    ) ||
    specials.length > 0 !==
      row.lyDoLoTrinhSauDangBiChan.includes('KY_CHUYEN_BIET_GAP_DUC_VAN_KY') ||
    scoped.length > 2 ||
    new Set(scoped.map((x) => x.nhanToKy)).size !== scoped.length ||
    scoped.some((x, i) => x.viecConHan !== '補垣' || x.nhanToKy !== ['土符', '地囊'][i]) ||
    (scoped.length > 0 && maMucNguonQ11 !== 'Q11:SECTION_58')
  )
    return false;
  const wang = new Set(
    [4, 5, 6, 9, 12, 19, 20, 21, 22, 23, 24, 27, 28, 29, 36, 64, 65, 66].map(
      (n) => 'Q11:SECTION_' + String(n).padStart(2, '0'),
    ),
  );
  const earth = new Set(
    [40, 41, 42, 43, 44, 46, 55, 56, 57, 60, 61, 62, 68, 71].map(
      (n) => 'Q11:SECTION_' + String(n).padStart(2, '0'),
    ),
  );
  const allowed = [
    ...(['Q11:SECTION_20', 'Q11:SECTION_21', 'Q11:SECTION_22'].includes(maMucNguonQ11)
      ? ['兵禁', '大煞']
      : []),
    ...(maMucNguonQ11 === 'Q11:SECTION_38' ? ['血忌', '血支'] : []),
    ...(maMucNguonQ11 === 'Q11:SECTION_01' ? ['天狗'] : []),
    ...(['Q11:SECTION_29', 'Q11:SECTION_30'].includes(maMucNguonQ11) ? ['歸忌'] : []),
    ...(earth.has(maMucNguonQ11) ? ['土符', '地囊'] : []),
    ...(wang.has(maMucNguonQ11) ? ['往亡'] : []),
  ];
  return specials.every((factor) => allowed.includes(factor));
}
