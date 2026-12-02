/**
 * A5 #444 mutation contract for the EXISTING shared Q10/Q11 gate.
 * Independent expected: any mismatch in identity/date/factor pass MUST reject;
 * no literal 2026 Yi/Ji outcome is imported from implementation.
 *
 * Source-only QA tested locally; a failure should BLOCK the PR,
 * never be fixed by changing a book-source expected to match production.
 */
import { describe, expect, it } from 'vitest';
import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { lapCongNguonKetLuanQ10Q11 } from './q10-q11-readiness-gate';
import { kiemKeRuleNguonQ11 } from './q11-source-coverage-audit';

const SOLAR = new TinhTietKhiService();
const LICH = new TinhLichService(SOLAR, new TinhThoVuongService(SOLAR));
const FACTORS = new TinhYeuToNgayService();
const RULES = new DungSuService();
const CHECKED_ID = 'Q11:SECTION_36';
const DAY = '2026-11-29';
const ZONE = 'Asia/Ho_Chi_Minh';

const original = () => lapBoChungCuNguonQ10Q11TheoNgay(DAY, ZONE, LICH, FACTORS, RULES);
const audit = () => kiemKeRuleNguonQ11(RULES);

describe('A5 rejects source-day identity and promotion mutations (source-only contract)', () => {
  it('keeps one source bundle as source-only, never Q10 full-day oracle', () => {
    const gate = lapCongNguonKetLuanQ10Q11(original(), audit());
    expect(gate.ngayDanSu).toBe(DAY);
    expect(gate.theoMuc).toHaveLength(73);
    expect(gate.soKhoanQ10ChuaCoOracleDayDu).toBe(31);
    expect(gate.theoMuc.every((r) => !r.duocKetLuanNgay && !r.duocPhepPhoChu)).toBe(true);
    expect(gate.theoMuc[35]?.maMucNguon).toBe(CHECKED_ID);
  });

  it('rejects forged source-day and lunar day mismatches', () => {
    const src = original();
    for (const wrong of [
      { ...src, ngayAm: { ...src.ngayAm, ngayDanSu: '2026-11-28' } },
      { ...src, thoVuong: { ...src.thoVuong, ngayDanSu: '2026-11-28' } },
      { ...src, soLanTinhYeuToNgay: 2 },
    ]) {
      expect(() => lapCongNguonKetLuanQ10Q11(wrong as typeof src, audit())).toThrow();
    }
  });

  it('rejects Q11 section swap or cloned identity at a different position', () => {
    const src = original();
    const swapped = [...src.q11.theoMuc];
    [swapped[1], swapped[35]] = [swapped[35]!, swapped[1]!];
    expect(() =>
      lapCongNguonKetLuanQ10Q11({ ...src, q11: { ...src.q11, theoMuc: swapped } }, audit()),
    ).toThrow();
    const altered = src.q11.theoMuc.map((row, i) =>
      i === 35 ? { ...row, maMucNguon: 'Q11:SECTION_02' } : row,
    );
    expect(() =>
      lapCongNguonKetLuanQ10Q11({ ...src, q11: { ...src.q11, theoMuc: altered } }, audit()),
    ).toThrow();
  });

  it('rejects unauthorized source completion and raw list mutations', () => {
    const src = original();
    // Deliberately illegal runtime payload: the DTO types forbid `true`.
    // The assertion must test rejection of untrusted JSON, not widen production types.
    const forged = src.q11.theoMuc.map((row, i) =>
      i === 35 ? { ...row, daKhoaToanBoMucQ11: true as const } : row,
    ) as unknown as typeof src.q11.theoMuc;
    expect(() =>
      lapCongNguonKetLuanQ10Q11({ ...src, q11: { ...src.q11, theoMuc: forged } }, audit()),
    ).toThrow();
    expect(() =>
      lapCongNguonKetLuanQ10Q11({ ...src, q11: { ...src.q11, maMucCoNenChungCu: [] } }, audit()),
    ).toThrow();
  });
});
