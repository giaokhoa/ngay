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
