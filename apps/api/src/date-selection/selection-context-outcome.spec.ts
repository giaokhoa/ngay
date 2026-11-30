import { describe, expect, it } from 'vitest';
import {
  HO_SO_AN_TANG_CHUYEN_SAU,
  HO_SO_CHON_NGAY_CO_BAN,
  HO_SO_LICH_CONG_KHAI,
  HO_SO_TU_TAO_CHUYEN_SAU,
} from './selection-context';
import { danhGiaBoiCanhNgayHiepKy } from './selection-context-outcome';
import { kiemTraKetQuaLuanHiepKyTruocCongBo } from './selection-outcome';

const range = { tuNgay: '2026-12-01', denNgay: '2026-12-31' };
const date = '2026-12-12';

describe('D1.5/D1.6/D1.7 full context -> canonical undecided outcome', () => {
  it('normal date search only asks date range, never DOB, keeps Q10 blocked', () => {
    const r = danhGiaBoiCanhNgayHiepKy('Q11:SECTION_51', date, HO_SO_CHON_NGAY_CO_BAN, {
      luong: 'CHON_NGAY',
      timezone: 'Asia/Ho_Chi_Minh',
      khoang: range,
    });
    expect(r.loai).toBe('BI_CHAN_NGUON');
    if (r.loai !== 'BI_CHAN_NGUON') throw new Error('No book outcome');
    expect(r.thieuYeuCau).toEqual([]);
    expect(r.ketQua).toMatchObject({
      maDungSu: 'Q11:SECTION_51',
      ngayIso: date,
      trangThaiChungMinh: 'CHUA_KHOA_NGUON',
      phoChu: { loai: 'CHUA_KET_LUAN' },
      khaNangTuyenChon: 'CHUA_THE_KET_LUAN',
    });
    expect(r.ketQua.ruleRevision).toMatch(/^Q10:[0-9a-f]{64};Q11:[0-9a-f]{64}$/);
    expect(r.ketQua.bangChung.gioiHanPhamVi).toContain('CONTEXT_PROFILE:CHON_NGAY_THEO_VIEC');
    expect(kiemTraKetQuaLuanHiepKyTruocCongBo(r.ketQua)).toEqual([]);
  });

  it('missing range yields missing context rather than Ji/day rejected', () => {
    const r = danhGiaBoiCanhNgayHiepKy('Q11:SECTION_51', date, HO_SO_CHON_NGAY_CO_BAN, {
      luong: 'CHON_NGAY',
      timezone: 'Asia/Ho_Chi_Minh',
    });
    expect(r.loai).toBe('THIEU_DAU_VAO');
    if (r.loai !== 'THIEU_DAU_VAO') throw new Error('Missing-range verdict');
    expect(r.thieuYeuCau).toEqual(['KHOANG_THOI_GIAN']);
    expect(r.ketQua.trangThaiChungMinh).toBe('THIEU_NGU_CANH');
    expect(r.ketQua.bangChung.thieuDauVao).toEqual(['KHOANG_THOI_GIAN']);
    expect(r.ketQua.phoChu.loai).toBe('CHUA_KET_LUAN');
  });

  it('tu tạo requires the year of CHU_NHA and all three independent spatial fields', () => {
    const r = danhGiaBoiCanhNgayHiepKy('Q11:SECTION_44', date, HO_SO_TU_TAO_CHUYEN_SAU, {
      luong: 'TUYEN_TRACH_CHUYEN_SAU',
      timezone: 'Asia/Ho_Chi_Minh',
      khoang: range,
      nguoiLienQuan: [{ vaiTro: 'NGUOI_MAT', namSinh: 1948 }],
      viTri: { son: 'S', huong: 'H' },
    });
    expect(r.loai).toBe('THIEU_DAU_VAO');
    if (r.loai !== 'THIEU_DAU_VAO') throw new Error('Missing-input verdict');
    expect(r.thieuYeuCau).toEqual(['CHU_NHA_NAM_SINH', 'LONG']);
    expect(r.ketQua.khaNangTuyenChon).toBe('CHUA_THE_KET_LUAN');
  });

  it('an táng uses NGUOI_MAT rather than owner year and does not infer date fitness', () => {
    const r = danhGiaBoiCanhNgayHiepKy('Q11:SECTION_72', date, HO_SO_AN_TANG_CHUYEN_SAU, {
      luong: 'TUYEN_TRACH_CHUYEN_SAU',
      timezone: 'Asia/Ho_Chi_Minh',
      khoang: range,
      nguoiLienQuan: [{ vaiTro: 'NGUOI_MAT', namSinh: 1948 }],
      viTri: { long: 'L', son: 'S', huong: 'H' },
    });
    expect(r.loai).toBe('BI_CHAN_NGUON');
    if (r.loai !== 'BI_CHAN_NGUON') throw new Error('Source gate missing');
    expect(r.ketQua.bangChung.gioiHanPhamVi).toContain('PROFILE_CHUA_DU_NGUON');
    expect(r.ketQua.phoChu.loai).toBe('CHUA_KET_LUAN');
  });

  it('source-only §12 is admitted as a canonical catalog ID, but never a Yi', () => {
    const r = danhGiaBoiCanhNgayHiepKy('Q11:SECTION_12', date, HO_SO_CHON_NGAY_CO_BAN, {
      luong: 'CHON_NGAY',
      timezone: 'Asia/Ho_Chi_Minh',
      khoang: range,
    });
    expect(r.loai).toBe('BI_CHAN_NGUON');
    if (r.loai !== 'BI_CHAN_NGUON') throw new Error('No book outcome');
    expect(r.ketQua.bangChung.quyTacQ11).toEqual([]);
  });

  it('forged context profile claim cannot certify Q10 or issue a selection verdict', () => {
    const r = danhGiaBoiCanhNgayHiepKy(
      'Q11:SECTION_51',
      date,
      { ...HO_SO_CHON_NGAY_CO_BAN, daDuNguonDeKetLuan: true },
      { luong: 'CHON_NGAY', timezone: 'Asia/Ho_Chi_Minh', khoang: range },
    );
    expect(r.loai).toBe('BI_CHAN_NGUON');
    if (r.loai !== 'BI_CHAN_NGUON') throw new Error('No book outcome');
    expect(r.ketQua.bangChung.gioiHanPhamVi).toContain(
      'PROFILE_DU_NGUON_KHAI_BAO_KHONG_THAY_ORACLE_Q10',
    );
  });

  it('rejects invalid day, unknown source, false calendar activity, invalid timezone', () => {
    const ctx = { luong: 'CHON_NGAY' as const, timezone: 'Asia/Ho_Chi_Minh', khoang: range };
    for (const [id, dateString, reason] of [
      ['Q11:SECTION_74', date, 'Mã Dụng sự'],
      ['Q11:SECTION_51', '2026-02-30', 'Ngày xét'],
      ['Q36:BIEN_NGUY_01', date, 'Mã Dụng sự'],
    ] as const) {
      const r = danhGiaBoiCanhNgayHiepKy(id, dateString, HO_SO_CHON_NGAY_CO_BAN, ctx);
      expect(r.loai).toBe('LOI_DAU_VAO');
      if (r.loai !== 'LOI_DAU_VAO') throw new Error('Invalid data admitted');
      expect(r.loiCauTruc.join(' ')).toContain(reason);
      expect(r).not.toHaveProperty('ketQua');
    }
    const calendar = danhGiaBoiCanhNgayHiepKy('Q11:SECTION_51', date, HO_SO_LICH_CONG_KHAI, {
      luong: 'XEM_LICH',
      timezone: 'Asia/Ho_Chi_Minh',
    });
    expect(calendar.loai).toBe('LOI_DAU_VAO');
    const badZone = danhGiaBoiCanhNgayHiepKy('Q11:SECTION_51', date, HO_SO_CHON_NGAY_CO_BAN, {
      ...ctx,
      timezone: 'Invalid/TZ',
    });
    expect(badZone.loai).toBe('LOI_DAU_VAO');
  });

  it('input duplicates cannot choose a birth year, and they do not return a candidate outcome', () => {
    const base = {
      luong: 'TUYEN_TRACH_CHUYEN_SAU' as const,
      timezone: 'Asia/Ho_Chi_Minh',
      khoang: range,
      viTri: { long: 'L', son: 'S', huong: 'H' },
    };
    for (const people of [
      [
        { vaiTro: 'CHU_NHA' as const, namSinh: 1978 },
        { vaiTro: 'CHU_NHA' as const, namSinh: 1982 },
      ],
      [
        { vaiTro: 'CHU_NHA' as const, namSinh: 1978 },
        { vaiTro: 'CHU_NHA' as const, namSinh: 1978 },
      ],
    ]) {
      const r = danhGiaBoiCanhNgayHiepKy('Q11:SECTION_44', date, HO_SO_TU_TAO_CHUYEN_SAU, {
        ...base,
        nguoiLienQuan: people,
      });
      expect(r.loai).toBe('LOI_DAU_VAO');
      if (r.loai !== 'LOI_DAU_VAO') throw new Error('Duplicate accepted');
      expect(r.loiCauTruc.join(' ')).toContain('bị lặp');
    }
    const fakeRole = danhGiaBoiCanhNgayHiepKy('Q11:SECTION_44', date, HO_SO_TU_TAO_CHUYEN_SAU, {
      ...base,
      nguoiLienQuan: [{ vaiTro: 'TRUONG_TOC' as 'CHU_NHA', namSinh: 1982 }],
    });
    expect(fakeRole.loai).toBe('LOI_DAU_VAO');
    if (fakeRole.loai !== 'LOI_DAU_VAO') throw new Error('Fake role accepted');
    expect(fakeRole.loiCauTruc).toContain('Vai trò tương chủ không hợp lệ');
  });

  it('rejects a fabricated candidate date outside the caller-selected range', () => {
    const r = danhGiaBoiCanhNgayHiepKy('Q11:SECTION_51', '2027-01-01', HO_SO_CHON_NGAY_CO_BAN, {
      luong: 'CHON_NGAY',
      timezone: 'Asia/Ho_Chi_Minh',
      khoang: range,
    });
    expect(r.loai).toBe('LOI_DAU_VAO');
    if (r.loai !== 'LOI_DAU_VAO') throw new Error('Out-of-range accepted');
    expect(r.loiCauTruc).toContain('Ngày xét nằm ngoài khoảng tuyển trạch đã yêu cầu');
    expect(r).not.toHaveProperty('ketQua');
  });

  it('missing/blank Long Sơn Hướng are not auto-completed by another direction', () => {
    const r = danhGiaBoiCanhNgayHiepKy('Q11:SECTION_44', date, HO_SO_TU_TAO_CHUYEN_SAU, {
      luong: 'TUYEN_TRACH_CHUYEN_SAU',
      timezone: 'Asia/Ho_Chi_Minh',
      khoang: range,
      nguoiLienQuan: [{ vaiTro: 'CHU_NHA', namSinh: 1982 }],
      viTri: { long: ' ', son: 'S', huong: 'H' },
    });
    expect(r.loai).toBe('LOI_DAU_VAO');
    if (r.loai !== 'LOI_DAU_VAO') throw new Error('Blank Long accepted');
    expect(r.loiCauTruc).toContain('Vị trí LONG không hợp lệ');
  });
});
