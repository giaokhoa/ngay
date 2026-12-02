import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

import { DiaChi } from '../calendar/domain/earthly-branch';
import { ThienCan } from '../calendar/domain/heavenly-stem';
import { kiemTraPhu60DongQ32, lay60DongQ32PhuNguon } from './q32-all-narrow-hour-coverage';
import {
  kiemTraChungCuGioNguonHepQ32A3,
  lapChungCuGioNguonHepQ32A3,
} from './q32-a3-civil-hour-source-proof';

const zones = ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland'] as const;

describe('A3 M4 Q32 source-cell bridge: no hour/date-choice verdict', () => {
  it('pins actual Hán Q32 source, all three headings, omitted Nhâm Tý and garbled Kỷ Hợi', () => {
    const bytes = readFileSync(
      resolve(process.cwd(), 'src/sources/source-archive/KR3g0051_031.txt'),
    );
    expect(createHash('sha256').update(bytes).digest('hex')).toBe(
      '6924cd0e4087bdf2f3f85293b44f21448550472b5a0371895b1e0695ceeaf4ce',
    );
    const text = bytes.toString('utf8');
    expect(text).toContain('六十日時辰定局¶');
    expect(text).toContain('貴登天門時定局¶');
    expect(text).toContain('四大吉時定局¶');
    expect(text).toContain('巳亥日十二時¶');
    expect(text).not.toContain('壬子日十二時¶');
    expect(text).toContain('辛亥日十二時¶');
    expect(text).toContain('癸丑日十二時¶');
    expect(lay60DongQ32PhuNguon()).toHaveLength(60);
    expect(lay60DongQ32PhuNguon().reduce((sum, row) => sum + row.soOGio, 0)).toBe(720);
    expect(kiemTraPhu60DongQ32()).toEqual([]);
  });

  it('literal IANA midnight/leap-day mapping, 3 zones; source day does not become selected hour', () => {
    const dayLeap = new Date('2028-02-29T23:30:00.000Z');
    const expectations = [
      ['Asia/Ho_Chi_Minh', '2028-03-01', 6, DiaChi.MAO],
      ['America/Los_Angeles', '2028-02-29', 15, DiaChi.THAN],
      ['Pacific/Auckland', '2028-03-01', 12, DiaChi.NGO],
    ] as const;
    for (const [zone, day, hour, branch] of expectations) {
      const evidence = lapChungCuGioNguonHepQ32A3(dayLeap, zone);
      expect(evidence).toMatchObject({
        ngayDanSuTaiMuiGio: day,
        gioDanSu: hour,
        chiGioTheoDongHo: branch,
        soHangNguonHep: 60,
        soOGioNguonHep: 720,
        ketQuaNguonGio: 'CHUA_DU_CHUNG_CU',
        duocKetLuanNgay: false,
        duocKetLuanGio: false,
        duocPhepChonGio: false,
      });
      expect(kiemTraChungCuGioNguonHepQ32A3(evidence, dayLeap, zone)).toBe(true);
      expect(evidence.quyDangThienMon).toBe('CHUA_DU_CHUNG_CU_NGUYET_TUONG_NGAY_DEM_VI_TRI');
      expect(evidence.tuDaiCat).toBe('CHUA_DU_CHUNG_CU_TIEU_PHA_24_VI_TRI_KHAC');
    }
  });

  it('crossing the local 23:00 子 day-boundary keeps UNKNOWN and no source-cell label', () => {
    const before = new Date('2026-11-29T16:30:00.000Z'); // VN 23:30
    const after = new Date('2026-11-29T17:30:00.000Z'); // VN 00:30 next civil day
    const one = lapChungCuGioNguonHepQ32A3(before, zones[0]);
    const two = lapChungCuGioNguonHepQ32A3(after, zones[0]);
    expect(one.ngayDanSuTaiMuiGio).toBe('2026-11-29');
    expect(two.ngayDanSuTaiMuiGio).toBe('2026-11-30');
    expect(one.gioDanSu).toBe(23);
    expect(two.gioDanSu).toBe(0);
    for (const witness of [one, two]) {
      expect(witness.chiGioTheoDongHo).toBe(DiaChi.TY);
      expect(witness.tinhTrangRanhCanChiNgay).toBe('CHUA_DU_CHUNG_CU_RANH_GIO_TY');
      expect(witness.thanGioNguonDaDoi).toBeNull();
      expect(witness.nguBatNgoNguonDaDoi).toBeNull();
      expect(witness.duocPhepChonGio).toBe(false);
    }
    for (const zone of zones) {
      const item = lapChungCuGioNguonHepQ32A3(after, zone);
      expect(kiemTraChungCuGioNguonHepQ32A3(item, after, zone)).toBe(true);
    }
  });

  it('independent source row IDs: Kỷ Hợi and Nhâm Tý only, not fabricated Hán 60th row', () => {
    // These Gregorian dates are TECHNICAL 60-day-cycle mappings anchored by
    // project calendar on 1949-10-01 Giáp Tý. They are NOT a Q32 printed
    // calendar-date oracle. In 1949 Saigon observes UTC+08, so 23:00Z
    // is 07:00 on the next civil date, not today's UTC+07 offset.
    // Expected hour gods are literal from Việt T2.
    const kyHoi = lapChungCuGioNguonHepQ32A3(new Date('1949-11-04T23:00:00.000Z'), zones[0]);
    expect(kyHoi).toMatchObject({
      canChiNgayTheoLichDanSu: { can: ThienCan.KY, chi: DiaChi.HOI },
      chiGioTheoDongHo: DiaChi.THIN,
      nguonDongViet: 'T2_Q32_IN667-668_PDF670-671',
      saiKhacHan: 'Q32_KY_HOI_KANRIPO_JI_AS_SI',
      thanGioNguonDaDoi: 'TU_MENH',
      nguBatNgoNguonDaDoi: false,
    });
    const nhamTy = lapChungCuGioNguonHepQ32A3(new Date('1949-11-17T23:00:00.000Z'), zones[0]);
    expect(nhamTy).toMatchObject({
      canChiNgayTheoLichDanSu: { can: ThienCan.NHAM, chi: DiaChi.TY },
      chiGioTheoDongHo: DiaChi.THIN,
      nguonDongViet: 'T2_Q32_IN671-672_PDF674-675',
      saiKhacHan: 'Q32_NHAM_TY_KANRIPO_ROW_OMITTED',
      thanGioNguonDaDoi: 'THIEN_LAO',
      nguBatNgoNguonDaDoi: false,
    });
    expect(nhamTy.duocKetLuanGio).toBe(false);
  });

  it('IANA DST transitions skip and repeat clock hours without merging UTC instants into book hours', () => {
    const la = 'America/Los_Angeles';
    const springBefore = new Date('2026-03-08T09:59:00.000Z');
    const springAfter = new Date('2026-03-08T10:00:00.000Z');
    const before = lapChungCuGioNguonHepQ32A3(springBefore, la);
    const after = lapChungCuGioNguonHepQ32A3(springAfter, la);
    expect(before.ngayDanSuTaiMuiGio).toBe('2026-03-08');
    expect(after.ngayDanSuTaiMuiGio).toBe('2026-03-08');
    expect(before.gioDanSu).toBe(1);
    expect(after.gioDanSu).toBe(3);
    expect(before.chiGioTheoDongHo).toBe(DiaChi.SUU);
    expect(after.chiGioTheoDongHo).toBe(DiaChi.DAN);
    const autumnEarlier = new Date('2026-11-01T08:59:00.000Z');
    const autumnLater = new Date('2026-11-01T09:00:00.000Z');
    const first = lapChungCuGioNguonHepQ32A3(autumnEarlier, la);
    const second = lapChungCuGioNguonHepQ32A3(autumnLater, la);
    expect(first.ngayDanSuTaiMuiGio).toBe('2026-11-01');
    expect(second.ngayDanSuTaiMuiGio).toBe('2026-11-01');
    expect(first.gioDanSu).toBe(1);
    expect(second.gioDanSu).toBe(1);
    expect(first.chiGioTheoDongHo).toBe(DiaChi.SUU);
    expect(second.chiGioTheoDongHo).toBe(DiaChi.SUU);
    expect(first.thoiDiemUtc).not.toBe(second.thoiDiemUtc);
    expect(kiemTraChungCuGioNguonHepQ32A3(first, autumnLater, la)).toBe(false);
    for (const [ev, instant] of [
      [before, springBefore],
      [after, springAfter],
      [first, autumnEarlier],
      [second, autumnLater],
    ] as const) {
      expect(kiemTraChungCuGioNguonHepQ32A3(ev, instant, la)).toBe(true);
      expect(ev.ketQuaNguonGio).toBe('CHUA_DU_CHUNG_CU');
      expect(ev.duocPhepChonGio).toBe(false);
    }
  });

  it('anti-tamper refuses forged IANA/origin, source metadata, status, extra row or false permissions', () => {
    const utc = new Date('2028-02-29T23:30:00.000Z');
    const original = lapChungCuGioNguonHepQ32A3(utc, zones[0]);
    for (const mutation of [
      (v: Record<string, unknown>) => {
        v.muiGio = 'Pacific/Auckland';
      },
      (v: Record<string, unknown>) => {
        v.ngayDanSuTaiMuiGio = '2028-02-29';
      },
      (v: Record<string, unknown>) => {
        v.soHangNguonHep = 61;
      },
      (v: Record<string, unknown>) => {
        v.soOGioNguonHep = 721;
      },
      (v: Record<string, unknown>) => {
        v.maNguonHan = 'unverified';
      },
      (v: Record<string, unknown>) => {
        v.saiKhacHan = 'none';
      },
      (v: Record<string, unknown>) => {
        v.duocKetLuanGio = true;
      },
      (v: Record<string, unknown>) => {
        v.duocKetLuanNgay = true;
      },
      (v: Record<string, unknown>) => {
        v.duocPhepChonGio = true;
      },
      (v: Record<string, unknown>) => {
        v.ketQuaNguonGio = 'KHOP_DIEU_KIEN';
      },
    ]) {
      const forged = structuredClone(original) as Record<string, unknown>;
      mutation(forged);
      expect(
        kiemTraChungCuGioNguonHepQ32A3(forged as unknown as typeof original, utc, zones[0]),
      ).toBe(false);
    }
    expect(kiemTraChungCuGioNguonHepQ32A3(original, utc, zones[1])).toBe(false);
    expect(kiemTraChungCuGioNguonHepQ32A3(original, new Date(utc.getTime() + 1000), zones[0])).toBe(
      false,
    );
    expect(() => lapChungCuGioNguonHepQ32A3(new Date('invalid'), zones[0])).toThrow();
    expect(() => lapChungCuGioNguonHepQ32A3(utc, 'Fake/Timezone')).toThrow();
    expect(() => lapChungCuGioNguonHepQ32A3(new Date('1800-01-01Z'), zones[0])).toThrow();
  });
});
