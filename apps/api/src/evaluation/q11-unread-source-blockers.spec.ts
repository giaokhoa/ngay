import { describe, expect, it } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { DiaChi } from '../calendar/domain/earthly-branch';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { MaYeuTo } from '../factors/domain/factor-code';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { lapCongNguonKetLuanQ10Q11 } from './q10-q11-readiness-gate';
import { kiemKeRuleNguonQ11 } from './q11-source-coverage-audit';
import {
  CAC_NGUON_RULE_Q11_CHUA_DU_PHEP_DOC,
  layKhoanChanNguonPhepDocQ11,
} from './q11-unread-source-blockers';

const solar = new TinhTietKhiService();
const lich = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const tz = 'Asia/Ho_Chi_Minh';
const audit = () => kiemKeRuleNguonQ11(rules);
const gate = (d: string) => {
  const b = lapBoChungCuNguonQ10Q11TheoNgay(d, tz, lich, factors, rules);
  return { bundle: b, gate: lapCongNguonKetLuanQ10Q11(b, audit()) };
};

describe('D4 source blockers for ten unread original-Q11 coded rules, not 10 bad days', () => {
  it('all 10 unread code rules are explained by exactly 5 source/method families', () => {
    const a = audit();
    expect(a.soRuleDaKhoaNguonQ11TrongCode).toBe(668);
    expect(a.soRuleDaCoPhepDocDieuKien).toBe(658);
    expect(a.soRuleChuaCoPhepDocDieuKien).toBe(10);
    const expected = {
      Q5_MAU_THUONG_THO_VUONG_HAU_CHUA_KHOA: 4,
      Q5_Q10_VO_LOC_THIEU_NGOAI_LE_NAM_THANG: 2,
      Q6_THUONG_SOC_CHUA_ORACLE_CAN_NAM: 2,
      Q12_PHUC_XA_HAI_XA_CHUA_GIAI_NGAY_TIE: 1,
      Q10_SOC_HUYEN_VONG_CHUA_ORACLE_PHA_NGAY: 1,
    } as const;
    const occurrences = new Map<string, number>();
    for (const section of a.theoMuc) {
      const sourceGroups = section.maChanNguonPhepDoc;
      expect(new Set(sourceGroups).size).toBe(sourceGroups.length);
      for (const reason of sourceGroups) {
        expect(reason in expected).toBe(true);
      }
      // This count is by RULE, not source group, so dedupe only within a section.
      for (const ruleId of section.maRuleChuaCoPhepDoc) {
        const rule = rules
          .layQuyTac(section.maVerticalHienTai as never)
          .find((x) => x.ma === ruleId)!;
        expect(rule).toBeDefined();
        expect(rule.dieuKien.loai).toBe('YEU_TO');
        if (rule.dieuKien.loai !== 'YEU_TO') continue;
        const blocked = layKhoanChanNguonPhepDocQ11(rule.dieuKien.ma);
        expect(blocked, ruleId).not.toBeNull();
        expect(sourceGroups).toContain(blocked!.maChan);
        occurrences.set(blocked!.maChan, (occurrences.get(blocked!.maChan) ?? 0) + 1);
      }
    }
    expect(Object.fromEntries(occurrences)).toEqual(expected);
    expect([...occurrences.values()].reduce((a, b) => a + b, 0)).toBe(10);
  });

  it('source-specific scopes: no made-up book rule for BAT_TUONG, no automatic exemption for VO_LOC', () => {
    expect(Object.keys(CAC_NGUON_RULE_Q11_CHUA_DU_PHEP_DOC)).toHaveLength(5);
    expect(layKhoanChanNguonPhepDocQ11(MaYeuTo.BAT_TUONG)).toBeNull();
    expect(layKhoanChanNguonPhepDocQ11(MaYeuTo.PHUC_NHAT)).toBeNull();
    expect(layKhoanChanNguonPhepDocQ11(MaYeuTo.PHUC_XA)?.quyenNguon).toEqual([10, 11, 12]);
    expect(layKhoanChanNguonPhepDocQ11(MaYeuTo.VO_LOC)?.quyenNguon).toEqual([5, 10]);
    expect(layKhoanChanNguonPhepDocQ11(MaYeuTo.MAU_THUONG)?.trangViet).toBe(415);
    expect(layKhoanChanNguonPhepDocQ11(MaYeuTo.SOC_HUYEN_VONG)?.trangViet).toBe(829);
    expect(layKhoanChanNguonPhepDocQ11(MaYeuTo.THUONG_SOC)?.trangViet).toBe(556);
  });

  it('gate identifies actual Q11 sections affected, not every one of 73 as a ban', () => {
    const g = gate('2026-11-29').gate;
    const row = (id: number) => g.theoMuc[id - 1]!;
    expect(row(33)).not.toHaveProperty('maChanNguonPhepDoc'); // public readiness exposes reason only
    expect(row(33).lyDoChan).toContain('Q12_PHUC_XA_HAI_XA_CHUA_GIAI_NGAY_TIE');
    expect(row(53).lyDoChan).toContain('Q5_MAU_THUONG_THO_VUONG_HAU_CHUA_KHOA');
    expect(row(2).lyDoChan).toContain('Q5_Q10_VO_LOC_THIEU_NGOAI_LE_NAM_THANG');
    expect(row(2).lyDoChan).toContain('Q6_THUONG_SOC_CHUA_ORACLE_CAN_NAM');
    expect(row(36).lyDoChan).toContain('Q10_SOC_HUYEN_VONG_CHUA_ORACLE_PHA_NGAY');
    expect(row(12).lyDoChan).not.toContain('Q5_MAU_THUONG_THO_VUONG_HAU_CHUA_KHOA');
    expect(row(12).lyDoChan).toContain('Q11_CHUA_CO_CROSSWALK');
    expect(g.theoMuc.every((x) => !x.duocPhepPhoChu && !x.duocKetLuanNgay)).toBe(true);
    expect(g.soKhoanQ10ChuaCoOracleDayDu).toBe(31);
  });

  it('Mẫu Thương during current Thổ vượng legacy interval is explicitly withheld from Q11 Yi', () => {
    const date = Array.from({ length: 365 }, (_, i) => congNgayDanSu('2026-01-01', i)).find((d) => {
      const b = lapBoChungCuNguonQ10Q11TheoNgay(d, tz, lich, factors, rules);
      return (
        b.thoVuong.dangThoVuong &&
        // A legacy seasonal factor match in the 18-day window is not a
        // source-certified Q5 "土王後" original-book witness.
        [DiaChi.TI, DiaChi.NGO].includes(lich.tinhCanChiNgay(d).chi)
      );
    });
    expect(date).toBeDefined();
    const { bundle, gate: g } = gate(date!);
    expect(bundle.thoVuong.dangThoVuong).toBe(true);
    const canChi = lich.tinhCanChiNgay(date!);
    const chiThang = bundle.q10.ngay.chiThangTaiGiuaNgay;
    expect(
      factors
        .tinh({
          canNgay: canChi.can,
          chiNgay: canChi.chi,
          chiThang,
          dangThoVuong: true,
        })
        .some((f) => f.ma === MaYeuTo.MAU_THUONG),
    ).toBe(true);
    for (const row of bundle.q11.theoMuc) {
      const admitted = [...row.nenCoChungCu, ...row.kyCoChungCu];
      expect(admitted.some((x) => x.maYeuTo === MaYeuTo.MAU_THUONG)).toBe(false);
    }
    expect(g.theoMuc[52]!.lyDoChan).toContain('Q5_MAU_THUONG_THO_VUONG_HAU_CHUA_KHOA');
    expect(g.theoMuc[52]!.duocKetLuanNgay).toBe(false);
  });

  it('all reasons remain machine codes, never signed verdicts or source-completeness flags', () => {
    const r = gate('2026-11-29').gate;
    expect(r.phamVi).toBe('SHADOW_GATE_Q10_Q11_KHONG_PHO_CHU_KHONG_CHON_NGAY');
    expect(r.maKhoanQ10BiChanNguon).toContain('Q10:PHO_CHU_23');
    expect(JSON.stringify(r)).not.toContain('duocKetLuanNgay":true');
    expect(JSON.stringify(r)).not.toContain('ngayTot');
  });
});
