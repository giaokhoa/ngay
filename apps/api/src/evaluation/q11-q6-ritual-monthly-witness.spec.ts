import { describe, expect, it, vi } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import {
  taoThoiDiemGiuaNgayTaiMuiGio,
  tinhNgayDanSuTaiMuiGio,
} from '../calendar/civil-date-timezone';
import { DiaChi, DIA_CHI_THEO_THU_TU } from '../calendar/domain/earthly-branch';
import { TietKhi } from '../calendar/domain/solar-term';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { MaYeuTo } from '../factors/domain/factor-code';
import { TinhYeuToNgayService } from '../factors/factors.service';
import {
  layDacTaYeuToThangDaKhoaQ11,
  MA_7_Q6_THEO_CHI_THANG_BO_SUNG_DA_CO_ORACLE,
} from '../factors/q11-monthly-verified-registry';
import { LoaiNguon } from '../sources/source-reference';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { kiemKeRuleNguonQ11 } from './q11-source-coverage-audit';
import { traChungCuHaiChieuQ11 } from './q11-dual-source-query';
import { layChungCuTungRuleNguonQ11, sourceRuleQ11DaKhoa } from './q11-native-fact-witness';

// Manual transcription of seven distinct Hán Q6 source month->branch tables
// confirmed in Hán oracle spec and Việt T1 printed pp499,516–522,542.
// Month array deliberately starts with 正月寅, NOT runtime DIA_CHI order.
const THANG_Q6 = [
  DiaChi.DAN,
  DiaChi.MAO,
  DiaChi.THIN,
  DiaChi.TI,
  DiaChi.NGO,
  DiaChi.MUI,
  DiaChi.THAN,
  DiaChi.DAU,
  DiaChi.TUAT,
  DiaChi.HOI,
  DiaChi.TY,
  DiaChi.SUU,
] as const;
const VI_TRI: Readonly<
  Record<
    | MaYeuTo.PHO_HO
    | MaYeuTo.PHUC_SINH
    | MaYeuTo.THANH_TAM
    | MaYeuTo.ICH_HAU
    | MaYeuTo.TUC_THE
    | MaYeuTo.DU_HOA
    | MaYeuTo.THO_PHU_TIN,
    readonly DiaChi[]
  >
> = {
  [MaYeuTo.PHO_HO]: [
    DiaChi.THAN,
    DiaChi.DAN,
    DiaChi.DAU,
    DiaChi.MAO,
    DiaChi.TUAT,
    DiaChi.THIN,
    DiaChi.HOI,
    DiaChi.TI,
    DiaChi.TY,
    DiaChi.NGO,
    DiaChi.SUU,
    DiaChi.MUI,
  ],
  [MaYeuTo.PHUC_SINH]: [
    DiaChi.DAU,
    DiaChi.MAO,
    DiaChi.TUAT,
    DiaChi.THIN,
    DiaChi.HOI,
    DiaChi.TI,
    DiaChi.TY,
    DiaChi.NGO,
    DiaChi.SUU,
    DiaChi.MUI,
    DiaChi.DAN,
    DiaChi.THAN,
  ],
  [MaYeuTo.THANH_TAM]: [
    DiaChi.HOI,
    DiaChi.TI,
    DiaChi.TY,
    DiaChi.NGO,
    DiaChi.SUU,
    DiaChi.MUI,
    DiaChi.DAN,
    DiaChi.THAN,
    DiaChi.MAO,
    DiaChi.DAU,
    DiaChi.THIN,
    DiaChi.TUAT,
  ],
  [MaYeuTo.ICH_HAU]: [
    DiaChi.TY,
    DiaChi.NGO,
    DiaChi.SUU,
    DiaChi.MUI,
    DiaChi.DAN,
    DiaChi.THAN,
    DiaChi.MAO,
    DiaChi.DAU,
    DiaChi.THIN,
    DiaChi.TUAT,
    DiaChi.TI,
    DiaChi.HOI,
  ],
  [MaYeuTo.TUC_THE]: [
    DiaChi.SUU,
    DiaChi.MUI,
    DiaChi.DAN,
    DiaChi.THAN,
    DiaChi.MAO,
    DiaChi.DAU,
    DiaChi.THIN,
    DiaChi.TUAT,
    DiaChi.TI,
    DiaChi.HOI,
    DiaChi.NGO,
    DiaChi.TY,
  ],
  [MaYeuTo.DU_HOA]: [
    DiaChi.TI,
    DiaChi.DAN,
    DiaChi.HOI,
    DiaChi.THAN,
    DiaChi.TI,
    DiaChi.DAN,
    DiaChi.HOI,
    DiaChi.THAN,
    DiaChi.TI,
    DiaChi.DAN,
    DiaChi.HOI,
    DiaChi.THAN,
  ],
  [MaYeuTo.THO_PHU_TIN]: [
    DiaChi.SUU,
    DiaChi.TI,
    DiaChi.DAU,
    DiaChi.DAN,
    DiaChi.NGO,
    DiaChi.TUAT,
    DiaChi.MAO,
    DiaChi.MUI,
    DiaChi.HOI,
    DiaChi.THIN,
    DiaChi.THAN,
    DiaChi.TY,
  ],
};
const HAN = {
  [MaYeuTo.PHO_HO]: '普䕶',
  [MaYeuTo.PHUC_SINH]: '福生',
  [MaYeuTo.THANH_TAM]: '聖心',
  [MaYeuTo.ICH_HAU]: '益後',
  [MaYeuTo.TUC_THE]: '續世',
  [MaYeuTo.DU_HOA]: '遊禍',
  [MaYeuTo.THO_PHU_TIN]: '土符',
} as const;
const solar = new TinhTietKhiService();
const lich = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const zone = 'Asia/Ho_Chi_Minh';
const days = () => Array.from({ length: 30 }, (_, i) => congNgayDanSu('2026-11-01', i));
const bundle = (d: string, z = zone) => lapBoChungCuNguonQ10Q11TheoNgay(d, z, lich, factors, rules);
function actual(d: string, z = zone) {
  const canChi = lich.tinhCanChiNgay(d);
  const month = lich.tinhChiThangTaiThoiDiem(taoThoiDiemGiuaNgayTaiMuiGio(d, z));
  const list = factors.tinh({
    chiThang: month,
    canNgay: canChi.can,
    chiNgay: canChi.chi,
    dangThoVuong: false,
  });
  return { canChi, month, list };
}
function original(ma: MaYeuTo) {
  for (const muc of DANH_MUC_73_DUNG_SU_Q11) {
    if (!muc.maVerticalHienTai) continue;
    const rule = rules
      .layQuyTac(muc.maVerticalHienTai)
      .find(
        (r) =>
          r.dieuKien.loai === 'YEU_TO' &&
          r.dieuKien.ma === ma &&
          sourceRuleQ11DaKhoa(r.nguon, muc.tenHan),
      );
    if (rule) return { muc, rule };
  }
  throw new Error('Không thấy rule Q11 nguyên bản ' + ma);
}
describe('D4 original Q6: seven additional month→Chi fact tables, one Q11 source reader', () => {
  it('Hán identities and verified Q6 source refs; refuse false alias Thổ Phủ / 血忌', () => {
    expect(new Set(MA_7_Q6_THEO_CHI_THANG_BO_SUNG_DA_CO_ORACLE)).toEqual(
      new Set(Object.keys(VI_TRI)),
    );
    for (const ma of MA_7_Q6_THEO_CHI_THANG_BO_SUNG_DA_CO_ORACLE) {
      const spec = layDacTaYeuToThangDaKhoaQ11(ma)!;
      expect(spec.quyen).toBe(6);
      expect(spec.tenHan).toBe(HAN[ma as keyof typeof HAN]);
      const defs = spec.danhMuc.filter((d) => d.ma === ma);
      expect(defs).toHaveLength(1);
      expect(defs[0]!.nguon.map((r) => r.loaiNguon).sort()).toEqual([
        LoaiNguon.BAN_VIET,
        LoaiNguon.HAN_BAN,
      ]);
      expect(
        defs[0]!.nguon.every((r) => r.quyen === 6 && r.tenGoc === spec.tenHan && r.daXacMinh),
      ).toBe(true);
    }
    const tucthe = layDacTaYeuToThangDaKhoaQ11(MaYeuTo.TUC_THE)!;
    const thophu = layDacTaYeuToThangDaKhoaQ11(MaYeuTo.THO_PHU_TIN)!;
    expect(tucthe.tenHan).toBe('續世');
    expect(tucthe.danhMuc.find((x) => x.ma === MaYeuTo.TUC_THE)!.tenKhac).not.toContain('Huyết Kị');
    expect(thophu.tenHan).toBe('土符');
    expect(layDacTaYeuToThangDaKhoaQ11(MaYeuTo.PHUC_XA)).toBeNull();
  });

  it('7×12×12 oracle matches exact Q6 monthly positions for all 12 day branches', () => {
    for (const ma of MA_7_Q6_THEO_CHI_THANG_BO_SUNG_DA_CO_ORACLE) {
      const spec = layDacTaYeuToThangDaKhoaQ11(ma)!;
      const def = spec.danhMuc.find((d) => d.ma === ma)!;
      for (const [n, month] of THANG_Q6.entries()) {
        const expected = VI_TRI[ma as keyof typeof VI_TRI][n]!;
        expect(def.chiNgayTheoChiThang[month]).toEqual([expected]);
        for (const chiNgay of DIA_CHI_THEO_THU_TU) {
          const got = factors.tinh({
            chiThang: month,
            canNgay: lich.tinhCanChiNgay('2026-11-01').can,
            chiNgay,
            dangThoVuong: false,
          });
          expect(
            got.some((x) => x.ma === ma),
            ma + '/' + month + '/' + chiNgay,
          ).toBe(chiNgay === expected);
        }
      }
    }
  });

  it('seven verified source methods open 22 code rules but NOT book completeness', () => {
    const audit = kiemKeRuleNguonQ11(rules);
    expect(audit.soMucGoc).toBe(73);
    expect(audit.soMucCoCrosswalk).toBe(38);
    expect(audit.soRuleTongTrongCode).toBe(765);
    expect(audit.soRuleDaKhoaNguonQ11TrongCode).toBe(759);
    expect(audit.soRuleDaCoPhepDocDieuKien).toBeGreaterThanOrEqual(573);
    expect(audit.soRuleChuaCoPhepDocDieuKien).toBeLessThanOrEqual(51);
    expect(audit.soRuleKhongThuocNguonQ11).toBe(6);
    expect(audit.theoMuc.every((x) => x.trangThai !== ('HOAN_THANH_NGUYEN_SACH' as string))).toBe(
      true,
    );
  });

  it('365 civil days: source-positive Q11 trace iff original month/day position, not day verdict', () => {
    const observed = new Set<MaYeuTo>();
    for (let n = 0; n < 365; n++) {
      const date = congNgayDanSu('2026-01-01', n);
      const b = bundle(date);
      const d = actual(date);
      const jie = b.q10.ngay.tietKhiDoiChiThangTrongNgay.length > 0;
      const index = THANG_Q6.indexOf(d.month);
      for (const ma of MA_7_Q6_THEO_CHI_THANG_BO_SUNG_DA_CO_ORACLE) {
        const traces = b.q11.theoMuc
          .flatMap((r) => [...r.nenCoChungCu, ...r.kyCoChungCu])
          .filter((x) => x.maYeuTo === ma);
        expect(traces.length > 0, ma + ' ' + date).toBe(
          !jie && d.canChi.chi === VI_TRI[ma as keyof typeof VI_TRI][index],
        );
        if (traces.length) observed.add(ma);
        for (const trace of traces) {
          expect(trace.nguonYeuTo.every((r) => r.quyen === 6 && r.daXacMinh)).toBe(true);
          if (trace.maRule === 'TE_TU_NEN_PHUC_SINH') {
            // Original Hán Q11 祭祀 prints 福生, but Việt Q11 p844
            // omits it. Exactly two Hán refs: the Q11 clause and
            // independent Q6 Phúc Sinh month→day method.
            expect(trace.nguonQ11).toEqual([
              expect.objectContaining({
                loaiNguon: LoaiNguon.HAN_BAN,
                quyen: 11,
                tenGoc: '祭祀',
                daXacMinh: true,
              }),
              expect.objectContaining({
                loaiNguon: LoaiNguon.HAN_BAN,
                quyen: 6,
                tenGoc: '福生',
                daXacMinh: true,
              }),
            ]);
            expect(trace.nguonQ11[0]?.ghiChu).toContain('WYG_011-6a');
            expect(trace.nguonQ11[1]?.ghiChu).toContain('WYG_006-40b..41a');
          } else {
            expect(trace.nguonQ11.every((r) => r.quyen === 11 && r.daXacMinh)).toBe(true);
          }
        }
      }
      expect(b.q11.theoMuc.every((r) => r.daKhoaToanBoMucQ11 === false)).toBe(true);
      expect(b).not.toHaveProperty('ngayTot');
    }
    expect(observed).toEqual(new Set(MA_7_Q6_THEO_CHI_THANG_BO_SUNG_DA_CO_ORACLE));
  }, 90000);

  it('missing/duplicate/forged factor cannot create a Q6 original witness', () => {
    for (const ma of MA_7_Q6_THEO_CHI_THANG_BO_SUNG_DA_CO_ORACLE) {
      const date = days().find((d) => actual(d).list.some((x) => x.ma === ma))!;
      expect(date, ma).toBeDefined();
      const d = actual(date);
      const fact = d.list.find((x) => x.ma === ma)!;
      const { muc, rule } = original(ma);
      const ctx = { chiThangTheoTiet: d.month, tietKhiDoiChiThangTrongNgay: [] };
      expect(() =>
        layChungCuTungRuleNguonQ11(
          muc,
          [rule],
          d.list.filter((x) => x.ma !== ma),
          d.canChi,
          ctx,
        ),
      ).toThrow();
      expect(() =>
        layChungCuTungRuleNguonQ11(muc, [rule], [...d.list, fact], d.canChi, ctx),
      ).toThrow('Trùng factor');
      const corrupt = d.list.map((x) =>
        x.ma === ma ? { ...x, nguon: x.nguon.map((r) => ({ ...r, daXacMinh: false })) } : x,
      );
      if (
        [
          'Q11:SECTION_01',
          'Q11:SECTION_02',
          'Q11:SECTION_03',
          'Q11:SECTION_36',
          'Q11:SECTION_41',
          'Q11:SECTION_44',
        ].includes(muc.maMucNguon)
      ) {
        // §1 Phúc Sinh uses TWO Hán references and WHOLE-source
        // certification; a borrowed one-rule subset now fails closed.
        // Whole-original §41/§44 certification now refuses a single-rule
        // subset before any lesser source witness could be emitted.
        expect(() => layChungCuTungRuleNguonQ11(muc, [rule], corrupt, d.canChi, ctx)).toThrow(
          'Mục Q11 đã khóa không còn đúng toàn văn',
        );
      } else {
        const witness = layChungCuTungRuleNguonQ11(muc, [rule], corrupt, d.canChi, ctx);
        expect([...witness.nenCoChungCu, ...witness.kyCoChungCu]).toHaveLength(0);
        expect(witness.soRuleChuaDuNguon).toBe(1);
      }
    }
  });

  it('Lập Xuân in 3 zones suppresses month-dependent Q6 witness for the entire day', () => {
    for (const z of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland']) {
      const date = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, TietKhi.LAP_XUAN), z);
      const b = bundle(date, z);
      expect(b.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(TietKhi.LAP_XUAN);
      const traces = b.q11.theoMuc
        .flatMap((r) => [...r.nenCoChungCu, ...r.kyCoChungCu])
        .filter((x) => MA_7_Q6_THEO_CHI_THANG_BO_SUNG_DA_CO_ORACLE.some((ma) => ma === x.maYeuTo));
      expect(traces).toEqual([]);
    }
  });

  it('date→use/use→date shares same Q6 proof and readiness, one factor pass/day', () => {
    const spy = vi.fn((ctx: Parameters<TinhYeuToNgayService['tinh']>[0]) => factors.tinh(ctx));
    const range = days();
    const sec = original(MaYeuTo.PHO_HO).muc;
    const out = traChungCuHaiChieuQ11(
      range,
      zone,
      { lich, yeuTo: { tinh: spy }, quyTac: rules },
      sec.maMucNguon,
    );
    expect(spy).toHaveBeenCalledTimes(range.length);
    for (const row of out.theoViec!.chiTietChungCuTheoNgay) {
      const fromDay = out.theoNgay.find((x) => x.ngayDanSu === row.ngayDanSu)!;
      const trace = fromDay.chiTietMucCoChungCuNguon.find((x) => x.maMucNguon === sec.maMucNguon);
      if (trace) expect(trace).toBe(row.mucNguon);
      expect(row.mucNguon.daKhoaToanBoMucQ11).toBe(false);
      expect(row.mucNguon).not.toHaveProperty('ngayTot');
    }
    expect(out.theoViec!.ngayChuaDuChungCuKetLuan).toEqual(range);
  });
});
