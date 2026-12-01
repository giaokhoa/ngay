import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { DiaChi } from '../calendar/domain/earthly-branch';
import { ThienCan } from '../calendar/domain/heavenly-stem';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { tinhCanChiNgay } from '../calendar/sexagenary-day';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { DungSuService } from '../activities/activities.service';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { doiChieuPC31UngVienThangAmThienVan } from './q10-pc29-pc31-source-candidates';

const solar = new TinhTietKhiService();
const calendar = new TinhLichService(solar, new TinhThoVuongService(solar));
const china = 'Asia/Shanghai';
const lookup = (day: string, zone = china) =>
  doiChieuPC31UngVienThangAmThienVan(day, zone, calendar);

/** Two INDEPENDENT source vectors: Hán Q10 WYG_010-77a (not an output
 * derived from CAP_PC31) and HKO 2026 official monthly calendar boundaries.
 * HKO is for computational QA, never an authorized Q10 Qing source rule.
 */
const book: readonly [number, ThienCan, DiaChi, string][] = [
  [2, ThienCan.GIAP, DiaChi.TUAT, '二月甲戌'],
  [4, ThienCan.BINH, DiaChi.THAN, '四月丙申'],
  [6, ThienCan.GIAP, DiaChi.TY, '六月甲子'],
  [7, ThienCan.MAU, DiaChi.THAN, '七月戊申'],
  [8, ThienCan.CANH, DiaChi.THIN, '八月庚辰'],
  [9, ThienCan.TAN, DiaChi.MAO, '九月辛夘'],
  [10, ThienCan.GIAP, DiaChi.TY, '十月甲子'],
  [12, ThienCan.GIAP, DiaChi.TY, '十二月甲子'],
];
const months: readonly [string, number][] = [
  ['2025-12-20', 11],
  ['2026-01-19', 12],
  ['2026-02-17', 1],
  ['2026-03-19', 2],
  ['2026-04-17', 3],
  ['2026-05-17', 4],
  ['2026-06-15', 5],
  ['2026-07-14', 6],
  ['2026-08-13', 7],
  ['2026-09-11', 8],
  ['2026-10-10', 9],
  ['2026-11-09', 10],
  ['2026-12-09', 11],
];

describe('D4 Q10 PC31: real modern lunar-month candidate is NOT a source-certified month/day/Q10 exemption', () => {
  it('pins Hán Q10 WYG_010-77a original bytes, EIGHT month×CanChi pairs AND Đức/Xá/Nguyện conjunctive tail', () => {
    const data = readFileSync(
      resolve(process.cwd(), 'src/sources/source-archive/KR3g0051_010.txt'),
    );
    expect(createHash('sha256').update(data).digest('hex')).toBe(
      '48327766b9f9b1acaaac986e7f86a653d06a15e532d835dce9316ef40d8acdd5',
    );
    const han = data.toString('utf8').replace(/<pb:[^>]+>|[¶\u3000\s]/g, '');
    expect(han).toContain(
      '二月甲戌四月丙申六月甲子七月戊申八月庚辰九月辛夘十月甲子十二月甲子徳合與赦願所㑹之辰諸事不忌',
    );
    const text = lookup('2026-11-29');
    expect(text.maKhoan).toBe('Q10:PHO_CHU_31');
    expect(text.tinhTrangDucHopXaNguyen).toBe('CHUA_CO_ORACLE_DONG_HOI');
    expect(text.duocBoTatCaKy).toBe(false);
  });

  it('365 actual civil 2026 dates: independently written Hán pair/month oracle and HKO lunar starts, no Ji relief even when both match', () => {
    let candidates = 0,
      dayMatches = 0;
    for (let i = 0; i < 365; i++) {
      const date = congNgayDanSu('2026-01-01', i);
      const pair = tinhCanChiNgay(date);
      const month = months.filter(([start]) => start <= date).at(-1)![1];
      const dayExpected = book
        .filter(([, can, chi]) => pair.can === can && pair.chi === chi)
        .map((x) => x[3]);
      const combinedExpected = book
        .filter(([m, can, chi]) => month === m && pair.can === can && pair.chi === chi)
        .map((x) => x[3]);
      const proof = lookup(date);
      expect(proof.canChiNgay).toEqual(pair);
      expect(proof.thangAmHienDai.thang).toBe(month);
      expect(proof.thangAmHienDai.laThangNhuan).toBe(false);
      expect(proof.cacCapTrungCanChiNgay).toEqual(dayExpected);
      expect(proof.cacCapTrungUngVienThangHienDai).toEqual(combinedExpected);
      expect(proof.cacCapTrungUngVienThangHienDaiTrongCaHaiBan).toEqual(
        combinedExpected.filter((han) => han !== '七月戊申'),
      );
      expect(proof.saiKhacVietHan).toBe('VIET_7_CAP_THIEU_THANG_BAY_MAU_THAN_HAN_8_CAP');
      expect(proof.tinhTrangThangNguonQ10).toBe(
        'CHUA_CHUNG_NHAN_THANG_GOC_Q10_DAC_BIET_THANG_NHUAN',
      );
      expect(proof.tinhTrangDucHopXaNguyen).toBe('CHUA_CO_ORACLE_DONG_HOI');
      expect(proof.duocXacNhanKhopQuyTacPC31).toBe(false);
      expect(proof.duocBoTatCaKy).toBe(false);
      expect(proof.duocKetLuanNgay).toBe(false);
      if (dayExpected.length) dayMatches++;
      if (combinedExpected.length) candidates++;
    }
    expect(dayMatches).toBeGreaterThan(candidates);
    expect(candidates).toBeGreaterThan(0);
    expect(candidates).toBeLessThan(365);
  });

  it('leap months cannot be mistaken for original-book numeric month, even though modern calendar knows its number', () => {
    for (const [day, num] of [
      ['2023-03-22', 2],
      ['2025-07-25', 6],
      ['2028-06-23', 5],
      ['2033-12-22', 11],
    ] as const) {
      const r = lookup(day);
      expect(r.thangAmHienDai.thang).toBe(num);
      expect(r.thangAmHienDai.laThangNhuan).toBe(true);
      expect(r.coTheXetPhepThangLichHienDai).toBe(false);
      expect(r.cacCapTrungUngVienThangHienDai).toEqual([]);
      expect(r.duocXacNhanKhopQuyTacPC31).toBe(false);
      expect(r.duocBoTatCaKy).toBe(false);
    }
  });

  it('all 3 months/calendar proof projections stay source-only, with no duplicate Q10/Q11 factor pass', () => {
    const factors = new TinhYeuToNgayService();
    const services = new DungSuService();
    for (const date of ['2026-02-17', '2026-05-17', '2026-11-29']) {
      const bundle = lapBoChungCuNguonQ10Q11TheoNgay(date, china, calendar, factors, services);
      const r = lookup(date);
      expect(bundle.soLanTinhYeuToNgay).toBe(1);
      expect(bundle.phamVi).toBe('D4_SOURCE_EVIDENCE_ONLY_NO_Q10_BALANCE_OR_DATE_VERDICT');
      expect(bundle.nguonSauKhoanConLaiQ10.pc31.duocPhepTuyenBoMoiViecKhongKy).toBe(false);
      expect(r.thangAmHienDai.ngaySoc).toBe(bundle.ngayAm.ngaySoc);
      expect(r.canChiNgay.chi).toBe(bundle.q10.ngay.chiNgay);
      expect(r.duocKetLuanNgay).toBe(false);
    }
  });

  it('rejects invalid original calendars and never promotes a Q10 PC31 oracle on historically unsupported dates', () => {
    expect(() => lookup('1800-01-01')).toThrow(RangeError);
    expect(() => lookup('2105-01-01')).toThrow(RangeError);
    for (const date of ['2026-02-17', '2026-06-15', '2026-11-29']) {
      const r = lookup(date, 'Asia/Ho_Chi_Minh');
      expect(r.phamVi).toBe('PC31_THANG_AM_HIEN_DAI_CHI_LA_UNG_VIEN_KHONG_PHO_CHU');
      expect(r.thangAmHienDai.muiGio).toBe('Asia/Ho_Chi_Minh');
      expect(r.duocBoTatCaKy).toBe(false);
    }
  });
});
