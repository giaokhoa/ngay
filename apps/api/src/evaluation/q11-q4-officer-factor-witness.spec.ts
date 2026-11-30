import { describe, expect, it } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import {
  taoThoiDiemGiuaNgayTaiMuiGio,
  tinhNgayDanSuTaiMuiGio,
} from '../calendar/civil-date-timezone';
import { DiaChi } from '../calendar/domain/earthly-branch';
import { TietKhi } from '../calendar/domain/solar-term';
import { ThapNhiTruc } from '../calendar/domain/twelve-officer';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { tinhThapNhiTruc } from '../calendar/twelve-officer';
import { MaYeuTo } from '../factors/domain/factor-code';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { kiemTraYeuToTheoTrucDaKhoa } from '../factors/officer-source-proof';
import {
  MA_22_YEU_TO_TRUC_QUYEN_4_DA_CO_ORACLE,
  layDacTaYeuToTrucDaKhoaQ11,
} from '../factors/q11-officer-verified-registry';
import { DINH_NGHIA_YEU_TO_THEO_TRUC } from '../factors/q4-shared-position-definitions';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { LoaiNguon } from '../sources/source-reference';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { kiemTraTinhNhatQuanNguonQ10Q11 } from './q10-q11-source-consistency';
import { coPhepDocTungDieuKienNguonQ11, kiemKeRuleNguonQ11 } from './q11-source-coverage-audit';
import { layChungCuTungRuleNguonQ11 } from './q11-native-fact-witness';

const solar = new TinhTietKhiService();
const lich = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const zone = 'Asia/Ho_Chi_Minh';
const days = () =>
  Array.from({ length: 30 }, (_, i) => '2026-11-' + String(i + 1).padStart(2, '0'));
const one = (d: string, tz = zone) => lapBoChungCuNguonQ10Q11TheoNgay(d, tz, lich, factors, rules);
const fact = (date: string, tz = zone) => {
  const canChi = lich.tinhCanChiNgay(date);
  const chiThang = lich.tinhChiThangTaiThoiDiem(taoThoiDiemGiuaNgayTaiMuiGio(date, tz));
  return {
    canChi,
    chiThang,
    yeuTo: factors.tinh({
      chiThang,
      chiNgay: canChi.chi,
      canNgay: canChi.can,
      dangThoVuong: false,
    }),
  };
};
const originalQ11Rule = (ma: MaYeuTo) => {
  for (const muc of DANH_MUC_73_DUNG_SU_Q11) {
    if (!muc.maVerticalHienTai) continue;
    const rule = rules
      .layQuyTac(muc.maVerticalHienTai)
      .find(
        (r) =>
          r.dieuKien.loai === 'YEU_TO' &&
          r.dieuKien.ma === ma &&
          r.nguon.length >= 2 &&
          r.nguon.every((ref) => ref.quyen === 11 && ref.tenGoc === muc.tenHan && ref.daXacMinh),
      );
    if (rule) return { muc, rule };
  }
  throw new Error('No source Q11 rule for ' + ma);
};

describe('D4: shared Q4 建除 officer factors → original Q11 witness, not a new daily verdict', () => {
  it('allowlist is exactly 22 source-verified Q4 officer identities, never mixed-source 月破', () => {
    expect(MA_22_YEU_TO_TRUC_QUYEN_4_DA_CO_ORACLE).toHaveLength(22);
    expect(new Set(MA_22_YEU_TO_TRUC_QUYEN_4_DA_CO_ORACLE)).toEqual(
      new Set(DINH_NGHIA_YEU_TO_THEO_TRUC.map((d) => d.ma)),
    );
    for (const ma of MA_22_YEU_TO_TRUC_QUYEN_4_DA_CO_ORACLE) {
      const spec = layDacTaYeuToTrucDaKhoaQ11(ma)!;
      const defs = spec.danhMuc.filter((d) => d.ma === ma);
      expect(defs).toHaveLength(1);
      expect(spec.quyen).toBe(4);
      expect(defs[0]!.nguon.map((ref) => ref.loaiNguon).sort()).toEqual([
        LoaiNguon.BAN_VIET,
        LoaiNguon.HAN_BAN,
      ]);
      expect(
        defs[0]!.nguon.every(
          (ref) => ref.quyen === 4 && ref.daXacMinh && ref.tenGoc === spec.tenHan,
        ),
      ).toBe(true);
    }
    expect(layDacTaYeuToTrucDaKhoaQ11(MaYeuTo.NGUYET_PHA)).toBeNull();
    expect(layDacTaYeuToTrucDaKhoaQ11(MaYeuTo.TU_PHE)).toBeNull();
  });

  it('Q11 method audit and source reader use the SAME Q4 registry; no 22 custom activity engines', () => {
    const inventory = kiemKeRuleNguonQ11(rules);
    expect(inventory.soMucGoc).toBe(73);
    expect(inventory.soMucChuaCrosswalk).toBe(35);
    expect(inventory.soRuleDaCoPhepDocDieuKien).toBeGreaterThan(286);
    expect(inventory.soRuleChuaCoPhepDocDieuKien).toBeGreaterThan(0);
    for (const ma of [MaYeuTo.NGUYET_KIEN, MaYeuTo.TU_THAN, MaYeuTo.TU_KHI, MaYeuTo.THIEN_Y]) {
      const x = originalQ11Rule(ma);
      expect(coPhepDocTungDieuKienNguonQ11(x.rule)).toBe(true);
    }
    expect(layDacTaYeuToTrucDaKhoaQ11(MaYeuTo.NGUYET_PHA)).toBeNull();
  });

  it('real 11/2026 dates: Q4 factors Kiến/Định/Bình/Phá map to Q11 witnesses only at actual officer', () => {
    const codes = [MaYeuTo.NGUYET_KIEN, MaYeuTo.TU_KHI, MaYeuTo.TU_THAN, MaYeuTo.DAI_HAO] as const;
    const seen = new Set<MaYeuTo>();
    for (const date of days()) {
      const b = one(date);
      const f = fact(date);
      const traces = b.q11.theoMuc.flatMap((row) => [...row.nenCoChungCu, ...row.kyCoChungCu]);
      for (const code of codes) {
        const present = f.yeuTo.some((x) => x.ma === code);
        const original = traces.filter((t) => t.maYeuTo === code);
        expect(original.length > 0).toBe(present);
        if (present) seen.add(code);
        for (const witness of original) {
          expect(witness.nguonYeuTo.every((ref) => ref.quyen === 4 && ref.daXacMinh)).toBe(true);
          expect(witness.nguonQ11.every((ref) => ref.quyen === 11 && ref.daXacMinh)).toBe(true);
        }
      }
      expect(b.q11.theoMuc.every((row) => row.daKhoaToanBoMucQ11 === false)).toBe(true);
      expect(b).not.toHaveProperty('ngayTot');
    }
    expect([...seen].sort()).toEqual([...codes].sort());
  });

  it('Q4 陰陽 month conditions: 天罡/河魁 have distinct positions at Bình/Thu', () => {
    const setMonth = [DiaChi.DAN, DiaChi.MAO] as const;
    for (const month of setMonth) {
      for (const branch of Object.values(DiaChi)) {
        const truc = tinhThapNhiTruc(month, branch);
        const f = factors.tinh({
          chiThang: month,
          chiNgay: branch,
          canNgay: lich.tinhCanChiNgay('2026-11-29').can,
          dangThoVuong: false,
        });
        for (const code of [MaYeuTo.THIEN_CUONG, MaYeuTo.HA_KHOI]) {
          const spec = layDacTaYeuToTrucDaKhoaQ11(code)!;
          const proof = kiemTraYeuToTheoTrucDaKhoa(spec, f, month, branch);
          expect(proof.daKhoaNguon).toBe(true);
          expect(proof.coYeuTo).toBe(f.some((x) => x.ma === code));
          if (proof.coYeuTo) expect([ThapNhiTruc.BINH, ThapNhiTruc.THU]).toContain(truc);
        }
      }
    }
  });

  it('forged Q4 star on a wrong officer is refused, not an original Q11 Ji', () => {
    const code = MaYeuTo.TU_KHI;
    const x = originalQ11Rule(code);
    const date = days().find((d) => !fact(d).yeuTo.some((f) => f.ma === code))!;
    const f = fact(date);
    const def = DINH_NGHIA_YEU_TO_THEO_TRUC.find((row) => row.ma === code)!;
    expect(() =>
      layChungCuTungRuleNguonQ11(
        x.muc,
        [x.rule],
        [...f.yeuTo, { ma: code, loai: def.loai, tenKhac: def.tenKhac, nguon: def.nguon }],
        f.canChi,
        { chiThangTheoTiet: f.chiThang, tietKhiDoiChiThangTrongNgay: [] },
      ),
    ).toThrow('Nguồn Q4 Trực không khớp bảng Kiến trừ');
  });

  it('duplicate Q4 star or tampered Q4 source cannot create a positive raw witness', () => {
    const code = MaYeuTo.TU_KHI;
    const x = originalQ11Rule(code);
    const date = days().find((d) => fact(d).yeuTo.some((f) => f.ma === code))!;
    const f = fact(date);
    const item = f.yeuTo.find((factor) => factor.ma === code)!;
    const month = { chiThangTheoTiet: f.chiThang, tietKhiDoiChiThangTrongNgay: [] };
    expect(() =>
      layChungCuTungRuleNguonQ11(x.muc, [x.rule], [...f.yeuTo, item], f.canChi, month),
    ).toThrow('Trùng factor Q11');
    const wrong = f.yeuTo.map((v) =>
      v.ma === code ? { ...v, nguon: v.nguon.map((ref) => ({ ...ref, daXacMinh: false })) } : v,
    );
    // §32 解除 is now a 12 Yi/15 Ji ORIGINAL-source contract.
    // Borrowing one rule (even with a forged Q4 factor) is rejected
    // outright; before §32 was locked, only partial raw traces existed.
    if (x.muc.maMucNguon === 'Q11:SECTION_32') {
      expect(() => layChungCuTungRuleNguonQ11(x.muc, [x.rule], wrong, f.canChi, month)).toThrow(
        'Mục Q11 đã khóa không còn đúng toàn văn',
      );
    } else {
      const got = layChungCuTungRuleNguonQ11(x.muc, [x.rule], wrong, f.canChi, month);
      expect([...got.nenCoChungCu, ...got.kyCoChungCu]).toEqual([]);
      expect(got.soRuleChuaDuNguon).toBe(1);
    }
  });

  it('Lập Xuân at three zones cannot claim Q4 officer-factor proof for the whole civil day', () => {
    const known = new Set(MA_22_YEU_TO_TRUC_QUYEN_4_DA_CO_ORACLE);
    for (const tz of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland']) {
      const date = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, TietKhi.LAP_XUAN), tz);
      const b = one(date, tz);
      expect(b.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(TietKhi.LAP_XUAN);
      expect(
        b.q11.theoMuc.every((row) =>
          [...row.nenCoChungCu, ...row.kyCoChungCu].every(
            (trace) => trace.maYeuTo === undefined || !known.has(trace.maYeuTo),
          ),
        ),
      ).toBe(true);
    }
  });

  it('consistency gate refuses an injected Q4 factor trace incompatible with the day officer', () => {
    const value = days()
      .map((d) => ({ date: d, bundle: one(d) }))
      .find((r) =>
        r.bundle.q11.theoMuc.some((row) =>
          row.kyCoChungCu.some((trace) => trace.maYeuTo === MaYeuTo.TU_THAN),
        ),
      )!;
    const forged = structuredClone(value.bundle);
    const row = forged.q11.theoMuc.find((x) =>
      x.kyCoChungCu.some((trace) => trace.maYeuTo === MaYeuTo.TU_THAN),
    )!;
    const trace = row.kyCoChungCu.find((x) => x.maYeuTo === MaYeuTo.TU_THAN)!;
    Object.assign(trace, { maYeuTo: MaYeuTo.NGUYET_KIEN });
    const f = fact(value.date);
    const def = DINH_NGHIA_YEU_TO_THEO_TRUC.find((x) => x.ma === MaYeuTo.NGUYET_KIEN)!;
    const fakeFactor = { ma: def.ma, loai: def.loai, tenKhac: def.tenKhac, nguon: def.nguon };
    expect(() =>
      kiemTraTinhNhatQuanNguonQ10Q11(forged, f.canChi, [...f.yeuTo, fakeFactor]),
    ).toThrow('Q10/Q11 mâu thuẫn sao nguồn Q4 theo Thập nhị Trực');
  });
});
