/**
 * Issue #444 A5: raw-Q11 independent book transcription audit, SPEC ONLY.
 *
 * Expected section identity, section boundaries and AFTER condition were
 * transcribed from pinned Hán Q11 WYG_011-17a..25b and cross-located against
 * Việt Tập I printed 854–862 / PDF 861–869.
 * No production section table, agent A1 fixture or evaluator is imported.
 * This proves the BOOK's 15 AFTER clauses, NOT their civil-day truth values.
 *
 * Verification: A5 focused suite executed locally; CI remains prohibited.
 */
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

const HAN_Q11_SHA = 'b81db33eba341b0de0e2cc36b704db8e6d89200fb8182b6cb85e69df619df1be';

const nguonHauThoVuong = [
  { so: 40, ten: '營建宮室', tiep: '修宮室', viet: 854, han: '17a', hanChe: null },
  { so: 41, ten: '修宮室', tiep: '繕城郭', viet: 854, han: '17b', hanChe: null },
  { so: 42, ten: '繕城郭', tiep: '築隄防', viet: 855, han: '17b', hanChe: null },
  { so: 43, ten: '築隄防', tiep: '興造動土(修造同/)', viet: 855, han: '18a', hanChe: null },
  { so: 44, ten: '興造動土(修造同/)', tiep: '豎柱上梁', viet: 855, han: '18a', hanChe: null },
  { so: 46, ten: '修倉庫', tiep: '鼓鑄', viet: 856, han: '19a', hanChe: null },
  { so: 55, ten: '修置産室', tiep: '開渠穿井', viet: 858, han: '21b', hanChe: null },
  {
    so: 56,
    ten: '開渠穿井',
    tiep: '安碓磑',
    viet: 858,
    han: '21b',
    hanChe: '壬日止忌開渠卯日止忌穿井',
  },
  { so: 57, ten: '安碓磑', tiep: '補垣塞穴', viet: 859, han: '22a', hanChe: null },
  { so: 58, ten: '補垣塞穴', tiep: '掃舍宇', viet: 859, han: '22a', hanChe: '止忌補垣' },
  { so: 60, ten: '修飾垣墻', tiep: '平治道塗', viet: 859, han: '22b', hanChe: null },
  { so: 61, ten: '平治道塗', tiep: '破屋壊垣', viet: 859, han: '23a', hanChe: null },
  { so: 62, ten: '破屋壊垣', tiep: '伐木', viet: 860, han: '23a', hanChe: null },
  { so: 68, ten: '栽種', tiep: '牧養', viet: 861, han: '24a', hanChe: null },
  { so: 71, ten: '破土', tiep: '安葬', viet: 862, han: '25a', hanChe: null },
] as const;

// Brackets/pb are transcription formatting and may split a Han word.
// Remove only folio annotations and whitespace, not Chinese characters.
function chuanHoaHan(source: string): string {
  return source.replace(/<pb:KR3g0051_WYG_011-[^>]+>/g, '').replace(/[\s¶]/g, '');
}

function noiDungMotMuc(doc: string, title: string, nextTitle: string): string {
  const start = doc.indexOf('\n' + title + '¶');
  const end = doc.indexOf('\n' + nextTitle + '¶', start + 1);
  if (start === -1 || end <= start) {
    throw new Error('Nguồn Q11 thiếu/rối tiêu đề: ' + title);
  }
  return chuanHoaHan(doc.slice(start + title.length + 2, end));
}

describe('A5: independently attest all fifteen Q11 土王用事後 cases', () => {
  const doc = readFileSync(
    resolve(__dirname, '../sources/source-archive/KR3g0051_011.txt'),
    'utf8',
  );

  it('pins original Han byte identity, not a generated production clause', () => {
    expect(createHash('sha256').update(doc).digest('hex')).toBe(HAN_Q11_SHA);
  });

  it('covers fifteen DISTINCT book headings, explicitly including subactivity scope', () => {
    expect(nguonHauThoVuong).toHaveLength(15);
    expect(nguonHauThoVuong.map((item) => item.so)).toEqual([
      40, 41, 42, 43, 44, 46, 55, 56, 57, 58, 60, 61, 62, 68, 71,
    ]);
    for (const item of nguonHauThoVuong) {
      const section = noiDungMotMuc(doc, item.ten, item.tiep);
      expect(section).toContain('忌');
      expect(section).toContain('土王用事後');
      if (item.hanChe !== null) expect(section).toContain(item.hanChe);
      // This is a book-text assertion ONLY, not a 2026 day/Ji verdict.
    }
  });

  it('catches each section/source corruption and loss of 後 or the scoped exceptions', () => {
    for (const item of nguonHauThoVuong) {
      const expected = noiDungMotMuc(doc, item.ten, item.tiep);
      const corrupted = expected.replace('土王用事後', '土王用事中');
      expect(corrupted).not.toContain('土王用事後');
      expect(corrupted).not.toBe(expected);
      if (item.hanChe !== null) {
        expect(expected.replace(item.hanChe, '')).not.toContain(item.hanChe);
      }
    }
  });

  it('does not normalize Q11 AFTER into Q10 bare DURING: separate words', () => {
    const rawQ10 = readFileSync(
      resolve(__dirname, '../sources/source-archive/KR3g0051_010.txt'),
      'utf8',
    );
    expect(rawQ10).toContain('土王用事¶');
    expect(rawQ10).toContain('忌營建宫室修宫室繕城郭築隄防興造動土修倉');
    expect(noiDungMotMuc(doc, '栽種', '牧養')).toContain('乙日土王用事後');
  });
});
