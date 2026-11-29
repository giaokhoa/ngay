import { describe, expect, it } from 'vitest';

import { TacDongDungSu } from '../activities/activity-rule';
import { TinhLichService } from '../calendar/calendar.service';
import { DiaChi } from '../calendar/domain/earthly-branch';
import { ThienCan } from '../calendar/domain/heavenly-stem';
import { ThapNhiTruc } from '../calendar/domain/twelve-officer';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { MaYeuTo } from '../factors/domain/factor-code';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import { layChungCuTungRuleNguonQ11 } from './q11-native-fact-witness';
import { timChuHanChoRuleNguonQ11 } from './q11-original-lexical-proof';
import { timLyDoChuaDuNguPhapChoRuleNguonQ11 } from './q11-source-grammar-boundary';

const sections = DANH_MUC_73_DUNG_SU_Q11;
const solar = new TinhTietKhiService();
const lich = new TinhLichService(solar, new TinhThoVuongService(solar));
const sec = (n: number) => sections[n - 1]!;
const probe = (
  n: number,
  loai: 'YEU_TO' | 'TRUC' | 'CAN_NGAY' | 'CHI_NGAY',
  condition: unknown,
  side: TacDongDungSu,
) => {
  const dieuKien =
    loai === 'YEU_TO'
      ? { loai, ma: condition as MaYeuTo }
      : loai === 'TRUC'
        ? { loai, truc: condition as ThapNhiTruc }
        : loai === 'CAN_NGAY'
          ? { loai, can: condition as ThienCan }
          : { loai, chi: condition as DiaChi };
  const source = sec(n);
  const lexical = timChuHanChoRuleNguonQ11(source.maMucNguon, { dieuKien, tacDong: side })!;
  expect(lexical, '§' + n + ' ' + String(condition)).not.toBeNull();
  const original = layNguyenVanHanMucQ11(source.maMucNguon)!;
  const raw = side === TacDongDungSu.NEN ? original.nenHan! : original.kyHan;
  expect(
    raw.slice(lexical.viTriTrongDoan, lexical.viTriTrongDoan + lexical.chuNguonHan.length),
  ).toBe(lexical.chuNguonHan);
  return timLyDoChuaDuNguPhapChoRuleNguonQ11(
    source.maMucNguon,
    { dieuKien, tacDong: side },
    lexical,
  );
};

describe('D4 prevent original Q11 grammar from becoming false standalone Yi/Ji evidence', () => {
  it('又…與…併者 is a COMPOSED condition, not just one matching 天恩 or 收日', () => {
    expect(probe(6, 'YEU_TO', MaYeuTo.THIEN_AN, TacDongDungSu.NEN)).toBe(
      'AND_CONJUNCTION_NEEDS_COMPOSITION',
    );
    expect(probe(9, 'YEU_TO', MaYeuTo.DICH_MA, TacDongDungSu.NEN)).toBe(
      'AND_CONJUNCTION_NEEDS_COMPOSITION',
    );
    expect(probe(12, 'YEU_TO', MaYeuTo.THIEN_AN, TacDongDungSu.NEN)).toBe(
      'AND_CONJUNCTION_NEEDS_COMPOSITION',
    );
    expect(probe(46, 'TRUC', ThapNhiTruc.THU, TacDongDungSu.NEN)).toBe(
      'AND_CONJUNCTION_NEEDS_COMPOSITION',
    );
    // §6 王日 is in the preceding independent Yi list, not the 又 tail.
    expect(probe(6, 'YEU_TO', MaYeuTo.VUONG_NHAT, TacDongDungSu.NEN)).toBeNull();
  });

  it('止宜/止忌 sections require subactivity identity, even if lexical token is outside the suffix', () => {
    expect(probe(8, 'YEU_TO', MaYeuTo.THIEN_DUC, TacDongDungSu.NEN)).toBe(
      'SUBACTIVITY_SCOPE_NOT_SELECTED',
    );
    expect(probe(56, 'CAN_NGAY', ThienCan.NHAM, TacDongDungSu.KY)).toBe(
      'SUBACTIVITY_SCOPE_NOT_SELECTED',
    );
    expect(probe(56, 'TRUC', ThapNhiTruc.BINH, TacDongDungSu.KY)).toBe(
      'SUBACTIVITY_SCOPE_NOT_SELECTED',
    );
    expect(probe(58, 'YEU_TO', MaYeuTo.CUU_KHAM, TacDongDungSu.KY)).toBe(
      'SUBACTIVITY_SCOPE_NOT_SELECTED',
    );
  });

  it('季節 before Yi list is a BOUNDARY condition; Q10 note needs Q10 exceptions', () => {
    for (const n of [63, 65, 66]) {
      expect(probe(n, 'TRUC', ThapNhiTruc.NGUY, TacDongDungSu.NEN)).toBe(
        'SOLAR_TERM_INTERVAL_NOT_PROVEN',
      );
    }
    expect(probe(2, 'YEU_TO', MaYeuTo.VO_LOC, TacDongDungSu.KY)).toBe(
      'Q10_EXCEPTION_REFERENCE_UNRESOLVED',
    );
    expect(probe(2, 'YEU_TO', MaYeuTo.THUONG_SOC, TacDongDungSu.KY)).toBe(
      'Q10_EXCEPTION_REFERENCE_UNRESOLVED',
    );
  });

  it('ordinary independent original Yi/Ji remains source-positive, no blanket ban on 73 items', () => {
    expect(probe(72, 'YEU_TO', MaYeuTo.O_PHE, TacDongDungSu.NEN)).toBeNull();
    expect(probe(72, 'YEU_TO', MaYeuTo.NGUYET_YEM, TacDongDungSu.KY)).toBeNull();
    expect(probe(6, 'TRUC', ThapNhiTruc.KHAI, TacDongDungSu.NEN)).toBeNull();
  });

  it('unmapped §6 cannot synthesize an activity evaluator from a compound source phrase', () => {
    const source = sec(6);
    expect(source.maVerticalHienTai).toBeUndefined();
    // No 73 activity calculators are added: no mapped vertical means
    // no fake raw Yi, even though the original Hán phrase is available.
    const bundle = layChungCuTungRuleNguonQ11(source, [], [], lich.tinhCanChiNgay('2026-11-29'));
    expect(bundle.nenCoChungCu).toEqual([]);
    expect(bundle.kyCoChungCu).toEqual([]);
    expect(bundle.soRuleChuaDuNguon).toBe(0);
    expect(bundle.soRuleChuaDuPhuongPhap).toBe(0);
    expect(bundle.daKhoaToanBoMucQ11).toBe(false);
    expect(probe(6, 'YEU_TO', MaYeuTo.THIEN_AN, TacDongDungSu.NEN)).toBe(
      'AND_CONJUNCTION_NEEDS_COMPOSITION',
    );
  });

  it('source-only NEVER decides a chosen day, including the sections with unresolved grammar', () => {
    for (const n of [2, 6, 8, 9, 12, 46, 55, 56, 58, 63, 65, 66, 68, 71, 72]) {
      const original = layNguyenVanHanMucQ11(sec(n).maMucNguon)!;
      expect(original).not.toHaveProperty('ngayTot');
      expect(original).not.toHaveProperty('duocKetLuanNgay');
    }
  });
});
