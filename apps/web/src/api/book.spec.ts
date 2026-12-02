import { afterEach, describe, expect, it, vi } from 'vitest';
import { DUONG_DAN } from '../routes';

import { layDanhMucDungSuQ11, layDanhMucHiepKy, layKiemKeCodeNguonQ11 } from './book';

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
          maMucNguon: 'Q11:SECTION_' + String(i + 1).padStart(2, '0'),
          tieuDeHan: 'Mục nguồn ' + (i + 1),
          tenHan: 'Nguồn ' + (i + 1),
          trangHanMoDau: '6a',
          coVerticalHienTai: i < 38,
          ...(i < 38
            ? {
                maVerticalHienTai: Object.keys(DUONG_DAN).filter(
                  (key) =>
                    !['TRANG_CHU', 'LICH', 'LICH_NGAY', 'CHON_NGAY', 'TRA_CUU'].includes(key),
                )[i],
              }
            : {}),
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

  it('một endpoint kiểm kê code Q11, không giả số rule thành độ phủ sách hay ngày tốt', async () => {
    const makeAudit = () => ({
      quyen: 11,
      phamVi: 'KIEM_KE_CODE_SOURCE_ONLY_KHONG_PHAI_DO_PHU_SACH_HAY_NGAY_TOT',
      soMuc: 73,
      soMucCoCrosswalk: 38,
      soMucChuaCrosswalk: 35,
      soRuleTongTrongCode: 2,
      soRuleQ11GocDaKhoaTrongCode: 1,
      soRuleCoPhepDocTrongCode: 1,
      soRuleChuaPhepDocTrongCode: 0,
      soRuleKhongThuocQ11GocTrongCode: 1,
      q10: {
        soKhoanGoc: 31,
        soKhoanDaCoOracleDayDu: 0,
        maKhoanBiChanNguon: ['Q10:PHO_CHU_23', 'Q10:PHO_CHU_30', 'Q10:PHO_CHU_31'],
      },
      muc: Array.from({ length: 73 }, (_, i) => ({
        so: i + 1,
        maMucNguon: 'Q11:SECTION_' + String(i + 1).padStart(2, '0'),
        tenHan: 'SAMPLE_SOURCE_TITLE',
        coCrosswalk: i < 38,
        soRuleTrongCode: i === 0 ? 2 : 0,
        soRuleCoNguonQ11DaKhoaTrongCode: i === 0 ? 1 : 0,
        soRuleCoPhepDocTrongCode: i === 0 ? 1 : 0,
        soRuleChuaPhepDocTrongCode: 0,
        soRuleKhongThuocNguonQ11TrongCode: i === 0 ? 1 : 0,
        trangThai: i < 38 ? 'CO_CROSSWALK_CHUA_DU_73_MUC_ORACLE' : 'CHUA_CO_CROSSWALK',
      })),
    });
    const fetchMock = vi.fn().mockResolvedValue({ ok: true, json: async () => makeAudit() });
    vi.stubGlobal('fetch', fetchMock);
    const result = await layKiemKeCodeNguonQ11();
    expect(result.soRuleCoPhepDocTrongCode).toBe(1);
    expect(result.muc).toHaveLength(73);
    expect(result.q10.maKhoanBiChanNguon).toContain('Q10:PHO_CHU_23');
    expect(result.q10.maKhoanBiChanNguon).toContain('Q10:PHO_CHU_31');
    expect(result).not.toHaveProperty('ngayTot');
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(fetchMock.mock.calls[0]?.[0]).toBe('/book/volumes/11/code-evidence-audit');
  });

  it('không chấp nhận đảo thứ tự Q11 hoặc kiểm kê code mâu thuẫn nguồn', async () => {
    const response = {
      quyen: 11,
      phamVi: 'KIEM_KE_CODE_SOURCE_ONLY_KHONG_PHAI_DO_PHU_SACH_HAY_NGAY_TOT',
      soMuc: 73,
      soMucCoCrosswalk: 0,
      soMucChuaCrosswalk: 73,
      soRuleTongTrongCode: 0,
      soRuleQ11GocDaKhoaTrongCode: 0,
      soRuleCoPhepDocTrongCode: 0,
      soRuleChuaPhepDocTrongCode: 0,
      soRuleKhongThuocQ11GocTrongCode: 0,
      q10: { soKhoanGoc: 31, soKhoanDaCoOracleDayDu: 0, maKhoanBiChanNguon: [] },
      muc: Array.from({ length: 73 }, (_, i) => ({
        so: i + 1,
        maMucNguon: 'Q11:SECTION_' + String(i + 1).padStart(2, '0'),
        coCrosswalk: false,
        soRuleTrongCode: 0,
        soRuleCoNguonQ11DaKhoaTrongCode: 0,
        soRuleCoPhepDocTrongCode: 0,
        soRuleChuaPhepDocTrongCode: 0,
        soRuleKhongThuocNguonQ11TrongCode: 0,
        trangThai: 'CHUA_CO_CROSSWALK',
      })),
    };
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, json: async () => response }));
    response.muc[0]!.maMucNguon = 'Q11:SECTION_02';
    await expect(layKiemKeCodeNguonQ11()).rejects.toThrow('không khớp');
    response.muc[0]!.maMucNguon = 'Q11:SECTION_01';
    response.soRuleCoPhepDocTrongCode = 1;
    await expect(layKiemKeCodeNguonQ11()).rejects.toThrow('không khớp');
  });

  it('hiển thị lỗi HTTP thật', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 503 }));
    await expect(layDanhMucHiepKy()).rejects.toThrow('HTTP 503');
  });
});

describe('D6 Q11 public catalog ingress rejects fabricated source identities before UI', () => {
  const nav = new Set(['TRANG_CHU', 'LICH', 'LICH_NGAY', 'CHON_NGAY', 'TRA_CUU']);
  const verticals = Object.keys(DUONG_DAN).filter((key) => !nav.has(key));
  const good = () => ({
    quyen: 11,
    loai: 'MUC_LUC_NGUON_KHONG_PHAI_RULE_CHON_NGAY',
    soMuc: 73,
    soMucCoVertical: 38,
    soMucChuaCoVertical: 35,
    muc: Array.from({ length: 73 }, (_, i) => ({
      so: i + 1,
      maMucNguon: 'Q11:SECTION_' + String(i + 1).padStart(2, '0'),
      tieuDeHan: 'Bản mục nguyên thư ' + (i + 1),
      tenHan: 'Nguồn nguyên thư ' + (i + 1),
      trangHanMoDau: '6a',
      coVerticalHienTai: i < 38,
      maVerticalHienTai: i < 38 ? verticals[i] : undefined,
    })),
  });

  it('accepts one exact structural catalog while preserving 35 source-only headings', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, json: async () => good() }));
    const data = await layDanhMucDungSuQ11();
    expect(data.muc).toHaveLength(73);
    expect(data.muc.filter((row) => row.coVerticalHienTai)).toHaveLength(38);
    expect(data.muc.filter((row) => !row.coVerticalHienTai)).toHaveLength(35);
  });

  it('rejects fake row IDs, duplicated/unknown routes, false flags, invalid source page and counts', async () => {
    const mutators: Array<(x: ReturnType<typeof good>) => void> = [
      (x) => {
        x.muc[4]!.maMucNguon = 'Q11:SECTION_01';
      },
      (x) => {
        x.muc[1]!.maVerticalHienTai = verticals[0];
      },
      (x) => {
        x.muc[1]!.maVerticalHienTai = 'FORGED_ROUTE';
      },
      (x) => {
        x.muc[1]!.coVerticalHienTai = false;
      },
      (x) => {
        x.muc[0]!.trangHanMoDau = 'WYG_011-6a';
      },
      (x) => {
        x.muc[0]!.tenHan = '';
      },
      (x) => {
        x.soMucCoVertical = 37;
        x.soMucChuaCoVertical = 36;
      },
      (x) => {
        Object.assign(x, { muc: { length: 73 } });
      },
    ];
    for (const mutate of mutators) {
      const bad = good();
      mutate(bad);
      vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, json: async () => bad }));
      await expect(layDanhMucDungSuQ11()).rejects.toThrow();
    }
  });
});
