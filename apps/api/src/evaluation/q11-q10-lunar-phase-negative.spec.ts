import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it, vi } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { timThoiDiemPhaTrang } from '../calendar/astronomy/ephemeris';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { TietKhi } from '../calendar/domain/solar-term';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { kiemTraTinhNhatQuanNguonQ10Q11 } from './q10-q11-source-consistency';
import { traChungCuHaiChieuQ11 } from './q11-dual-source-query';
import { phuDinhKySocHuyenVongNgoaiPhaNguonQ10Q11 as negativeProof } from './q11-q10-lunar-phase-negative';

const solar = new TinhTietKhiService();
const lich = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const tz = 'Asia/Ho_Chi_Minh';
const srcDay = (date: string, zone = tz) =>
  lapBoChungCuNguonQ10Q11TheoNgay(date, zone, lich, factors, rules);
const negative = 'KHONG_KHOP_DIEU_KIEN';
const unknown = 'CHUA_DU_CHUNG_CU';
const JIE = [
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

describe('Q10 朔弦朢 → Q11 §36 朔弦望: negative ONLY outside ±3 local dates of four phases', () => {
  it('source Hán Q10 and Q11 exact pinned SHA/folio/text, distinct from 15th lunar day', () => {
    for (const [file, expectedSHA] of [
      ['KR3g0051_010.txt', '48327766b9f9b1acaaac986e7f86a653d06a15e532d835dce9316ef40d8acdd5'],
      ['KR3g0051_011.txt', 'b81db33eba341b0de0e2cc36b704db8e6d89200fb8182b6cb85e69df619df1be'],
    ] as const) {
      const fileBytes = readFileSync(resolve(process.cwd(), 'src/sources/source-archive', file));
      expect(createHash('sha256').update(fileBytes).digest('hex')).toBe(expectedSHA);
      const text = fileBytes.toString('utf8');
      if (file.includes('_010')) {
        expect(text).toContain('朔弦朢¶\n<pb:KR3g0051_WYG_010-71a>');
        expect(text).toContain('按朔為日月同度弦為近一逺三朢為日月相對');
        expect(text).toContain('　忌求醫療病');
      } else {
        expect(text).toContain('求醫療病¶');
        expect(text).toContain('未日每月十五日朔弦望日¶');
      }
    }
    const proof = negativeProof('2026-11-29', tz);
    expect(proof).toMatchObject({
      maMucNguon: 'Q11:SECTION_36',
      kieuMenhDe: '忌朔弦望日',
      phamVi: 'CHI_PHU_DINH_NGOAI_PHA_3_NGAY_KHONG_XAC_NHAN_KY_DUONG_TINH',
      duocKetLuanNgay: false,
    });
    expect(proof).not.toHaveProperty('ketLuanNgay');
  });

  it('independent shared ephemeris 0/90/180/270: all exact phase dates and ±3 LOCAL civil dates remain UNKNOWN', () => {
    for (const year of [2000, 2026, 2028, 2030]) {
      for (const zone of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland']) {
        for (const angle of [0, 90, 180, 270]) {
          // Source calendar ephemeris used independently of proof result,
          // with a fixed 45-day forward search from each UTC reference.
          const event = timThoiDiemPhaTrang(angle, new Date(Date.UTC(year, 5, 1)), 45);
          expect(event).not.toBeNull();
          const local = tinhNgayDanSuTaiMuiGio(event!, zone);
          for (let delta = -3; delta <= 3; delta++) {
            const date = congNgayDanSu(local, delta);
            const proof = negativeProof(date, zone);
            expect(proof.ketQuaDieuKien).toBe(unknown);
            const expectedInstant = event!.toISOString();
            expect(
              proof.phaTrongSieuKhoang.some(
                (x) =>
                  x.phaDo === angle &&
                  x.thoiDiemUtc === expectedInstant &&
                  x.ngayTaiMuiGio === local,
              ),
            ).toBe(true);
            expect(proof.duocKetLuanNgay).toBe(false);
          }
        }
      }
    }
  });

  it('hard-coded 2028-02-29 off every phase envelope, 2026-11-29 still UNKNOWN; NO positive Ji', () => {
    const off = negativeProof('2028-02-29', tz);
    const near = negativeProof('2026-11-29', tz);
    expect(off.ketQuaDieuKien).toBe(negative);
    expect(off.phaTrongSieuKhoang).toEqual([]);
    expect(near.ketQuaDieuKien).toBe(unknown);
    expect(near.phaTrongSieuKhoang.length).toBeGreaterThan(0);
    for (const [day, expected] of [
      ['2028-02-29', negative],
      ['2026-11-29', unknown],
    ] as const) {
      const b = srcDay(day);
      const cert = b.q11.theoMuc[35]!.chungNhanTronMenhDeNguon!;
      const phase = cert.cacMenhDeKy.find((x) => x.chuHan === '朔弦望')!;
      const lunar15 = cert.cacMenhDeKy.find((x) => x.chuHan === '十五日')!;
      expect(phase.ketQuaDieuKien).toBe(expected);
      expect(lunar15.chuHan).toBe('十五日');
      expect(phase.ketQuaDieuKien).not.toBe('KHOP_DIEU_KIEN');
      expect(cert.duocKetLuanNgay).toBe(false);
      expect(b.q10.ngay.ngayDanSu).toBe(day);
      expect(b.soLanTinhYeuToNgay).toBe(1);
    }
  });

  it('365 civil days 2026 & leap 2028, every separate phase Ji never TRUE, always same original §36 leaf', () => {
    let off = 0,
      unclear = 0;
    for (const [start, length] of [
      ['2026-01-01', 365],
      ['2028-01-01', 366],
    ] as const) {
      for (let i = 0; i < length; i++) {
        const date = congNgayDanSu(start, i);
        const b = srcDay(date);
        const phase = b.q11.theoMuc[35]!.chungNhanTronMenhDeNguon!.cacMenhDeKy.find(
          (x) => x.chuHan === '朔弦望',
        )!;
        expect(phase.ketQuaDieuKien).toBe(b.phuDinhKyPhaQ10.ketQuaDieuKien);
        expect(phase.ketQuaDieuKien).not.toBe('KHOP_DIEU_KIEN');
        expect(b.q11.theoMuc[35]!.chungNhanTronMenhDeNguon!.duocKetLuanNgay).toBe(false);
        expect(b.soLanTinhYeuToNgay).toBe(1);
        if (phase.ketQuaDieuKien === negative) off++;
        else unclear++;
      }
    }
    expect(off).toBeGreaterThan(10);
    expect(unclear).toBeGreaterThan(600);
  }, 240000); // 731 full source-day bundle evaluations: allow cold runner/parallel agents.

  it('36 month-changing Jie across 3 IANA zones do not force false from midday lunar phase', () => {
    for (const zone of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland']) {
      for (const term of JIE) {
        const date = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, term), zone);
        const b = srcDay(date, zone);
        expect(b.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(term);
        const phase = b.q11.theoMuc[35]!.chungNhanTronMenhDeNguon!.cacMenhDeKy.find(
          (x) => x.chuHan === '朔弦望',
        )!;
        expect(phase.ketQuaDieuKien).toBe(b.phuDinhKyPhaQ10.ketQuaDieuKien);
        expect(phase.ketQuaDieuKien).not.toBe('KHOP_DIEU_KIEN');
        expect(b.q11.theoMuc[35]!.chungNhanTronMenhDeNguon!.duocKetLuanNgay).toBe(false);
      }
    }
  }, 90000);

  it('29 date→section and section→dates produce same immutable original certificate, once/day factor pass', () => {
    const dates = Array.from({ length: 29 }, (_, i) => congNgayDanSu('2028-02-01', i));
    const spy = vi.fn((ctx: Parameters<TinhYeuToNgayService['tinh']>[0]) => factors.tinh(ctx));
    const both = traChungCuHaiChieuQ11(
      dates,
      tz,
      { lich, yeuTo: { tinh: spy }, quyTac: rules },
      'Q11:SECTION_36',
    );
    expect(spy).toHaveBeenCalledTimes(dates.length);
    for (let i = 0; i < dates.length; i++) {
      const cert = both.theoViec!.chungNhanNguonQ11TheoNgay[i]!.chungNhan!;
      expect(both.theoViec!.chiTietChungCuTheoNgay[i]!.mucNguon.chungNhanTronMenhDeNguon).toBe(
        cert,
      );
      const phase = cert.cacMenhDeKy.find((x) => x.chuHan === '朔弦望')!;
      expect(phase.ketQuaDieuKien).toBe(negativeProof(dates[i]!, tz).ketQuaDieuKien);
      expect(cert.duocKetLuanNgay).toBe(false);
      expect(both.theoViec!.ngayChuaDuChungCuKetLuan).toContain(dates[i]);
    }
  }, 90000);

  it('anti-tamper: cannot fake event count, source false, missing lunar phase, positive original Ji or source-complete', () => {
    const b = srcDay('2028-02-29');
    const cc = lich.tinhCanChiNgay('2028-02-29');
    const f = factors.tinh({
      chiThang: b.q10.ngay.chiThangTaiGiuaNgay,
      canNgay: cc.can,
      chiNgay: cc.chi,
      dangThoVuong: b.thoVuong.dangThoVuong,
    });
    expect(() => kiemTraTinhNhatQuanNguonQ10Q11(b, cc, f, lich)).not.toThrow();
    for (const poison of [
      (x: ReturnType<typeof srcDay>) => {
        Object.assign(x.phuDinhKyPhaQ10, { ketQuaDieuKien: unknown });
      },
      (x: ReturnType<typeof srcDay>) => {
        Object.assign(x.phuDinhKyPhaQ10, {
          phaTrongSieuKhoang: [
            { phaDo: 180, thoiDiemUtc: '2000-01-01T00:00:00.000Z', ngayTaiMuiGio: '2028-02-29' },
          ],
        });
      },
      (x: ReturnType<typeof srcDay>) => {
        x.q11.theoMuc[35]!.chungNhanTronMenhDeNguon!.cacMenhDeKy.find(
          (v) => v.chuHan === '朔弦望',
        )!.ketQuaDieuKien = 'KHOP_DIEU_KIEN';
      },
      (x: ReturnType<typeof srcDay>) => {
        Object.assign(x.phuDinhKyPhaQ10, { ketQuaDieuKien: unknown });
        x.q11.theoMuc[35]!.chungNhanTronMenhDeNguon!.cacMenhDeKy.find(
          (v) => v.chuHan === '朔弦望',
        )!.ketQuaDieuKien = unknown;
      },
      (x: ReturnType<typeof srcDay>) => {
        Object.assign(x.q11.theoMuc[35]!.chungNhanTronMenhDeNguon!, { duocKetLuanNgay: true });
      },
    ]) {
      const forged = structuredClone(b);
      poison(forged);
      expect(() => kiemTraTinhNhatQuanNguonQ10Q11(forged, cc, f, lich)).toThrow();
    }
  });

  it('unsupported year refuses negative inference rather than throwing or guessing a phase-day positive', () => {
    for (const date of ['1800-02-15', '2200-11-29']) {
      const p = negativeProof(date, tz);
      expect(p.ketQuaDieuKien).toBe(unknown);
      expect(p.duocKetLuanNgay).toBe(false);
      expect(p.phaTrongSieuKhoang).toEqual([]);
    }
    expect(() => negativeProof('2026-05-01', '')).toThrow('múi giờ');
  });
});
