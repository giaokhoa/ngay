import { describe, expect, it } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { TacDongDungSu } from '../activities/activity-rule';
import { DiaChi } from '../calendar/domain/earthly-branch';
import { MaYeuTo } from '../factors/domain/factor-code';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import { kiemKeRuleNguonQ11, coPhepDocTungDieuKienNguonQ11 } from './q11-source-coverage-audit';
import { layChungCuTungRuleNguonQ11, sourceRuleQ11DaKhoa } from './q11-native-fact-witness';
import { timChuHanChoRuleNguonQ11 } from './q11-original-lexical-proof';

const service = new DungSuService();
function ruleFromSection(n: number, code: MaYeuTo, effect: TacDongDungSu) {
  const section = DANH_MUC_73_DUNG_SU_Q11[n - 1]!;
  const rule = service
    .layQuyTac(section.maVerticalHienTai!)
    .find(
      (r) =>
        r.dieuKien.loai === 'YEU_TO' &&
        r.dieuKien.ma === code &&
        r.tacDong === effect &&
        sourceRuleQ11DaKhoa(r.nguon, section.tenHan),
    );
  if (!rule) throw new Error('Missing rule for section ' + n + ', factor ' + code);
  return { section, rule };
}
describe('D4 SOURCE-CHAR gate: Q11 section ref alone is not a Hán Yi/Ji clause proof', () => {
  it('every one of 645 interpreted CODE rules has an independently checked original Yi-or-Ji Hán text span', () => {
    const report = kiemKeRuleNguonQ11(service);
    expect(report.soRuleDaKhoaNguonQ11TrongCode).toBe(655);
    expect(report.soRuleDaCoPhepDocDieuKien).toBe(645);
    let matched = 0;
    const characterForms = new Set<string>();
    for (const section of DANH_MUC_73_DUNG_SU_Q11) {
      if (!section.maVerticalHienTai) continue;
      const original = layNguyenVanHanMucQ11(section.maMucNguon)!;
      for (const rule of service.layQuyTac(section.maVerticalHienTai)) {
        if (
          !sourceRuleQ11DaKhoa(rule.nguon, section.tenHan) ||
          !coPhepDocTungDieuKienNguonQ11(rule)
        )
          continue;
        const lexical = timChuHanChoRuleNguonQ11(section.maMucNguon, rule);
        expect(lexical, section.maMucNguon + ' ' + rule.ma).not.toBeNull();
        const raw = rule.tacDong === TacDongDungSu.NEN ? original.nenHan! : original.kyHan;
        expect(
          raw.slice(lexical!.viTriTrongDoan, lexical!.viTriTrongDoan + lexical!.chuNguonHan.length),
        ).toBe(lexical!.chuNguonHan);
        expect(lexical!.tacDong).toBe(rule.tacDong);
        expect(lexical!.phamVi).toBe('TRICH_CHU_NGUON_HAN_CHUA_PHAI_DU_PHEP_LUAN');
        expect(lexical!.maMucNguon).toBe(section.maMucNguon);
        characterForms.add(lexical!.hinhThuc);
        matched++;
      }
    }
    expect(matched).toBe(645);
    expect(characterForms).toContain('TEN_GOC');
    expect(characterForms).toContain('DI_THE_CHU');
    expect(characterForms).toContain('TEN_KHAC_NGUON_GOC');
    expect(characterForms).toContain('CU_PHAP_NGAY_TRUC');
  });

  it('Q6 天后 = 驛馬 position is source-given synonym, NOT silently adding a new star', () => {
    const { section, rule } = ruleFromSection(36, MaYeuTo.DICH_MA, TacDongDungSu.NEN);
    const original = layNguyenVanHanMucQ11(section.maMucNguon)!;
    expect(original.nenHan).toContain('天后');
    expect(original.nenHan).not.toContain('驛馬');
    const text = timChuHanChoRuleNguonQ11(section.maMucNguon, rule)!;
    expect(text.chuNguonHan).toBe('天后');
    expect(text.hinhThuc).toBe('TEN_KHAC_NGUON_GOC');
  });

  it('Q5 除神/五離 and Q6 咸池/大時 or 九焦/九坎 are explicit aliases', () => {
    for (const { section, rule } of [
      ruleFromSection(33, MaYeuTo.NGU_LY, TacDongDungSu.NEN),
      ruleFromSection(67, MaYeuTo.DAI_THOI, TacDongDungSu.KY),
      ruleFromSection(68, MaYeuTo.CUU_KHAM, TacDongDungSu.KY),
    ]) {
      const proof = timChuHanChoRuleNguonQ11(section.maMucNguon, rule);
      expect(proof?.hinhThuc).toBe('TEN_KHAC_NGUON_GOC');
      expect(['除神', '咸池', '九焦']).toContain(proof?.chuNguonHan);
    }
  });

  it('a false original-section source ref cannot impersonate another Hán factor or wrong effect', () => {
    const { section, rule } = ruleFromSection(72, MaYeuTo.O_PHE, TacDongDungSu.NEN);
    expect(timChuHanChoRuleNguonQ11(section.maMucNguon, rule)?.chuNguonHan).toBe('鳴吠');
    const wrongSide = { ...rule, tacDong: TacDongDungSu.KY };
    expect(timChuHanChoRuleNguonQ11(section.maMucNguon, wrongSide)).toBeNull();
    const wrongFactor = {
      ...rule,
      dieuKien: { loai: 'YEU_TO' as const, ma: MaYeuTo.XUC_THUY_LONG },
    };
    expect(timChuHanChoRuleNguonQ11(section.maMucNguon, wrongFactor)).toBeNull();
    const missingSource = layChungCuTungRuleNguonQ11(section, [wrongSide], [], {
      can: 'GIAP' as never,
      chi: DiaChi.TY,
    });
    expect(missingSource.nenCoChungCu).toEqual([]);
    expect(missingSource.kyCoChungCu).toEqual([]);
    expect(missingSource.soRuleChuaDuNguon).toBe(1);
    expect(missingSource.daKhoaToanBoMucQ11).toBe(false);
  });

  it('a Q11 source paragraph without an Yi line never fabricates Yi from a Ji factor', () => {
    const kySection = DANH_MUC_73_DUNG_SU_Q11[66]!;
    expect(layNguyenVanHanMucQ11(kySection.maMucNguon)?.nenHan).toBeNull();
    expect(
      timChuHanChoRuleNguonQ11(kySection.maMucNguon, {
        dieuKien: { loai: 'YEU_TO', ma: MaYeuTo.DAI_THOI },
        tacDong: TacDongDungSu.NEN,
      }),
    ).toBeNull();
    expect(
      timChuHanChoRuleNguonQ11(kySection.maMucNguon, {
        dieuKien: { loai: 'YEU_TO', ma: MaYeuTo.DAI_THOI },
        tacDong: TacDongDungSu.KY,
      })?.chuNguonHan,
    ).toBe('咸池');
  });

  it('guards a composite 天徳合 from being falsely accepted as standalone 天徳', () => {
    for (const section of DANH_MUC_73_DUNG_SU_Q11) {
      const raw = layNguyenVanHanMucQ11(section.maMucNguon)?.nenHan ?? '';
      if (!raw.includes('天徳合')) continue;
      const matched = timChuHanChoRuleNguonQ11(section.maMucNguon, {
        dieuKien: { loai: 'YEU_TO', ma: MaYeuTo.THIEN_DUC },
        tacDong: TacDongDungSu.NEN,
      });
      if (matched) {
        expect(
          raw.slice(
            matched.viTriTrongDoan + matched.chuNguonHan.length,
            matched.viTriTrongDoan + matched.chuNguonHan.length + 1,
          ),
        ).not.toBe('合');
      }
    }
  });

  it('none of these lexical source proofs turns 73 sections or Q10 into a completed oracle', () => {
    for (const section of DANH_MUC_73_DUNG_SU_Q11) {
      const raw = layNguyenVanHanMucQ11(section.maMucNguon)!;
      expect(raw).not.toHaveProperty('duocKetLuanNgay');
      expect(raw).not.toHaveProperty('daKhoaToanBoMucQ11');
    }
  });
});
