import { afterEach, describe, expect, it, vi } from 'vitest';

import { layDanhMucDungSuQ11, layDanhMucHiepKy } from './book';

afterEach(() => vi.unstubAllGlobals());

describe('Public book catalog API client', () => {
  it('một request chỉ lấy registry đã pin, không gọi internal knowledge', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        soQuyen: 36,
        soQuyenOracleMotPhan: 23,
        soQuyenChuaImplement: 13,
        soQuyenOracleDayDu: 0,
        nhom: Array.from({ length: 12 }, (_, i) => ({ ma: String(i) })),
        quyen: Array.from({ length: 36 }, (_, i) => ({
          quyen: i + 1,
          trangThaiKiemChung: i < 23 ? 'ORACLE_MOT_PHAN' : 'CHUA_IMPLEMENT',
        })),
      }),
    });
    vi.stubGlobal('fetch', fetchMock);

    const data = await layDanhMucHiepKy();
    expect(data.soQuyen).toBe(36);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(fetchMock.mock.calls[0]?.[0]).toBe('/book/volumes');
  });

  it('không được công bố một quyển full oracle khi data lệch', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({ soQuyen: 36, soQuyenOracleDayDu: 1, nhom: [], quyen: [] }),
      }),
    );
    await expect(layDanhMucHiepKy()).rejects.toThrow(/không khớp/);
  });

  it('tra 73 section Q11 qua đúng một endpoint, không giả thành 73 tools', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        quyen: 11,
        loai: 'MUC_LUC_NGUON_KHONG_PHAI_RULE_CHON_NGAY',
        soMuc: 73,
        soMucCoVertical: 38,
        soMucChuaCoVertical: 35,
        muc: Array.from({ length: 73 }, (_, i) => ({
          so: i + 1,
          coVerticalHienTai: i < 38,
        })),
      }),
    });
    vi.stubGlobal('fetch', fetchMock);
    const result = await layDanhMucDungSuQ11();
    expect(result.soMuc).toBe(73);
    expect(fetchMock.mock.calls[0]?.[0]).toBe('/book/volumes/11/sections');
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it('không chấp nhận Q11 payload đếm 73 nhưng thực tế thiếu section', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({
          quyen: 11,
          loai: 'MUC_LUC_NGUON_KHONG_PHAI_RULE_CHON_NGAY',
          soMuc: 73,
          soMucCoVertical: 38,
          soMucChuaCoVertical: 35,
          muc: [],
        }),
      }),
    );
    await expect(layDanhMucDungSuQ11()).rejects.toThrow(/không khớp/);
  });

  it('hiển thị lỗi HTTP thật', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 503 }));
    await expect(layDanhMucHiepKy()).rejects.toThrow('HTTP 503');
  });
});
