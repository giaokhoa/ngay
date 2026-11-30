import { BadRequestException } from '@nestjs/common';
import { describe, expect, it, vi } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { TietKhi } from '../calendar/domain/solar-term';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { ChungCuNguonQ11CongKhaiController } from './book-day-evidence.controller';

const tiet = new TinhTietKhiService();
const lich = new TinhLichService(tiet, new TinhThoVuongService(tiet));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const ctrl = () => new ChungCuNguonQ11CongKhaiController(lich, factors, rules);
const tz = 'Asia/Ho_Chi_Minh';

describe('D5 source-only common date→activity and activity→date range', () => {
  it('uses the same one-day Q10/Q11 gate and preserves full day order; never filters by matched Yi', () => {
    const spy = vi.fn((...args: Parameters<TinhYeuToNgayService['tinh']>) => factors.tinh(...args));
    const endpoint = new ChungCuNguonQ11CongKhaiController(
      lich,
      { tinh: spy } as TinhYeuToNgayService,
      rules,
    );
    const result = endpoint.xemChungCuKhoangTheoViec(
      'Q11:SECTION_51',
      '2026-11-01',
      '2026-11-30',
      tz,
    );
    expect(spy).toHaveBeenCalledTimes(30);
    expect(result).toMatchObject({
      maMucNguon: 'Q11:SECTION_51',
      tenHan: '開市',
      muiGio: tz,
      tuNgay: '2026-11-01',
      denNgay: '2026-11-30',
      soNgay: 30,
      phamVi: 'CHUNG_CU_NGUON_THEO_VIEC_KHONG_TUYEN_NGAY',
      trangThaiKetLuan: 'CHUA_DU_CHUNG_CU_KET_LUAN_THEO_SACH',
      duocKetLuanNgay: false,
      ngayDaDuocChon: [],
    });
    expect(result.theoNgay.map((row) => row.ngayDanSu)).toEqual(
      Array.from({ length: 30 }, (_, i) => congNgayDanSu('2026-11-01', i)),
    );
    expect(
      result.theoNgay.every(
        (row) =>
          row.duocKetLuanNgay === false &&
          row.lyDoChan.includes('Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE'),
      ),
    ).toBe(true);
    expect(result).not.toHaveProperty('xepLoai');
    expect(result).not.toHaveProperty('ngayTot');
    expect(result).not.toHaveProperty('ngayGoiY');
    const sourceDay = ctrl().xemChungCuNgay('2026-11-29', tz, 'Q11:SECTION_51');
    const row = result.theoNgay.find((item) => item.ngayDanSu === '2026-11-29')!;
    expect(row.soDieuKienNenNguonKhop).toBe(sourceDay.chiTietMucDaChon!.soDieuKienNenNguon);
    expect(row.soDieuKienKyNguonKhop).toBe(sourceDay.chiTietMucDaChon!.soDieuKienKyNguon);
    expect(row.lyDoChan).toEqual(sourceDay.chiTietMucDaChon!.lyDoChuaDuKetLuan);
  }, 90000);

  it('source-only Q11 §12 without vertical keeps EVERY date and blocks despite zero raw matches', () => {
    const response = ctrl().xemChungCuKhoangTheoViec('Q11:SECTION_12', '2026-11-28', '2026-11-30');
    expect(response.theoNgay).toHaveLength(3);
    expect(
      response.theoNgay.map((r) => [r.soDieuKienNenNguonKhop, r.soDieuKienKyNguonKhop]),
    ).toEqual([
      [0, 0],
      [0, 0],
      [0, 0],
    ]);
    expect(response.theoNgay.every((r) => r.lyDoChan.includes('Q11_CHUA_CO_CROSSWALK'))).toBe(true);
    expect(response.ngayDaDuocChon).toEqual([]);
    expect(response.duocKetLuanNgay).toBe(false);
  });

  it('rejects missing use/date, invalid date, reversed range, cross-month, invalid IANA and fake ID', () => {
    const invalid = [
      [undefined, '2026-11-01', '2026-11-30', tz],
      ['Q11:SECTION_74', '2026-11-01', '2026-11-30', tz],
      ['Q11:SECTION_51', undefined, '2026-11-30', tz],
      ['Q11:SECTION_51', '2026-11-01', undefined, tz],
      ['Q11:SECTION_51', '2026-02-30', '2026-02-30', tz],
      ['Q11:SECTION_51', '2026-11-30', '2026-11-29', tz],
      ['Q11:SECTION_51', '2026-11-29', '2026-12-01', tz],
      ['Q11:SECTION_51', '2026-11-01', '2026-11-30', 'Mars/Phobos'],
      ['Q11:SECTION_51', '2026-11-01', '2027-11-01', tz],
    ] as const;
    for (const args of invalid) {
      expect(() => ctrl().xemChungCuKhoangTheoViec(...args)).toThrow(BadRequestException);
    }
  });

  it('leap year February has 29 dates; 31-day month has 31 factor passes', () => {
    const leap = ctrl().xemChungCuKhoangTheoViec('Q11:SECTION_17', '2028-02-01', '2028-02-29', tz);
    expect(leap.soNgay).toBe(29);
    expect(leap.theoNgay.at(-1)?.ngayDanSu).toBe('2028-02-29');
    expect(leap.ngayDaDuocChon).toEqual([]);
    const spy = vi.fn((...args: Parameters<TinhYeuToNgayService['tinh']>) => factors.tinh(...args));
    const endpoint = new ChungCuNguonQ11CongKhaiController(
      lich,
      { tinh: spy } as TinhYeuToNgayService,
      rules,
    );
    const october = endpoint.xemChungCuKhoangTheoViec(
      'Q11:SECTION_73',
      '2026-10-01',
      '2026-10-31',
      tz,
    );
    expect(october.soNgay).toBe(31);
    expect(october.theoNgay).toHaveLength(31);
    expect(spy).toHaveBeenCalledTimes(31);
    expect(october.theoNgay.every((r) => r.duocKetLuanNgay === false)).toBe(true);
  }, 90000);

  it('36 Jie at 3 IANA timezones are not admitted as whole-day recommendations', () => {
    const terms = [
      TietKhi.LAP_XUAN,
      TietKhi.KINH_TRAP,
      TietKhi.THANH_MINH,
      TietKhi.LAP_HA,
      TietKhi.MANG_CHUNG,
      TietKhi.TIEU_THU,
      TietKhi.LAP_THU,
      TietKhi.BACH_LO,
      TietKhi.HAN_LO,
      TietKhi.LAP_DONG,
      TietKhi.DAI_TUYET,
      TietKhi.TIEU_HAN,
    ];
    for (const zone of [tz, 'America/Los_Angeles', 'Pacific/Auckland']) {
      for (const term of terms) {
        const date = tinhNgayDanSuTaiMuiGio(tiet.tinhThoiDiemTietKhi(2026, term), zone);
        const data = ctrl().xemChungCuKhoangTheoViec('Q11:SECTION_51', date, date, zone);
        expect(data.theoNgay[0]?.ngayDanSu).toBe(date);
        expect(data.theoNgay[0]?.lyDoChan).toContain('Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE');
        expect(data.duocKetLuanNgay).toBe(false);
        expect(data.ngayDaDuocChon).toHaveLength(0);
      }
    }
  }, 90000);

  it('one day source-only range and existing single-day use share exact statuses for §29 and §72', () => {
    for (const id of ['Q11:SECTION_29', 'Q11:SECTION_72']) {
      const a = ctrl().xemChungCuKhoangTheoViec(id, '2026-11-29', '2026-11-29', tz);
      const b = ctrl().xemChungCuNgay('2026-11-29', tz, id);
      expect(a.theoNgay[0]).toMatchObject({
        soDieuKienNenNguonKhop: b.chiTietMucDaChon!.soDieuKienNenNguon,
        soDieuKienKyNguonKhop: b.chiTietMucDaChon!.soDieuKienKyNguon,
        lyDoChan: b.chiTietMucDaChon!.lyDoChuaDuKetLuan,
        duocKetLuanNgay: false,
      });
    }
  });
});
