import { describe, expect, it } from 'vitest';

import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { TietKhi } from '../calendar/domain/solar-term';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import { layDauHieuNguPhapHanMucQ11 } from './q11-original-grammar-ledger';
import { lapChungCuKhoangTietNguonQ11 } from './q11-seasonal-source-interval';
import { timLyDoChuaDuNguPhapNguonQ11 } from './q11-source-grammar-boundary';
import { TacDongDungSu } from '../activities/activity-rule';

const solar = new TinhTietKhiService();
const lich = new TinhLichService(solar, new TinhThoVuongService(solar));
const zone = 'Asia/Ho_Chi_Minh';
const cases = [
  {
    ma: 'Q11:SECTION_63',
    ten: '伐木',
    page: '23b',
    han: '宜立冬後立春前危日午日申日',
    interval: '立冬後立春前',
    start: TietKhi.LAP_DONG,
    end: TietKhi.LAP_XUAN,
    branches: ['危日', '午日', '申日'],
  },
  {
    ma: 'Q11:SECTION_65',
    ten: '畋獵',
    page: '23b',
    han: '宜霜降後立春前執日危日收日',
    interval: '霜降後立春前',
    start: TietKhi.SUONG_GIANG,
    end: TietKhi.LAP_XUAN,
    branches: ['執日', '危日', '收日'],
  },
  {
    ma: 'Q11:SECTION_66',
    ten: '取魚',
    page: '24a',
    han: '宜雨水後立夏前執日危日收日',
    interval: '雨水後立夏前',
    start: TietKhi.VU_THUY,
    end: TietKhi.LAP_HA,
    branches: ['執日', '危日', '收日'],
  },
] as const;
const proof = (day: string, tz = zone) => lapChungCuKhoangTietNguonQ11(day, tz, lich);
const byId = (day: string, id: string, tz = zone) =>
  proof(day, tz).find((r) => r.maMucNguon === id)!;

describe('D4 §63/65/66 — Vietnamese I p860 and Hán WYG seasonal interval predicates, source-only', () => {
  it('cùng ba câu Hán đã pin, không ghép nhầm điều kiện Trực/Chi thành một Nên đầy đủ', () => {
    const all = proof('2026-04-20');
    expect(all).toHaveLength(3);
    for (const x of cases) {
      const h = layNguyenVanHanMucQ11(x.ma)!;
      const grammar = layDauHieuNguPhapHanMucQ11(x.ma)!;
      const item = all.find((v) => v.maMucNguon === x.ma)!;
      expect(h).toMatchObject({ tieuDeHan: x.ten, trangHanMoDau: x.page, nenHan: x.han });
      expect(grammar.dauHieu).toEqual(
        expect.arrayContaining([
          expect.objectContaining({
            loai: 'KHOANG_TIET_KHI',
            phia: 'YI',
            chuHanNguon: x.interval,
            viTri: 1,
          }),
        ]),
      );
      expect(item).toMatchObject({
        maMucNguon: x.ma,
        tenHan: x.ten,
        trangViet: 860,
        trangHanMoDau: x.page,
        chuHanKhoang: x.interval,
        viTriTrongDoanNen: 1,
        sauTiet: x.start,
        truocTiet: x.end,
        cacNgayNguonHan: [...x.branches],
        phiaVanBanHan: 'YI',
        ketQuaToanMenhDe: 'CHUA_DU_CHUNG_CU',
        duocKetLuanNgay: false,
      });
      const span = h.nenHan!.slice(
        item.viTriTrongDoanNen,
        item.viTriTrongDoanNen + x.interval.length,
      );
      expect(span).toBe(x.interval);
      const firstToken = x.branches[0];
      const location = h.nenHan!.indexOf(firstToken, item.viTriTrongDoanNen + x.interval.length);
      expect(
        timLyDoChuaDuNguPhapNguonQ11(x.ma, TacDongDungSu.NEN, 'TRUC', {
          maMucNguon: x.ma,
          tacDong: TacDongDungSu.NEN,
          chuNguonHan: firstToken,
          viTriTrongDoan: location,
          hinhThuc: 'CU_PHAP_NGAY_TRUC',
          phamVi: 'TRICH_CHU_NGUON_HAN_CHUA_PHAI_DU_PHEP_LUAN',
        }),
      ).toBe('SOLAR_TERM_INTERVAL_NOT_PROVEN');
    }
  });

  it('strict inner dates match source interval, outside dates disprove interval only, never final Yi', () => {
    for (const [id, yes, no] of [
      ['Q11:SECTION_63', '2026-12-12', '2026-08-20'],
      ['Q11:SECTION_65', '2026-11-15', '2026-07-10'],
      ['Q11:SECTION_66', '2026-03-19', '2026-10-01'],
    ] as const) {
      const inside = byId(yes, id);
      const outside = byId(no, id);
      expect(inside.ketQuaKhoang).toBe('KHOP_DIEU_KIEN');
      expect(outside.ketQuaKhoang).toBe('KHONG_KHOP_DIEU_KIEN');
      expect(inside.ketQuaToanMenhDe).toBe('CHUA_DU_CHUNG_CU');
      expect(outside.ketQuaToanMenhDe).toBe('CHUA_DU_CHUNG_CU');
      expect(inside.duocKetLuanNgay).toBe(false);
      expect(outside.duocKetLuanNgay).toBe(false);
    }
    for (const x of proof('2026-01-10')) {
      expect(x.ketQuaKhoang).toBe(
        x.maMucNguon === 'Q11:SECTION_66' ? 'KHONG_KHOP_DIEU_KIEN' : 'KHOP_DIEU_KIEN',
      );
    }
  });

  it('cả 365 ngày 2026 đối chiếu oracle độc lập trên local printed boundary days', () => {
    for (const c of cases) {
      let yes = 0,
        no = 0,
        unknown = 0;
      for (let i = 0; i < 365; i++) {
        const day = congNgayDanSu('2026-01-01', i);
        const actual = byId(day, c.ma);
        // Independent source oracle: astronomical term dates from calendar
        // separately applied to each of the TWO surrounding solar seasons.
        const starts = c.end === TietKhi.LAP_XUAN ? [2025, 2026] : [2026];
        const windows = starts.map((year) => ({
          a: tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(year, c.start), zone),
          b: tinhNgayDanSuTaiMuiGio(
            solar.tinhThoiDiemTietKhi(year + (c.end === TietKhi.LAP_XUAN ? 1 : 0), c.end),
            zone,
          ),
        }));
        const boundary = windows.some((w) => day === w.a || day === w.b);
        const inWindow = windows.some((w) => w.a < day && day < w.b);
        const expected = boundary
          ? 'CHUA_DU_CHUNG_CU'
          : inWindow
            ? 'KHOP_DIEU_KIEN'
            : 'KHONG_KHOP_DIEU_KIEN';
        expect(actual.ketQuaKhoang).toBe(expected);
        expect(actual.ketQuaToanMenhDe).toBe('CHUA_DU_CHUNG_CU');
        if (expected === 'CHUA_DU_CHUNG_CU') unknown++;
        else if (expected === 'KHOP_DIEU_KIEN') yes++;
        else no++;
      }
      expect(yes).toBeGreaterThan(0);
      expect(no).toBeGreaterThan(0);
      expect(unknown).toBe(2);
    }
  }, 20000);

  it('both solar-term transition CIVIL dates are UNKNOWN in 3 IANA zones; adjacent day is not', () => {
    for (const tz of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland']) {
      for (const x of cases) {
        const a = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, x.start), tz);
        const b = tinhNgayDanSuTaiMuiGio(
          solar.tinhThoiDiemTietKhi(x.end === TietKhi.LAP_XUAN ? 2027 : 2026, x.end),
          tz,
        );
        for (const boundary of [a, b]) {
          const term = byId(boundary, x.ma, tz);
          expect(term.ketQuaKhoang).toBe('CHUA_DU_CHUNG_CU');
          expect(term.ketQuaToanMenhDe).toBe('CHUA_DU_CHUNG_CU');
          expect(byId(congNgayDanSu(boundary, -1), x.ma, tz).ketQuaKhoang).not.toBe(
            'CHUA_DU_CHUNG_CU',
          );
          expect(byId(congNgayDanSu(boundary, +1), x.ma, tz).ketQuaKhoang).not.toBe(
            'CHUA_DU_CHUNG_CU',
          );
        }
      }
    }
  }, 20000);

  it('rejects reversed/inconsistent astronomy source and invalid input instead of guessing interval', () => {
    const mock = {
      tinhThoiDiemTietKhi(year: number, term: TietKhi): Date {
        return new Date(Date.UTC(year, term === TietKhi.LAP_XUAN ? 0 : 11, 25));
      },
    };
    expect(() => lapChungCuKhoangTietNguonQ11('2026-01-01', zone, mock)).toThrow(
      'Lịch nguồn Q11 có khoảng tiết khí sai thứ tự',
    );
    expect(() => proof('2026-13-01')).toThrow();
    expect(() => proof('2026-01-01', 'Not/A_Time_Zone')).toThrow();
    expect(() => proof('2026-01-01', '')).toThrow();
    expect(byId('0001-01-10', 'Q11:SECTION_63').ketQuaKhoang).toBe('CHUA_DU_CHUNG_CU');
  });
});
