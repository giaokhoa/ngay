/** Cổng metadata triển khai CODE, KHÔNG là độ phủ câu nguyên sách hay Nên/Kị theo ngày. */
export interface DongKiemKeCodeNguonQ11Api {
  maMucNguon: string;
  tenHan: string;
  so: number;
  coCrosswalk: boolean;
  soRuleTrongCode: number;
  soRuleCoNguonQ11DaKhoaTrongCode: number;
  soRuleCoPhepDocTrongCode: number;
  soRuleChuaPhepDocTrongCode: number;
  soRuleKhongThuocNguonQ11TrongCode: number;
  trangThai: 'CHUA_CO_CROSSWALK' | 'CO_CROSSWALK_CHUA_DU_73_MUC_ORACLE';
}

export interface KiemKeCodeNguonQ10Q11Api {
  quyen: 11;
  phamVi: 'KIEM_KE_CODE_SOURCE_ONLY_KHONG_PHAI_DO_PHU_SACH_HAY_NGAY_TOT';
  soMuc: 73;
  soMucCoCrosswalk: number;
  soMucChuaCrosswalk: number;
  soRuleTongTrongCode: number;
  soRuleQ11GocDaKhoaTrongCode: number;
  soRuleCoPhepDocTrongCode: number;
  soRuleChuaPhepDocTrongCode: number;
  soRuleKhongThuocQ11GocTrongCode: number;
  q10: {
    soKhoanGoc: 31;
    soKhoanDaCoOracleDayDu: number;
    maKhoanBiChanNguon: readonly string[];
  };
  muc: readonly DongKiemKeCodeNguonQ11Api[];
}

/**
 * Public source-implementation audit. No personal data, no internal rule
 * bodies or source oracle admission, and no percentages for the book.
 */
export async function layKiemKeCodeNguonQ11(
  signal?: AbortSignal,
): Promise<KiemKeCodeNguonQ10Q11Api> {
  const response = await fetch('/book/volumes/11/code-evidence-audit', { signal });
  if (!response.ok) throw new Error(`Không tải được kiểm kê code Q11 (HTTP ${response.status})`);
  const data = (await response.json()) as KiemKeCodeNguonQ10Q11Api;
  if (
    data.quyen !== 11 ||
    data.phamVi !== 'KIEM_KE_CODE_SOURCE_ONLY_KHONG_PHAI_DO_PHU_SACH_HAY_NGAY_TOT' ||
    data.soMuc !== 73 ||
    data.muc?.length !== 73 ||
    data.soMucCoCrosswalk + data.soMucChuaCrosswalk !== 73 ||
    data.soRuleQ11GocDaKhoaTrongCode + data.soRuleKhongThuocQ11GocTrongCode !==
      data.soRuleTongTrongCode ||
    data.soRuleCoPhepDocTrongCode + data.soRuleChuaPhepDocTrongCode !==
      data.soRuleQ11GocDaKhoaTrongCode ||
    data.q10?.soKhoanGoc !== 31 ||
    !Number.isInteger(data.q10.soKhoanDaCoOracleDayDu) ||
    data.q10.soKhoanDaCoOracleDayDu < 0 ||
    data.q10.soKhoanDaCoOracleDayDu > 31 ||
    !Array.isArray(data.q10.maKhoanBiChanNguon) ||
    data.muc.some(
      (row, i) =>
        row.so !== i + 1 ||
        row.maMucNguon !== `Q11:SECTION_${String(i + 1).padStart(2, '0')}` ||
        row.soRuleCoNguonQ11DaKhoaTrongCode + row.soRuleKhongThuocNguonQ11TrongCode !==
          row.soRuleTrongCode ||
        row.soRuleCoPhepDocTrongCode + row.soRuleChuaPhepDocTrongCode !==
          row.soRuleCoNguonQ11DaKhoaTrongCode ||
        row.coCrosswalk !== (row.trangThai === 'CO_CROSSWALK_CHUA_DU_73_MUC_ORACLE'),
    )
  ) {
    throw new Error('Kiểm kê code Q11 không khớp 73 mục và các phân hoạch nguồn');
  }
  return data;
}

/** Cùng một tác phẩm Hiệp Kỷ, trạng thái nguồn lấy từ registry API. */
export interface QuyenCongKhaiApi {
  quyen: number;
  tenPhanHan: string;
  nhomMa: string;
  nhomViet: string;
  nhomHan: string;
  tapViet: 1 | 2;
  trangThaiKiemChung: 'CHUA_IMPLEMENT' | 'ORACLE_MOT_PHAN' | 'ORACLE_DAY_DU';
  phamViOracle?: string;
  nguonHan: 'KANRIPO_WYG' | 'WIKISOURCE_WYG_FALLBACK';
}
export interface NhomQuyenCongKhaiApi {
  ma: string;
  tenViet: string;
  tenHan: string;
  tuQuyen: number;
  denQuyen: number;
}
export interface DanhMucSachApi {
  tacPham: '欽定協紀辨方書';
  banChung: 'VIET_TAP_1_2_DOI_CHIEU_HAN_WYG';
  soQuyen: 36;
  soQuyenOracleMotPhan: number;
  soQuyenChuaImplement: number;
  soQuyenOracleDayDu: number;
  nhom: readonly NhomQuyenCongKhaiApi[];
  quyen: readonly QuyenCongKhaiApi[];
  nguonHanKanripoRevision: string;
  nguonHanQ14FallbackRevision?: string;
}

/** Mục lục Hán Q11 là dữ liệu nghiên cứu, không phải kết luận chọn ngày. */
export interface MucDungSuQ11Api {
  so: number;
  maMucNguon: string;
  tieuDeHan: string;
  tenHan: string;
  trangHanMoDau: string;
  coVerticalHienTai: boolean;
  maVerticalHienTai?: string;
}

export interface DanhMucDungSuQ11Api {
  quyen: 11;
  loai: 'MUC_LUC_NGUON_KHONG_PHAI_RULE_CHON_NGAY';
  soMuc: number;
  soMucCoVertical: number;
  soMucChuaCoVertical: number;
  muc: readonly MucDungSuQ11Api[];
}

export async function layDanhMucDungSuQ11(signal?: AbortSignal): Promise<DanhMucDungSuQ11Api> {
  const response = await fetch('/book/volumes/11/sections', { signal });
  if (!response.ok) throw new Error(`Không tải được mục lục Q11 (HTTP ${response.status})`);
  const data = (await response.json()) as DanhMucDungSuQ11Api;
  if (
    data.quyen !== 11 ||
    data.loai !== 'MUC_LUC_NGUON_KHONG_PHAI_RULE_CHON_NGAY' ||
    data.soMuc !== 73 ||
    data.muc?.length !== 73 ||
    data.soMucCoVertical + data.soMucChuaCoVertical !== 73 ||
    data.muc.filter((m) => m.coVerticalHienTai).length !== data.soMucCoVertical
  )
    throw new Error('Mục lục Q11 không khớp 73 sections nguyên thư');
  return data;
}

export async function layDanhMucHiepKy(signal?: AbortSignal): Promise<DanhMucSachApi> {
  const response = await fetch('/book/volumes', { signal });
  if (!response.ok) {
    throw new Error(`Không tải được danh mục nguồn (HTTP ${response.status})`);
  }
  const data = (await response.json()) as DanhMucSachApi;
  // Defensive check: public UI does not claim 36 volumes if the API is incomplete.
  if (
    data.soQuyen !== 36 ||
    data.quyen?.length !== 36 ||
    data.nhom?.length !== 12 ||
    data.soQuyenOracleMotPhan + data.soQuyenChuaImplement + data.soQuyenOracleDayDu !== 36 ||
    data.quyen.filter((entry) => entry.trangThaiKiemChung === 'ORACLE_MOT_PHAN').length !==
      data.soQuyenOracleMotPhan ||
    data.quyen.filter((entry) => entry.trangThaiKiemChung === 'CHUA_IMPLEMENT').length !==
      data.soQuyenChuaImplement ||
    data.quyen.filter((entry) => entry.trangThaiKiemChung === 'ORACLE_DAY_DU').length !==
      data.soQuyenOracleDayDu
  ) {
    throw new Error('Danh mục nguồn không khớp phiên bản Hiệp Kỷ đã kiểm');
  }
  return data;
}
