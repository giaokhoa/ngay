/** Original Q10 厭對(招摇/) WYG_010-51b..52a; only source Ji of
 * Q11 §27 wedding, §66 fishing, §67 boat travel can be waived.
 * 天願 is explicitly excluded; 子午月月破 is an explicit overriding Ji.
 */
const SOURCE = ['KHOP_DIEU_KIEN', 'KHONG_KHOP_DIEU_KIEN', 'CHUA_DU_CHUNG_CU'];
const FIVE = [
  ['天徳', 'THIEN_DUC'],
  ['月徳', 'NGUYET_DUC'],
  ['天徳合', 'THIEN_DUC_HOP'],
  ['月徳合', 'NGUYET_DUC_HOP'],
  ['天赦', 'THIEN_XA'],
] as const;
const FACTORS: Record<string, { han: '厭對' | '招搖'; code: 'YEM_DOI' | 'CHIEU_DIEU' }> = {
  'Q11:SECTION_27': { han: '厭對', code: 'YEM_DOI' },
  'Q11:SECTION_66': { han: '招搖', code: 'CHIEU_DIEU' },
  'Q11:SECTION_67': { han: '招搖', code: 'CHIEU_DIEU' },
};
export interface NgoaiLeYemDoiChieuDieuQ10Api {
  ngayDanSu: string;
  muiGio: string;
  maMucNguonQ11: string;
  maNguon: 'Q10:WYG_010-51b..52a';
  trangViet: readonly [811];
  chiThangTheoTiet: string;
  chuHanKyNguon: '厭對' | '招搖' | null;
  maYeuToKyNguon: 'YEM_DOI' | 'CHIEU_DIEU' | null;
  ducNguonQ5: readonly {
    chuHanQ11: '天徳' | '月徳' | '天徳合' | '月徳合' | '天赦';
    maYeuToQ5: 'THIEN_DUC' | 'NGUYET_DUC' | 'THIEN_DUC_HOP' | 'NGUYET_DUC_HOP' | 'THIEN_XA';
    ketQuaNguon: 'KHOP_DIEU_KIEN' | 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';
  }[];
  ketQuaThienNguyenQ5: 'KHOP_DIEU_KIEN' | 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';
  coDucHoacXaNguonKhop: boolean;
  ketQuaKyNguyetPhaQ11: 'KHOP_DIEU_KIEN' | 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';
  trangThaiGioiHan:
    | 'KHONG_PHAI_BA_VIEC_NGUON'
    | 'GIAO_TIET_CHUA_KHOA_CA_NGAY'
    | 'THANG_TY_NGO_PHAM_NGUYET_PHA_VAN_KY'
    | 'PHAM_NGUYET_PHA_THEO_Q11_VAN_KY'
    | 'CHUA_KHOA_NGUYET_PHA'
    | 'KHONG_PHAM_NGUYET_PHA_TRON_NGAY';
  ketQuaLaKyQ11: 'KHONG_CO_LA_KY_NAY' | 'KY_GOC_KHOP' | 'KY_GOC_KHONG_KHOP' | 'KY_GOC_CHUA_KHOA';
  phepDieuChinh:
    'KHONG_DU_CAN_CU_BO_KY' | 'GIU_KY_DO_NGUYET_PHA' | 'BO_RIENG_YEM_DOI_HOAC_CHIEU_DIEU';
  duocBoRiengKyYemDoiChieuDieuQ11: boolean;
  duocPhepBoKyKhac: false;
  duocPhepPhoChu: false;
  duocKetLuanNgay: false;
}
export function kiemTraYemDoiChieuDieuNguonQ10(
  p: NgoaiLeYemDoiChieuDieuQ10Api,
  date: string,
  zone: string,
  id: string,
): boolean {
  if (
    !p ||
    p.ngayDanSu !== date ||
    p.muiGio !== zone ||
    p.maMucNguonQ11 !== id ||
    p.maNguon !== 'Q10:WYG_010-51b..52a' ||
    !Array.isArray(p.trangViet) ||
    p.trangViet.join(',') !== '811' ||
    p.duocPhepBoKyKhac !== false ||
    p.duocPhepPhoChu !== false ||
    p.duocKetLuanNgay !== false ||
    !Array.isArray(p.ducNguonQ5) ||
    p.ducNguonQ5.length !== 5 ||
    !SOURCE.includes(p.ketQuaThienNguyenQ5) ||
    !SOURCE.includes(p.ketQuaKyNguyetPhaQ11) ||
    !['KHONG_CO_LA_KY_NAY', 'KY_GOC_KHOP', 'KY_GOC_KHONG_KHOP', 'KY_GOC_CHUA_KHOA'].includes(
      p.ketQuaLaKyQ11,
    )
  )
    return false;
  for (let i = 0; i < 5; i++) {
    const factor = p.ducNguonQ5[i]!;
    if (
      factor.chuHanQ11 !== FIVE[i]![0] ||
      factor.maYeuToQ5 !== FIVE[i]![1] ||
      !SOURCE.includes(factor.ketQuaNguon)
    )
      return false;
  }
  const matched = p.ducNguonQ5.some((x) => x.ketQuaNguon === 'KHOP_DIEU_KIEN');
  if (p.coDucHoacXaNguonKhop !== matched) return false;
  const expected = FACTORS[id];
  if (p.chuHanKyNguon !== (expected?.han ?? null) || p.maYeuToKyNguon !== (expected?.code ?? null))
    return false;
  const validStatus = [
    'KHONG_PHAI_BA_VIEC_NGUON',
    'GIAO_TIET_CHUA_KHOA_CA_NGAY',
    'THANG_TY_NGO_PHAM_NGUYET_PHA_VAN_KY',
    'PHAM_NGUYET_PHA_THEO_Q11_VAN_KY',
    'CHUA_KHOA_NGUYET_PHA',
    'KHONG_PHAM_NGUYET_PHA_TRON_NGAY',
  ];
  if (!validStatus.includes(p.trangThaiGioiHan)) return false;
  if (!expected && p.trangThaiGioiHan !== 'KHONG_PHAI_BA_VIEC_NGUON') return false;
  if (expected && p.trangThaiGioiHan === 'KHONG_PHAI_BA_VIEC_NGUON') return false;
  if (
    ['TY', 'NGO'].includes(p.chiThangTheoTiet) &&
    expected &&
    p.trangThaiGioiHan !== 'THANG_TY_NGO_PHAM_NGUYET_PHA_VAN_KY' &&
    p.trangThaiGioiHan !== 'GIAO_TIET_CHUA_KHOA_CA_NGAY'
  )
    return false;
  if (
    p.trangThaiGioiHan === 'PHAM_NGUYET_PHA_THEO_Q11_VAN_KY' &&
    p.ketQuaKyNguyetPhaQ11 !== 'KHOP_DIEU_KIEN'
  )
    return false;
  if (
    p.trangThaiGioiHan === 'CHUA_KHOA_NGUYET_PHA' &&
    p.ketQuaKyNguyetPhaQ11 !== 'CHUA_DU_CHUNG_CU'
  )
    return false;
  if (
    p.trangThaiGioiHan === 'KHONG_PHAM_NGUYET_PHA_TRON_NGAY' &&
    p.ketQuaKyNguyetPhaQ11 !== 'KHONG_KHOP_DIEU_KIEN'
  )
    return false;
  const waive =
    Boolean(expected) &&
    matched &&
    p.ketQuaLaKyQ11 === 'KY_GOC_KHOP' &&
    p.trangThaiGioiHan === 'KHONG_PHAM_NGUYET_PHA_TRON_NGAY';
  const blocked =
    expected &&
    ['THANG_TY_NGO_PHAM_NGUYET_PHA_VAN_KY', 'PHAM_NGUYET_PHA_THEO_Q11_VAN_KY'].includes(
      p.trangThaiGioiHan,
    );
  const result = waive
    ? 'BO_RIENG_YEM_DOI_HOAC_CHIEU_DIEU'
    : blocked
      ? 'GIU_KY_DO_NGUYET_PHA'
      : 'KHONG_DU_CAN_CU_BO_KY';
  return p.duocBoRiengKyYemDoiChieuDieuQ11 === waive && p.phepDieuChinh === result;
}
