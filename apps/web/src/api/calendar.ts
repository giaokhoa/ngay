/** DTO đúng với public API /calendar, không có kết luận Nên/Kị. */
export interface CanChiLichApi {
  can: string;
  chi: string;
}

export interface DuKienNgayLichApi {
  ngayDanSu: string;
  muiGio: string;
  gioThamChieu: '12:00';
  canChiNgay: CanChiLichApi;
  /** Pure Q1 12-life-stage calculation, NOT a day quality rating. */
  sinhVuongCanNgayTaiChiNgay: string;
  canChiNamTaiGiuaNgay: CanChiLichApi;
  canChiThangTaiGiuaNgay: CanChiLichApi;
  trucTaiGiuaNgay: string;
  tietKhiTrongNgay: readonly string[];
  ngayAmTrongThang: number;
  ngaySoc: string;
  ngayCuoiThangAm: string;
  phamVi: 'DU_KIEN_LICH_PHAP_CHUA_PHO_CHU';
}

export interface DuKienThangLichApi {
  nam: number;
  thang: number;
  muiGio: string;
  ngay: readonly DuKienNgayLichApi[];
  phamVi: 'DU_KIEN_LICH_PHAP_CHUA_PHO_CHU';
}

export async function layDuKienThang(
  nam: number,
  thang: number,
  muiGio = 'Asia/Ho_Chi_Minh',
  signal?: AbortSignal,
): Promise<DuKienThangLichApi> {
  if (
    !Number.isInteger(nam) ||
    nam < 1 ||
    nam > 9999 ||
    !Number.isInteger(thang) ||
    thang < 1 ||
    thang > 12
  ) {
    throw new RangeError('Năm/tháng không hợp lệ');
  }

  const query = new URLSearchParams({ muiGio });
  const response = await fetch(`/calendar/months/${nam}/${thang}?${query.toString()}`, { signal });
  if (!response.ok) {
    const body = (await response.json().catch(() => null)) as { message?: string } | null;
    throw new Error(body?.message ?? `Không tải được lịch tháng (HTTP ${response.status})`);
  }
  return (await response.json()) as DuKienThangLichApi;
}
