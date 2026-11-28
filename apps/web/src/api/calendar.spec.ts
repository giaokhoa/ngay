import { afterEach, describe, expect, it, vi } from 'vitest';

import { layDuKienThang } from './calendar';

afterEach(() => vi.unstubAllGlobals());

describe('API lịch tháng không DOB và không có xếp loại', () => {
  it('một request tháng qua đường proxy /calendar, giữ timezone', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        nam: 2026,
        thang: 11,
        muiGio: 'Asia/Ho_Chi_Minh',
        ngay: [],
        phamVi: 'DU_KIEN_LICH_PHAP_CHUA_PHO_CHU',
      }),
    });
    vi.stubGlobal('fetch', fetchMock);

    const result = await layDuKienThang(2026, 11);
    expect(result.phamVi).toBe('DU_KIEN_LICH_PHAP_CHUA_PHO_CHU');
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(fetchMock.mock.calls[0]?.[0]).toBe('/calendar/months/2026/11?muiGio=Asia%2FHo_Chi_Minh');
  });

  it('không gọi API khi năm/tháng không hợp lệ', async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);

    await expect(layDuKienThang(2026, 13)).rejects.toThrow('Năm/tháng không hợp lệ');
    await expect(layDuKienThang(0, 1)).rejects.toThrow('Năm/tháng không hợp lệ');
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('bảo toàn lỗi HTTP để giao diện báo không tải được', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: false,
        status: 503,
        json: async () => ({ message: 'Chưa kết nối API' }),
      }),
    );
    await expect(layDuKienThang(2026, 11)).rejects.toThrow('Chưa kết nối API');
  });
});
