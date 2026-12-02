import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter, Route, Routes } from 'react-router';
import { describe, expect, it } from 'vitest';

import {
  TrangLichCongKhai,
  TrangTraCuu,
  canChiVi,
  dangTaiYeuCauLichThang,
  taoNgayTrongThang,
  thangKeTiep,
} from './public-calendar-page';

describe('D3 — lịch làm điểm vào chính thay vì form ngày sinh/Q11', () => {
  it('SSR shell có 3 lối vào, lịch không yêu cầu ngày sinh', () => {
    const markup = renderToStaticMarkup(
      <MemoryRouter initialEntries={['/lich/2026-11-29']}>
        <Routes>
          <Route path="/lich/:date" element={<TrangLichCongKhai />} />
        </Routes>
      </MemoryRouter>,
    );
    expect(markup).toContain('Xem lịch');
    expect(markup).toContain('Chọn ngày');
    expect(markup).toContain('Tra cứu');
    expect(markup).toContain('Tháng');
    expect(markup).toContain('2026');
    expect(markup).not.toContain('Nhập ngày sinh');
    expect(markup).not.toContain('việc tốt');
    expect(markup).toContain('Đang tải lịch');
  });

  it('tra cứu có đúng 12 nhóm của một tác phẩm, không dựng 36 engines', () => {
    const markup = renderToStaticMarkup(
      <MemoryRouter initialEntries={['/tra-cuu']}>
        <TrangTraCuu />
      </MemoryRouter>,
    );
    expect(markup).toContain('36 quyển');
    expect(markup).toContain('Nghi kị');
    expect(markup).toContain('Dụng sự');
    expect(markup).toContain('Biện ngụy');
    expect(markup).toContain('Ma trận 36 quyển');
  });

  it('di chuyển tháng giữ đúng ranh năm và đường dẫn ngày', () => {
    expect(thangKeTiep(2026, 1, -1)).toEqual({ nam: 2025, thang: 12 });
    expect(thangKeTiep(2026, 12, 1)).toEqual({ nam: 2027, thang: 1 });
    expect(thangKeTiep(2026, 11, 1)).toEqual({ nam: 2026, thang: 12 });
    expect(taoNgayTrongThang(2026, 2, 4)).toBe('2026-02-04');
  });

  it('retry cùng tháng mở ngay trạng thái đang tải, không hiện lỗi/data của lượt yêu cầu cũ', () => {
    const daLoi = { khoa: '2026-11', lanTaiLai: 0 };
    expect(dangTaiYeuCauLichThang(daLoi, '2026-11', 0)).toBe(false);
    expect(dangTaiYeuCauLichThang(daLoi, '2026-11', 1)).toBe(true);
    expect(dangTaiYeuCauLichThang({ khoa: '2026-11', lanTaiLai: 1 }, '2026-11', 1)).toBe(false);
  });

  it('chuyển tháng hoặc đảo nhanh rồi trở về vẫn cần khớp cả tháng lẫn lần request', () => {
    const daTai = { khoa: '2028-02', lanTaiLai: 2 };
    expect(dangTaiYeuCauLichThang(daTai, '2028-03', 2)).toBe(true);
    expect(dangTaiYeuCauLichThang(daTai, '2028-02', 3)).toBe(true);
    expect(dangTaiYeuCauLichThang(daTai, '2028-02', 2)).toBe(false);
    expect(dangTaiYeuCauLichThang({ khoa: '', lanTaiLai: -1 }, '2026-11', 0)).toBe(true);
  });

  it('đọc đúng nhãn Can Chi thay vì phơi enum cho người dùng', () => {
    expect(canChiVi({ can: 'GIAP', chi: 'TY' })).toBe('Giáp Tý');
    expect(canChiVi({ can: 'DINH', chi: 'TI' })).toBe('Đinh Tỵ');
  });
});
