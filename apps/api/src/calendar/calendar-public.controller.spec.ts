import { afterEach, describe, expect, it } from 'vitest';

import { taoUngDung } from '../bootstrap';
import { LichCongKhaiController } from './calendar-public.controller';
import { TinhLichService } from './calendar.service';
import { phanTichNgayDanSu } from './civil-date';
import { taoThoiDiemGiuaNgayTaiMuiGio } from './civil-date-timezone';
import { TinhThoVuongService } from './earth-reign.service';
import { TinhTietKhiService } from './solar-term.service';

describe('Calendar public facts endpoint — chỉ dữ kiện, không chọn ngày tốt', () => {
  const tietKhi = new TinhTietKhiService();
  const lich = new TinhLichService(tietKhi, new TinhThoVuongService(tietKhi));
  const controller = new LichCongKhaiController(lich);

  it('không cần ngày sinh để xem lịch một ngày tại múi giờ Việt Nam', () => {
    const date = '2026-11-29';
    const response = controller.xemNgay(date, 'Asia/Ho_Chi_Minh');
    const noon = taoThoiDiemGiuaNgayTaiMuiGio(date, 'Asia/Ho_Chi_Minh');

    expect(response.ngayDanSu).toBe(date);
    expect(response.muiGio).toBe('Asia/Ho_Chi_Minh');
    expect(response.gioThamChieu).toBe('12:00');
    expect(response.canChiNgay).toEqual(lich.tinhCanChiNgay(date));
    expect(response.canChiNamTaiGiuaNgay).toEqual(lich.tinhCanChiNamTaiThoiDiem(noon));
    expect(response.canChiThangTaiGiuaNgay).toEqual(lich.tinhCanChiThangTaiThoiDiem(noon));
    expect(response.trucTaiGiuaNgay).toBeDefined();
    expect(response.ngayAmTrongThang).toBeGreaterThanOrEqual(1);
    expect(response.ngayAmTrongThang).toBeLessThanOrEqual(30);
    expect(phanTichNgayDanSu(response.ngaySoc)).toBeDefined();
    expect(response.phamVi).toBe('DU_KIEN_LICH_PHAP_CHUA_PHO_CHU');
    expect(response).not.toHaveProperty('xepLoai');
    expect(response).not.toHaveProperty('nen');
    expect(response).not.toHaveProperty('ky');
    expect(response).not.toHaveProperty('ngaySinh');
  });

  it('ghi tiết khí trong ngày độc lập với Can Chi năm/tháng xét tại chính ngọ', () => {
    const spring = controller.xemNgay('2026-02-04', 'Asia/Ho_Chi_Minh');
    expect(spring.tietKhiTrongNgay).toEqual(
      lich.tinhTietKhiTrongNgay('2026-02-04', 'Asia/Ho_Chi_Minh'),
    );
    expect(spring.gioThamChieu).toBe('12:00');
    expect(spring).not.toHaveProperty('canChiNamCaNgay');
    expect(spring.phamVi).toBe('DU_KIEN_LICH_PHAP_CHUA_PHO_CHU');
  });

  it('múi giờ không có giá trị thì dùng Asia/Ho_Chi_Minh, ngày sai bị từ chối', () => {
    expect(controller.xemNgay('2026-11-29').muiGio).toBe('Asia/Ho_Chi_Minh');
    expect(() => controller.xemNgay('2026-02-30')).toThrow();
    expect(() => controller.xemNgay('2026-11-29', 'Asia/Invalid')).toThrow();
  });
});

describe('HTTP /calendar/days/:date — không có DOB và không có Q11 verdict', () => {
  let close: (() => Promise<void>) | undefined;

  afterEach(async () => {
    await close?.();
    close = undefined;
  });

  it('trả 200 khi không nhập ngày sinh và 400 cho ngày sai/múi giờ sai', async () => {
    const app = await taoUngDung({ batShutdownHooks: false });
    await app.listen(0, '127.0.0.1');
    close = () => app.close();

    const url = await app.getUrl();
    const ok = await fetch(url + '/calendar/days/2026-11-29');
    expect(ok.status).toBe(200);
    const result = (await ok.json()) as Record<string, unknown>;
    expect(result.ngayDanSu).toBe('2026-11-29');
    expect(result.muiGio).toBe('Asia/Ho_Chi_Minh');
    expect(result).toHaveProperty('canChiNgay');
    expect(result).toHaveProperty('ngayAmTrongThang');
    expect(result).toHaveProperty('tietKhiTrongNgay');
    expect(result.phamVi).toBe('DU_KIEN_LICH_PHAP_CHUA_PHO_CHU');
    expect(result).not.toHaveProperty('thongKe');
    expect(result).not.toHaveProperty('xepLoai');
    expect(result).not.toHaveProperty('nen');

    const invalidDate = await fetch(url + '/calendar/days/2026-02-30');
    expect(invalidDate.status).toBe(400);
    const invalidZone = await fetch(url + '/calendar/days/2026-11-29?muiGio=Asia%2FInvalid');
    expect(invalidZone.status).toBe(400);
    // Existing selection endpoints remain intact; this adds no Q11 route.
  });
});
