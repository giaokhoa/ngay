import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { DiaChi, DIA_CHI_THEO_THU_TU } from '../calendar/domain/earthly-branch';
import { LoaiNguon } from '../sources/source-reference';
import {
  doiChieuQuanNhatKhongDaoQ5,
  kiemTraNguonQuanNhatKhongDaoQ5,
  NGUON_QUAN_NHAT_Q5,
} from './q5-official-day-source';

/** Independent original-book oracle from Q5 Hán WYG_005-34b..36a and
 * Vietnamese Tập I printed p427,p429. The LATER swapped 王日 label is NOT 官日. */
const OFFICIAL: Readonly<Record<DiaChi, DiaChi>> = {
  [DiaChi.DAN]: DiaChi.MAO,
  [DiaChi.MAO]: DiaChi.MAO,
  [DiaChi.THIN]: DiaChi.MAO,
  [DiaChi.TI]: DiaChi.NGO,
  [DiaChi.NGO]: DiaChi.NGO,
  [DiaChi.MUI]: DiaChi.NGO,
  [DiaChi.THAN]: DiaChi.DAU,
  [DiaChi.DAU]: DiaChi.DAU,
  [DiaChi.TUAT]: DiaChi.DAU,
  [DiaChi.HOI]: DiaChi.TY,
  [DiaChi.TY]: DiaChi.TY,
  [DiaChi.SUU]: DiaChi.TY,
};
const KING: Readonly<Record<DiaChi, DiaChi>> = {
  [DiaChi.DAN]: DiaChi.DAN,
  [DiaChi.MAO]: DiaChi.DAN,
  [DiaChi.THIN]: DiaChi.DAN,
  [DiaChi.TI]: DiaChi.TI,
  [DiaChi.NGO]: DiaChi.TI,
  [DiaChi.MUI]: DiaChi.TI,
  [DiaChi.THAN]: DiaChi.THAN,
  [DiaChi.DAU]: DiaChi.THAN,
  [DiaChi.TUAT]: DiaChi.THAN,
  [DiaChi.HOI]: DiaChi.HOI,
  [DiaChi.TY]: DiaChi.HOI,
  [DiaChi.SUU]: DiaChi.HOI,
};

describe('Q5 王日/官日 author distinction: return official Yi only on old original 官日, not swapped 王日', () => {
  it('pins Hán Q5 exact archive SHA and BOTH rejected later swap and explicitly preferred 舊說', () => {
    const bytes = readFileSync(
      resolve(process.cwd(), 'src/sources/source-archive/KR3g0051_005.txt'),
    );
    expect(createHash('sha256').update(bytes).digest('hex')).toBe(
      '93e4a01b085403bd50da4f1efdd107bab4e39a3b1e2247acb958e87dc51eb9c4',
    );
    const text = bytes.toString('utf8');
    // Page markers/paragraph breaks interrupt Hán original glyphs. Pin raw archive,
    // then normalize only layout markers; NEVER normalize away lexical aliases.
    const han = text.replace(/<pb:[^>]+>|[¶\u3000\s]/g, '');
    expect(han).toContain('王日者春寅夏巳秋申冬亥(今易為/官日)');
    expect(han).toContain('官日者春卯夏午秋酉冬子(今易為/王日)');
    expect(han).toContain('至王日向為寅巳申亥官日向為卯午酉子後人兩易其位');
    expect(han).toContain('然細繹其理不如舊說為高');
    expect(han).toContain('君用陽而臣用隂又易之道也');
    const old = han.indexOf('王日者春寅夏巳秋申冬亥');
    const revision = han.indexOf('至王日向為寅巳申亥官日向為卯午酉子');
    const endorsement = han.indexOf('然細繹其理不如舊說為高');
    expect(old).toBeGreaterThan(0);
    expect(revision).toBeGreaterThan(old);
    expect(endorsement).toBeGreaterThan(revision);
    expect(NGUON_QUAN_NHAT_Q5.sections).toEqual(['Q11:SECTION_23', 'Q11:SECTION_24']);
    expect(() => kiemTraNguonQuanNhatKhongDaoQ5()).not.toThrow();
  });

  it('720 month×CanChi source checks: 60 official positives, 660 negatives, 60 false positives if swapped with 王日', () => {
    let positives = 0,
      negatives = 0,
      wrongSwaps = 0;
    for (const month of DIA_CHI_THEO_THU_TU) {
      for (let i = 0; i < 60; i++) {
        const branch = DIA_CHI_THEO_THU_TU[i % 12]!;
        const proof = doiChieuQuanNhatKhongDaoQ5(month, branch, true);
        const expected = branch === OFFICIAL[month];
        expect(proof.ketQuaDieuKien).toBe(expected ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN');
        expect(proof.chiQuanNhat).toBe(OFFICIAL[month]);
        expect(proof.nguon.map((x) => x.loaiNguon)).toEqual([
          LoaiNguon.BAN_VIET,
          LoaiNguon.HAN_BAN,
        ]);
        expect(proof.duocKetLuanNgay).toBe(false);
        if (expected) positives++;
        else negatives++;
        if (branch === KING[month]) {
          expect(proof.ketQuaDieuKien).toBe('KHONG_KHOP_DIEU_KIEN');
          wrongSwaps++;
        }
      }
    }
    expect([positives, negatives, wrongSwaps]).toEqual([60, 660, 60]);
  });

  it('Jie and missing date/month witness always UNKNOWN, no date classification', () => {
    for (const m of DIA_CHI_THEO_THU_TU)
      for (const chi of DIA_CHI_THEO_THU_TU) {
        for (const flag of [false, undefined]) {
          const p = doiChieuQuanNhatKhongDaoQ5(m, chi, flag);
          expect(p.ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
          expect(p.chiQuanNhat).toBeNull();
          expect(p.duocKetLuanNgay).toBe(false);
        }
      }
    expect(doiChieuQuanNhatKhongDaoQ5(undefined, DiaChi.MAO, true).ketQuaDieuKien).toBe(
      'CHUA_DU_CHUNG_CU',
    );
    expect(doiChieuQuanNhatKhongDaoQ5(DiaChi.DAN, undefined, true).ketQuaDieuKien).toBe(
      'CHUA_DU_CHUNG_CU',
    );
  });

  it('rejects swapped identity, altered original source and forged permission', () => {
    const src = NGUON_QUAN_NHAT_Q5;
    const forgeries: object[] = [
      { ...src, tenHan: '王日' },
      { ...src, tenHanKhongDuocDongNhat: '官日' },
      { ...src, chuHanBangCu: '官日者春寅夏巳秋申冬亥' },
      { ...src, chuHanBinh: '然細繹其理不如新說為高' },
      { ...src, trangViet: [426, 427, 428] },
      { ...src, trangPdf: [433, 435, 436] },
      { ...src, hanSha256: 'fake' },
      { ...src, sections: ['Q11:SECTION_20'] },
      { ...src, duocKetLuanNgay: true },
    ];
    for (const f of forgeries)
      expect(() => kiemTraNguonQuanNhatKhongDaoQ5(f as typeof src)).toThrow('Q5 官日');
  });
});
