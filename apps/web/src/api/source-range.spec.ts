import { afterEach, describe, expect, it, vi } from 'vitest';
import { layChungCuNguonQ11TheoKhoang } from './source-range';

const id = 'Q11:SECTION_51';
const from = '2026-11-28';
const to = '2026-11-30';
const tz = 'Asia/Ho_Chi_Minh';

function sourceResult(use = id) {
  return {
    maMucNguon: use,
    tenHan: '開市',
    muiGio: tz,
    tuNgay: from,
    denNgay: to,
    soNgay: 3,
    phamVi: 'CHUNG_CU_NGUON_THEO_VIEC_KHONG_TUYEN_NGAY',
    trangThaiKetLuan: 'CHUA_DU_CHUNG_CU_KET_LUAN_THEO_SACH',
    duocKetLuanNgay: false,
    ngayDaDuocChon: [],
    theoNgay: ['2026-11-28', '2026-11-29', '2026-11-30'].map((ngayDanSu, i) => ({
      ngayDanSu,
      soDieuKienNenNguonKhop: i,
      soDieuKienKyNguonKhop: i + 1,
      lyDoChan: ['Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE'],
      duocKetLuanNgay: false,
    })),
  };
}
function mockFetch(result: unknown) {
  const spy = vi.fn(async (...args: unknown[]) => ({
    ok: args.length > 0,
    json: async () => result,
  }));
  vi.stubGlobal('fetch', spy);
  return spy;
}
afterEach(() => vi.unstubAllGlobals());

describe('D5 J1↔J2 one common Q11 source-date range API', () => {
  it('accepts unranked source witnesses, preserves exact dates/endpoint, and no DOB', async () => {
    const fetcher = mockFetch(sourceResult());
    const result = await layChungCuNguonQ11TheoKhoang(id, from, to);
    expect(result.ngayDaDuocChon).toEqual([]);
    expect(result.duocKetLuanNgay).toBe(false);
    expect(result.theoNgay.map((x) => x.ngayDanSu)).toEqual([
      '2026-11-28',
      '2026-11-29',
      '2026-11-30',
    ]);
    const url = fetcher.mock.calls[0]![0] as string;
    expect(url).toContain('/book/volumes/11/activity-source-range?');
    expect(url).toContain('maMucNguon=Q11%3ASECTION_51');
    expect(url).toContain('tuNgay=2026-11-28');
    expect(url).not.toContain('namSinh');
    expect(result).not.toHaveProperty('xepLoai');
    expect(result).not.toHaveProperty('ngayTot');
  });

  it('blocks malformed dates and crossing months before making network request', async () => {
    const fetcher = mockFetch(sourceResult());
    for (const [use, start, end] of [
      ['Q11:SECTION_00', from, to],
      ['Q11:SECTION_74', from, to],
      [id, '2026-11-31', '2026-11-31'],
      [id, '2026-02-29', '2026-02-29'],
      [id, '2026-12-01', '2026-11-30'],
      [id, '2026-11-30', '2026-12-01'],
    ] as const) {
      await expect(layChungCuNguonQ11TheoKhoang(use, start, end)).rejects.toThrow();
    }
    expect(fetcher).not.toHaveBeenCalled();
  });

  it('rejects forged recommendations and a false promotion of the Q10 gate', async () => {
    const fake = sourceResult();
    Object.assign(fake, { duocKetLuanNgay: true, ngayDaDuocChon: ['2026-11-29'] });
    mockFetch(fake);
    await expect(layChungCuNguonQ11TheoKhoang(id, from, to)).rejects.toThrow('giả kết luận');
    const falseGate = sourceResult();
    Object.assign(falseGate.theoNgay[1]!, {
      duocKetLuanNgay: true,
      lyDoChan: [],
    });
    mockFetch(falseGate);
    await expect(layChungCuNguonQ11TheoKhoang(id, from, to)).rejects.toThrow('giả kết luận');
  });

  it('rejects filtered/reordered days, false month, duplicate and invented source counts', async () => {
    for (const edit of [
      (fake: ReturnType<typeof sourceResult>) => {
        fake.theoNgay.splice(1, 1);
      },
      (fake: ReturnType<typeof sourceResult>) => {
        fake.theoNgay.reverse();
      },
      (fake: ReturnType<typeof sourceResult>) => {
        fake.theoNgay[2]!.ngayDanSu = '2026-12-01';
      },
      (fake: ReturnType<typeof sourceResult>) => {
        fake.theoNgay[1]!.soDieuKienKyNguonKhop = -1;
      },
      (fake: ReturnType<typeof sourceResult>) => {
        fake.soNgay = 2;
      },
    ]) {
      const fake = sourceResult();
      edit(fake);
      mockFetch(fake);
      await expect(layChungCuNguonQ11TheoKhoang(id, from, to)).rejects.toThrow('giả kết luận');
    }
  });

  it('accepts an actual Q10 no-Yi restriction only for this source-use, rejects false book decisions', async () => {
    const result = sourceResult('Q11:SECTION_58');
    const record = {
      maKhoanQ10: 'Q10:PHO_CHU_26',
      maMucNguonQ11: 'Q11:SECTION_58',
      viecConHan: '塞穴',
      trangThai: 'KHONG_DUOC_CHU_NEN_THEO_Q10',
      hanChe: 'CHI_KHONG_CHU_NEN_KHONG_SUY_KY',
      duocKetLuanNgay: false,
    };
    Object.assign(result.theoNgay[1]!, { khongChuNenQ10TheoViec: [record] });
    mockFetch(result);
    const value = await layChungCuNguonQ11TheoKhoang('Q11:SECTION_58', from, to);
    expect(value.theoNgay[1]!.khongChuNenQ10TheoViec?.[0]?.trangThai).toBe(
      'KHONG_DUOC_CHU_NEN_THEO_Q10',
    );
    expect(value.ngayDaDuocChon).toHaveLength(0);
    Object.assign(record, { duocKetLuanNgay: true });
    mockFetch(result);
    await expect(layChungCuNguonQ11TheoKhoang('Q11:SECTION_58', from, to)).rejects.toThrow(
      'giả kết luận',
    );
  });

  it('rejects forged Q10 clause, wrong scoped subactivity, and fake Q11 use mapping', async () => {
    const forged = sourceResult();
    Object.assign(forged.theoNgay[0]!, {
      khongChuNenQ10TheoViec: [
        {
          maKhoanQ10: 'Q10:PHO_CHU_16',
          maMucNguonQ11: id,
          viecConHan: null,
          trangThai: 'KHONG_DUOC_CHU_NEN_THEO_Q10',
          hanChe: 'CHI_KHONG_CHU_NEN_KHONG_SUY_KY',
          duocKetLuanNgay: false,
        },
      ],
    });
    mockFetch(forged);
    await expect(layChungCuNguonQ11TheoKhoang(id, from, to)).rejects.toThrow('giả kết luận');
    const wrongScope = sourceResult('Q11:SECTION_58');
    Object.assign(wrongScope.theoNgay[0]!, {
      khongChuNenQ10TheoViec: [
        {
          maKhoanQ10: 'Q10:PHO_CHU_26',
          maMucNguonQ11: 'Q11:SECTION_58',
          viecConHan: '補垣',
          trangThai: 'KHONG_DUOC_CHU_NEN_THEO_Q10',
          hanChe: 'CHI_KHONG_CHU_NEN_KHONG_SUY_KY',
          duocKetLuanNgay: false,
        },
      ],
    });
    mockFetch(wrongScope);
    await expect(layChungCuNguonQ11TheoKhoang('Q11:SECTION_58', from, to)).rejects.toThrow(
      'giả kết luận',
    );
  });

  it('transport errors do not silently become blocked/approved dates', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => ({ ok: false, status: 503 })),
    );
    await expect(layChungCuNguonQ11TheoKhoang(id, from, to)).rejects.toThrow('HTTP 503');
  });
});
