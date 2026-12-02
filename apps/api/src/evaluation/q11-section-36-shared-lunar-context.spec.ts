import { describe, expect, it } from 'vitest';
import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import {
  kiemTraChungCuHaiDieuKienLichQ11M36A3,
  lapChungCuHaiDieuKienLichQ11M36A3,
} from './q11-section-36-shared-lunar-context';

const solar = new TinhTietKhiService();
const calendar = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const source = (day: string, zone: string) =>
  lapBoChungCuNguonQ10Q11TheoNgay(day, zone, calendar, factors, rules);

describe('A3 M2: single day-source bundle, separate 十五日 vs 朔弦望, modern leap is NOT original', () => {
  it('literal lunar day 15 in two technical leap months stays a distinct book lexeme from the phase Ji', () => {
    // These modern date starts are HKO controls ALREADY recorded in
    // calendar/lunar-month.spec.ts, not dates printed in Hiệp Kỷ.
    // The independent book oracle is the recurring 十五日 lexeme alone.
    for (const [modernMoonStart, modern15, leapMonth] of [
      ['2025-07-25', '2025-08-08', 6],
      ['2028-06-23', '2028-07-07', 5],
      ['2033-12-22', '2034-01-05', 11],
    ] as const) {
      expect(congNgayDanSu(modernMoonStart, 14)).toBe(modern15);
      const b = source(modern15, 'Asia/Shanghai');
      const a = lapChungCuHaiDieuKienLichQ11M36A3(modern15, 'Asia/Shanghai', b, calendar);
      expect(a).toMatchObject({
        ngayDanSu: modern15,
        maMucNguon: 'Q11:SECTION_36',
        ngayTrongThangTheoSocPhanMem: 15,
        ngaySocTheoPhanMem: modernMoonStart,
        thangNhuanTheoQuyUocHienDai: true,
        thangAmTheoQuyUocHienDai: leapMonth,
        dieuKien15TheoNguonQ11: 'KHOP_DIEU_KIEN',
        phamViQuyUocNgayPhaNguyenThu: 'CHUA_DU_CHUNG_CU',
        phamViThangNhuanNguyenThu: 'CHUA_DU_CHUNG_CU',
        ketQuaKyDuongTinh: 'CHUA_DU_CHUNG_CU',
        duocKetLuanNgay: false,
        duocPhepChonNgay: false,
      });
      expect(a.dieuKienPhaTheoNguonQ11).not.toBe('KHOP_DIEU_KIEN');
      expect(kiemTraChungCuHaiDieuKienLichQ11M36A3(a, modern15, 'Asia/Shanghai', b, calendar)).toBe(
        true,
      );
    }
  }, 90000);

  it('independent control: 14 and 16 (relative to a modern lunar month start) are NOT source 十五日', () => {
    for (const day of ['2025-08-07', '2025-08-09']) {
      const b = source(day, 'Asia/Shanghai');
      const a = lapChungCuHaiDieuKienLichQ11M36A3(day, 'Asia/Shanghai', b, calendar);
      expect(a.ngayTrongThangTheoSocPhanMem).toBe(day.endsWith('07') ? 14 : 16);
      expect(a.dieuKien15TheoNguonQ11).toBe('KHONG_KHOP_DIEU_KIEN');
      expect(a.dieuKienPhaTheoNguonQ11).not.toBe('KHOP_DIEU_KIEN');
      expect(a.duocKetLuanNgay).toBe(false);
    }
  }, 60000);

  it('three IANA zones and Gregorian leap day never promote either source clause to a date verdict', () => {
    for (const zone of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland']) {
      for (const day of ['2026-11-29', '2028-02-29']) {
        const b = source(day, zone);
        const evidence = lapChungCuHaiDieuKienLichQ11M36A3(day, zone, b, calendar);
        expect(evidence.ngayDanSu).toBe(day);
        expect(evidence.muiGio).toBe(zone);
        expect(evidence.dieuKienPhaTheoNguonQ11).toBe(b.phuDinhKyPhaQ10.ketQuaDieuKien);
        expect(evidence.duocKetLuanNgay).toBe(false);
        expect(evidence.duocPhepChonNgay).toBe(false);
        expect(evidence.phamViQuyUocNgayPhaNguyenThu).toBe('CHUA_DU_CHUNG_CU');
      }
    }
  }, 90000);

  it('fail-closed on forged date/zone, source phase leaf, lunar day 15 and publish permissions', () => {
    const day = '2026-11-29';
    const zone = 'Asia/Ho_Chi_Minh';
    const b = source(day, zone);
    const original = lapChungCuHaiDieuKienLichQ11M36A3(day, zone, b, calendar);
    expect(kiemTraChungCuHaiDieuKienLichQ11M36A3(original, day, zone, b, calendar)).toBe(true);
    for (const mutate of [
      (v: Record<string, unknown>) => {
        v.ngayDanSu = '2026-11-30';
      },
      (v: Record<string, unknown>) => {
        v.muiGio = 'Pacific/Auckland';
      },
      (v: Record<string, unknown>) => {
        v.thangNhuanTheoQuyUocHienDai = true;
      },
      (v: Record<string, unknown>) => {
        v.dieuKienPhaTheoNguonQ11 = 'KHOP_DIEU_KIEN';
      },
      (v: Record<string, unknown>) => {
        v.phamViQuyUocNgayPhaNguyenThu = 'DA_KHOA';
      },
      (v: Record<string, unknown>) => {
        v.duocKetLuanNgay = true;
      },
      (v: Record<string, unknown>) => {
        v.duocPhepChonNgay = true;
      },
    ]) {
      const forgery = structuredClone(original) as unknown as Record<string, unknown>;
      mutate(forgery);
      expect(
        kiemTraChungCuHaiDieuKienLichQ11M36A3(
          forgery as unknown as typeof original,
          day,
          zone,
          b,
          calendar,
        ),
      ).toBe(false);
    }
    const changed = structuredClone(b);
    Object.assign(changed.q10.ngay, { muiGio: 'America/Los_Angeles' });
    expect(() => lapChungCuHaiDieuKienLichQ11M36A3(day, zone, changed, calendar)).toThrow();
    expect(() => lapChungCuHaiDieuKienLichQ11M36A3('1800-01-01', zone, b, calendar)).toThrow(
      RangeError,
    );
  }, 90000);
});
