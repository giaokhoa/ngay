import { describe, expect, it, vi } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { TietKhi } from '../calendar/domain/solar-term';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { TinhYeuToNgayService } from '../factors/factors.service';
import {
  BoChungCuQ10Q11TheoNgay,
  lapBoChungCuNguonQ10Q11TheoNgay,
} from './q10-q11-source-day-bundle';
import { lapCongNguonKetLuanQ10Q11 } from './q10-q11-readiness-gate';
import { kiemKeRuleNguonQ11 } from './q11-source-coverage-audit';
import { traChungCuHaiChieuQ11 } from './q11-dual-source-query';

const solar = new TinhTietKhiService();
const lich = new TinhLichService(solar, new TinhThoVuongService(solar));
const factor = new TinhYeuToNgayService();
const rules = new DungSuService();
const tz = 'Asia/Ho_Chi_Minh';
const audit = () => kiemKeRuleNguonQ11(rules);
const source = (d: string, zone = tz) =>
  lapBoChungCuNguonQ10Q11TheoNgay(d, zone, lich, factor, rules);
const gate = (d: string, zone = tz) => lapCongNguonKetLuanQ10Q11(source(d, zone), audit());
const row = (day: string, section: number) => gate(day).theoMuc[section - 1]!;
const dates = () => Array.from({ length: 30 }, (_, i) => congNgayDanSu('2026-11-01', i));

describe('D4 one proof gate for Q10/Q11: raw witnesses NEVER become original-book verdicts', () => {
  it('73 original Q11 sections / 31 actual Q10 clauses; blocked Hán-only PC23 stays visible', () => {
    const r = gate('2026-11-29');
    expect(r.theoMuc).toHaveLength(73);
    expect(r.soKhoanQ10ChuaCoOracleDayDu).toBe(31);
    expect(r.maKhoanQ10BiChanNguon).toContain('Q10:PHO_CHU_23');
    expect(r.phamVi).toBe('SHADOW_GATE_Q10_Q11_KHONG_PHO_CHU_KHONG_CHON_NGAY');
    expect(r.theoMuc.every((x) => !x.duocPhepPhoChu && !x.duocKetLuanNgay)).toBe(true);
    expect(r).not.toHaveProperty('ngayTot');
    expect(r).not.toHaveProperty('ngayXau');
    expect(r).not.toHaveProperty('xepLoai');
  });

  it('§72 raw Nên+Kị real days keep both source evidences and explicit unknown', () => {
    const found = dates().find((day) => {
      const x = row(day, 72);
      return x.soRuleCoNenNguonTungDieuKien > 0 || x.soRuleCoKyNguonTungDieuKien > 0;
    });
    expect(found).toBeDefined();
    const x = row(found!, 72);
    expect(x.maMucNguon).toBe('Q11:SECTION_72');
    expect(x.tenHan).toBe('安葬');
    // §72 source predicates are now all readable on this stable day,
    // but Q10 priority and full-day exceptions remain unknown.
    expect(x.lyDoChan).not.toContain('Q11_CHUA_KHOA_TOAN_BO_MENH_DE');
    expect(x.lyDoChan).toContain('Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE');
    expect(x.soRuleCoPhepDocTrongCode).toBeGreaterThan(0);
    expect(x.duocPhepPhoChu).toBe(false);
    expect(x.duocKetLuanNgay).toBe(false);
  });

  it('§12 宣政事 unmapped: UNKNOWN from absent crosswalk, never infer bad day', () => {
    const x = row('2026-11-29', 12);
    expect(x.maMucNguon).toBe('Q11:SECTION_12');
    expect(x.soRuleCoNenNguonTungDieuKien).toBe(0);
    expect(x.soRuleCoKyNguonTungDieuKien).toBe(0);
    expect(x.lyDoChan).toContain('Q11_CHUA_CO_CROSSWALK');
    expect(x.soRuleCoNguonQ11DaKhoaTrongCode).toBe(0);
    expect(x.trangThai).toBe('CHUA_DU_CHUNG_CU_KET_LUAN_THEO_SACH');
  });

  it('§33 沐浴 preserves PHUC_XA unknown even though Q5 Giải Thần/Trừ Thần readable', () => {
    const x = row('2026-11-29', 33);
    expect(x.tenHan).toBe('沐浴');
    expect(x.soRuleCoNguonQ11DaKhoaTrongCode).toBe(6);
    expect(x.soRuleCoPhepDocTrongCode).toBe(5);
    expect(x.maRuleChuaCoPhepDoc).toContain('TAM_GOI_KY_PHUC_XA');
    expect(x.lyDoChan).toContain('Q11_CON_RULE_CHUA_CO_PHEP_DOC');
    expect(x.duocKetLuanNgay).toBe(false);
  });

  it('§19 Hán Q11 月厭 Ji is source-locked with independent Q10 refs, never a whole-day verdict', () => {
    const x = row('2026-11-29', 19);
    expect(x.maRuleKhongThuocNguonGoc).not.toContain('XUAT_HANH_Q10_KY_NGUYET_YEM');
    expect(x.soRuleCoNguonQ11DaKhoaTrongCode).toBe(32);
    expect(x.lyDoChan).not.toContain('Q11_CON_RULE_KHONG_THUOC_NGUON_GOC');
    expect(x.lyDoChan).toContain('Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE');
    expect(x.duocPhepPhoChu).toBe(false);
    expect(x.duocKetLuanNgay).toBe(false);
  });

  it('forged source-complete flag, Q11 ID order, raw lists, or date mismatch fail closed', () => {
    const book = source('2026-11-29');
    const sourceAudit = audit();
    const editedRows = book.q11.theoMuc.map((item, i) =>
      i === 71 ? { ...item, daKhoaToanBoMucQ11: true as const } : item,
    );
    expect(() =>
      lapCongNguonKetLuanQ10Q11(
        {
          ...book,
          q11: { ...book.q11, theoMuc: editedRows },
        } as unknown as BoChungCuQ10Q11TheoNgay,
        sourceAudit,
      ),
    ).toThrow('tự thăng cấp witness Q11');
    const swap = [...book.q11.theoMuc];
    [swap[0], swap[1]] = [swap[1]!, swap[0]!];
    expect(() =>
      lapCongNguonKetLuanQ10Q11({ ...book, q11: { ...book.q11, theoMuc: swap } }, sourceAudit),
    ).toThrow('sai thứ tự');
    expect(() =>
      lapCongNguonKetLuanQ10Q11(
        { ...book, q11: { ...book.q11, maMucCoNenChungCu: [] } },
        sourceAudit,
      ),
    ).toThrow('sai với dấu vết');
    expect(() =>
      lapCongNguonKetLuanQ10Q11(
        { ...book, ngayAm: { ...book.ngayAm, ngayDanSu: '2026-11-28' } },
        sourceAudit,
      ),
    ).toThrow('không cùng một ngày');
  });

  it('Lập Xuân day in three zones has explicit full-day Jie blocker, no midday claim', () => {
    for (const zone of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland']) {
      const d = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, TietKhi.LAP_XUAN), zone);
      const result = gate(d, zone);
      expect(result.theoMuc).toHaveLength(73);
      expect(
        result.theoMuc.every((x) => x.lyDoChan.includes('GIAO_TIET_CHUA_THE_XAC_NHAN_CA_NGAY')),
      ).toBe(true);
      expect(result.theoMuc.every((x) => x.duocKetLuanNgay === false)).toBe(true);
    }
  });

  it('one date→use/use→date gate, no second source evaluation and same proof objects', () => {
    const spy = vi.fn((ctx: Parameters<TinhYeuToNgayService['tinh']>[0]) => factor.tinh(ctx));
    const days = dates();
    const result = traChungCuHaiChieuQ11(
      days,
      tz,
      {
        lich,
        yeuTo: { tinh: spy },
        quyTac: rules,
      },
      'Q11:SECTION_72',
    );
    expect(spy).toHaveBeenCalledTimes(30);
    const sourceGate = result.theoViec!.congNguonTheoNgay;
    expect(sourceGate.map((x) => x.ngayDanSu)).toEqual(days);
    expect(sourceGate.every((x) => x.congNguon.lyDoChan.length >= 1)).toBe(true);
    expect(
      sourceGate.every((x) =>
        x.congNguon.lyDoChan.includes('Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE'),
      ),
    ).toBe(true);
    for (const item of sourceGate) {
      const onDay = result.theoNgay.find((x) => x.ngayDanSu === item.ngayDanSu)!;
      const matching = onDay.congNguonMucCoChungCu.find((x) => x.maMucNguon === 'Q11:SECTION_72');
      if (matching) expect(matching).toBe(item.congNguon);
      expect(item.congNguon.duocKetLuanNgay).toBe(false);
      expect(item.congNguon.duocPhepPhoChu).toBe(false);
    }
    expect(result.theoViec!.ngayChuaDuChungCuKetLuan).toEqual(days);
    expect(result).not.toHaveProperty('ngayTot');
  });
});
