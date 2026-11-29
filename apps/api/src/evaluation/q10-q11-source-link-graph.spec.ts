import { describe, expect, it } from 'vitest';

import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import { DIEU_LE_PHO_CHU_Q10 } from '../sources/hiep-ky-q10-pho-chu';
import {
  MUC_DUNG_SU_LIEN_KET_Q10_Q11,
  LIEN_KET_PHO_CHU_CANONICAL,
} from '../sources/hiep-ky-q10-q11-canonical';
import { DuKienPhoChuQ10 } from './q10-annotation-priority-proof';
import { thuKernelPhoChuQ10Shadow } from './q10-annotation-unified-shadow';
import {
  DANH_BA_Q10_Q11_THEO_73_MUC,
  LIEN_KET_PHO_CHU_THEO_MUC_NGUON_Q11,
} from './q10-q11-source-link-graph';

const id = (n: number) => 'Q11:SECTION_' + String(n).padStart(2, '0');

const expected: Readonly<Record<string, number>> = {
  'Q11:CAU_PHUC': 2,
  'Q11:CAU_TU': 3,
  'Q11:KHAI_THI': 51,
  'Q11:LAP_KHE_UOC_GIAO_DICH': 52,
  'Q11:NAP_TAI': 53,
  'Q11:BAN_DI': 29,
  'Q11:AN_GIUONG': 31,
  'Q11:MUC_DUONG': 69,
  'Q11:NAP_SUC': 70,
  'Q11:AN_TANG': 72,
  'Q11:KHAI_TOAN': 73,
};
const row = (n: number, p?: Partial<DuKienPhoChuQ10>): DuKienPhoChuQ10 => ({
  maMucNguon: id(n),
  daKhoaNguon: true,
  coNenGoc: true,
  coKyGoc: true,
  chuNen: true,
  chuKy: true,
  phepCan: 'THEO_KY_KHONG_THEO_NEN',
  coCatThanKhoan06: false,
  ducVanKy: false,
  theoKyKhongTheoNghi: true,
  ...p,
});
const undecided = (n: number) => row(n, { daKhoaNguon: false, phepCan: 'CHUA_KHOA_PHEP_CAN' });
const balanced = (n: number) =>
  row(n, { phepCan: 'CAT_HUNG_CAN_BANG_KHONG_CHU', theoKyKhongTheoNghi: false });

describe('D4 source-identity graph: 13 Q10 relations use ONLY 73 original Q11 SECTION identifiers', () => {
  it('legacy 11 abbreviations map ONE-TO-ONE to exact Hán source/title/page, not alternate book entries', () => {
    expect(DANH_BA_Q10_Q11_THEO_73_MUC).toHaveLength(11);
    expect(MUC_DUNG_SU_LIEN_KET_Q10_Q11).toHaveLength(11);
    for (const row of DANH_BA_Q10_Q11_THEO_73_MUC) {
      const n = expected[row.maCuQ10];
      expect(n, row.maCuQ10).toBeDefined();
      expect(row.maMucNguon).toBe(id(n!));
      const book = DANH_MUC_73_DUNG_SU_Q11[n! - 1]!;
      const han = layNguyenVanHanMucQ11(row.maMucNguon)!;
      expect(han.maMucNguon).toBe(book.maMucNguon);
      expect(han.tieuDeHan.startsWith(row.tenHan)).toBe(true);
      expect(han.trangHanMoDau).toBe(book.trangHanMoDau);
      expect(book.maVerticalHienTai).toBe(row.maVerticalHienTai);
      expect(han.kyHan.startsWith('忌')).toBe(true);
    }
    expect(new Set(DANH_BA_Q10_Q11_THEO_73_MUC.map((x) => x.maMucNguon)).size).toBe(11);
  });

  it('every Q10 edge is anchored to both original named endpoints in 31 pinned Hán paragraphs', () => {
    expect(LIEN_KET_PHO_CHU_THEO_MUC_NGUON_Q11).toHaveLength(13);
    expect(LIEN_KET_PHO_CHU_CANONICAL).toHaveLength(13);
    const oldNames = new Map(DANH_BA_Q10_Q11_THEO_73_MUC.map((x) => [x.maMucNguon, x.tenHan]));
    for (const e of LIEN_KET_PHO_CHU_THEO_MUC_NGUON_Q11) {
      expect(e.maDungSuNguon).toMatch(/^Q11:SECTION_\d{2}$/);
      expect(e.maDungSuDich).toMatch(/^Q11:SECTION_\d{2}$/);
      expect(e.maDungSuNguon).not.toBe(e.maDungSuDich);
      expect(e.choPhepRuntime).toBe(false);
      const han = DIEU_LE_PHO_CHU_Q10.find((x) => x.ma === e.maKhoanQ10)!.nguyenVanHan;
      const sourceName = oldNames.get(e.maDungSuNguon)!;
      const targetName = oldNames.get(e.maDungSuDich)!;
      expect(sourceName).toBeDefined();
      expect(targetName).toBeDefined();
      // Q10 prints 啟 whereas Q11 prints 啓, both are original-book glyphs.
      expect(han.includes(sourceName) || (sourceName === '啓攢' && han.includes('啟攢'))).toBe(
        true,
      );
      expect(han.includes(targetName) || (targetName === '啓攢' && han.includes('啟攢'))).toBe(
        true,
      );
    }
  });

  it('original Q10 graph clause groups retain direction, balance and special bans', () => {
    const group = (n: number) =>
      LIEN_KET_PHO_CHU_THEO_MUC_NGUON_Q11.filter((x) => x.maKhoanQ10 === 'Q10:PHO_CHU_' + n);
    expect(group(12).map((x) => [x.maDungSuNguon, x.maDungSuDich])).toEqual([[id(2), id(3)]]);
    expect(group(19).map((x) => [x.maDungSuNguon, x.maDungSuDich])).toEqual([
      [id(29), id(31)],
      [id(31), id(29)],
    ]);
    expect(group(19).every((x) => x.ngoaiLe === 'GAP_DUC_VAN_KY_THI_GIU_KY')).toBe(true);
    expect(group(22)).toHaveLength(6);
    expect(new Set(group(22).flatMap((x) => [x.maDungSuNguon, x.maDungSuDich]))).toEqual(
      new Set([id(51), id(52), id(53)]),
    );
    expect(group(24).map((x) => [x.maDungSuNguon, x.maDungSuDich])).toEqual([
      [id(69), id(70)],
      [id(70), id(69)],
    ]);
    expect(group(25).map((x) => [x.maDungSuNguon, x.maDungSuDich])).toEqual([
      [id(72), id(73)],
      [id(73), id(72)],
    ]);
    expect(group(25).every((x) => x.dieuKien === 'CAT_HUNG_CAN_BANG_CO_NEN')).toBe(true);
    expect(group(23)).toEqual([]);
    expect(new Set(LIEN_KET_PHO_CHU_THEO_MUC_NGUON_Q11.map((x) => x.maKhoanQ10))).toEqual(
      new Set([12, 19, 22, 24, 25].map((x) => 'Q10:PHO_CHU_' + x)),
    );
  });

  it('the unified Q10 SHADOW kernel does not leak an older Q11:CAU_PHUC namespace in its output', () => {
    const input = [balanced(2), row(3), balanced(51), row(52), row(53)];
    const original = JSON.stringify(input);
    const r = thuKernelPhoChuQ10Shadow(input);
    expect(r.vetLienThong.some((x) => x.ketQua === 'LUOC_CHU_KY')).toBe(true);
    expect(
      r.vetLienThong.every(
        (x) =>
          x.maDungSuNguon.startsWith('Q11:SECTION_') && x.maDungSuDich.startsWith('Q11:SECTION_'),
      ),
    ).toBe(true);
    expect(
      r.vetLienThong.some(
        (x) =>
          x.maKhoanQ10 === 'Q10:PHO_CHU_12' &&
          x.maDungSuNguon === id(2) &&
          x.maDungSuDich === id(3) &&
          x.ketQua === 'LUOC_CHU_KY',
      ),
    ).toBe(true);
    expect(r.trangThai.every((x) => x.maMucNguon.startsWith('Q11:SECTION_'))).toBe(true);
    expect(JSON.stringify(input)).toBe(original);
    expect(r).not.toHaveProperty('ngayTot');
  });

  it('PC25 retains the two distinct Q11 identities & its stronger 有宜 condition', () => {
    const full = thuKernelPhoChuQ10Shadow([
      row(72, { phepCan: 'CAT_HUNG_CAN_BANG_CO_NEN', theoKyKhongTheoNghi: false }),
      row(73),
    ]);
    expect(full.vetLienThong).toContainEqual({
      maKhoanQ10: 'Q10:PHO_CHU_25',
      maDungSuNguon: id(72),
      maDungSuDich: id(73),
      ketQua: 'LUOC_CHU_KY',
    });
    expect(full.trangThai.find((x) => x.maMucNguon === id(73))?.coKyGoc).toBe(true);
    const noYi = thuKernelPhoChuQ10Shadow([balanced(72), row(73)]);
    expect(noYi.vetLienThong.some((x) => x.ketQua === 'LUOC_CHU_KY')).toBe(false);
  });

  it('incomplete source/date evidence preserves unknown and Ji for all 13 source links', () => {
    const trial = thuKernelPhoChuQ10Shadow([
      undecided(2),
      row(3),
      undecided(29),
      row(31),
      undecided(51),
      row(52),
      row(53),
      undecided(69),
      row(70),
      undecided(72),
      row(73),
    ]);
    expect(trial.vetLienThong.every((x) => x.ketQua !== 'LUOC_CHU_KY')).toBe(true);
    expect(trial.trangThai.find((x) => x.maMucNguon === id(3))?.chuKy).toBe(true);
    expect(trial.trangThai.find((x) => x.maMucNguon === id(73))?.chuKy).toBe(true);
    expect(trial).not.toHaveProperty('duocKetLuanNgay');
  });

  it('legacy book ID cannot impersonate original Q11 section input or invent source outcome', () => {
    const wrong = row(2, { maMucNguon: 'Q11:CAU_PHUC' });
    expect(() => thuKernelPhoChuQ10Shadow([wrong, row(3)])).toThrow(
      'Không có section Q11 canonical: Q11:CAU_PHUC',
    );
  });
});
