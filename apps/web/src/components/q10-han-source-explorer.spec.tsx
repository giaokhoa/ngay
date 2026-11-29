import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { layNguyenVanHanQ10 } from '../api/book';
import { TraNguyenVanHanQ10 } from './q10-han-source-explorer';

afterEach(() => vi.unstubAllGlobals());

const original = (id: string) => ({
  quyen: 10,
  maKhoan: id,
  so: Number(id.slice(-2)),
  trangHan: ['WYG_010-76a'],
  nguyenVanHan: '凡吉凶相抵不註忌開市立劵交易亦不註忌開倉庫出貨財如遇專忌之日則仍註忌',
  trangVietDinhVi: id.endsWith('23') ? null : 837,
  tinhTrangBanViet: id.endsWith('23') ? 'BI_LUOC_KHOAN_PC23' : 'DA_DINH_VI_CHUA_DU_ORACLE',
  phamVi: 'NGUYEN_VAN_HAN_Q10_CHUA_ORACLE_PHO_CHU_31_KHOAN',
  duocPhepPhoChu: false,
  duocKetLuanNgay: false,
});

describe('D8 original Hán 31 Q10 clauses: ONE source reader, no 31 date engines', () => {
  it('SSR 31 source options, Hán/Việt discrepancy warning and no DOB/date/automatic Zi verdict', () => {
    const html = renderToStaticMarkup(<TraNguyenVanHanQ10 />);
    expect(html).toContain('Đọc nguyên văn 31 khoản Phô chú Quyển 10');
    expect(html).toContain('Chọn một trong 31 khoản');
    expect(html).toContain('Khoản 23 · Thiếu câu Việt');
    expect(html).toContain('Khoản 31');
    expect(html.match(/<option/g)).toHaveLength(32);
    expect(html).not.toContain('type="date"');
    expect(html).not.toContain('ngày sinh');
    expect(html).not.toContain('Ngày tốt');
    expect(html).toContain('chưa đủ nguồn song bản');
  });

  it('PC23 is fetched by ONE source ID, not an original Vietnamese translation or a date evaluator', async () => {
    const fetcher = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => original('Q10:PHO_CHU_23'),
    });
    vi.stubGlobal('fetch', fetcher);
    const result = await layNguyenVanHanQ10('Q10:PHO_CHU_23');
    expect(result.nguyenVanHan).toContain('專忌');
    expect(result.tinhTrangBanViet).toBe('BI_LUOC_KHOAN_PC23');
    expect(result.trangVietDinhVi).toBeNull();
    expect(result.duocPhepPhoChu).toBe(false);
    expect(fetcher).toHaveBeenCalledTimes(1);
    const url = fetcher.mock.calls[0]![0] as string;
    expect(url).toContain('/book/volumes/10/original-clauses?maKhoan=Q10%3APHO_CHU_23');
    expect(url).not.toContain('ngayDanSu');
  });

  it('client rejects forged full-oracle claims, PC23 false Vietnamese page or wrong item', async () => {
    const fetcher = vi.fn();
    vi.stubGlobal('fetch', fetcher);
    const invalid = ['Q10:PHO_CHU_00', 'Q10:PHO_CHU_32', 'Q11:SECTION_23', 'Q10:PHO_CHU_1'];
    for (const id of invalid) await expect(layNguyenVanHanQ10(id)).rejects.toThrow('01..31');
    expect(fetcher).not.toHaveBeenCalled();
    const good = original('Q10:PHO_CHU_23');
    for (const fake of [
      { ...good, duocPhepPhoChu: true },
      { ...good, duocKetLuanNgay: true },
      { ...good, maKhoan: 'Q10:PHO_CHU_24' },
      { ...good, so: 22 },
      { ...good, tinhTrangBanViet: 'DA_DINH_VI_CHUA_DU_ORACLE', trangVietDinhVi: 837 },
      { ...good, phamVi: 'FULL_VERIFIED_Q10' },
      { ...good, nguyenVanHan: 'Khoản 23: ngày nào cũng tốt' },
    ]) {
      fetcher.mockResolvedValueOnce({ ok: true, json: async () => fake });
      await expect(layNguyenVanHanQ10('Q10:PHO_CHU_23')).rejects.toThrow('chưa phô chú');
    }
  });
});
