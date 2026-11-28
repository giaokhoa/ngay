import { describe, expect, it } from 'vitest';

import { ThienCan } from './domain/heavenly-stem';
import { tinhCanChiNgay } from './sexagenary-day';
import { TinhTietKhiService } from './solar-term.service';
import { laNgayPhucXa, tinhCacNgayPhucXa } from './fu-she-day';

const service = new TinhTietKhiService();

describe('Tam Phục / Xuân Thu Xã', () => {
  it('2026 tính đúng thứ tự can và khoảng cách truyền thống', () => {
    const result = tinhCacNgayPhucXa(2026, 'Asia/Ho_Chi_Minh', service);

    expect(tinhCanChiNgay(result.soPhuc).can).toBe(ThienCan.CANH);
    expect(tinhCanChiNgay(result.trungPhuc).can).toBe(ThienCan.CANH);
    expect(tinhCanChiNgay(result.matPhuc).can).toBe(ThienCan.CANH);
    expect(tinhCanChiNgay(result.xuanXa).can).toBe(ThienCan.MAU);
    expect(tinhCanChiNgay(result.thuXa).can).toBe(ThienCan.MAU);

    expect(result).toEqual({
      soPhuc: '2026-07-15',
      trungPhuc: '2026-07-25',
      matPhuc: '2026-08-14',
      xuanXa: '2026-03-25',
      thuXa: '2026-09-21',
    });
  });

  it('khi Hạ Chí trùng ngày Canh, ngày đó là Canh thứ nhất (2021, 2023)', () => {
    // Đối chiếu: Đại học Nam Kinh (2021), Tân Hoa Xã (2021), lịch 2023.
    expect(tinhCacNgayPhucXa(2021, 'Asia/Ho_Chi_Minh', service).soPhuc).toBe('2021-07-11');
    expect(tinhCacNgayPhucXa(2023, 'Asia/Ho_Chi_Minh', service).soPhuc).toBe('2023-07-11');
  });

  it('đối chiếu chu kỳ Tam Phục ngắn 2025 và 2027 (30 ngày)', () => {
    const nam2025 = tinhCacNgayPhucXa(2025, 'Asia/Ho_Chi_Minh', service);
    const nam2027 = tinhCacNgayPhucXa(2027, 'Asia/Ho_Chi_Minh', service);

    expect(nam2025).toMatchObject({
      soPhuc: '2025-07-20',
      trungPhuc: '2025-07-30',
      matPhuc: '2025-08-09',
    });
    expect(nam2027).toMatchObject({
      soPhuc: '2027-07-20',
      trungPhuc: '2027-07-30',
      matPhuc: '2027-08-09',
      xuanXa: '2027-03-20',
      thuXa: '2027-09-26',
    });
  });

  it('chỉ đánh dấu năm ngày mốc, không đánh dấu cả khoảng Tam Phục', () => {
    const days = ['2026-07-15', '2026-07-25', '2026-08-14', '2026-03-25', '2026-09-21'];
    for (const day of days) expect(laNgayPhucXa(day, 'Asia/Ho_Chi_Minh', service)).toBe(true);
    for (const day of ['2026-07-16', '2026-07-20', '2026-08-15', '2026-03-26', '2026-09-22']) {
      expect(laNgayPhucXa(day, 'Asia/Ho_Chi_Minh', service)).toBe(false);
    }
  });
});
