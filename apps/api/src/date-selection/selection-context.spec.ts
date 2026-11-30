import { describe, expect, it } from 'vitest';

import {
  HO_SO_AN_TANG_CHUYEN_SAU,
  HO_SO_CHON_NGAY_CO_BAN,
  HO_SO_LICH_CONG_KHAI,
  HO_SO_TU_TAO_CHUYEN_SAU,
  kiemTraBoiCanhTuyenTrach,
} from './selection-context';

describe('D1.5 — yêu cầu ngữ cảnh riêng theo luồng tuyển trạch', () => {
  it('mở lịch công khai không DOB, khoảng tháng hay phương vị', () => {
    expect(
      kiemTraBoiCanhTuyenTrach(HO_SO_LICH_CONG_KHAI, {
        luong: 'XEM_LICH',
        timezone: 'Asia/Ho_Chi_Minh',
      }),
    ).toEqual({ thieuYeuCau: [], biChanNguon: false, loiCauTruc: [] });
  });

  it('chọn ngày theo việc chỉ đòi khoảng, không ép người dùng nhập năm sinh', () => {
    expect(
      kiemTraBoiCanhTuyenTrach(HO_SO_CHON_NGAY_CO_BAN, {
        luong: 'CHON_NGAY',
        timezone: 'Asia/Ho_Chi_Minh',
        khoang: { tuNgay: '2026-12-01', denNgay: '2026-12-31' },
      }),
    ).toEqual({ thieuYeuCau: [], biChanNguon: true, loiCauTruc: [] });
    expect(HO_SO_CHON_NGAY_CO_BAN.yeuCau).not.toContain('CHU_NHA_NAM_SINH');
  });

  it('sửa tạo Q33 chỉ lấy sinh niên chủ nhà; không lấy năm sinh người mất thay thế', () => {
    const result = kiemTraBoiCanhTuyenTrach(HO_SO_TU_TAO_CHUYEN_SAU, {
      luong: 'TUYEN_TRACH_CHUYEN_SAU',
      timezone: 'Asia/Ho_Chi_Minh',
      khoang: { tuNgay: '2026-12-01', denNgay: '2026-12-20' },
      nguoiLienQuan: [{ vaiTro: 'NGUOI_MAT', namSinh: 1948 }],
      viTri: { long: '...', son: '...', huong: '...' },
    });
    expect(result.thieuYeuCau).toEqual(['CHU_NHA_NAM_SINH']);
    expect(result.biChanNguon).toBe(true);
    expect(result.loiCauTruc).toEqual([]);
  });

  it('an táng Q33 lấy năm sinh người mất, không lấy năm sinh chủ nhà thay thế', () => {
    const result = kiemTraBoiCanhTuyenTrach(HO_SO_AN_TANG_CHUYEN_SAU, {
      luong: 'TUYEN_TRACH_CHUYEN_SAU',
      timezone: 'Asia/Ho_Chi_Minh',
      khoang: { tuNgay: '2026-12-01', denNgay: '2026-12-20' },
      nguoiLienQuan: [{ vaiTro: 'CHU_NHA', namSinh: 1978 }],
      viTri: { long: '...', son: '...', huong: '...' },
    });
    expect(result.thieuYeuCau).toEqual(['NGUOI_MAT_NAM_SINH']);
    expect(result.biChanNguon).toBe(true);
  });

  it('không gộp Long/Sơn/Hướng: có Sơn/Hướng chưa đủ Long', () => {
    const result = kiemTraBoiCanhTuyenTrach(HO_SO_TU_TAO_CHUYEN_SAU, {
      luong: 'TUYEN_TRACH_CHUYEN_SAU',
      timezone: 'Asia/Ho_Chi_Minh',
      khoang: { tuNgay: '2026-12-01', denNgay: '2026-12-20' },
      nguoiLienQuan: [{ vaiTro: 'CHU_NHA', namSinh: 1982 }],
      viTri: { son: 'SON_X', huong: 'HUONG_Y' },
    });
    expect(result.thieuYeuCau).toEqual(['LONG']);
    expect(result.biChanNguon).toBe(true);
  });

  it('nhập đủ dữ liệu vẫn không tự gỡ cổng nguồn Q2/Q3/Q8/Q14–19/Q33–34', () => {
    const result = kiemTraBoiCanhTuyenTrach(HO_SO_TU_TAO_CHUYEN_SAU, {
      luong: 'TUYEN_TRACH_CHUYEN_SAU',
      timezone: 'Asia/Ho_Chi_Minh',
      khoang: { tuNgay: '2026-12-01', denNgay: '2026-12-20' },
      nguoiLienQuan: [{ vaiTro: 'CHU_NHA', namSinh: 1982 }],
      viTri: { long: 'L', son: 'S', huong: 'H' },
    });
    expect(result.thieuYeuCau).toEqual([]);
    expect(result.biChanNguon).toBe(true);
  });

  it('không chọn ngầm một năm sinh khi Q33 nhận nhiều bản ghi cùng vai trò', () => {
    const result = kiemTraBoiCanhTuyenTrach(HO_SO_TU_TAO_CHUYEN_SAU, {
      luong: 'TUYEN_TRACH_CHUYEN_SAU',
      timezone: 'Asia/Ho_Chi_Minh',
      khoang: { tuNgay: '2026-12-01', denNgay: '2026-12-20' },
      nguoiLienQuan: [
        { vaiTro: 'CHU_NHA', namSinh: 1978 },
        { vaiTro: 'CHU_NHA', namSinh: 1982 },
      ],
      viTri: { long: 'L', son: 'S', huong: 'H' },
    });
    expect(result.loiCauTruc).toContain('Vai trò CHU_NHA bị lặp: không thể chọn ngầm năm sinh');
    expect(result.thieuYeuCau).toEqual([]);
    expect(result.biChanNguon).toBe(true);
  });

  it('không chấp nhận ngày không tồn tại, khoảng đảo, TZ không hợp lệ, năm sinh sai', () => {
    const result = kiemTraBoiCanhTuyenTrach(HO_SO_TU_TAO_CHUYEN_SAU, {
      luong: 'TUYEN_TRACH_CHUYEN_SAU',
      timezone: 'Asia/Invalid',
      khoang: { tuNgay: '2026-02-30', denNgay: '2026-02-01' },
      nguoiLienQuan: [{ vaiTro: 'CHU_NHA', namSinh: 2026.5 }],
      viTri: { long: 'L', son: 'S', huong: 'H' },
    });
    expect(result.loiCauTruc).toContain('Múi giờ IANA không hợp lệ');
    expect(result.loiCauTruc).toContain('Khoảng ngày phải là ISO YYYY-MM-DD tồn tại');
    expect(result.loiCauTruc).toContain('Năm sinh không hợp lệ cho vai trò CHU_NHA');
  });

  it('sử dụng sai luồng bị chặn; Hán Q33 có nguồn, không dùng DOB cá nhân hóa', () => {
    expect(HO_SO_TU_TAO_CHUYEN_SAU.thamChieu).toMatchObject([
      { quyen: 33, tap: 2, trang: 733, daXacMinh: true },
      { quyen: 33, tenGoc: '論相主', daXacMinh: true },
    ]);
    expect(
      kiemTraBoiCanhTuyenTrach(HO_SO_LICH_CONG_KHAI, {
        luong: 'CHON_NGAY',
        timezone: 'Asia/Ho_Chi_Minh',
      }).loiCauTruc,
    ).toEqual(['Luồng CHON_NGAY không khớp hồ sơ LICH_CONG_KHAI']);
  });
});
