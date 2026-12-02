/**
 * A5 M2: independent Q5/Q11, Q12 and Q32 source counterexamples.
 * Only Hiệp Kỷ pinned Kanripo and exact Vietnamese Tập I images:
 * I printed 415–416/PDF 422–423 (母倉) and 870/PDF 877 (二社/三伏).
 * None of these source clauses is permission to issue a day/hour verdict.
 * Expected manually transcribed from BOOK text, not A1–A4 code outputs.
 * Source-only focused test; execution locally permitted under updated issue #444.
 */
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

const SO = {
  5: ['KR3g0051_005.txt', '93e4a01b085403bd50da4f1efdd107bab4e39a3b1e2247acb958e87dc51eb9c4'],
  10: ['KR3g0051_010.txt', '48327766b9f9b1acaaac986e7f86a653d06a15e532d835dce9316ef40d8acdd5'],
  11: ['KR3g0051_011.txt', 'b81db33eba341b0de0e2cc36b704db8e6d89200fb8182b6cb85e69df619df1be'],
  12: ['KR3g0051_012.txt', '0583e8a3b3b07435d3aba8d56d0387bac5f5621dd183447ad22640b0ea0e61cb'],
  28: ['KR3g0051_027.txt', 'fe897ecabf590ea4717ab419a07fe46df590b729110df4151f9feaa7337d0637'],
  // KR3g0051_031 is 卷三十二 due to missing Q14 file in Kanripo.
  32: ['KR3g0051_031.txt', '6924cd0e4087bdf2f3f85293b44f21448550472b5a0371895b1e0695ceeaf4ce'],
} as const;

const source = (quyen: keyof typeof SO) => {
  const [file, expectedSha] = SO[quyen];
  const bytes = readFileSync(resolve(__dirname, '../sources/source-archive/' + file));
  if (createHash('sha256').update(bytes).digest('hex') !== expectedSha) {
    throw new Error('A5 gốc Hán Q' + quyen + ' bị thay byte');
  }
  return bytes.toString('utf8');
};
const chuanHoa = (text: string) =>
  text.replace(/<pb:KR3g0051_WYG_[^>]+>/g, '').replace(/[\s\u3000¶]/g, '');
/** Source scope by original heading, NOT by code's Q11 certificates. */
const mucGoc = (text: string, title: string, next: string) => {
  const begin = text.indexOf('\n' + title + '¶');
  const end = text.indexOf('\n' + next + '¶', begin + title.length);
  if (begin < 0 || end < begin) throw new Error('Thiếu heading gốc: ' + title);
  return chuanHoa(text.slice(begin + title.length + 2, end));
};

describe('A5 M2: Q5 seasonal Mother-storehouse is not Q11 AFTER-date oracle', () => {
  const q5 = chuanHoa(source(5));
  const q11 = source(11);
  const four = [
    ['納財', '開倉庫出貨財', 'WYG_011-20b', '53'],
    ['栽種', '牧養', 'WYG_011-24a', '68'],
    ['牧養', '納畜', 'WYG_011-24b', '69'],
    ['納畜', '破土', 'WYG_011-25a', '70'],
  ] as const;

  it('keeps four season branch sets and fifth conditional AFTER set as separate provenance', () => {
    expect(q5).toContain('歴例曰春亥子夏寅卯秋辰戌丑未冬申酉土王後巳午');
    expect(q5).toContain('如遇土王後則以巳午為之');
    // Việt I printed p415–416: Xuân Hợi Tý; Hạ Dần Mão;
    // Thu Thìn Tuất Sửu Mùi; Đông Thân Dậu; sau Thổ Vượng Tị Ngọ.
    const groups = [
      ['XUAN', ['亥', '子']],
      ['HA', ['寅', '卯']],
      ['THU', ['辰', '戌', '丑', '未']],
      ['DONG', ['申', '酉']],
      ['SAU_THO_VUONG', ['巳', '午']],
    ] as const;
    expect(groups.map((row) => row[0])).toHaveLength(5);
    expect(groups[4]![1]).toEqual(['巳', '午']);
    // Missing proof of 後 may never be replaced by the Q1 DURING boolean.
    expect(q5).not.toContain('土王中巳午');
    // Genuine same-work source conflict: do NOT silently normalize 己 into 巳.
    expect(chuanHoa(source(10))).toContain('土王後之己午日');
    expect(chuanHoa(source(28))).toContain('土王用事後忌修造動土己午日添母倉');
    expect(q5).toContain('土王後巳午');
  });

  it('attests four separate Q11 original Yi headings; §46 compound cannot be atomized', () => {
    expect(four).toHaveLength(4);
    for (const [title, next] of four) {
      expect(mucGoc(q11, title, next)).toContain('母倉');
    }
    const q46 = mucGoc(q11, '修倉庫', '鼓鑄');
    expect(q46).toContain('又收日母倉六合五富天倉與月徳四相時徳開日併者');
    expect(q46).toContain('土王用事後');
    // One conjunctive group is NOT independent single Yi: 月徳 alone insufficient.
    expect(q46).not.toContain('宜母倉單獨');
  });
});

describe('A5 M2: §2/Q11, §36/Q10, Q12 and Q32 book semantics are different scopes', () => {
  const q10 = chuanHoa(source(10));
  const q11 = chuanHoa(source(11));
  const q12 = chuanHoa(source(12));
  const q32 = source(32);
  it('Q11 §2 open-ended marginal and §36 independent lunar 15 remain distinct', () => {
    expect(q11).toContain('(又忌禄空上朔等日/見鋪註條例餘倣此)');
    expect(q11).toContain('未日每月十五日朔弦望日');
    expect(q10).toContain('朔弦朢');
    expect(q10).toContain('十五日忌求醫療病');
  });
  it('Q12 defines nearest 戊 around equinox and three onset Canh but NOT all-day bathing Ji', () => {
    expect(q12).toContain('二分前後近戊為社');
    expect(q12).toContain('夏至後三庚為初伏四庚為中伏立秋後初庚為末伏');
    expect(q12).toContain('如庚日夏至即為初庚庚日立秋即為末伏');
    // The Q12 source does not itself fix entire civil-day span of Fu or
    // a tie-breaker for two equally "near" 戊; that remains UNKNOWN.
  });
  it('Q32 requires hour selection to depend on day, not a calendar-hour "best" score', () => {
    expect(q32).toContain('卷三十二');
    expect(q32).toContain('六十日時辰定局');
    expect(q32).toContain('甲子日十二時');
    expect(q32).toContain('五不遇');
    expect(q32).toContain('時由日筦選時必根扵日作日表');
    // Kanripo source is missing an entire 壬子 row and writes 巳亥 for 己亥;
    // independent Việt T2 original tables retain the disputed rows.
    expect(q32).not.toContain('壬子日十二時');
    expect(q32).toContain('巳亥日十二時');
    expect(q32).not.toContain('己亥日十二時');
    // Exact Q32 60×12 coverage is a separate narrow source-only contract.
  });
});
