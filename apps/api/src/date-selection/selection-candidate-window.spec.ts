import { describe, expect, it, vi } from 'vitest';
import { HAN_CORPUS_MANIFEST } from '../sources/han-source-manifest';
import { ketQuaChuaDuCanCu, KetQuaLuanHiepKy } from './selection-outcome';
import { layTrangNguonUngVien } from './selection-candidate-window';

const revision = [
  'Q10:' + HAN_CORPUS_MANIFEST.find((x) => x.quyen === 10)!.sha256,
  'Q11:' + HAN_CORPUS_MANIFEST.find((x) => x.quyen === 11)!.sha256,
].join(';');
function book(ngay: string, id = 'Q11:SECTION_51') {
  return ketQuaChuaDuCanCu(
    id,
    ngay,
    revision,
    'CHUA_KHOA_NGUON',
    [],
    'Chứng cứ Q11 theo ngày chưa có phép phô chú đầy đủ Q10',
  );
}

describe('D5 candidate evidence window cannot silently become good-day search', () => {
  it('paginates a leap day without date/timezone drift and preserves every blocked day', async () => {
    const getter = vi.fn(async (date: string) => book(date));
    const q = {
      maMucNguonQ11: 'Q11:SECTION_51',
      tuNgay: '2028-02-28',
      denNgay: '2028-03-02',
      gioiHan: 2,
    };
    const first = await layTrangNguonUngVien(q, getter);
    expect(first.dong.map((x) => x.ngayIso)).toEqual(['2028-02-28', '2028-02-29']);
    expect(first.conTroTiepTheo).toBe('2028-03-01');
    expect(first.duocPhepXepHangNgay).toBe(false);
    expect(first.ketLuanToanKhoang).toBe('CHUA_DU_ORACLE_Q10_Q11');
    expect(first.dong.every((x) => x.ketQua.phoChu.loai === 'CHUA_KET_LUAN')).toBe(true);

    const second = await layTrangNguonUngVien({ ...q, conTro: first.conTroTiepTheo! }, getter);
    expect(second.dong.map((x) => x.ngayIso)).toEqual(['2028-03-01', '2028-03-02']);
    expect(second.conTroTiepTheo).toBeNull();
    expect(getter.mock.calls.map((x) => x[0])).toEqual([
      '2028-02-28',
      '2028-02-29',
      '2028-03-01',
      '2028-03-02',
    ]);
  });

  it('source-only §12 does not vanish when no vertical activity code exists', async () => {
    const q = { maMucNguonQ11: 'Q11:SECTION_12', tuNgay: '2026-12-10', denNgay: '2026-12-12' };
    const rows = await layTrangNguonUngVien(q, async (day) => book(day, 'Q11:SECTION_12'));
    expect(rows.soDong).toBe(3);
    expect(rows.dong.every((x) => x.ketQua.bangChung.quyTacQ10.length === 0)).toBe(true);
  });

  it('requires an independent day result; never clones a result from a different date/section', async () => {
    const q = { maMucNguonQ11: 'Q11:SECTION_51', tuNgay: '2026-12-01', denNgay: '2026-12-02' };
    await expect(layTrangNguonUngVien(q, () => book('2026-12-01'))).rejects.toThrow(
      'CHƯA_KẾT_LUẬN',
    );
    await expect(layTrangNguonUngVien(q, (d) => book(d, 'Q11:SECTION_52'))).rejects.toThrow(
      'CHƯA_KẾT_LUẬN',
    );
  });

  it('rejects forged Yi/Ji and date selected/rejected outcomes even when shape claims source locked', async () => {
    const q = { maMucNguonQ11: 'Q11:SECTION_51', tuNgay: '2026-12-01', denNgay: '2026-12-01' };
    for (const change of [
      { phoChu: { loai: 'NEN', quyTacQ10: [] } },
      { phoChu: { loai: 'KY', quyTacQ10: [] } },
      { phoChu: { loai: 'KHONG_CHU', lyDo: 'DA_KIEM_CHUNG_KHONG_GHI_CHU', quyTacQ10: [] } },
      { khaNangTuyenChon: 'BI_LOAI_TRONG_PHAM_VI' },
      { khaNangTuyenChon: 'DU_DIEU_KIEN_TRONG_PHAM_VI' },
      { trangThaiChungMinh: 'DA_KHOA_TRONG_PHAM_VI' },
    ]) {
      await expect(
        layTrangNguonUngVien(
          q,
          () =>
            ({
              ...book('2026-12-01'),
              ...change,
            }) as KetQuaLuanHiepKy,
        ),
      ).rejects.toThrow('CHƯA_KẾT_LUẬN');
    }
  });

  it('rejects a forged corpus fingerprint despite undecided outcome shape', async () => {
    const q = { maMucNguonQ11: 'Q11:SECTION_51', tuNgay: '2026-12-01', denNgay: '2026-12-01' };
    await expect(
      layTrangNguonUngVien(q, (day) => ({
        ...book(day),
        ruleRevision: 'Q10:' + '0'.repeat(64) + ';Q11:' + 'f'.repeat(64),
      })),
    ).rejects.toThrow('CHƯA_KẾT_LUẬN');
  });

  it('rejects malformed shape and unregistered catalog IDs before evaluating any date', async () => {
    const getter = vi.fn((d: string) => book(d));
    const q = { maMucNguonQ11: 'Q11:SECTION_74', tuNgay: '2026-12-01', denNgay: '2026-12-01' };
    await expect(layTrangNguonUngVien(q, getter)).rejects.toThrow('73 mục Q11');
    expect(getter).not.toHaveBeenCalled();
  });

  it('bounds total range at 366 days and each page at 31; rejects empty, reversed and invalid dates', async () => {
    const getter = vi.fn((d: string) => book(d));
    const common = { maMucNguonQ11: 'Q11:SECTION_51', tuNgay: '2026-12-01', denNgay: '2026-12-31' };
    for (const partial of [
      { tuNgay: '2026-02-30' },
      { tuNgay: '2026-12-31', denNgay: '2026-12-01' },
      { tuNgay: '2026-01-01', denNgay: '2027-01-02' },
      { gioiHan: 0 },
      { gioiHan: 32 },
      { gioiHan: 1.1 },
      { conTro: '2026-11-30' },
      { conTro: '2027-01-01' },
      { conTro: '2026-02-30' },
    ]) {
      await expect(layTrangNguonUngVien({ ...common, ...partial }, getter)).rejects.toThrow();
    }
    expect(getter).not.toHaveBeenCalled();
  });

  it('page exactly one day at calendar upper boundary, no out-of-range next cursor', async () => {
    const q = { maMucNguonQ11: 'Q11:SECTION_51', tuNgay: '9999-12-31', denNgay: '9999-12-31' };
    const rows = await layTrangNguonUngVien(q, (d) => book(d));
    expect(rows.dong.map((x) => x.ngayIso)).toEqual(['9999-12-31']);
    expect(rows.conTroTiepTheo).toBeNull();
  });

  it('whole page aborts on bad second day; a filtered first day cannot be presented as preferred', async () => {
    const getter = vi.fn((d: string) => {
      if (d === '2026-12-02')
        return {
          ...book(d),
          bangChung: { ...book(d).bangChung, gioiHanPhamVi: '' },
        };
      return book(d);
    });
    await expect(
      layTrangNguonUngVien(
        {
          maMucNguonQ11: 'Q11:SECTION_51',
          tuNgay: '2026-12-01',
          denNgay: '2026-12-03',
        },
        getter,
      ),
    ).rejects.toThrow('bị chặn phát hành');
    expect(getter).toHaveBeenCalledTimes(2);
  });
});
