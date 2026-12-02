/**
 * A5 / issue #444 — SOURCE-ONLY QA SPEC; focused tests run locally.
 *
 * Expected comes from independently reopened Hiệp Kỷ canonical Vietnamese PDF
 * (I: p83/835/844/853/858/861) and pinned Han Q10/Q11 WYG transcription,
 * NEVER from the production evaluator or A1–A4 tests.
 *
 * These are deliberately *source integrity and fail-closed* tests, NOT
 * date-level Yi/Ji oracle tests. Do not grant DA_TEST_ORACLE from this file.
 * No test, CI, lint, typecheck, build or other verify command was run.
 */
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

import {
  CHUNG_CU_CASE_A5,
  MA_TRAN_BON_TIET_A5,
  MA_TRAN_Q10_BA_NHANH_A5,
  MA_TRAN_YEU_CAU_A5,
  VUNG_IANA_A5,
} from './a5-independent-source-vectors';
import {
  KetQuaLuanHiepKy,
  ketQuaChuaDuCanCu,
  kiemTraKetQuaLuanHiepKyTruocCongBo,
} from '../date-selection/selection-outcome';

const docHan = [
  {
    path: '../sources/source-archive/KR3g0051_010.txt',
    sha256: '48327766b9f9b1acaaac986e7f86a653d06a15e532d835dce9316ef40d8acdd5',
  },
  {
    path: '../sources/source-archive/KR3g0051_011.txt',
    sha256: 'b81db33eba341b0de0e2cc36b704db8e6d89200fb8182b6cb85e69df619df1be',
  },
] as const;

const han = (index: 0 | 1) => readFileSync(resolve(__dirname, docHan[index].path), 'utf8');
const sha = (data: string) => createHash('sha256').update(data).digest('hex');

const ungVienNgay = [
  // Date inputs: candidate probes only. These ARE NOT oracle solar-term timestamps.
  '2026-02-02',
  '2026-02-04',
  '2026-02-06',
  '2026-05-03',
  '2026-05-05',
  '2026-05-08',
  '2026-08-05',
  '2026-08-07',
  '2026-08-10',
  '2026-11-05',
  '2026-11-07',
  '2026-11-10',
  '2026-01-15',
  '2026-05-20',
  '2026-08-20',
  '2026-11-29',
  '2028-02-29',
] as const;
const maMucKhaoSat = [
  'Q11:SECTION_02',
  'Q11:SECTION_36',
  'Q11:SECTION_55',
  'Q11:SECTION_68',
  'Q11:SECTION_71',
] as const;

const nguonChuaDu = (ngay: string, maMuc: string): KetQuaLuanHiepKy =>
  ketQuaChuaDuCanCu(
    maMuc,
    ngay,
    'A5_SOURCE_ONLY_NOT_A_PRODUCTION_REVISION',
    'CHUA_KHOA_NGUON',
    [],
    'A5: chưa có 31/31 oracle Q10 theo ngày và ngữ cảnh; không phán Nên/Kị',
  );

describe('A5 independent source witnesses (not an implementation-derived oracle)', () => {
  it('matches the inspected Han source bytes and explicit SHA from canonical catalog', () => {
    for (const [index, source] of docHan.entries()) {
      const text = han(index as 0 | 1);
      expect(sha(text)).toBe(source.sha256);
      expect(sha(text + ' FORGED')).not.toBe(source.sha256);
    }
  });

  it('keeps Q11 §2 等日 and Q10 reference; no atomization by keyword', () => {
    const source = han(1);
    expect(source).toContain('祈福');
    expect(source).toContain('(又忌禄空上朔等日/見鋪註條例餘倣此)');
    expect(source).toContain('<pb:KR3g0051_WYG_011-6b>');
  });

  it('distinguishes Q11 §36 lunar 15 from 朔弦望 and preserves Q10 朢 glyph', () => {
    expect(han(1)).toContain('未日每月十五日朔弦望日');
    expect(han(0)).toContain('朔弦朢');
    expect(han(0)).toContain('忌求醫療病');
  });

  it('distinguishes Q1 during from Q11 AFTER text rather than swapping a bool', () => {
    const source = han(1);
    expect(source).toContain('土王用事後');
    // A1 must provide independent civil-date oracle before concluding any such Ji.
    // Source text alone cannot turn Q1's "18 days BEFORE" into Q11's "AFTER".
    expect(source).not.toContain('土王用事中');
  });

  it('pins Q10 precedence, balancing and exceptions as different clauses', () => {
    const source = han(0);
    expect(source).toContain('凡鋪註萬年書通書先依用事次第察其所宜忌之日');
    expect(source).toContain('次按宜忌較');
    expect(source).toContain('凡吉足勝凶從宜不從忌者如遇徳猶忌之事則仍註');
    expect(source).toContain('凡吉凶相抵不註宜亦不註忌者如遇徳猶忌之事則');
    expect(source).toContain('如遇專忌之日則仍註忌');
  });
});

describe('A5 source-only calendar probes never grant an original-book verdict', () => {
  it('covers four seasonal windows × three IANA zones, source cases and Q10 branches', () => {
    expect(MA_TRAN_BON_TIET_A5).toHaveLength(4);
    expect(VUNG_IANA_A5).toHaveLength(3);
    expect(MA_TRAN_YEU_CAU_A5).toHaveLength(36);
    expect(CHUNG_CU_CASE_A5).toHaveLength(4);
    expect(MA_TRAN_Q10_BA_NHANH_A5).toHaveLength(3);
    for (const row of MA_TRAN_YEU_CAU_A5) {
      expect(row.phanLoaiSoVoiTiet).toBe('CHUA_XAC_MINH_MOC_TIET');
      expect(row.trangThaiKyQ11).toBe('CHUA_DU_CHUNG_CU');
      expect(row.duocKetLuanNgay).toBe(false);
    }
  });

  for (const maMuc of maMucKhaoSat) {
    it(`source-only ${maMuc}: no Yi/Ji selection across 4 candidate seasons and leap day`, () => {
      for (const ngay of ungVienNgay) {
        const x = nguonChuaDu(ngay, maMuc);
        expect(kiemTraKetQuaLuanHiepKyTruocCongBo(x)).toEqual([]);
        expect(x.phoChu.loai).toBe('CHUA_KET_LUAN');
        expect(x.khaNangTuyenChon).toBe('CHUA_THE_KET_LUAN');
        expect(x.trangThaiChungMinh).toBe('CHUA_KHOA_NGUON');
      }
    });
  }

  it('rejects forged publication rights, Q11 section identity and invalid civil date', () => {
    const original = nguonChuaDu('2028-02-29', 'Q11:SECTION_36');
    const promoted: KetQuaLuanHiepKy = {
      ...original,
      trangThaiChungMinh: 'DA_KHOA_TRONG_PHAM_VI',
      phoChu: { loai: 'NEN', quyTacQ10: ['Q10:PHO_CHU_01'] },
      khaNangTuyenChon: 'DU_DIEU_KIEN_TRONG_PHAM_VI',
    };
    expect(kiemTraKetQuaLuanHiepKyTruocCongBo(promoted).length).toBeGreaterThan(0);
    expect(
      kiemTraKetQuaLuanHiepKyTruocCongBo({
        ...original,
        phoChu: { loai: 'KY', quyTacQ10: [] },
      }).length,
    ).toBeGreaterThan(0);
    expect(
      kiemTraKetQuaLuanHiepKyTruocCongBo({
        ...original,
        maDungSu: 'Q11:SECTION_99',
      }).length,
    ).toBeGreaterThan(0);
    expect(
      kiemTraKetQuaLuanHiepKyTruocCongBo({
        ...original,
        ngayIso: '2026-02-30',
      }).length,
    ).toBeGreaterThan(0);
  });
});

// A1–A4 date+zone+phase, source-day SHA mutation, actual API parity and one
// factor-pass/day are NOT covered by these shape/source assertions.
// See docs/research/a5-independent-oracle-dossier.md: BLOCKED_SOURCE despite passing source-only tests.
