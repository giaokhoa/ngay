import { describe, expect, it } from 'vitest';
import { TinhLichService } from './calendar.service';
import { TinhThoVuongService } from './earth-reign.service';
import { TinhTietKhiService } from './solar-term.service';
import { congNgayDanSu } from './civil-date';
import { tinhThangAmTuSocDongChi } from './lunar-month';

const solar = new TinhTietKhiService();
const calendar = new TinhLichService(solar, new TinhThoVuongService(solar));
const china = 'Asia/Shanghai';
const proof = (date: string, tz = china) => tinhThangAmTuSocDongChi(date, tz, calendar);
const officialDates: readonly [string, number, boolean, number][] = [
  // Independent HKO Gregorian–Lunar Calendar 2023..2026, month STARTS;
  // these values are external QA controls, never original-book rules.
  ['2023-01-22', 1, false, 2023],
  ['2023-03-22', 2, true, 2023],
  ['2024-02-10', 1, false, 2024],
  ['2025-01-29', 1, false, 2025],
  ['2025-06-25', 6, false, 2025],
  ['2025-07-25', 6, true, 2025],
  ['2025-08-23', 7, false, 2025],
  ['2026-01-19', 12, false, 2025],
  ['2026-02-17', 1, false, 2026],
  ['2026-03-19', 2, false, 2026],
  ['2026-05-17', 4, false, 2026],
  ['2026-07-14', 6, false, 2026],
  ['2026-09-11', 8, false, 2026],
  ['2026-11-09', 10, false, 2026],
  ['2026-12-09', 11, false, 2026],
  // HKO official 2033e: 11th month Nov22, leap 11th Dec22.
  ['2033-11-22', 11, false, 2033],
  ['2033-12-22', 11, true, 2033],
  // HKO official 2028e: leap fifth month begins June23.
  ['2028-06-23', 5, true, 2028],
];

describe('D2 lunar month from actual new-moon civil days and winter solstice (not Q10 PC31)', () => {
  it.each(officialDates)(
    'HKO external month-start control %s is lunar %s, leap=%s, lunarYear=%s',
    (date, month, leap, year) => {
      const result = proof(date);
      expect(result).toMatchObject({
        ngayDanSu: date,
        ngaySoc: date,
        thang: month,
        namAm: year,
        laThangNhuan: leap,
        tinhTrang: 'DA_TINH_THEO_QUY_UOC_THIEN_VAN_HIEN_DAI',
        duocXacNhanThangGocQ10PC31: false,
        duocKetLuanNgay: false,
      });
    },
  );
  it('all 365 days of HKO 2026 independent lunar MONTH starts: never substitute Jie month or Gregorian month', () => {
    // Transcribed from HKO 2026 official Gregorian–Lunar Conversion Table
    // (2026e.pdf), plus 2025-12-20 anchoring the preceding lunar month 11.
    const monthStart: readonly [string, number, number][] = [
      ['2025-12-20', 11, 2025],
      ['2026-01-19', 12, 2025],
      ['2026-02-17', 1, 2026],
      ['2026-03-19', 2, 2026],
      ['2026-04-17', 3, 2026],
      ['2026-05-17', 4, 2026],
      ['2026-06-15', 5, 2026],
      ['2026-07-14', 6, 2026],
      ['2026-08-13', 7, 2026],
      ['2026-09-11', 8, 2026],
      ['2026-10-10', 9, 2026],
      ['2026-11-09', 10, 2026],
      ['2026-12-09', 11, 2026],
    ];
    const fromDate = (d: string) => Date.parse(d + 'T00:00:00Z');
    let checked = 0;
    for (let offset = 0; offset < 365; offset++) {
      const date = congNgayDanSu('2026-01-01', offset);
      const start = monthStart.filter(([d]) => d <= date).at(-1)!;
      const result = proof(date);
      expect([result.thang, result.namAm, result.laThangNhuan]).toEqual([
        start[1],
        start[2],
        false,
      ]);
      const expectedDay = Math.round((fromDate(date) - fromDate(start[0])) / 86_400_000) + 1;
      expect(calendar.tinhThongTinNgayAm(date, china).ngayTrongThang).toBe(expectedDay);
      expect(result.ngaySoc).toBe(start[0]);
      expect(result.duocXacNhanThangGocQ10PC31).toBe(false);
      expect(result.duocKetLuanNgay).toBe(false);
      checked++;
    }
    expect(checked).toBe(365);
  });

  it('different civil timezones must not borrow the Chinese/HKO conversion as a book rule', () => {
    for (const zone of [
      'Asia/Ho_Chi_Minh',
      'Asia/Shanghai',
      'America/Los_Angeles',
      'Pacific/Auckland',
    ]) {
      for (const date of ['2024-02-10', '2025-07-25', '2026-02-17', '2026-12-09']) {
        const result = proof(date, zone);
        expect(result.muiGio).toBe(zone);
        expect(result.duocXacNhanThangGocQ10PC31).toBe(false);
        expect(result.duocKetLuanNgay).toBe(false);
        expect(result.thang).toBeGreaterThanOrEqual(1);
        expect(result.thang).toBeLessThanOrEqual(12);
      }
    }
  });

  it('rejects fake solstice and inconsistent lunar month sources, without caching a forged calendar instance', () => {
    const fakeSolstice = {
      tinhThoiDiemTietKhi: (
        year: number,
        term: Parameters<typeof solar.tinhThoiDiemTietKhi>[1],
      ) => {
        const actual = solar.tinhThoiDiemTietKhi(year, term);
        return term === 'DONG_CHI' ? new Date(actual.getTime() + 30 * 86_400_000) : actual;
      },
      tinhThongTinNgayAm: calendar.tinhThongTinNgayAm.bind(calendar),
    };
    expect(() => tinhThangAmTuSocDongChi('2026-07-14', china, fakeSolstice)).toThrow(
      'Đông chí không đúng hoàng kinh 270 độ',
    );
    const fakeMoon = {
      tinhThoiDiemTietKhi: solar.tinhThoiDiemTietKhi.bind(solar),
      tinhThongTinNgayAm: (date: string, zone: string) => {
        const result = calendar.tinhThongTinNgayAm(date, zone);
        return date === '2026-07-14' ? { ...result, ngaySoc: '2026-07-13' } : result;
      },
    } as never;
    expect(() => tinhThangAmTuSocDongChi('2026-07-14', china, fakeMoon)).toThrow();
  });

  it('the before/after civil day of a new moon never borrows the next monthly ordinal', () => {
    for (const [date, month, leap] of officialDates) {
      const former = proof(congNgayDanSu(date, -1));
      const now = proof(date);
      const following = proof(congNgayDanSu(date, 1));
      expect(former.ngaySocKeTiep).toBe(date);
      expect(now.ngaySoc).toBe(date);
      expect(following.thang).toBe(month);
      expect(following.laThangNhuan).toBe(leap);
      expect(former.duocKetLuanNgay).toBe(false);
    }
  });
  it('winter-solstice lunar month is 11, including winter solstice before or after midday', () => {
    for (const year of [2023, 2024, 2025, 2026]) {
      const date = new Intl.DateTimeFormat('en-CA', {
        timeZone: china,
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
      }).format(solar.tinhThoiDiemTietKhi(year, 'DONG_CHI' as never));
      const lunar = proof(date);
      expect(lunar.thang).toBe(11);
      expect(lunar.laThangNhuan).toBe(false);
      expect(lunar.namAm).toBe(year);
    }
  });
  it('rejects absent historical month-ordinal validation and never enables any Q10 auspicious date verdict', () => {
    expect(() => proof('1800-06-01')).toThrow(RangeError);
    expect(() => proof('2105-06-01')).toThrow(RangeError);
    for (const [date] of officialDates) {
      const r = proof(date);
      expect(r.phamVi).toBe('THANG_AM_THIEN_VAN_THAM_KHAO_KHONG_PHO_CHU_Q10');
      expect(r.duocXacNhanThangGocQ10PC31).toBe(false);
      expect(r.duocKetLuanNgay).toBe(false);
    }
  });
});
