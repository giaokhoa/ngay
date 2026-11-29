import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

import { describe, expect, it } from 'vitest';

import { DANH_MUC_73_DUNG_SU_Q11 } from './hiep-ky-q11-73-sections';
import {
  NGUYEN_VAN_HAN_73_MUC_Q11,
  LOI_KET_CHUNG_HAN_Q11,
  layNguyenVanHanMucQ11,
} from './hiep-ky-q11-han-clause-ledger';

const pinned = readFileSync(
  resolve(process.cwd(), 'src/sources/source-archive/KR3g0051_011.txt'),
  'utf8',
);
const heading = (line: string) => line.replace(/¶$/, '').trim();
const sourceLines = pinned.split('\n');
const firstBodyLine = sourceLines.findIndex((line, i) => i > 60 && heading(line) === '祭祀');
const bodyLines = sourceLines.slice(firstBodyLine);

describe('D1/D4 Q11: 73 full Hán raw 宜/忌 sections and a cross-section note, never 73 evaluators', () => {
  it('pinned Kanripo WYG sha and 73 names/page anchors match original Hán paragraphs in order', () => {
    expect(createHash('sha256').update(pinned).digest('hex')).toBe(
      'b81db33eba341b0de0e2cc36b704db8e6d89200fb8182b6cb85e69df619df1be',
    );
    expect(NGUYEN_VAN_HAN_73_MUC_Q11).toHaveLength(73);
    let prev = -1;
    for (const [i, data] of NGUYEN_VAN_HAN_73_MUC_Q11.entries()) {
      const catalog = DANH_MUC_73_DUNG_SU_Q11[i]!;
      expect(data.so).toBe(i + 1);
      expect(data.maMucNguon).toBe(catalog.maMucNguon);
      expect(data.tieuDeHan).toBe(catalog.tieuDeHan);
      expect(data.trangHanMoDau).toBe(catalog.trangHanMoDau);
      const starts = bodyLines
        .map((line, n) => (heading(line) === catalog.tieuDeHan ? n : -1))
        .filter((n) => n >= 0);
      expect(starts, catalog.maMucNguon).toHaveLength(1);
      expect(starts[0]).toBeGreaterThan(prev);
      prev = starts[0]!;
      const sourceBefore = sourceLines.slice(0, firstBodyLine + prev).join('\n');
      const last = [...sourceBefore.matchAll(/<pb:KR3g0051_WYG_011-(\d+[ab])>/g)].at(-1)?.[1];
      expect(last).toBe(catalog.trangHanMoDau);
      expect(data.kyHan.startsWith('忌')).toBe(true);
      if (data.nenHan) expect(data.nenHan.startsWith('宜')).toBe(true);
      expect(layNguyenVanHanMucQ11(data.maMucNguon)).toBe(data);
    }
    expect(layNguyenVanHanMucQ11('Q11:SECTION_74')).toBeNull();
    expect(layNguyenVanHanMucQ11('Q10:PHO_CHU_23')).toBeNull();
  });

  it('raw Han Yi/Ji strings equal original paragraphs, including page breaks and cross-branch 又', () => {
    const starts = NGUYEN_VAN_HAN_73_MUC_Q11.map((item) =>
      bodyLines.findIndex((line) => heading(line) === item.tieuDeHan),
    );
    for (const [i, entry] of NGUYEN_VAN_HAN_73_MUC_Q11.entries()) {
      const lines = bodyLines.slice(starts[i]! + 1, starts[i + 1] ?? bodyLines.length);
      const joined = lines
        .filter((line) => !line.startsWith('<pb:'))
        .map((line) => line.replace(/¶$/, '').trim())
        .join('');
      const rawOriginalClause = joined.split('右用事與宜忌')[0]!;
      expect((entry.nenHan ?? '') + entry.kyHan).toBe(rawOriginalClause);
      expect(entry.kyHan).not.toContain('右用事與宜忌');
    }
    expect(layNguyenVanHanMucQ11('Q11:SECTION_12')!.nenHan).toContain('又天恩與驛馬天馬建日併者');
    expect(layNguyenVanHanMucQ11('Q11:SECTION_33')!.kyHan).toBe('忌伏社日');
    expect(layNguyenVanHanMucQ11('Q11:SECTION_53')!.nenHan).toContain('宜母倉天願月恩');
  });

  it('six original sections omit 宜; no Yi line is NOT an automatic forbidden day', () => {
    const absent = NGUYEN_VAN_HAN_73_MUC_Q11.filter((item) => item.nenHan === null).map(
      (item) => item.so,
    );
    expect(absent).toEqual([30, 37, 38, 47, 48, 67]);
    expect(LOI_KET_CHUNG_HAN_Q11).toContain('療目針刺無宜日與療病同也');
    expect(LOI_KET_CHUNG_HAN_Q11).toContain('鼓鑄苫蓋無宜日與修造同也');
    expect(LOI_KET_CHUNG_HAN_Q11).toContain('遠迴乘船渡水無宜日除所忌之外無日不宜也');
    expect(layNguyenVanHanMucQ11('Q11:SECTION_67')!.kyHan).toBe('忌招搖咸池八風九坎觸水龍');
    expect(LOI_KET_CHUNG_HAN_Q11).not.toContain('日必凶');
  });

  it('source text is independent of 38 legacy verticals, 35 unmapped headings still have raw Yi/Ji', () => {
    const sourceOnly = DANH_MUC_73_DUNG_SU_Q11.filter((item) => !item.coVerticalHienTai);
    expect(sourceOnly).toHaveLength(35);
    for (const index of sourceOnly) {
      const han = layNguyenVanHanMucQ11(index.maMucNguon)!;
      expect(han.kyHan).toMatch(/^忌/);
      expect(han.nenHan === null || han.nenHan.startsWith('宜')).toBe(true);
    }
    expect(layNguyenVanHanMucQ11('Q11:SECTION_12')!.nenHan).toContain('宜天徳月徳');
    expect(layNguyenVanHanMucQ11('Q11:SECTION_13')!.nenHan).toBe('宜天恩');
    expect(layNguyenVanHanMucQ11('Q11:SECTION_71')!.nenHan).toBe('宜鳴吠鳴吠對');
    expect(layNguyenVanHanMucQ11('Q11:SECTION_71')!.kyHan).toContain('土王用事後');
  });

  it('Hán text has original lexical wording, but makes no Vietnamese or Q10-complete claim', () => {
    for (const item of NGUYEN_VAN_HAN_73_MUC_Q11) {
      expect(item).not.toHaveProperty('ngayTot');
      expect(item).not.toHaveProperty('ngayXau');
      expect(item).not.toHaveProperty('daKhoaToanBoMucQ11');
      expect(item).not.toHaveProperty('duocKetLuanNgay');
      expect(item.kyHan).not.toBe('');
    }
  });
});
