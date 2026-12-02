import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import type { VetKhongChuNenQ10Api } from '../api/source-range';
import { ChungCuKhongChuNenQ10TheoViec } from './q11-day-source-explorer';

const pc26: VetKhongChuNenQ10Api = {
  maKhoanQ10: 'Q10:PHO_CHU_26',
  maMucNguonQ11: 'Q11:SECTION_58',
  viecConHan: '塞穴',
  trangThai: 'KHONG_DUOC_CHU_NEN_THEO_Q10',
  hanChe: 'CHI_KHONG_CHU_NEN_KHONG_SUY_KY',
  duocKetLuanNgay: false,
};

describe('J4 source-day reader Q10 actual scoped no-Yi', () => {
  it('PC26 keeps 58/塞穴 source label, does not mark 58/補垣 or the day as Ji', () => {
    const html = renderToStaticMarkup(
      <ChungCuKhongChuNenQ10TheoViec chungCu={[pc26]} maMucNguon="Q11:SECTION_58" />,
    );
    expect(html).toContain('Q10:PHO_CHU_26');
    expect(html).toContain('837 (Hán 76b)');
    expect(html).toContain('塞穴');
    expect(html).not.toContain('補垣');
    expect(html).toContain('Không chú Nên không đồng nghĩa Kị hoặc ngày xấu');
    expect(html).not.toContain('ngày tốt nhất');
  });

  it('unknown remains unproven and is not shown as a hard Ji or positive Yi', () => {
    const html = renderToStaticMarkup(
      <ChungCuKhongChuNenQ10TheoViec
        chungCu={[{ ...pc26, trangThai: 'CHUA_DU_CHUNG_CU_CA_NGAY' }]}
        maMucNguon="Q11:SECTION_58"
      />,
    );
    expect(html).toContain('Chưa đủ chứng cứ xác định điều kiện cả ngày');
    expect(html).not.toContain('Đúng điều kiện cấm ghi Nên');
  });

  it('nonmatch renders no restriction, not a recommendation', () => {
    const html = renderToStaticMarkup(
      <ChungCuKhongChuNenQ10TheoViec
        chungCu={[{ ...pc26, trangThai: 'QUY_TAC_NAY_KHONG_AP_DUNG' }]}
        maMucNguon="Q11:SECTION_58"
      />,
    );
    expect(html).toBe('');
  });

  it('forged subactivity or unrelated Q11 source is refused visibly', () => {
    for (const record of [
      { ...pc26, viecConHan: '補垣' },
      { ...pc26, maMucNguonQ11: 'Q11:SECTION_51' },
      { ...pc26, duocKetLuanNgay: true as false },
    ]) {
      const html = renderToStaticMarkup(
        <ChungCuKhongChuNenQ10TheoViec chungCu={[record]} maMucNguon="Q11:SECTION_58" />,
      );
      expect(html).toContain('sai phạm vi việc gốc');
      expect(html).not.toContain('Đúng điều kiện cấm ghi Nên');
    }
  });
});
