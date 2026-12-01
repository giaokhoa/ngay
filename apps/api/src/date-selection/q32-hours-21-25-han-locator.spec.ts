import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

/** D2.4 next batch: Hán-only location, not a bilingual day/hour oracle. */
const source = readFileSync(resolve(process.cwd(), 'src/sources/source-archive/KR3g0051_031.txt'));
const han = source.toString('utf8');
const headings = ['甲申', '乙酉', '丙戌', '丁亥', '戊子', '己丑'] as const;
const hours = ['子', '丑', '寅', '夘', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'] as const;
const forbiddenEncounters = ['午', '巳', '辰', '夘', '寅'] as const;
const folios = ['WYG_031-11a', 'WYG_031-11b', 'WYG_031-12a', 'WYG_031-12b', 'WYG_031-13a'] as const;

describe('D2.4 Q32 rows 21–25: pinned Hán locator ONLY (Vietnamese comparison pending)', () => {
  it('pins the archive and five ordered day headings', () => {
    expect(createHash('sha256').update(source).digest('hex')).toBe(
      '6924cd0e4087bdf2f3f85293b44f21448550472b5a0371895b1e0695ceeaf4ce',
    );
    const positions = headings.map((day) => han.indexOf(`${day}日十二時¶`));
    expect(positions.every((pos) => pos >= 0)).toBe(true);
    expect(positions).toEqual([...positions].sort((a, b) => a - b));
  });

  it('locates exactly 12 ordered hour markers per day and 5 五不遇 markers', () => {
    let inspected = 0;
    let markers = 0;
    for (let d = 0; d < 5; d++) {
      const start = han.indexOf(`${headings[d]}日十二時¶`);
      const end = han.indexOf(`${headings[d + 1]}日十二時¶`, start + 1);
      expect(end).toBeGreaterThan(start);
      const section = han.slice(start, end);
      expect(section).toContain(folios[d]);
      let cursor = 0;
      for (let h = 0; h < hours.length; h++) {
        const begin = section.indexOf(`${hours[h]}時`, cursor);
        expect(begin).toBeGreaterThanOrEqual(cursor);
        const finish = h === 11 ? section.length : section.indexOf(`${hours[h + 1]}時`, begin + 2);
        expect(finish).toBeGreaterThan(begin);
        const entry = section.slice(begin, finish);
        const hasMarker = entry.includes('五不');
        expect(hasMarker, `${headings[d]} / ${hours[h]}`).toBe(hours[h] === forbiddenEncounters[d]);
        if (hasMarker) markers++;
        inspected++;
        cursor = finish;
      }
    }
    expect(inspected).toBe(60);
    expect(markers).toBe(5);
  });
});
