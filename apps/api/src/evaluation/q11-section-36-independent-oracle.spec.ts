import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { doiChieuNgayPhaDocLap, type MocPhaDocLap } from './q11-section-36-independent-oracle';

const CHUA_DU = 'CHUA_DU_CHUNG_CU';
const KHONG_KHOP = 'KHONG_KHOP_DIEU_KIEN';
const UTC = '2026-11-29T23:59:59.000Z';

// Controlled timestamps below are NOT a real ephemeris or dates printed in
// Hiệp Kỷ. Their independent, literal expectations audit ONLY the IANA
// civil-day projection and the negative-window logic.
const BANG_RANH: readonly {
  moc: string;
  ngayUtc: string;
  ngayVietNam: string;
  ngayLosAngeles: string;
  ngayAuckland: string;
}[] = [
  {
    moc: '1900-02-28T23:59:59.000Z',
    ngayUtc: '1900-02-28',
    ngayVietNam: '1900-03-01',
    ngayLosAngeles: '1900-02-28',
    ngayAuckland: '1900-03-01',
  },
  {
    moc: '2000-02-29T23:59:59.000Z',
    ngayUtc: '2000-02-29',
    ngayVietNam: '2000-03-01',
    ngayLosAngeles: '2000-02-29',
    ngayAuckland: '2000-03-01',
  },
  {
    moc: UTC,
    ngayUtc: '2026-11-29',
    ngayVietNam: '2026-11-30',
    ngayLosAngeles: '2026-11-29',
    ngayAuckland: '2026-11-30',
  },
  {
    moc: '2028-02-29T23:59:59.000Z',
    ngayUtc: '2028-02-29',
    ngayVietNam: '2028-03-01',
    ngayLosAngeles: '2028-02-29',
    ngayAuckland: '2028-03-01',
  },
  {
    moc: '2100-02-28T23:59:59.000Z',
    ngayUtc: '2100-02-28',
    ngayVietNam: '2100-03-01',
    ngayLosAngeles: '2100-02-28',
    ngayAuckland: '2100-03-01',
  },
];

describe('A3 Q11 §36 — independent UTC→civil-day oracle, not a source-positive date', () => {
  it('pins Hán Q10/Q11 source checksums and preserves 朢/望 and the separate 15th day', () => {
    const sources = [
      ['KR3g0051_010.txt', '48327766b9f9b1acaaac986e7f86a653d06a15e532d835dce9316ef40d8acdd5'],
      ['KR3g0051_011.txt', 'b81db33eba341b0de0e2cc36b704db8e6d89200fb8182b6cb85e69df619df1be'],
    ] as const;
    const [q10, q11] = sources.map(([file, sha]) => {
      const bytes = readFileSync(resolve(process.cwd(), 'src/sources/source-archive', file));
      expect(createHash('sha256').update(bytes).digest('hex')).toBe(sha);
      return bytes.toString('utf8');
    });
    expect(q10).toContain('朔弦朢¶\n<pb:KR3g0051_WYG_010-71a>');
    expect(q10).toContain('按朔為日月同度弦為近一逺三朢為日月相對');
    expect(q10).toContain('十五日¶\n<pb:KR3g0051_WYG_010-71b>');
    expect(q11).toContain('求醫療病¶\n　宜');
    expect(q11).toContain('未日每月十五日朔弦望日¶');
    expect(q10).not.toContain('朔弦望¶\n<pb:KR3g0051_WYG_010-71a>');
  });

  it('literal midnight boundary table: 4 phase angles, IANA zones, 1900/2000/2100 leap rules', () => {
    const zones = [
      ['UTC', 'ngayUtc'],
      ['Asia/Ho_Chi_Minh', 'ngayVietNam'],
      ['America/Los_Angeles', 'ngayLosAngeles'],
      ['Pacific/Auckland', 'ngayAuckland'],
    ] as const;
    for (const row of BANG_RANH) {
      for (const [zone, column] of zones) {
        for (const phaDo of [0, 90, 180, 270] as const) {
          const result = doiChieuNgayPhaDocLap(
            row[column],
            zone,
            [{ phaDo, thoiDiemUtc: row.moc }],
            true,
          );
          expect(result.trangThaiThienVan).toBe('CO_PHA_TRONG_NGAY');
          expect(result.phaTrongSieuKhoang).toEqual([
            { phaDo, thoiDiemUtc: row.moc, ngayTaiMuiGio: row[column] },
          ]);
          expect(result.ketQuaSieuPhu).toBe(CHUA_DU);
          expect(result.ketQuaNguyenThu).toBe(CHUA_DU);
          expect(result.duocKetLuanNgay).toBe(false);
          // Separate, manual expected is also a regression for the production converter.
          expect(tinhNgayDanSuTaiMuiGio(new Date(row.moc), zone)).toBe(row[column]);
        }
      }
    }
  });

  it('±3 local dates overlap; ±4 with a single event stays UNKNOWN (incomplete)', () => {
    const mocPha = [{ phaDo: 0, thoiDiemUtc: UTC }] as const;
    const nearVietnam = [
      '2026-11-27',
      '2026-11-28',
      '2026-11-29',
      '2026-11-30',
      '2026-12-01',
      '2026-12-02',
      '2026-12-03',
    ];
    for (const date of nearVietnam) {
      const evidence = doiChieuNgayPhaDocLap(date, 'Asia/Ho_Chi_Minh', mocPha, true);
      expect(evidence.ketQuaSieuPhu).toBe(CHUA_DU);
      expect(evidence.phaTrongSieuKhoang).toHaveLength(1);
    }
    for (const date of ['2026-11-26', '2026-12-04']) {
      const result = doiChieuNgayPhaDocLap(date, 'Asia/Ho_Chi_Minh', mocPha, true);
      // One supplied instant proves nothing about missing other phases.
      expect(result.trangThaiThienVan).toBe('KHONG_DU_MOC');
      expect(result.ketQuaSieuPhu).toBe(CHUA_DU);
      expect(result.ketQuaNguyenThu).toBe(CHUA_DU);
    }
    const sameUtc = doiChieuNgayPhaDocLap('2026-11-29', 'America/Los_Angeles', mocPha, true);
    expect(sameUtc.trangThaiThienVan).toBe('CO_PHA_TRONG_NGAY');
  });

  it('conditional negative requires bracketing records for ALL four phase angles', () => {
    // Synthetic dates only. They are NOT astronomical phase observations or
    // dates transcribed from the book; the test exercises completeness logic.
    const all: readonly MocPhaDocLap[] = [
      { phaDo: 0, thoiDiemUtc: '2026-11-11T12:00:00.000Z' },
      { phaDo: 0, thoiDiemUtc: '2026-12-11T12:00:00.000Z' },
      { phaDo: 90, thoiDiemUtc: '2026-11-18T12:00:00.000Z' },
      { phaDo: 90, thoiDiemUtc: '2026-12-18T12:00:00.000Z' },
      { phaDo: 180, thoiDiemUtc: '2026-11-26T12:00:00.000Z' },
      { phaDo: 180, thoiDiemUtc: '2026-12-26T12:00:00.000Z' },
      { phaDo: 270, thoiDiemUtc: '2026-11-04T12:00:00.000Z' },
      { phaDo: 270, thoiDiemUtc: '2026-12-04T12:00:00.000Z' },
    ];
    const query = '2026-11-30';
    const established = doiChieuNgayPhaDocLap(query, 'UTC', all, true);
    expect(established.phaTrongSieuKhoang).toEqual([]);
    expect(established.trangThaiThienVan).toBe('NGOAI_SIEU_KHOANG');
    expect(established.ketQuaSieuPhu).toBe(KHONG_KHOP);
    expect(established.ketQuaNguyenThu).toBe(CHUA_DU);
    expect(established.duocKetLuanNgay).toBe(false);

    for (const incomplete of [
      all.slice(1),
      all.filter((event) => event.phaDo !== 90),
      all.filter((event) => event.phaDo !== 180),
      all.filter((event) => event.phaDo !== 270),
    ]) {
      const insufficient = doiChieuNgayPhaDocLap(query, 'UTC', incomplete, true);
      expect(insufficient.trangThaiThienVan).toBe('KHONG_DU_MOC');
      expect(insufficient.ketQuaSieuPhu).toBe(CHUA_DU);
    }
    expect(doiChieuNgayPhaDocLap(query, 'UTC', all, false).ketQuaSieuPhu).toBe(CHUA_DU);
    expect(doiChieuNgayPhaDocLap('2200-11-30', 'UTC', all, true).ketQuaSieuPhu).toBe(CHUA_DU);
  });

  it('without an independent complete phase-event witness, absence is UNKNOWN', () => {
    for (const date of [
      '1900-01-01',
      '2000-02-29',
      '2026-11-29',
      '2100-12-31',
      '1800-11-29',
      '2200-11-29',
    ]) {
      for (const complete of [false, true]) {
        const result = doiChieuNgayPhaDocLap(date, 'Asia/Ho_Chi_Minh', [], complete);
        // No timestamps means no independent coverage witness, even with a forged flag.
        expect(result.trangThaiThienVan).toBe('KHONG_DU_MOC');
        expect(result.ketQuaSieuPhu).toBe(CHUA_DU);
        expect(result.ketQuaNguyenThu).toBe(CHUA_DU);
      }
    }
  });

  it('mutation: event instant, phase identity, timezone and completeness all remain auditable', () => {
    const fixture: readonly MocPhaDocLap[] = [{ phaDo: 270, thoiDiemUtc: UTC }];
    const date = '2026-12-03';
    const source = doiChieuNgayPhaDocLap(date, 'Asia/Ho_Chi_Minh', fixture, true);
    expect(source.ketQuaSieuPhu).toBe(CHUA_DU);
    expect(doiChieuNgayPhaDocLap(date, 'Asia/Ho_Chi_Minh', fixture, false).ketQuaSieuPhu).toBe(
      CHUA_DU,
    );
    expect(doiChieuNgayPhaDocLap(date, 'America/Los_Angeles', fixture, true).ketQuaSieuPhu).toBe(
      CHUA_DU,
    );
    expect(
      doiChieuNgayPhaDocLap(
        date,
        'Asia/Ho_Chi_Minh',
        [{ phaDo: 270, thoiDiemUtc: '2026-11-28T23:59:59.000Z' }],
        true,
      ).ketQuaSieuPhu,
    ).toBe(CHUA_DU);
    const changedAngle = doiChieuNgayPhaDocLap(
      date,
      'Asia/Ho_Chi_Minh',
      [{ phaDo: 90, thoiDiemUtc: UTC }],
      true,
    );
    expect(changedAngle.phaTrongSieuKhoang[0]?.phaDo).toBe(90);
    expect(changedAngle.ketQuaNguyenThu).toBe(CHUA_DU);
    expect(() => doiChieuNgayPhaDocLap(date, 'UTC', [...fixture, ...fixture], true)).toThrow(
      'trung lap',
    );
    expect(() => doiChieuNgayPhaDocLap(date, 'Bad/Zone', fixture, true)).toThrow();
    expect(() => doiChieuNgayPhaDocLap('1900-02-29', 'UTC', fixture, true)).toThrow();
    expect(() => doiChieuNgayPhaDocLap('2100-02-29', 'UTC', fixture, true)).toThrow();
    expect(() =>
      doiChieuNgayPhaDocLap(date, 'UTC', [{ phaDo: 45 as 0, thoiDiemUtc: UTC }], true),
    ).toThrow('Goc pha');
  });
});
