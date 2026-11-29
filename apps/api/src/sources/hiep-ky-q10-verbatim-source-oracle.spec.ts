import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

import { describe, expect, it } from 'vitest';

import {
  DIEU_LE_PHO_CHU_Q10,
  LIEN_THONG_DUNG_SU_Q10,
  MUC_NGUON_PHO_CHU_Q10,
} from './hiep-ky-q10-pho-chu';
import { LoaiNguon } from './source-reference';

/**
 * Parse from independent pinned Han Hán WYG 010, not from the implementation
 * clause registry. 30 "凡" entries plus a 31st unusual "二月甲戌".
 * Page breaks may interrupt one clause, notably PC18 / PC21.
 */
const source = readFileSync(
  resolve(process.cwd(), 'src/sources/source-archive/KR3g0051_010.txt'),
  'utf8',
);
const PINNED_SHA = '48327766b9f9b1acaaac986e7f86a653d06a15e532d835dce9316ef40d8acdd5';

type SourceParagraph = { raw: string; pages: readonly string[] };
function parseVerbatimHánSource(): readonly SourceParagraph[] {
  const all = source.split('\n');
  const begin = all.findIndex((line) => line === '鋪註條例¶');
  const end = all.findIndex((line, i) => i > begin && line === '欽定協紀辨方書卷十¶');
  if (begin < 0 || end <= begin) throw new Error('Không có nguyên mục Q10 鋪註條例 WYG');
  const paragraphs: SourceParagraph[] = [];
  let current: { letters: string[]; pages: string[] } | null = null;
  let page = '73b';
  for (const line of all.slice(begin + 1, end)) {
    const pageMark = /^<pb:KR3g0051_WYG_010-(\d+[ab])>/.exec(line);
    if (pageMark) {
      page = pageMark[1]!;
      continue;
    }
    const raw = line.replace(/¶$/, '');
    const beginsClause = raw.startsWith('凡') || raw.startsWith('二月甲戌');
    if (beginsClause) {
      if (current) paragraphs.push({ raw: current.letters.join(''), pages: current.pages });
      current = { letters: [raw], pages: [page] };
    } else if (current && raw.trim()) {
      if (current.pages.at(-1) !== page) current.pages.push(page);
      current.letters.push(raw.trim());
    }
  }
  if (current) paragraphs.push({ raw: current.letters.join(''), pages: current.pages });
  return paragraphs;
}

describe('D1 Q10 鋪註條例: independent full Hán source oracle for ALL 31 paragraphs', () => {
  it('raw WYG archive is exact pinned source, no source changes to appease a failing test', () => {
    expect(createHash('sha256').update(source).digest('hex')).toBe(PINNED_SHA);
    expect(source).toContain('<pb:KR3g0051_WYG_010-73b>¶\n鋪註條例¶');
    expect(source).toContain('<pb:KR3g0051_WYG_010-77a>¶');
  });

  it('ALL 31 paragraphs are character-exact (not just a numbered checklist)', () => {
    const fromBook = parseVerbatimHánSource();
    expect(fromBook).toHaveLength(31);
    expect(DIEU_LE_PHO_CHU_Q10).toHaveLength(31);
    for (const [i, row] of DIEU_LE_PHO_CHU_Q10.entries()) {
      expect(row.so).toBe(i + 1);
      expect(row.ma).toBe('Q10:PHO_CHU_' + String(i + 1).padStart(2, '0'));
      expect(row.nguyenVanHan, row.ma).toBe(fromBook[i]!.raw);
      expect(row.trangHan, row.ma).toEqual(fromBook[i]!.pages);
    }
    expect(fromBook.slice(0, 30).every((x) => x.raw.startsWith('凡'))).toBe(true);
    expect(fromBook[30]!.raw).toMatch(/^二月甲戌.*諸事不忌$/);
  });

  it('PC23 Hán-only is a REAL original paragraph (專忌), not a fabricated Vietnamese reference', () => {
    const paragraph = parseVerbatimHánSource()[22]!;
    expect(paragraph.pages).toEqual(['76a']);
    expect(paragraph.raw).toBe(
      '凡吉凶相抵不註忌開市立劵交易亦不註忌開倉庫出貨財如遇專忌之日則仍註忌',
    );
    expect(DIEU_LE_PHO_CHU_Q10[22]!.banDichViet).toBe('BI_LUOC_KHOAN');
    expect(DIEU_LE_PHO_CHU_Q10[22]!.trangViet).toBe(837);
    expect(MUC_NGUON_PHO_CHU_Q10[22]!.thamChieu).toHaveLength(1);
    expect(MUC_NGUON_PHO_CHU_Q10[22]!.thamChieu[0]!.loaiNguon).toBe(LoaiNguon.HAN_BAN);
    expect(MUC_NGUON_PHO_CHU_Q10[22]!.trangThai).toBe('BI_CHAN_NGUON');
    expect(MUC_NGUON_PHO_CHU_Q10[22]!.saiKhacIds).toContain('Q10_PHO_CHU_PC23_VIET_OMISSION');
    for (const n of [21, 22, 24, 25]) {
      const refs = MUC_NGUON_PHO_CHU_Q10[n - 1]!.thamChieu;
      expect(refs.some((x) => x.loaiNguon === LoaiNguon.BAN_VIET)).toBe(true);
    }
  });

  it('exact book priority/exceptions survive: 遇德猶忌, 專忌, 止, 仍註忌, 有宜 not equivalent to no Kị', () => {
    const row = (n: number) => DIEU_LE_PHO_CHU_Q10[n - 1]!.nguyenVanHan;
    expect(row(1)).toContain('較量其吉凶之輕重以定去取');
    expect(row(4)).toContain('遇徳猶忌之事則仍註忌');
    expect(row(5)).toContain('遇徳猶忌之事則仍註忌');
    expect(row(18)).toContain('止註所忌之事其不忌者仍不註忌');
    expect(row(21)).toContain('如遇徳猶忌之日則仍註忌');
    expect(row(23)).toContain('如遇專忌之日則仍註忌');
    expect(row(25)).toContain('有宜安葬不註忌啟攢');
    expect(row(27)).toContain('遇忌則註');
    expect(row(31)).toContain('徳合與赦願所㑹之辰諸事不忌');
  });

  it('every code relationship stays SHADOW; no 31-clause date verdict simply by matching text', () => {
    expect(LIEN_THONG_DUNG_SU_Q10.every((link) => link.choPhepRuntime === false)).toBe(true);
    expect(DIEU_LE_PHO_CHU_Q10.every((entry) => !('daKhoaOracleNgay' in entry))).toBe(true);
  });
});
