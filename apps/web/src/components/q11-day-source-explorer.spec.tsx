import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';

import { layChungCuNguonQ11TheoNgay } from '../api/book';
import { TraChungCuNguonQ11TheoNgay } from './q11-day-source-explorer';

describe('D8 Q11 one-day book source explorer never represents raw Yi as selected day', () => {
  it('renders one neutral source-lookup form with explicit caution before any date is entered', () => {
    const markup = renderToStaticMarkup(
      <TraChungCuNguonQ11TheoNgay
        muc={[
          { maMucNguon: 'Q11:SECTION_12', tieuDeHan: '宣政事' },
          { maMucNguon: 'Q11:SECTION_33', tieuDeHan: '沐浴' },
        ]}
      />,
    );
    expect(markup).toContain('Xem chứng cứ gốc theo một ngày');
    expect(markup).toContain('chưa cân và phô chú');
    expect(markup).toContain('không có nghĩa ngày tốt');
    expect(markup).toContain('không có nghĩa ngày xấu');
    expect(markup).toContain('type="date"');
    expect(markup).toContain('Q11:SECTION_12');
    expect(markup).toContain('沐浴');
    expect(markup).not.toContain('Chọn ngày tốt');
    expect(markup).not.toContain('Gợi ý ngày');
  });

  it('accepts explicit source-only day without a good/bad date verdict', async () => {
    const payload = {
      ngayDanSu: '2026-11-29',
      muiGio: 'Asia/Ho_Chi_Minh',
      phamVi: 'CHUNG_CU_NGUON_GOC_Q11_CHUA_PHO_CHU_Q10',
      trangThaiKetLuan: 'CHUA_DU_CHUNG_CU_KET_LUAN_THEO_SACH',
      duocKetLuanNgay: false,
      mucCoChungCuTungRule: [],
      soMucChuaCoCrosswalk: 35,
      chiTietMucDaChon: {
        maMucNguon: 'Q11:SECTION_12',
        tenHan: '宣政事',
        soDieuKienNenNguon: 0,
        soDieuKienKyNguon: 0,
        duocKetLuanNgay: false,
        nenNguonTungRule: [],
        kyNguonTungRule: [],
        soRuleChuaDuNguon: 0,
        soRuleChuaDuPhuongPhap: 0,
        lyDoChuaDuKetLuan: ['Q11_CHUA_CO_CROSSWALK', 'Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE'],
      },
      maKhoanQ10BiChanNguon: ['Q10:PHO_CHU_23'],
    };
    const fetchMock = vi.fn().mockResolvedValue({ ok: true, json: async () => payload });
    vi.stubGlobal('fetch', fetchMock);
    const result = await layChungCuNguonQ11TheoNgay('2026-11-29', 'Q11:SECTION_12');
    expect(result.duocKetLuanNgay).toBe(false);
    expect(result.chiTietMucDaChon?.lyDoChuaDuKetLuan).toContain('Q11_CHUA_CO_CROSSWALK');
    expect(fetchMock.mock.calls[0]?.[0]).toContain('/book/volumes/11/day-source-evidence?');
    expect(fetchMock.mock.calls[0]?.[0]).toContain('maMucNguon=Q11%3ASECTION_12');
  });

  it('rejects the source response when it attempts to claim a selected day or has a mismatched section', async () => {
    const payload = {
      ngayDanSu: '2026-11-29',
      muiGio: 'Asia/Ho_Chi_Minh',
      phamVi: 'CHUNG_CU_NGUON_GOC_Q11_CHUA_PHO_CHU_Q10',
      trangThaiKetLuan: 'CHUA_DU_CHUNG_CU_KET_LUAN_THEO_SACH',
      duocKetLuanNgay: true,
      mucCoChungCuTungRule: [],
      soMucChuaCoCrosswalk: 35,
      chiTietMucDaChon: null,
      maKhoanQ10BiChanNguon: [],
    };
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, json: async () => payload }));
    await expect(layChungCuNguonQ11TheoNgay('2026-11-29')).rejects.toThrow('chưa đủ kết luận');
    payload.duocKetLuanNgay = false;
    await expect(layChungCuNguonQ11TheoNgay('2026-11-29', 'Q11:SECTION_12')).rejects.toThrow(
      'chưa đủ kết luận',
    );
    await expect(layChungCuNguonQ11TheoNgay('invalid-day')).rejects.toThrow('YYYY-MM-DD');
  });
});
