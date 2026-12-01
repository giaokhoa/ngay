import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

import { TinhLichService } from './calendar.service';
import { congNgayDanSu, soSanhNgayDanSu } from './civil-date';
import { tinhNgayDanSuTaiMuiGio } from './civil-date-timezone';
import { ThienCan } from './domain/heavenly-stem';
import { TietKhi } from './domain/solar-term';
import { TinhThoVuongService } from './earth-reign.service';
import { tinhCacNgayPhucXa } from './fu-she-day';
import { doiChieuHaiXaNguonQ12 } from './q12-two-she-source-proof';
import {
  kiemTraBaMocTamPhucNguyenThuQ12,
  lapBaMocTamPhucNguyenThuQ12,
} from './q12-three-fu-original-source';
import { tinhCanChiNgay } from './sexagenary-day';
import { TinhTietKhiService } from './solar-term.service';

const solar = new TinhTietKhiService();
const lich = new TinhLichService(solar, new TinhThoVuongService(solar));
const zones = ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland'] as const;

/**
 * Independent test oracle from the explicit ordinal in original Q12.
 * Iterate all local civil dates and assert BOTH order and each ordinal;
 * no use of the production Fu/She helper or module under test here.
 */
const ordinalCanhInOriginalSpan = (termDay: string, claimed: string) => {
  let count = 0;
  const diff = soSanhNgayDanSu(claimed, termDay);
  if (diff < 0 || diff > 45) throw new Error('Unexpected Canh-day interval');
  for (let i = 0; i <= diff; i++) {
    const date = congNgayDanSu(termDay, i);
    if (tinhCanChiNgay(date).can === ThienCan.CANH) count++;
  }
  if (tinhCanChiNgay(claimed).can !== ThienCan.CANH) throw new Error('Not Canh source date');
  return { ordinal: count, daysAfter: diff };
};

describe('Q12 三伏 original three NAMED BEGINNING dates, never whole Fu periods or Q11 §33 Ji', () => {
  it('pins Q12 exact Hán bytes, Vietnamese p870/PDF877 source, and preserves separate 二社 prescription', () => {
    const raw = readFileSync(resolve(process.cwd(), 'src/sources/source-archive/KR3g0051_012.txt'));
    expect(createHash('sha256').update(raw).digest('hex')).toBe(
      '0583e8a3b3b07435d3aba8d56d0387bac5f5621dd183447ad22640b0ea0e61cb',
    );
    const text = raw.toString('utf8');
    expect(text).toContain('<pb:KR3g0051_WYG_012-10b>');
    expect(text).toContain('二社¶\n　歴例曰二分前後近戊為社');
    expect(text).toContain('三伏¶\n　夏至後三庚為初伏四庚為中伏立秋後初庚為末¶');
    expect(text).toContain('　伏如庚日夏至即為初庚庚日立秋即為末伏');
    const shadowShe = doiChieuHaiXaNguonQ12(2026, 'Asia/Ho_Chi_Minh', solar);
    expect(shadowShe.haiXa[0]!.cacNgayMauGanNhat).toEqual(['2026-03-15', '2026-03-25']);
    expect(shadowShe.haiXa[0]!.doiChieuLichHienTai).toBe('CHUA_KET_LUAN_KHI_HAI_NGAY_GAN_NHU_NHAU');
    expect(shadowShe.phamVi).toBe('SHADOW_Q12_HAI_XA_NGUON_KHONG_SUA_PHUC_XA_PRODUCTION');
    // Q12 onsets DO NOT choose between source 二社 Wu dates.
  });

  it('independently counts third/fourth Canh since 夏至, first Canh since 立秋 for selected actual years ×3 IANA', () => {
    for (const year of [1900, 1949, 2000, 2001, 2021, 2023, 2026, 2028, 2030, 2099, 2100])
      for (const tz of zones) {
        const proof = lapBaMocTamPhucNguyenThuQ12(year, tz, lich);
        const summer = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(year, TietKhi.HA_CHI), tz);
        const autumn = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(year, TietKhi.LAP_THU), tz);
        expect(proof).toMatchObject({
          nam: year,
          muiGio: tz,
          nguonViet: 'T1_Q12_IN870_PDF877',
          nguonHan: 'WYG_012-10b',
          chuHan: '三伏',
          ngayHaChi: summer,
          ngayLapThu: autumn,
          phamVi: 'CHI_KHOA_BA_NGAY_BAT_DAU_PHUC_Q12_KHONG_KHOA_THOI_HAN_KY_Q11',
          duocPhepNhapKyQ11: false,
          duocKetLuanNgay: false,
        });
        expect(ordinalCanhInOriginalSpan(summer, proof.soPhucNguon).ordinal).toBe(3);
        expect(ordinalCanhInOriginalSpan(summer, proof.trungPhucNguon).ordinal).toBe(4);
        expect(ordinalCanhInOriginalSpan(autumn, proof.matPhucNguon).ordinal).toBe(1);
        expect(soSanhNgayDanSu(proof.trungPhucNguon, proof.soPhucNguon)).toBe(10);
        expect(soSanhNgayDanSu(proof.matPhucNguon, proof.trungPhucNguon)).toBeGreaterThan(0);
        expect(
          ordinalCanhInOriginalSpan(summer, proof.soPhucNguon).daysAfter,
        ).toBeGreaterThanOrEqual(20);
        expect(ordinalCanhInOriginalSpan(summer, proof.soPhucNguon).daysAfter).toBeLessThanOrEqual(
          29,
        );
        expect(
          ordinalCanhInOriginalSpan(summer, proof.trungPhucNguon).daysAfter,
        ).toBeGreaterThanOrEqual(30);
        expect(
          ordinalCanhInOriginalSpan(summer, proof.trungPhucNguon).daysAfter,
        ).toBeLessThanOrEqual(39);
        expect(ordinalCanhInOriginalSpan(autumn, proof.matPhucNguon).daysAfter).toBeLessThanOrEqual(
          9,
        );
        expect(kiemTraBaMocTamPhucNguyenThuQ12(proof, lich, { nam: year, muiGio: tz })).toBe(true);
      }
  }, 60000);

  it('calendar contrast: Q12 original named 三伏 onsets agree with only FU entries of legacy, NOT assuming legacy 二社 fifth-Wu rule', () => {
    for (const year of [2000, 2021, 2023, 2026, 2027, 2028, 2030]) {
      for (const tz of zones) {
        const proof = lapBaMocTamPhucNguyenThuQ12(year, tz, lich);
        const legacy = tinhCacNgayPhucXa(year, tz, solar);
        expect([proof.soPhucNguon, proof.trungPhucNguon, proof.matPhucNguon]).toEqual([
          legacy.soPhuc,
          legacy.trungPhuc,
          legacy.matPhuc,
        ]);
        // Deliberately no equation to legacy.xuanXa/thuXa: original 二社
        // is nearest-Wu to equinoxes; its 2026 spring tie remains unresolved.
        expect(proof).not.toHaveProperty('xuanXa');
        expect(proof).not.toHaveProperty('thuXa');
        expect(proof).not.toHaveProperty('phamViKyQ11');
        expect(proof).not.toHaveProperty('ngayDuocChon');
      }
    }
  }, 60000);

  it('if calendar solar-term day itself is Canh, count that as FIRST Geng (not the day after): both source markers', () => {
    let summerExamples = 0;
    let autumnExamples = 0;
    for (let year = 1950; year <= 2050; year++) {
      const proof = lapBaMocTamPhucNguyenThuQ12(year, zones[0], lich);
      if (tinhCanChiNgay(proof.ngayHaChi).can === ThienCan.CANH) {
        expect(soSanhNgayDanSu(proof.soPhucNguon, proof.ngayHaChi)).toBe(20);
        expect(soSanhNgayDanSu(proof.trungPhucNguon, proof.ngayHaChi)).toBe(30);
        summerExamples++;
      }
      if (tinhCanChiNgay(proof.ngayLapThu).can === ThienCan.CANH) {
        expect(proof.matPhucNguon).toBe(proof.ngayLapThu);
        autumnExamples++;
      }
    }
    expect(summerExamples).toBeGreaterThan(5);
    expect(autumnExamples).toBeGreaterThan(5);
  }, 60000);

  it('mutations to a source witness, misleading Fu lengths, false Ji permissions and altered original references always rejected', () => {
    const source = lapBaMocTamPhucNguyenThuQ12(2026, zones[0], lich);
    const attacks = [
      (x: Record<string, unknown>) => {
        x.duocPhepNhapKyQ11 = true;
      },
      (x: Record<string, unknown>) => {
        x.duocKetLuanNgay = true;
      },
      (x: Record<string, unknown>) => {
        x.chuHan = '伏社日';
      },
      (x: Record<string, unknown>) => {
        x.nguonHan = 'WYG_011-16a';
      },
      (x: Record<string, unknown>) => {
        x.nguonViet = 'T1_Q12_IN869_PDF876';
      },
      (x: Record<string, unknown>) => {
        x.phamVi = 'Q11_PHUC_XA_DUONG_TINH';
      },
      (x: Record<string, unknown>) => {
        x.ngayHaChi = '2026-06-22';
      },
      (x: Record<string, unknown>) => {
        x.soPhucNguon = congNgayDanSu(source.soPhucNguon, 1);
      },
      (x: Record<string, unknown>) => {
        x.trungPhucNguon = source.soPhucNguon;
      },
      (x: Record<string, unknown>) => {
        x.matPhucNguon = '2026-01-01';
      },
      (x: Record<string, unknown>) => {
        x.muiGio = 'Pacific/Auckland';
      },
      (x: Record<string, unknown>) => {
        x.nam = 2028;
      },
      (x: Record<string, unknown>) => {
        x.doDaiKyPhuc = 10;
      },
      (x: Record<string, unknown>) => {
        x.ngayKyGocQ11 = source.soPhucNguon;
      },
    ];
    for (const [idx, attack] of attacks.entries()) {
      const forged = structuredClone(source) as Record<string, unknown>;
      attack(forged);
      expect(
        kiemTraBaMocTamPhucNguyenThuQ12(forged as unknown as typeof source, lich, {
          nam: 2026,
          muiGio: zones[0],
        }),
        `tamper #${idx}`,
      ).toBe(false);
    }
    expect(
      kiemTraBaMocTamPhucNguyenThuQ12(null as never, lich, { nam: 2026, muiGio: zones[0] }),
    ).toBe(false);
  });

  it('source research is fail-closed for out-of-range/invalid dates, no Ji/Yi/calendar-selection adapter', () => {
    for (const year of [-1, 0, 1899, 2101, 9000, 2026.5]) {
      expect(() => lapBaMocTamPhucNguyenThuQ12(year, zones[0], lich)).toThrow();
    }
    for (const zone of ['', ' ', 'Missing/IANA_Zone']) {
      expect(() => lapBaMocTamPhucNguyenThuQ12(2026, zone, lich)).toThrow();
    }
    const source = lapBaMocTamPhucNguyenThuQ12(2028, zones[0], lich);
    expect(source.duocPhepNhapKyQ11).toBe(false);
    expect(source.duocKetLuanNgay).toBe(false);
    expect(source.phamVi).toContain('KHONG_KHOA_THOI_HAN_KY_Q11');
  });
});
