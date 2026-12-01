import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { DiaChi, DIA_CHI_THEO_THU_TU } from '../calendar/domain/earthly-branch';
import { LoaiNguon } from '../sources/source-reference';
import {
  doiChieuTuongNhatNguonQ5,
  kiemTraNguonTuongNhatKhongGopDanQ5,
  NGUON_TUONG_NHAT_Q5,
} from './q5-minister-day-original-source';

/** Independently transcribed Q5 ORIGINAL, including its rhetorical challenge
 * and its explicit rebuttal: 相日 = Yin-giving Yang branches 巳申亥寅;
 * 民日 = different 午酉子卯; neither may serve as an alias. */
const MINISTER: Readonly<Record<DiaChi, DiaChi>> = {
  [DiaChi.DAN]: DiaChi.TI,
  [DiaChi.MAO]: DiaChi.TI,
  [DiaChi.THIN]: DiaChi.TI,
  [DiaChi.TI]: DiaChi.THAN,
  [DiaChi.NGO]: DiaChi.THAN,
  [DiaChi.MUI]: DiaChi.THAN,
  [DiaChi.THAN]: DiaChi.HOI,
  [DiaChi.DAU]: DiaChi.HOI,
  [DiaChi.TUAT]: DiaChi.HOI,
  [DiaChi.HOI]: DiaChi.DAN,
  [DiaChi.TY]: DiaChi.DAN,
  [DiaChi.SUU]: DiaChi.DAN,
};
const PEOPLE: Readonly<Record<DiaChi, DiaChi>> = {
  [DiaChi.DAN]: DiaChi.NGO,
  [DiaChi.MAO]: DiaChi.NGO,
  [DiaChi.THIN]: DiaChi.NGO,
  [DiaChi.TI]: DiaChi.DAU,
  [DiaChi.NGO]: DiaChi.DAU,
  [DiaChi.MUI]: DiaChi.DAU,
  [DiaChi.THAN]: DiaChi.TY,
  [DiaChi.DAU]: DiaChi.TY,
  [DiaChi.TUAT]: DiaChi.TY,
  [DiaChi.HOI]: DiaChi.MAO,
  [DiaChi.TY]: DiaChi.MAO,
  [DiaChi.SUU]: DiaChi.MAO,
};

describe('Q5 相日 minister source proof: DO NOT merge with 民日 despite rhetorical text', () => {
  it('pins original Hán text in the actual SHA-locked Q5 archive, including the counterfactual question and answer', () => {
    const bytes = readFileSync(
      resolve(process.cwd(), 'src/sources/source-archive/KR3g0051_005.txt'),
    );
    expect(createHash('sha256').update(bytes).digest('hex')).toBe(
      '93e4a01b085403bd50da4f1efdd107bab4e39a3b1e2247acb958e87dc51eb9c4',
    );
    const han = bytes.toString('utf8').replace(/<pb:[^>]+>|[¶\u3000\s]/g, '');
    expect(han).toContain('相日者春巳夏申秋亥冬寅');
    expect(han).toContain('民日者春午夏酉秋子冬卯');
    expect(han).toContain('春巳夏申秋亥冬寅四序之相氣');
    expect(han).toContain('相宜以午酉子卯而以午酉子卯為民日而不曰相者何也');
    expect(han).toContain('巳陽火陽土也申陽金也亥陽水也寅陽木也故為相也');
    expect(han).toContain('午隂火隂土也酉隂金也子隂水也卯隂木也故為民也');
    const original = han.indexOf('相日者春巳夏申秋亥冬寅');
    const challenge = han.indexOf('相宜以午酉子卯而以午酉子卯為民日而不曰相者何也');
    const refute = han.indexOf('巳陽火陽土也申陽金也亥陽水也寅陽木也故為相也');
    expect(challenge).toBeGreaterThan(original);
    expect(refute).toBeGreaterThan(challenge);
    expect(NGUON_TUONG_NHAT_Q5.sections).toEqual(['Q11:SECTION_23', 'Q11:SECTION_24']);
    expect(() => kiemTraNguonTuongNhatKhongGopDanQ5()).not.toThrow();
  });

  it('12 seasonal-month branches ×60 CanChi = 720 exact independent proofs, never call the separate 民日 a minister', () => {
    let positives = 0,
      negatives = 0,
      wrongBorrow = 0;
    for (const month of DIA_CHI_THEO_THU_TU)
      for (let i = 0; i < 60; i++) {
        const branch = DIA_CHI_THEO_THU_TU[i % 12]!;
        const actual = doiChieuTuongNhatNguonQ5(month, branch, true);
        const correct = branch === MINISTER[month];
        expect(actual.ketQuaDieuKien).toBe(correct ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN');
        expect(actual.chiTuongNhat).toBe(MINISTER[month]);
        expect(actual.nguon.map((x) => x.loaiNguon)).toEqual([
          LoaiNguon.BAN_VIET,
          LoaiNguon.HAN_BAN,
        ]);
        expect(actual.duocKetLuanNgay).toBe(false);
        if (correct) positives++;
        else negatives++;
        if (branch === PEOPLE[month]) {
          expect(actual.ketQuaDieuKien).toBe('KHONG_KHOP_DIEU_KIEN');
          wrongBorrow++;
        }
      }
    expect([positives, negatives, wrongBorrow]).toEqual([60, 660, 60]);
  });

  it('does not infer a season over a local month-changing Jie or missing context', () => {
    for (const month of DIA_CHI_THEO_THU_TU)
      for (const chi of DIA_CHI_THEO_THU_TU) {
        for (const stable of [false, undefined]) {
          const row = doiChieuTuongNhatNguonQ5(month, chi, stable);
          expect(row.ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
          expect(row.chiTuongNhat).toBeNull();
          expect(row.duocKetLuanNgay).toBe(false);
        }
      }
    expect(doiChieuTuongNhatNguonQ5(undefined, DiaChi.TI, true).ketQuaDieuKien).toBe(
      'CHUA_DU_CHUNG_CU',
    );
    expect(doiChieuTuongNhatNguonQ5(DiaChi.DAN, undefined, true).ketQuaDieuKien).toBe(
      'CHUA_DU_CHUNG_CU',
    );
  });

  it('source tampering and borrowing 民日 do not create original Q11 Yi or Q10 verdict', () => {
    const src = NGUON_TUONG_NHAT_Q5;
    const forged: object[] = [
      { ...src, tenHan: '民日' },
      { ...src, tenKhongDuocGop: '相日' },
      { ...src, chuHanBangGoc: '相日者春午夏酉秋子冬卯' },
      { ...src, chuHanHoiVan: '相宜以午酉子卯' },
      { ...src, chuHanDanNgay: '民日與相日同' },
      { ...src, hanSha256: 'fake' },
      { ...src, trangViet: [427, 429] },
      { ...src, trangPdf: [434, 436] },
      { ...src, sections: ['Q11:SECTION_08'] },
      { ...src, duocKetLuanNgay: true },
    ];
    for (const bad of forged)
      expect(() => kiemTraNguonTuongNhatKhongGopDanQ5(bad as typeof src)).toThrow('Q5 相日');
  });
});
