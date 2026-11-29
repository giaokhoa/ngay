import { describe, expect, it } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { ChungCuNguonQ11CongKhaiController } from '../sources/book-day-evidence.controller';
import { SachHiepKyController } from '../sources/book-public.controller';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { lapCongNguonKetLuanQ10Q11 } from './q10-q11-readiness-gate';
import { kiemKeRuleNguonQ11 } from './q11-source-coverage-audit';

const solar = new TinhTietKhiService();
const lich = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const activities = new DungSuService();
const canonicalBook = new SachHiepKyController();

describe('D4 Q11 Hán grammar markers gate all 73 original sections, not just 38 code verticals', () => {
  const date = '2026-11-29';
  const zone = 'Asia/Ho_Chi_Minh';
  const bundle = lapBoChungCuNguonQ10Q11TheoNgay(date, zone, lich, factors, activities);
  const gate = lapCongNguonKetLuanQ10Q11(bundle, kiemKeRuleNguonQ11(activities));
  const id = (n: number) => 'Q11:SECTION_' + String(n).padStart(2, '0');
  const clause = (n: number) => gate.theoMuc[n - 1]!;

  it('Q11 original composite Yi condition requires AND proof even on unmapped §12', () => {
    for (const n of [6, 9, 12, 46]) {
      expect(clause(n).lyDoChan).toContain('Q11_NGUON_CO_TO_HOP_CHUA_CO_ORACLE');
      expect(clause(n).duocKetLuanNgay).toBe(false);
    }
    expect(clause(12).lyDoChan).toContain('Q11_CHUA_CO_CROSSWALK');
    expect(clause(12).lyDoChan).not.toContain('Q11_NGUON_CO_MOC_SAU_THO_VUONG_CHUA_KHOA');
  });

  it('scoped Ji/Yi, post-Thổ-vượng and seasonal intervals are distinct source proofs', () => {
    for (const n of [8, 56, 58]) {
      expect(clause(n).lyDoChan).toContain('Q11_NGUON_CO_PHAM_VI_VIEC_CHUA_KHOA');
    }
    for (const n of [40, 41, 42, 43, 44, 46, 55, 56, 57, 58, 60, 61, 62, 68, 71]) {
      expect(clause(n).lyDoChan).toContain('Q11_NGUON_CO_MOC_SAU_THO_VUONG_CHUA_KHOA');
    }
    for (const n of [63, 65, 66]) {
      expect(clause(n).lyDoChan).toContain('Q11_NGUON_CO_KHOANG_TIET_KHI_CHUA_CO_ORACLE');
    }
    expect(clause(2).lyDoChan).toContain('Q11_NGUON_CHIEU_PHO_CHU_Q10_CHUA_KHOA');
    expect(clause(17).duocKetLuanNgay).toBe(false);
  });

  it('six no-Yi source entries link Q11 final note, not a false bad-day declaration', () => {
    for (const n of [30, 37, 38, 47, 48, 67]) {
      expect(clause(n).lyDoChan).toContain('Q11_NGUON_KHONG_CO_DONG_NEN_RIENG_XEM_LOI_KET');
      expect(canonicalBook.nguyenVanHanQ11(id(n)).nenHan).toBeNull();
      expect(canonicalBook.nguyenVanHanQ11(id(n)).dauHieuNguPhapGoc).toContainEqual(
        expect.objectContaining({
          loai: 'KHONG_CO_DONG_NEN_RIENG',
          phia: 'LOI_KET_CHUNG',
        }),
      );
    }
  });

  it('public one-day source response gives each selected section its own book-grammar reason', () => {
    const api = new ChungCuNguonQ11CongKhaiController(lich, factors, activities);
    for (const [n, reason] of [
      [12, 'Q11_NGUON_CO_TO_HOP_CHUA_CO_ORACLE'],
      [56, 'Q11_NGUON_CO_PHAM_VI_VIEC_CHUA_KHOA'],
      [71, 'Q11_NGUON_CO_MOC_SAU_THO_VUONG_CHUA_KHOA'],
      [63, 'Q11_NGUON_CO_KHOANG_TIET_KHI_CHUA_CO_ORACLE'],
      [67, 'Q11_NGUON_KHONG_CO_DONG_NEN_RIENG_XEM_LOI_KET'],
      [2, 'Q11_NGUON_CHIEU_PHO_CHU_Q10_CHUA_KHOA'],
    ] as const) {
      const r = api.xemChungCuNgay(date, zone, id(n));
      expect(r.chiTietMucDaChon?.lyDoChuaDuKetLuan).toContain(reason);
      expect(r.duocKetLuanNgay).toBe(false);
      expect(r).not.toHaveProperty('ngayTot');
    }
    const basic = api.xemChungCuNgay(date, zone, id(1));
    expect(basic.chiTietMucDaChon?.lyDoChuaDuKetLuan).not.toContain(
      'Q11_NGUON_CO_TO_HOP_CHUA_CO_ORACLE',
    );
  });

  it('none of original-source syntax markers or Q10 relations grant recommendation permission', () => {
    expect(gate.soKhoanQ10ChuaCoOracleDayDu).toBe(31);
    expect(gate.theoMuc).toHaveLength(73);
    expect(gate.theoMuc.every((r) => !r.duocPhepPhoChu && !r.duocKetLuanNgay)).toBe(true);
    expect(bundle).not.toHaveProperty('ngayTot');
  });
});
