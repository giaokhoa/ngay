import { DiaChi } from '../calendar/domain/earthly-branch';
import { ThienCan } from '../calendar/domain/heavenly-stem';
import type { YeuToNgay } from '../factors/domain/day-factor';
import { MaYeuTo } from '../factors/domain/factor-code';
import { kiemTraNguonQ5MoRong, layDacTaNguonQ5MoRong } from '../factors/q5-extended-source-proof';

export const Q5_YI_CODES = [
  MaYeuTo.THIEN_DUC,
  MaYeuTo.NGUYET_DUC,
  MaYeuTo.THIEN_DUC_HOP,
  MaYeuTo.NGUYET_DUC_HOP,
  MaYeuTo.THIEN_XA,
  MaYeuTo.THIEN_NGUYEN,
  MaYeuTo.VUONG_NHAT,
] as const;

export const FOUR_TRIGRAM_MONTHS: readonly DiaChi[] = [
  DiaChi.MAO,
  DiaChi.NGO,
  DiaChi.DAU,
  DiaChi.TY,
];

/**
 * Cross-compiler regression expectation, read from the *existing* Q5
 * source verifier. Q5 source-definition tests independently pin the
 * original twelve-month/four-season tables. This checks Q11 must agree
 * with the Q5 proof and must not rewrite a trigram to a civil day.
 */
export function expectedQ5Yi(
  code: (typeof Q5_YI_CODES)[number],
  month: DiaChi,
  day: { can: ThienCan; chi: DiaChi },
  factors: readonly YeuToNgay[],
  changingJie: boolean,
): 'CHUA_DU_CHUNG_CU' | 'KHOP_DIEU_KIEN' | 'KHONG_KHOP_DIEU_KIEN' {
  if (changingJie) return 'CHUA_DU_CHUNG_CU';
  const source = layDacTaNguonQ5MoRong(code);
  if (!source) throw new Error('Q5 source oracle missing ' + code);
  const proof = kiemTraNguonQ5MoRong(source, factors, day, month);
  if (!proof.daKhoaNguon) throw new Error('Q5 source oracle invalid ' + code);
  if (
    (code === MaYeuTo.THIEN_DUC || code === MaYeuTo.THIEN_DUC_HOP) &&
    FOUR_TRIGRAM_MONTHS.includes(month)
  ) {
    if (proof.coPhepDocNgay) throw new Error('Directional trigram forged as a day');
    return 'CHUA_DU_CHUNG_CU';
  }
  if (!proof.coPhepDocNgay) throw new Error('Q5 unexpected undecidable day ' + code);
  return proof.coYeuTo ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN';
}
