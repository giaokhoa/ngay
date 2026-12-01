import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { DiaChi, DIA_CHI_THEO_THU_TU } from '../calendar/domain/earthly-branch';
import { LoaiNguon } from '../sources/source-reference';
import {
  doiChieuThuNhatHieuDinhQ5,
  kiemTraNguonThuNhatHieuDinhQ5,
  NGUON_THU_NHAT_Q5,
} from './q5-guard-day-corrected-source';
import { doiChieuTuKichNguonQ5 } from './q5-four-strikes-military-source';

/** Independent oracle transcribed from the CORRECTION on Vietnamese T1 p429
 * and Hán Q5 WYG_005-36a..37b. The old quoted calendar table is INVALID. */
const ORIGINAL_CORRECTED: Readonly<Record<DiaChi, DiaChi>> = {
  [DiaChi.DAN]: DiaChi.THIN,
  [DiaChi.MAO]: DiaChi.THIN,
  [DiaChi.THIN]: DiaChi.THIN,
  [DiaChi.TI]: DiaChi.MUI,
  [DiaChi.NGO]: DiaChi.MUI,
  [DiaChi.MUI]: DiaChi.MUI,
  [DiaChi.THAN]: DiaChi.TUAT,
  [DiaChi.DAU]: DiaChi.TUAT,
  [DiaChi.TUAT]: DiaChi.TUAT,
  [DiaChi.HOI]: DiaChi.SUU,
  [DiaChi.TY]: DiaChi.SUU,
  [DiaChi.SUU]: DiaChi.SUU,
};
const REJECTED_OLD: Readonly<Record<DiaChi, DiaChi>> = {
  [DiaChi.DAN]: DiaChi.DAU,
  [DiaChi.MAO]: DiaChi.DAU,
  [DiaChi.THIN]: DiaChi.DAU,
  [DiaChi.TI]: DiaChi.TY,
  [DiaChi.NGO]: DiaChi.TY,
  [DiaChi.MUI]: DiaChi.TY,
  [DiaChi.THAN]: DiaChi.MAO,
  [DiaChi.DAU]: DiaChi.MAO,
  [DiaChi.TUAT]: DiaChi.MAO,
  [DiaChi.HOI]: DiaChi.NGO,
  [DiaChi.TY]: DiaChi.NGO,
  [DiaChi.SUU]: DiaChi.NGO,
};
const opposite: Readonly<Record<DiaChi, DiaChi>> = {
  [DiaChi.TY]: DiaChi.NGO,
  [DiaChi.SUU]: DiaChi.MUI,
  [DiaChi.DAN]: DiaChi.THAN,
  [DiaChi.MAO]: DiaChi.DAU,
  [DiaChi.THIN]: DiaChi.TUAT,
  [DiaChi.TI]: DiaChi.HOI,
  [DiaChi.NGO]: DiaChi.TY,
  [DiaChi.MUI]: DiaChi.SUU,
  [DiaChi.THAN]: DiaChi.DAN,
  [DiaChi.DAU]: DiaChi.MAO,
  [DiaChi.TUAT]: DiaChi.THIN,
  [DiaChi.HOI]: DiaChi.TI,
};

describe('Q5 守日 correction: reject old 暦例, accept author-endorsed seasonal Earth deity', () => {
  it('checks pinned ORIGINAL Hán bytes, the former-and-corrected forms and explicit 今從之', () => {
    const bytes = readFileSync(
      resolve(process.cwd(), 'src/sources/source-archive/KR3g0051_005.txt'),
    );
    expect(createHash('sha256').update(bytes).digest('hex')).toBe(
      '93e4a01b085403bd50da4f1efdd107bab4e39a3b1e2247acb958e87dc51eb9c4',
    );
    const text = bytes.toString('utf8');
    const old = text.indexOf('守日者春酉夏子秋卯冬午');
    const corrected = text.indexOf('春辰夏未秋戌冬丑');
    const reevaluation = text.indexOf('又按歴例以春酉夏子秋卯冬午為守日');
    const adopted = text.indexOf('今從之');
    expect(old).toBeGreaterThan(0);
    // The corrected table can be split by a Hán mandoku paragraph mark.
    expect(
      text
        .slice(text.indexOf('春辰夏未秋戌冬丑'), text.indexOf('春辰夏未秋戌冬丑') + 110)
        .replace(/[¶\u3000\s]/g, ''),
    ).toContain('春辰夏未秋戌冬丑者四序當王之土神也故曰守日');
    expect(corrected).toBeGreaterThan(old);
    expect(reevaluation).toBeGreaterThan(corrected);
    expect(adopted).toBeGreaterThan(reevaluation);
    expect(text.slice(reevaluation, adopted + 3).replace(/<pb:[^>]+>|[¶\u3000\s]/g, '')).toContain(
      '以春辰夏未秋戌冬丑為牢日邵泰衢作歴神原始謂守與牢二字相近而訛易之',
    );
    expect(NGUON_THU_NHAT_Q5.trangVietHieuDinh).toEqual([427, 428, 429]);
    expect(NGUON_THU_NHAT_Q5.hanRevision.length).toBe(40);
    expect(() => kiemTraNguonThuNhatHieuDinhQ5()).not.toThrow();
  });

  it('12 month branches × 60 CanChi days: corrected Q5 day position and 4 counterfactual old positions', () => {
    let trueCases = 0,
      falseCases = 0,
      oldMismatches = 0;
    for (const month of DIA_CHI_THEO_THU_TU) {
      for (let i = 0; i < 60; i++) {
        const branch = DIA_CHI_THEO_THU_TU[i % 12]!;
        const witness = doiChieuThuNhatHieuDinhQ5(month, branch, true);
        const expected = branch === ORIGINAL_CORRECTED[month];
        expect(witness.ketQuaDieuKien).toBe(expected ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN');
        expect(witness.chiThuNhat).toBe(ORIGINAL_CORRECTED[month]);
        expect(witness.nguon.map((x) => x.loaiNguon)).toEqual([
          LoaiNguon.BAN_VIET,
          LoaiNguon.HAN_BAN,
        ]);
        expect(witness.duocKetLuanNgay).toBe(false);
        if (expected) trueCases++;
        else falseCases++;
        if (branch === REJECTED_OLD[month]) {
          expect(witness.ketQuaDieuKien).toBe('KHONG_KHOP_DIEU_KIEN');
          oldMismatches++;
        }
      }
      // Q5 says 四擊 is the OPPOSITE of the corrected 守日, not an alias.
      const struck = doiChieuTuKichNguonQ5(month, opposite[ORIGINAL_CORRECTED[month]], false);
      expect(struck.ketQuaDieuKien).toBe('KHOP_DIEU_KIEN');
      expect(struck.chiTuKich).not.toBe(ORIGINAL_CORRECTED[month]);
    }
    expect([trueCases, falseCases, oldMismatches]).toEqual([60, 660, 60]);
  });

  it('all 12 month ×12 day Jie cases remain UNKNOWN; absent context is never negative', () => {
    for (const month of DIA_CHI_THEO_THU_TU)
      for (const branch of DIA_CHI_THEO_THU_TU) {
        for (const context of [false, undefined]) {
          const w = doiChieuThuNhatHieuDinhQ5(month, branch, context);
          expect(w.ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
          expect(w.chiThuNhat).toBeNull();
          expect(w.duocKetLuanNgay).toBe(false);
        }
      }
    expect(doiChieuThuNhatHieuDinhQ5(undefined, DiaChi.THIN, true).ketQuaDieuKien).toBe(
      'CHUA_DU_CHUNG_CU',
    );
    expect(doiChieuThuNhatHieuDinhQ5(DiaChi.DAN, undefined, true).ketQuaDieuKien).toBe(
      'CHUA_DU_CHUNG_CU',
    );
  });

  it('rejects reverting to the rejected source table, forged source folios, or Q10 conclusion permissions', () => {
    const src = NGUON_THU_NHAT_Q5;
    const forgeries: object[] = [
      { ...src, hanSha256: 'fake' },
      { ...src, hanHieuDinh: '春酉夏子秋卯冬午' },
      { ...src, hanPhanBacCu: '春辰夏未秋戌冬丑' },
      { ...src, hanChapNhan: '不從之' },
      { ...src, trangVietHieuDinh: [427, 429] },
      { ...src, trangPdfHieuDinh: [433, 435, 436] },
      { ...src, mucQ11: ['Q11:SECTION_23'] },
      { ...src, duocKetLuanNgay: true },
    ];
    for (const f of forgeries)
      expect(() => kiemTraNguonThuNhatHieuDinhQ5(f as typeof src)).toThrow('Q5 守日');
  });
});
