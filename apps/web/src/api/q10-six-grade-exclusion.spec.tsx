import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import {
  kiemTraLoaiTruSauDangQ10TheoViec,
  type LoaiTruSauDangTheoViecQ10Api,
} from './q10-six-grade-exclusion';
import { ChungCuLoaiTruSauDangQ10TheoViec } from '../components/q11-day-source-explorer';

const original: LoaiTruSauDangTheoViecQ10Api = {
  maNguon: 'Q10:WYG_010-33b..34a+62a..64a',
  ngayDanSu: '2026-01-06',
  muiGio: 'Asia/Ho_Chi_Minh',
  maMucNguonQ11: 'Q11:SECTION_22',
  lyDoLoTrinhSauDangBiChan: ['KY_CHUYEN_BIET_GAP_DUC_VAN_KY'],
  nhanToKyChuyenBietTrungNgay: ['兵禁'],
  chuyenKyChiViecCon: [],
  trangThai: 'DA_CHUNG_MINH_NGOAI_DUONG_CAN_SAU_DANG',
  duocPhepDungSauDang: false,
  duocPhepBoKyChuyenBiet: false,
  duocKetLuanNgay: false,
};

const check = (row: LoaiTruSauDangTheoViecQ10Api) =>
  kiemTraLoaiTruSauDangQ10TheoViec(row, '2026-01-06', 'Asia/Ho_Chi_Minh', 'Q11:SECTION_22');

describe('J2/J4 executable Q10 six-grade admission precondition, never selected date', () => {
  it('displays real Q10 source-specific taboo on the correct military Q11 use', () => {
    expect(check(original)).toBe(true);
    const html = renderToStaticMarkup(<ChungCuLoaiTruSauDangQ10TheoViec chungCu={original} />);
    expect(html).toContain('Q10 — không được dùng bảng cân sáu bậc');
    expect(html).toContain('兵禁');
    expect(html).toContain('793–794');
    expect(html).toContain('không cho tự xóa bằng Đức/Hợp');
    expect(html).toContain('Không phải kết luận ngày xấu');
  });

  it('exclusion for Kiến/Phá preserves the other-work scope and no grade', () => {
    const value: LoaiTruSauDangTheoViecQ10Api = {
      ...original,
      maMucNguonQ11: 'Q11:SECTION_51',
      lyDoLoTrinhSauDangBiChan: ['NGAY_KIEN_PHA_NGOAI_SAU_DANG'],
      nhanToKyChuyenBietTrungNgay: [],
    };
    expect(
      kiemTraLoaiTruSauDangQ10TheoViec(value, value.ngayDanSu, value.muiGio, value.maMucNguonQ11),
    ).toBe(true);
    const html = renderToStaticMarkup(<ChungCuLoaiTruSauDangQ10TheoViec chungCu={value} />);
    expect(html).toContain('Trực Kiến/Phá');
    expect(html).not.toContain('Chuyên Kị nguồn riêng');
  });

  it('no proven exclusion means UNKNOWN, not eligible and not displayed as recommendation', () => {
    const value: LoaiTruSauDangTheoViecQ10Api = {
      ...original,
      lyDoLoTrinhSauDangBiChan: [],
      nhanToKyChuyenBietTrungNgay: [],
      trangThai: 'CHUA_DU_CHUNG_CU_DUOC_DUNG_SAU_DANG',
    };
    expect(check(value)).toBe(true);
    expect(renderToStaticMarkup(<ChungCuLoaiTruSauDangQ10TheoViec chungCu={value} />)).toBe('');
  });

  it('rejects forged final verdict, wrong Q11 scope, false status and ungrounded factors', () => {
    for (const fake of [
      { ...original, duocKetLuanNgay: true as false },
      { ...original, duocPhepBoKyChuyenBiet: true as false },
      { ...original, maMucNguonQ11: 'Q11:SECTION_51' },
      { ...original, nhanToKyChuyenBietTrungNgay: ['血忌' as '兵禁'] },
      { ...original, lyDoLoTrinhSauDangBiChan: [] },
      { ...original, trangThai: 'CHUA_DU_CHUNG_CU_DUOC_DUNG_SAU_DANG' as const },
    ]) {
      expect(check(fake)).toBe(false);
      const html = renderToStaticMarkup(<ChungCuLoaiTruSauDangQ10TheoViec chungCu={fake} />);
      expect(html).toContain('không hợp lệ');
      expect(html).not.toContain('không cho tự xóa bằng Đức/Hợp');
    }
  });
});
