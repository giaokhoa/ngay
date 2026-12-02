/** Q10 Hán WYG_010-34b..36a: actual Thu-day source priority, never a verdict. */
export interface ThuNhatChuDaoQ10Api {
  ngayDanSu: string;
  muiGio: string;
  maMucNguonQ11: string;
  maNguon: 'Q10:WYG_010-34b..36a';
  trangViet: readonly [794, 795, 796];
  trangHan: readonly ['34b', '35a', '35b', '36a'];
  chiThangTheoTiet: string;
  trucTaiGiuaNgay: string;
  trangThai:
    | 'KHONG_PHAI_NGAY_THU'
    | 'THU_GIAO_TIET_CHUA_CHUNG_MINH_CA_NGAY'
    | 'THU_THEO_KIEP_SAT'
    | 'THU_THEO_NGUYET_HINH'
    | 'THU_CO_DAI_THOI_CON_DUC_NGOAI_LE'
    | 'THU_THIN_MUI_CAN_DUC_NGOAI_LE';
  nhanToChuDao: '劫煞' | '月刑' | '大時' | null;
  ketQuaNhanToTheoViec:
    | 'NHAN_TO_Q11_KHOP_KY_GOC'
    | 'NHAN_TO_Q11_KHONG_KHOP'
    | 'CHUA_DU_CHUNG_CU_Q11'
    | 'NGUYEN_MUC_Q11_KHONG_CO_NHAN_TO_KY_NAY'
    | 'KHONG_DU_DIEU_KIEN_XET_NHAN_TO';
  soLanNhanToTrongKyGocQ11: number;
  ducNguonQ5: null | {
    chuHanQ11: '月徳合' | '月徳';
    trangVietQ5: 400 | 395;
    maYeuToQ5: 'NGUYET_DUC_HOP' | 'NGUYET_DUC';
    ketQuaMenhDeQ5: 'KHOP_DIEU_KIEN' | 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';
    nhanDinhQ10:
      | 'DA_KHOA_GAP_DUC_CHO_QUY_TAC_THU_KHONG_DONG_CHU_NEN_KY'
      | 'KHONG_GAP_DUC_NGUON_THEO_NGAY_THU'
      | 'CHUA_KHOA_DUC_THEO_NGAY_THU';
    duocPhepGhiNenKy: false;
  };
  duocKichHoatQuyTacThuKhongDongChuNenKy: boolean;
  daXacDinhHangSauDang: false;
  daKhoaNgoaiLeDuc: false;
  duocPhepGhiNenKy: false;
  duocKetLuanNgay: false;
}

const month: Readonly<
  Record<string, readonly [ThuNhatChuDaoQ10Api['trangThai'], ThuNhatChuDaoQ10Api['nhanToChuDao']]>
> = {
  DAN: ['THU_THEO_KIEP_SAT', '劫煞'],
  MAO: ['THU_THEO_NGUYET_HINH', '月刑'],
  THIN: ['THU_THIN_MUI_CAN_DUC_NGOAI_LE', null],
  TI: ['THU_THEO_KIEP_SAT', '劫煞'],
  NGO: ['THU_CO_DAI_THOI_CON_DUC_NGOAI_LE', '大時'],
  MUI: ['THU_THIN_MUI_CAN_DUC_NGOAI_LE', null],
  THAN: ['THU_THEO_KIEP_SAT', '劫煞'],
  DAU: ['THU_CO_DAI_THOI_CON_DUC_NGOAI_LE', '大時'],
  TUAT: ['THU_THEO_NGUYET_HINH', '月刑'],
  HOI: ['THU_THEO_KIEP_SAT', '劫煞'],
  TY: ['THU_CO_DAI_THOI_CON_DUC_NGOAI_LE', '大時'],
  SUU: ['THU_THEO_NGUYET_HINH', '月刑'],
};

export function kiemTraNguonThuNhatChuDaoQ10(
  row: ThuNhatChuDaoQ10Api,
  date: string,
  tz: string,
  id: string,
): boolean {
  if (
    !row ||
    row.ngayDanSu !== date ||
    row.muiGio !== tz ||
    row.maMucNguonQ11 !== id ||
    row.maNguon !== 'Q10:WYG_010-34b..36a' ||
    !Array.isArray(row.trangViet) ||
    row.trangViet.join(',') !== '794,795,796' ||
    !Array.isArray(row.trangHan) ||
    row.trangHan.join(',') !== '34b,35a,35b,36a' ||
    !Object.prototype.hasOwnProperty.call(month, row.chiThangTheoTiet) ||
    typeof row.trucTaiGiuaNgay !== 'string' ||
    !Number.isInteger(row.soLanNhanToTrongKyGocQ11) ||
    row.soLanNhanToTrongKyGocQ11 < 0 ||
    row.soLanNhanToTrongKyGocQ11 > 1 ||
    row.daXacDinhHangSauDang !== false ||
    row.daKhoaNgoaiLeDuc !== false ||
    row.duocPhepGhiNenKy !== false ||
    row.duocKetLuanNgay !== false
  )
    return false;

  const key =
    row.trangThai === 'THU_CO_DAI_THOI_CON_DUC_NGOAI_LE'
      ? row.chiThangTheoTiet === 'DAU'
        ? (['月徳', 'NGUYET_DUC', 395] as const)
        : (['月徳合', 'NGUYET_DUC_HOP', 400] as const)
      : null;
  const virtue = row.ducNguonQ5;
  if (key === null) {
    if (virtue !== null || row.duocKichHoatQuyTacThuKhongDongChuNenKy !== false) return false;
  } else {
    if (
      !virtue ||
      virtue.chuHanQ11 !== key[0] ||
      virtue.maYeuToQ5 !== key[1] ||
      virtue.trangVietQ5 !== key[2] ||
      virtue.duocPhepGhiNenKy !== false ||
      !['KHOP_DIEU_KIEN', 'KHONG_KHOP_DIEU_KIEN', 'CHUA_DU_CHUNG_CU'].includes(
        virtue.ketQuaMenhDeQ5,
      ) ||
      virtue.nhanDinhQ10 !==
        (virtue.ketQuaMenhDeQ5 === 'KHOP_DIEU_KIEN'
          ? 'DA_KHOA_GAP_DUC_CHO_QUY_TAC_THU_KHONG_DONG_CHU_NEN_KY'
          : virtue.ketQuaMenhDeQ5 === 'KHONG_KHOP_DIEU_KIEN'
            ? 'KHONG_GAP_DUC_NGUON_THEO_NGAY_THU'
            : 'CHUA_KHOA_DUC_THEO_NGAY_THU') ||
      row.duocKichHoatQuyTacThuKhongDongChuNenKy !== (virtue.ketQuaMenhDeQ5 === 'KHOP_DIEU_KIEN')
    )
      return false;
  }
  const exists = month[row.chiThangTheoTiet]!;
  let factor: ThuNhatChuDaoQ10Api['nhanToChuDao'] = null;
  if (row.trangThai === 'THU_GIAO_TIET_CHUA_CHUNG_MINH_CA_NGAY') {
    if (row.nhanToChuDao !== null) return false;
  } else if (row.trucTaiGiuaNgay === 'THU') {
    if (row.trangThai !== exists[0] || row.nhanToChuDao !== exists[1]) return false;
    factor = row.nhanToChuDao;
  } else if (row.trangThai !== 'KHONG_PHAI_NGAY_THU' || row.nhanToChuDao !== null) return false;

  if (!factor)
    return (
      row.soLanNhanToTrongKyGocQ11 === 0 &&
      row.ketQuaNhanToTheoViec === 'KHONG_DU_DIEU_KIEN_XET_NHAN_TO'
    );

  return row.soLanNhanToTrongKyGocQ11 === 0
    ? row.ketQuaNhanToTheoViec === 'NGUYEN_MUC_Q11_KHONG_CO_NHAN_TO_KY_NAY'
    : ['NHAN_TO_Q11_KHOP_KY_GOC', 'NHAN_TO_Q11_KHONG_KHOP', 'CHUA_DU_CHUNG_CU_Q11'].includes(
        row.ketQuaNhanToTheoViec,
      );
}
