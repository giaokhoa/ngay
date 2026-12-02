/**
 * A5 M2 / #444 — independent Q10 31-clause book oracle.
 *
 * Expected: 30 "凡" paragraphs + the final month/day exception, read from
 * Hán WYG_010-73b..77a, and Vietnamese Tập I printed 835–837
 * (exact canonical PDF pages 842–844, SHA pinned below).
 * The parser reads pinned ORIGINAL transcription and never imports evaluator
 * output. Production registry is compared AGAINST the source, not used as
 * source of truth. These are clause/grammar oracles, NOT date-level Yi/Ji.
 *
 * Focused local test executed under corrected issue #444; CI remains prohibited.
 */
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { DIEU_LE_PHO_CHU_Q10 } from '../sources/hiep-ky-q10-pho-chu';

const VIET_CANONICAL_SHA = '60908370f63cbb0e7c8d14a3a977053198e0aa8d0d732ef7f553e0df56d9829d';
const HAN_Q10_SHA = '48327766b9f9b1acaaac986e7f86a653d06a15e532d835dce9316ef40d8acdd5';

/** Manually annotated FROM BOOK Q10. Prefix identifies each author paragraph;
 * folio is its beginning, and Vietnamese page is where the translation lies.
 * PC23 is NOT in the Vietnamese scan; PC30/31 contain discrepancies.
 */
const GOC_BA_MUOI_MOT_KHOAN = [
  [1, '73b', 835, '凡鋪註萬年書通書先依用事次第'],
  [2, '73b', 835, '凡宜宣政事布政事之日'],
  [3, '73b', 835, '凡宜營建宫室修宫室之日'],
  [4, '73b', 835, '凡吉足勝凶從宜不從忌者'],
  [5, '74a', 835, '凡吉凶相抵不註宜亦不註忌者'],
  [6, '74a', 835, '凡徳合赦願月恩四相時徳等日'],
  [7, '74a', 835, '凡天狗寅日忌祭祀'],
  [8, '74a', 835, '凡夘日忌穿井'],
  [9, '74a', 835, '凡巳日忌出行'],
  [10, '74b', 835, '凡酉日忌宴㑹'],
  [11, '74b', 835, '凡丁日忌剃頭'],
  [12, '74b', 836, '凡吉凶相抵不註忌祈福'],
  [13, '74b', 836, '凡忌詔命公卿招賢'],
  [14, '74b', 836, '凡忌施恩封拜舉正直襲爵受封'],
  [15, '74b', 836, '凡宜宣政事之日遇往亡'],
  [16, '75a', 836, '凡月厭忌行幸上官'],
  [17, '75a', 836, '凡吉凶相抵不註忌結婚姻'],
  [18, '75a', 836, '凡吉凶相抵不註忌嫁娶'],
  [19, '75b', 836, '凡吉凶相抵不註忌般移'],
  [20, '75b', 836, '凡吉凶相抵不註忌解除'],
  [21, '75b', 836, '凡吉凶相抵不註忌修造動土'],
  [22, '76a', 837, '凡吉凶相抵不註忌開市亦'],
  [23, '76a', 837, '凡吉凶相抵不註忌開市立劵交易亦'],
  [24, '76a', 837, '凡吉凶相抵不註忌牧養'],
  [25, '76b', 837, '凡吉凶相抵有宜安葬'],
  [26, '76b', 837, '凡土府土符地囊止註忌補垣'],
  [27, '76b', 837, '凡開日不註宜破土安葬啟攢'],
  [28, '76b', 837, '凡四忌四窮止忌安葬'],
  [29, '76b', 837, '凡天吏大時不以死敗論者'],
  [30, '77a', 837, '凡嵗薄逐陣日所宜事照月厭'],
  [31, '77a', 837, '二月甲戌四月丙申六月甲子七月戊申'],
] as const;

/** This is an independent paragraph splitter over immutable book bytes, NOT
 * an import of DIEU_LE_PHO_CHU_Q10 or any implementation lexer.
 */
function docBaMuoiMotDoanGoc(han: string): readonly string[] {
  // This title occurs in the table of contents AND at the actual WYG_010-73b
  // body; anchor on the original folio to avoid accidentally parsing the TOC.
  const folio = han.indexOf('<pb:KR3g0051_WYG_010-73b>');
  const begin = han.indexOf('鋪註條例¶', folio);
  const end = han.indexOf('欽定協紀辨方書卷十¶', begin + 1);
  if (folio < 0 || begin < folio) throw new Error('Thiếu đầu trang nguyên văn WYG_010-73b');
  if (begin < 0 || end < begin) throw new Error('Thiếu ranh nguyên văn Q10');
  const body = han.slice(begin + '鋪註條例¶'.length, end);
  const lines = body
    .split('\n')
    .map((line) => line.replace(/<pb:KR3g0051_WYG_010-[^>]+>/g, '').replace(/[\s\u3000¶]/g, ''))
    .filter(Boolean);
  const clauses: string[] = [];
  for (const line of lines) {
    if (/^(?:凡|二月甲戌)/.test(line)) {
      clauses.push(line);
    } else {
      if (!clauses.length) throw new Error('Chữ ngoài điều khoản Q10');
      clauses[clauses.length - 1] += line;
    }
  }
  return clauses;
}

describe('A5 M2: all 31 Q10 clauses are independently grounded in the book', () => {
  const bytes = readFileSync(resolve(__dirname, '../sources/source-archive/KR3g0051_010.txt'));
  const han = bytes.toString('utf8');
  const clauses = docBaMuoiMotDoanGoc(han);

  it('locks Hán source and full scope: 30 凡 paragraphs + distinct last month exception', () => {
    expect(createHash('sha256').update(bytes).digest('hex')).toBe(HAN_Q10_SHA);
    expect(VIET_CANONICAL_SHA).toMatch(/^[0-9a-f]{64}$/);
    expect(GOC_BA_MUOI_MOT_KHOAN).toHaveLength(31);
    expect(clauses).toHaveLength(31);
    expect(clauses.filter((clause) => clause.startsWith('凡'))).toHaveLength(30);
    expect(clauses[30]).toContain('七月戊申');
    expect(clauses[30]).toContain('諸事不忌');
  });

  it('compares EACH production source inventory row to independently extracted Hán, not to evaluator', () => {
    expect(DIEU_LE_PHO_CHU_Q10).toHaveLength(31);
    for (const [i, book] of GOC_BA_MUOI_MOT_KHOAN.entries()) {
      const [so, folio, viet, prefix] = book;
      const clause = clauses[i]!;
      const row = DIEU_LE_PHO_CHU_Q10[i]!;
      expect(clause.startsWith(prefix), 'original paragraph ' + so).toBe(true);
      expect(row.so).toBe(so);
      expect(row.ma).toBe('Q10:PHO_CHU_' + String(so).padStart(2, '0'));
      expect(row.trangViet).toBe(viet);
      expect(row.trangHan).toContain(folio);
      expect(row.nguyenVanHan).toBe(clause);
      // Text/reg-entry parity is not a 2026 civil-day balancing proof.
    }
  });

  it('locks three independently inspected Vietnamese/Hán discrepancies without normalizing text', () => {
    // Reopened canonical Việt I PDF p844 (in837): PC22 followed by PC24,
    // with NO original PC23 paragraph; Hán WYG_010-76a has PC23.
    expect(clauses[22]).toContain('如遇專忌之日則仍註忌');
    expect(DIEU_LE_PHO_CHU_Q10[22]?.banDichViet).toBe('BI_LUOC_KHOAN');
    // Việt in837 calls PC30 "Nguyệt kiến"; Hán original writes 月厭.
    expect(clauses[29]).toContain('月厭');
    expect(DIEU_LE_PHO_CHU_Q10[29]?.saiKhacIds).toContain(
      'Q10_PHO_CHU_PC30_VIET_NGUYET_KIEN_HAN_NGUYET_YEM',
    );
    // Việt PC31 in837 has 7 date pairs, Hán adds 七月戊申 (8 pairs).
    expect(clauses[30]).toContain('七月戊申');
    expect(DIEU_LE_PHO_CHU_Q10[30]?.saiKhacIds).toContain(
      'Q10_PHO_CHU_PC31_VIET_THIEU_THANG_BAY_MAU_THAN',
    );
  });

  it('detects forged ordering, missing 徳 exception and removal of 專忌', () => {
    expect(clauses[3]).toContain('遇徳猶忌');
    expect(clauses[4]).toContain('遇徳猶忌');
    expect(clauses[22]).toContain('遇專忌');
    expect(clauses[3]!.replace('遇徳猶忌', '')).not.toBe(clauses[3]);
    expect(clauses[22]!.replace('遇專忌', '')).not.toBe(clauses[22]);
    expect(clauses[30]!.replace('七月戊申', '')).not.toBe(clauses[30]);
  });
});
