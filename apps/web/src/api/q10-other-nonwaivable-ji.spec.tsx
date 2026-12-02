import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import {
  kiemTraKyChuyenBietBoSungQ10TheoViec,
  type VetChuyenKyKhacQ10Api,
} from './q10-other-nonwaivable-ji';
import { ChungCuKyKhongHoaGiaiBoSungQ10TheoViec } from '../components/q11-day-source-explorer';
import {
  kiemTraLoaiTruSauDangQ10TheoViec,
  type LoaiTruSauDangTheoViecQ10Api,
} from './q10-six-grade-exclusion';

const earth = (
  id: string,
  han: '土符' | '地囊',
  status: VetChuyenKyKhacQ10Api['ketQuaMenhDeQ11'] = 'KHOP_DIEU_KIEN',
): VetChuyenKyKhacQ10Api => ({
  maMucNguonQ11: id,
  tenHan: id === 'Q11:SECTION_58' ? '補垣塞穴' : '營建宮室',
  nhanToKy: han,
  ketQuaMenhDeQ11: status,
  trangVietQ10: 821,
  folioHanQ10: '62a..62b',
  viecConHan: id === 'Q11:SECTION_58' ? '補垣' : null,
  phamVi: 'KY_NGUON_CHUYEN_BIET_CHI_THEO_VIEC_CHUA_PHO_CHU',
  gapDucHopXaNguyenVanKy: true,
  duocPhepBoKy: false,
  duocPhepPhoChu: false,
  duocKetLuanNgay: false,
});
const move: VetChuyenKyKhacQ10Api = {
  ...earth('Q11:SECTION_29', '土符'),
  tenHan: '般移',
  nhanToKy: '歸忌',
  trangVietQ10: 822,
  folioHanQ10: '63a',
};

const moveWang: VetChuyenKyKhacQ10Api = {
  ...move,
  nhanToKy: '往亡',
  folioHanQ10: '63b..64a',
};
const movement = [move, moveWang];

describe('Q10 50 independent nonwaivable Ji source/use + Q10 six-grade actual non-cancellation', () => {
  it('movement Quy-Ki is source matched only for Q11 §29/30', () => {
    expect(kiemTraKyChuyenBietBoSungQ10TheoViec(movement, 'Q11:SECTION_29')).toBe(true);
    expect(kiemTraKyChuyenBietBoSungQ10TheoViec(movement, 'Q11:SECTION_51')).toBe(false);
    const html = renderToStaticMarkup(
      <ChungCuKyKhongHoaGiaiBoSungQ10TheoViec chungCu={movement} maMucNguon="Q11:SECTION_29" />,
    );
    expect(html).toContain('歸忌');
    expect(html).toContain('往亡');
    expect(html).toContain('Hợp');
    expect(html).not.toContain('ngày tốt nhất');
  });
  it('earthwork §40 requires both Thổ Phù and Địa Nang, never replaces with 土府', () => {
    const valid = [earth('Q11:SECTION_40', '土符'), earth('Q11:SECTION_40', '地囊')];
    expect(kiemTraKyChuyenBietBoSungQ10TheoViec(valid, 'Q11:SECTION_40')).toBe(true);
    expect(kiemTraKyChuyenBietBoSungQ10TheoViec(valid.slice(0, 1), 'Q11:SECTION_40')).toBe(false);
    expect(kiemTraKyChuyenBietBoSungQ10TheoViec([...valid].reverse(), 'Q11:SECTION_40')).toBe(
      false,
    );
    for (const fake of [
      [{ ...valid[0]!, nhanToKy: '土府' as '土符' }, valid[1]!],
      [{ ...valid[0]!, duocPhepBoKy: true as false }, valid[1]!],
      [{ ...valid[0]!, maMucNguonQ11: 'Q11:SECTION_58' }, valid[1]!],
      [{ ...valid[0]!, folioHanQ10: '63a' as '62a..62b' }, valid[1]!],
    ])
      expect(kiemTraKyChuyenBietBoSungQ10TheoViec(fake, 'Q11:SECTION_40')).toBe(false);
  });
  it('§58 MUST label only 補垣 and never imply whole §58 or 塞穴', () => {
    const scoped = [earth('Q11:SECTION_58', '土符'), earth('Q11:SECTION_58', '地囊')];
    expect(kiemTraKyChuyenBietBoSungQ10TheoViec(scoped, 'Q11:SECTION_58')).toBe(true);
    const html = renderToStaticMarkup(
      <ChungCuKyKhongHoaGiaiBoSungQ10TheoViec chungCu={scoped} maMucNguon="Q11:SECTION_58" />,
    );
    expect(html).toContain('補垣');
    expect(html).toContain('không phải lấp hầm hố');
    expect(html).not.toContain('Kị cả ngày');
    expect(
      kiemTraKyChuyenBietBoSungQ10TheoViec(
        [{ ...scoped[0]!, viecConHan: null }, scoped[1]!],
        'Q11:SECTION_58',
      ),
    ).toBe(false);
    expect(
      kiemTraKyChuyenBietBoSungQ10TheoViec(
        [{ ...scoped[0]!, viecConHan: '塞穴' as '補垣' }, scoped[1]!],
        'Q11:SECTION_58',
      ),
    ).toBe(false);
    // A site querying the combined §58 heading must NOT classify it
    // as a specialized-Ji "whole-use" six-grade exclusion.
    const grade: LoaiTruSauDangTheoViecQ10Api = {
      maNguon: 'Q10:WYG_010-33b..34a+62a..64a',
      ngayDanSu: '2026-03-04',
      muiGio: 'Asia/Ho_Chi_Minh',
      maMucNguonQ11: 'Q11:SECTION_58',
      lyDoLoTrinhSauDangBiChan: [],
      nhanToKyChuyenBietTrungNgay: [],
      chuyenKyChiViecCon: [{ nhanToKy: '土符', viecConHan: '補垣' }],
      trangThai: 'CHUA_DU_CHUNG_CU_DUOC_DUNG_SAU_DANG',
      duocPhepDungSauDang: false,
      duocPhepBoKyChuyenBiet: false,
      duocKetLuanNgay: false,
    };
    expect(
      kiemTraLoaiTruSauDangQ10TheoViec(grade, grade.ngayDanSu, grade.muiGio, grade.maMucNguonQ11),
    ).toBe(true);
    expect(
      kiemTraLoaiTruSauDangQ10TheoViec(
        { ...grade, maMucNguonQ11: 'Q11:SECTION_40' },
        grade.ngayDanSu,
        grade.muiGio,
        'Q11:SECTION_40',
      ),
    ).toBe(false);
  });
  it('UNKNOWN never becomes matched Ji or selected day', () => {
    const rows = [
      earth('Q11:SECTION_40', '土符', 'CHUA_DU_CHUNG_CU'),
      earth('Q11:SECTION_40', '地囊', 'KHONG_KHOP_DIEU_KIEN'),
    ];
    expect(kiemTraKyChuyenBietBoSungQ10TheoViec(rows, 'Q11:SECTION_40')).toBe(true);
    expect(
      renderToStaticMarkup(
        <ChungCuKyKhongHoaGiaiBoSungQ10TheoViec chungCu={rows} maMucNguon="Q11:SECTION_40" />,
      ),
    ).toBe('');
  });
});
