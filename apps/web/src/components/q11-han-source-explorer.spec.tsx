import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { layNguyenVanHanQ11 } from '../api/book';
import { TraNguyenVanHanQ11 } from './q11-han-source-explorer';

afterEach(() => vi.unstubAllGlobals());

const source = (id: string) => ({
  quyen: 11,
  maMucNguon: id,
  tieuDeHan: id === 'Q11:SECTION_67' ? '乘船渡水' : '宣政事',
  trangHanMoDau: id === 'Q11:SECTION_67' ? 'WYG_011-24a' : 'WYG_011-9a',
  nenHan: id === 'Q11:SECTION_67' ? null : '宜天徳月徳天徳合月徳合天赦天願王日開日',
  kyHan: id === 'Q11:SECTION_67' ? '忌招搖咸池八風九坎觸水龍' : '忌月破平日收日',
  dauHieuNguPhapGoc:
    id === 'Q11:SECTION_67'
      ? [
          {
            maMucNguon: id,
            loai: 'KHONG_CO_DONG_NEN_RIENG',
            phia: 'LOI_KET_CHUNG',
            chuHanNguon: '遠迴乘船渡水無宜日',
            viTri: '右用事與宜忌相為經緯遠迴乘船渡水無宜日除所忌之外無日不宜也'.indexOf(
              '遠迴乘船渡水無宜日',
            ),
            phamVi: 'DAU_HIEU_CU_PHAP_HAN_CHUA_KHOA_NGU_NGHIA',
          },
        ]
      : [],
  daKhoaCuPhapToanMuc: false,
  ghiChuCuoiQuyenHan:
    id === 'Q11:SECTION_67' ? '右用事與宜忌相為經緯遠迴乘船渡水無宜日除所忌之外無日不宜也' : null,
  phamVi: 'NGUYEN_VAN_HAN_Q11_KHONG_PHAI_ORACLE_Q10_HAY_DICH_VIET_DAY_DU',
  duocKetLuanNgay: false,
  duocPhepPhoChu: false,
});

describe('D8 Hán original 73-section source reader, independent of calendar date', () => {
  it('SSR shows one source selector and explicit not-fully-translated / not-verified verdict warning', () => {
    const markup = renderToStaticMarkup(
      <TraNguyenVanHanQ11
        muc={[
          { maMucNguon: 'Q11:SECTION_12', tieuDeHan: '宣政事' },
          { maMucNguon: 'Q11:SECTION_67', tieuDeHan: '乘船渡水' },
        ]}
      />,
    );
    expect(markup).toContain('Đọc nguyên văn Nên/Kị Quyển 11');
    expect(markup).toContain('Chọn một trong 73 mục');
    expect(markup).toContain('Q11:SECTION_12');
    expect(markup).toContain('乘船渡水');
    expect(markup).toContain('chưa phải đối chiếu đầy đủ bản Việt');
    expect(markup).toContain('chưa phô chú Quyển 10');
    expect(markup).not.toContain('type="date"');
    expect(markup).not.toContain('ngày sinh');
    expect(markup).not.toContain('Ngày tốt');
  });

  it('one URL fetches verbatim Hán §12 without factor calculation or dates', async () => {
    const payload = source('Q11:SECTION_12');
    const fetcher = vi.fn().mockResolvedValue({ ok: true, json: async () => payload });
    vi.stubGlobal('fetch', fetcher);
    const result = await layNguyenVanHanQ11('Q11:SECTION_12');
    expect(result.nenHan).toContain('宜天徳月徳');
    expect(result.kyHan).toContain('忌月破');
    expect(result.duocKetLuanNgay).toBe(false);
    expect(result.duocPhepPhoChu).toBe(false);
    expect(fetcher).toHaveBeenCalledTimes(1);
    const uri = fetcher.mock.calls[0]?.[0] as string;
    expect(uri).toContain('/book/volumes/11/original-clauses?');
    expect(uri).toContain('maMucNguon=Q11%3ASECTION_12');
    expect(uri).not.toContain('ngayDanSu');
  });

  it('six no-宜 sections preserve final-note semantics instead of manufacturing no-good-day verdicts', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({ ok: true, json: async () => source('Q11:SECTION_67') }),
    );
    const data = await layNguyenVanHanQ11('Q11:SECTION_67');
    expect(data.nenHan).toBeNull();
    expect(data.kyHan).toBe('忌招搖咸池八風九坎觸水龍');
    expect(data.ghiChuCuoiQuyenHan).toContain('除所忌之外無日不宜也');
    expect(data.duocKetLuanNgay).toBe(false);
  });

  it('fails closed on false full-verified verdict, unverified or altered Hán payloads', async () => {
    const invalid = ['Q11:SECTION_00', 'Q11:SECTION_74', 'Q11:SECTION_X2', 'Q10:PHO_CHU_23'];
    const fetcher = vi
      .fn()
      .mockResolvedValue({ ok: true, json: async () => source('Q11:SECTION_12') });
    vi.stubGlobal('fetch', fetcher);
    for (const code of invalid) {
      await expect(layNguyenVanHanQ11(code)).rejects.toThrow('SECTION_01');
    }
    expect(fetcher).not.toHaveBeenCalled();
    const forged = source('Q11:SECTION_12');
    const good = { ...forged };
    for (const field of [
      { ...good, daKhoaCuPhapToanMuc: true },
      {
        ...good,
        dauHieuNguPhapGoc: [
          {
            maMucNguon: 'Q11:SECTION_13',
            loai: 'SAU_THO_VUONG',
            phia: 'JI',
            chuHanNguon: '土王用事後',
            viTri: 1,
            phamVi: 'DAU_HIEU_CU_PHAP_HAN_CHUA_KHOA_NGU_NGHIA',
          },
        ],
      },
      { ...good, duocKetLuanNgay: true },
      { ...good, duocPhepPhoChu: true },
      { ...good, maMucNguon: 'Q11:SECTION_13' },
      { ...good, phamVi: 'DA_KIEM_CHUNG_VIET_HAN_Q10' },
      { ...good, nenHan: null },
      { ...good, kyHan: 'Ngày nào cũng tốt' },
    ]) {
      fetcher.mockResolvedValueOnce({ ok: true, json: async () => field });
      await expect(layNguyenVanHanQ11('Q11:SECTION_12')).rejects.toThrow('chưa phô chú');
    }
  });
});
