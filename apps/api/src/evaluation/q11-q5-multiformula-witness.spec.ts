import { describe, expect, it, vi } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import {
  taoThoiDiemGiuaNgayTaiMuiGio,
  tinhNgayDanSuTaiMuiGio,
} from '../calendar/civil-date-timezone';
import { DiaChi, DIA_CHI_THEO_THU_TU } from '../calendar/domain/earthly-branch';
import { THIEN_CAN_THEO_THU_TU } from '../calendar/domain/heavenly-stem';
import { Mua } from '../calendar/domain/season';
import { TietKhi } from '../calendar/domain/solar-term';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { MaYeuTo } from '../factors/domain/factor-code';
import { TinhYeuToNgayService } from '../factors/factors.service';
import {
  kiemTraNguonQ5MoRong,
  layDacTaNguonQ5MoRong,
  MA_Q5_MO_RONG_DA_CO_ORACLE,
} from '../factors/q5-extended-source-proof';
import { LoaiNguon } from '../sources/source-reference';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { coPhepDocTungDieuKienNguonQ11, kiemKeRuleNguonQ11 } from './q11-source-coverage-audit';
import { traChungCuHaiChieuQ11 } from './q11-dual-source-query';
import { layChungCuTungRuleNguonQ11, sourceRuleQ11DaKhoa } from './q11-native-fact-witness';

// THESE are independently transcribed Hán Q5 WYG_005-7b..13b and
// 18b..33a, with Việt T1 printed pp387,395,398,400,404,407,411,417,420,422.
// No import from implementation definitions for any expected value.
const STEM = {
  [MaYeuTo.THIEN_DUC]: {
    DAN: 'DINH',
    THIN: 'NHAM',
    TI: 'TAN',
    MUI: 'GIAP',
    THAN: 'QUY',
    TUAT: 'BINH',
    HOI: 'AT',
    SUU: 'CANH',
  },
  [MaYeuTo.NGUYET_DUC]: {
    DAN: 'BINH',
    MAO: 'GIAP',
    THIN: 'NHAM',
    TI: 'CANH',
    NGO: 'BINH',
    MUI: 'GIAP',
    THAN: 'NHAM',
    DAU: 'CANH',
    TUAT: 'BINH',
    HOI: 'GIAP',
    TY: 'NHAM',
    SUU: 'CANH',
  },
  [MaYeuTo.THIEN_DUC_HOP]: {
    DAN: 'NHAM',
    THIN: 'DINH',
    TI: 'BINH',
    MUI: 'KY',
    THAN: 'MAU',
    TUAT: 'TAN',
    HOI: 'CANH',
    SUU: 'AT',
  },
  [MaYeuTo.NGUYET_DUC_HOP]: {
    DAN: 'TAN',
    MAO: 'KY',
    THIN: 'DINH',
    TI: 'AT',
    NGO: 'TAN',
    MUI: 'KY',
    THAN: 'DINH',
    DAU: 'AT',
    TUAT: 'TAN',
    HOI: 'KY',
    TY: 'DINH',
    SUU: 'AT',
  },
  [MaYeuTo.NGUYET_AN]: {
    DAN: 'BINH',
    MAO: 'DINH',
    THIN: 'CANH',
    TI: 'KY',
    NGO: 'MAU',
    MUI: 'TAN',
    THAN: 'NHAM',
    DAU: 'QUY',
    TUAT: 'CANH',
    HOI: 'AT',
    TY: 'GIAP',
    SUU: 'TAN',
  },
} as const;
const QUAI_TD = {
  MAO: '坤',
  NGO: '乾',
  DAU: '艮',
  TY: '巽',
} as const;
const NGUYEN = {
  DAN: 'GIAP:NGO',
  MAO: 'GIAP:TUAT',
  THIN: 'AT:DAU',
  TI: 'BINH:TY',
  NGO: 'DINH:SUU',
  MUI: 'MAU:NGO',
  THAN: 'GIAP:DAN',
  DAU: 'BINH:THIN',
  TUAT: 'TAN:MAO',
  HOI: 'MAU:THIN',
  TY: 'GIAP:TY',
  SUU: 'QUY:MUI',
} as const;
const XAN = {
  XUAN: 'MAU:DAN',
  HA: 'GIAP:NGO',
  THU: 'MAU:THAN',
  DONG: 'GIAP:TY',
} as const;
const TUONG = {
  XUAN: ['BINH', 'DINH'],
  HA: ['MAU', 'KY'],
  THU: ['NHAM', 'QUY'],
  DONG: ['GIAP', 'AT'],
} as const;
const THOI_DUC = {
  XUAN: 'NGO',
  HA: 'THIN',
  THU: 'TY',
  DONG: 'DAN',
} as const;
const AN = new Set([
  'GIAP:TY',
  'AT:SUU',
  'BINH:DAN',
  'DINH:MAO',
  'MAU:THIN',
  'KY:MAO',
  'CANH:THIN',
  'TAN:TI',
  'NHAM:NGO',
  'QUY:MUI',
  'KY:DAU',
  'CANH:TUAT',
  'TAN:HOI',
  'NHAM:TY',
  'QUY:SUU',
]);
const MUA = {
  DAN: Mua.XUAN,
  MAO: Mua.XUAN,
  THIN: Mua.XUAN,
  TI: Mua.HA,
  NGO: Mua.HA,
  MUI: Mua.HA,
  THAN: Mua.THU,
  DAU: Mua.THU,
  TUAT: Mua.THU,
  HOI: Mua.DONG,
  TY: Mua.DONG,
  SUU: Mua.DONG,
} as const;

function oracle(
  ma: MaYeuTo,
  month: DiaChi,
  can: string,
  chi: string,
): { match: boolean; readable: boolean } {
  const key = can + ':' + chi;
  if (ma === MaYeuTo.THIEN_DUC) {
    if (month in QUAI_TD) return { match: false, readable: false };
    return {
      match: STEM[MaYeuTo.THIEN_DUC][month as keyof (typeof STEM)[MaYeuTo.THIEN_DUC]] === can,
      readable: true,
    };
  }
  // Q5 天德合 has no day stem in the same four source months
  // where 天德 is a directional trigram. The absent mapping is
  // an UNKNOWN day oracle, not a certified false Yi predicate.
  if (ma === MaYeuTo.THIEN_DUC_HOP && month in QUAI_TD) {
    return { match: false, readable: false };
  }
  if (
    ma === MaYeuTo.NGUYET_DUC ||
    ma === MaYeuTo.THIEN_DUC_HOP ||
    ma === MaYeuTo.NGUYET_DUC_HOP ||
    ma === MaYeuTo.NGUYET_AN
  ) {
    const stemTable: Readonly<Partial<Record<DiaChi, string>>> = STEM[ma];
    return { match: stemTable[month] === can, readable: true };
  }
  if (ma === MaYeuTo.THIEN_NGUYEN) return { match: NGUYEN[month] === key, readable: true };
  if (ma === MaYeuTo.THIEN_XA) return { match: XAN[MUA[month]] === key, readable: true };
  if (ma === MaYeuTo.TU_TUONG)
    return { match: TUONG[MUA[month]].some((x) => x === can), readable: true };
  if (ma === MaYeuTo.THOI_DUC) return { match: THOI_DUC[MUA[month]] === chi, readable: true };
  if (ma === MaYeuTo.THIEN_AN) return { match: AN.has(key), readable: true };
  throw new Error('Chưa có bản Hán oracle độc lập: ' + ma);
}

const solar = new TinhTietKhiService();
const lich = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const zone = 'Asia/Ho_Chi_Minh';
const days = () => Array.from({ length: 30 }, (_, i) => congNgayDanSu('2026-11-01', i));
const day = (date: string, tz = zone) => {
  const canChi = lich.tinhCanChiNgay(date);
  const month = lich.tinhChiThangTaiThoiDiem(taoThoiDiemGiuaNgayTaiMuiGio(date, tz));
  const yeuTo = factors.tinh({
    chiThang: month,
    canNgay: canChi.can,
    chiNgay: canChi.chi,
    dangThoVuong: false,
  });
  return { canChi, month, yeuTo };
};
const bundle = (date: string, tz = zone) =>
  lapBoChungCuNguonQ10Q11TheoNgay(date, tz, lich, factors, rules);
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
  throw new Error('Không có rule Q11 nguồn gốc ' + ma);
}

describe('D4 Q5 ten independently Hán-oracled factor types on ONE 73-section Q11 reader', () => {
  it('ten types and exact Q5 Hán identity/reference; no unverified PHUC_XA or Q20', () => {
    expect(MA_Q5_MO_RONG_DA_CO_ORACLE).toHaveLength(10);
    expect(new Set(MA_Q5_MO_RONG_DA_CO_ORACLE)).toEqual(
      new Set([
        MaYeuTo.THIEN_DUC,
        MaYeuTo.NGUYET_DUC,
        MaYeuTo.THIEN_DUC_HOP,
        MaYeuTo.NGUYET_DUC_HOP,
        MaYeuTo.NGUYET_AN,
        MaYeuTo.THIEN_NGUYEN,
        MaYeuTo.THIEN_XA,
        MaYeuTo.TU_TUONG,
        MaYeuTo.THOI_DUC,
        MaYeuTo.THIEN_AN,
      ]),
    );
    const han = {
      [MaYeuTo.THIEN_DUC]: '天德',
      [MaYeuTo.NGUYET_DUC]: '月德',
      [MaYeuTo.THIEN_DUC_HOP]: '天德合',
      [MaYeuTo.NGUYET_DUC_HOP]: '月德合',
      [MaYeuTo.NGUYET_AN]: '月恩',
      [MaYeuTo.THIEN_NGUYEN]: '天願',
      [MaYeuTo.THIEN_XA]: '天赦',
      [MaYeuTo.TU_TUONG]: '四相',
      [MaYeuTo.THOI_DUC]: '時德',
      [MaYeuTo.THIEN_AN]: '天恩',
    } as const;
    for (const ma of MA_Q5_MO_RONG_DA_CO_ORACLE) {
      const spec = layDacTaNguonQ5MoRong(ma)!;
      expect(spec.tenHan).toBe(han[ma as keyof typeof han]);
      expect(spec.dinhNghia.ma).toBe(ma);
      expect(spec.dinhNghia.nguon.map((x) => x.loaiNguon).sort()).toEqual([
        LoaiNguon.BAN_VIET,
        LoaiNguon.HAN_BAN,
      ]);
      expect(
        spec.dinhNghia.nguon.every(
          (ref) => ref.quyen === 5 && ref.tenGoc === spec.tenHan && ref.daXacMinh,
        ),
      ).toBe(true);
      expect(coPhepDocTungDieuKienNguonQ11(original(ma).rule)).toBe(true);
    }
    for (const other of [MaYeuTo.PHUC_XA, MaYeuTo.NGUYET_PHA, MaYeuTo.DAI_THOI]) {
      expect(layDacTaNguonQ5MoRong(other)).toBeNull();
    }
  });

  it('12 months × 60 Can Chi × 10 factors: 7200 oracle comparisons, independent from definitions', () => {
    for (const month of DIA_CHI_THEO_THU_TU) {
      for (let i = 0; i < 60; i++) {
        const cc = { can: THIEN_CAN_THEO_THU_TU[i % 10]!, chi: DIA_CHI_THEO_THU_TU[i % 12]! };
        const facts = factors.tinh({
          chiThang: month,
          canNgay: cc.can,
          chiNgay: cc.chi,
          dangThoVuong: false,
        });
        for (const ma of MA_Q5_MO_RONG_DA_CO_ORACLE) {
          const expected = oracle(ma, month, cc.can, cc.chi);
          const spec = layDacTaNguonQ5MoRong(ma)!;
          const got = kiemTraNguonQ5MoRong(spec, facts, cc, month);
          expect(got.coYeuTo, ma + ' ' + month + '/' + cc.can + cc.chi).toBe(expected.match);
          expect(got.coPhepDocNgay, ma + ' ' + month).toBe(expected.readable);
          expect(got.daKhoaNguon).toBe(true);
        }
      }
    }
  });

  it('Thiên Đức four Zhong months are directional quẻ, NOT day/branch substitutions', () => {
    const spec = layDacTaNguonQ5MoRong(MaYeuTo.THIEN_DUC)!;
    expect(spec.phuongPhap).toBe('CAN_NGAY_VA_PHUONG_QUAI');
    if (spec.phuongPhap !== 'CAN_NGAY_VA_PHUONG_QUAI') throw new Error('Expected mixed method');
    for (const [month, han] of Object.entries(QUAI_TD)) {
      const chi = month as DiaChi;
      expect(spec.dinhNghia.quaiTheoChiThang[chi]?.hanTu).toBe(han);
      expect(spec.dinhNghia.canNgayTheoChiThang[chi]).toBeUndefined();
      const facts = factors.tinh({
        chiThang: chi,
        canNgay: THIEN_CAN_THEO_THU_TU[0]!,
        chiNgay: DiaChi.TY,
        dangThoVuong: false,
      });
      const proof = kiemTraNguonQ5MoRong(
        spec,
        facts,
        { can: THIEN_CAN_THEO_THU_TU[0]!, chi: DiaChi.TY },
        chi,
      );
      expect(proof.coPhepDocNgay).toBe(false);
      expect(proof.coYeuTo).toBe(false);
      const { muc, rule } = original(MaYeuTo.THIEN_DUC);
      const monthContext = { chiThangTheoTiet: chi, tietKhiDoiChiThangTrongNgay: [] };
      // §1 祭祀 has become a WHOLE-source-locked section, so passing
      // just one legacy rule is invalid. Check Q5 trigram UNKNOWN
      // against the complete unchanged 18-rule ritual source instead.
      if (muc.maMucNguon === 'Q11:SECTION_01') {
        expect(() =>
          layChungCuTungRuleNguonQ11(
            muc,
            [rule],
            facts,
            { can: THIEN_CAN_THEO_THU_TU[0]!, chi: DiaChi.TY },
            monthContext,
          ),
        ).toThrow('Mục Q11 đã khóa không còn đúng toàn văn');
      }
      const row = layChungCuTungRuleNguonQ11(
        muc,
        muc.maMucNguon === 'Q11:SECTION_01' ? rules.layQuyTac(muc.maVerticalHienTai!) : [rule],
        facts,
        { can: THIEN_CAN_THEO_THU_TU[0]!, chi: DiaChi.TY },
        monthContext,
      );
      expect(row.nenCoChungCu.filter((x) => x.maYeuTo === MaYeuTo.THIEN_DUC)).toEqual([]);
      expect(row.kyCoChungCu.filter((x) => x.maYeuTo === MaYeuTo.THIEN_DUC)).toEqual([]);
      expect(row.soRuleChuaDuPhuongPhap).toBeGreaterThanOrEqual(1);
      expect(row.daKhoaToanBoMucQ11).toBe(false);
    }
    const fixed = layDacTaNguonQ5MoRong(MaYeuTo.THIEN_AN)!;
    const dan = layDacTaNguonQ5MoRong(MaYeuTo.THIEN_DUC)!;
    expect(fixed.canChiThangRequired).toBe(false);
    expect(dan.canChiThangRequired).toBe(true);
  });

  it('coded Q11 source-method count 441→551, never a percentage of 73 original book entries', () => {
    const report = kiemKeRuleNguonQ11(rules);
    expect(report.soMucGoc).toBe(73);
    expect(report.soMucCoCrosswalk).toBe(38);
    expect(report.soRuleDaKhoaNguonQ11TrongCode).toBe(698);
    expect(report.soRuleDaCoPhepDocDieuKien).toBeGreaterThanOrEqual(551);
    expect(report.soRuleChuaCoPhepDocDieuKien).toBeLessThanOrEqual(73);
    expect(report.soRuleKhongThuocNguonQ11).toBe(67);
    expect(
      report.theoMuc.every((r) =>
        ['CHUA_CO_CROSSWALK', 'CO_CROSSWALK_CHUA_DU_73_MUC_ORACLE'].includes(r.trangThai),
      ),
    ).toBe(true);
  });

  it('actual 2026 date bundles carry Q5 original traces only when oracle matches (except Jie)', () => {
    const observed = new Set<MaYeuTo>();
    for (let n = 0; n < 365; n++) {
      const date = congNgayDanSu('2026-01-01', n);
      const b = bundle(date);
      const d = day(date);
      const hasJie = b.q10.ngay.tietKhiDoiChiThangTrongNgay.length > 0;
      for (const ma of MA_Q5_MO_RONG_DA_CO_ORACLE) {
        const expected = oracle(ma, d.month, d.canChi.can, d.canChi.chi);
        const traces = b.q11.theoMuc
          .flatMap((r) => [...r.nenCoChungCu, ...r.kyCoChungCu])
          .filter((x) => x.maYeuTo === ma);
        if (traces.length) observed.add(ma);
        expect(traces.length > 0, ma + ' ' + date).toBe(
          expected.readable &&
            expected.match &&
            (!hasJie || !layDacTaNguonQ5MoRong(ma)!.canChiThangRequired),
        );
        for (const trace of traces) {
          expect(trace.nguonYeuTo.every((x) => x.quyen === 5 && x.daXacMinh)).toBe(true);
          expect(trace.nguonQ11.every((x) => x.quyen === 11 && x.daXacMinh)).toBe(true);
        }
      }
      expect(b.q11.theoMuc.every((r) => r.daKhoaToanBoMucQ11 === false)).toBe(true);
      expect(b).not.toHaveProperty('ngayTot');
    }
    expect(observed).toEqual(new Set(MA_Q5_MO_RONG_DA_CO_ORACLE));
  }, 60000);

  it('missing, duplicated, corrupted factor cannot become a source witness for 10 families', () => {
    for (const ma of MA_Q5_MO_RONG_DA_CO_ORACLE) {
      const date = Array.from({ length: 366 }, (_, i) => congNgayDanSu('2026-01-01', i)).find((d) =>
        day(d).yeuTo.some((x) => x.ma === ma),
      )!;
      expect(date, ma).toBeDefined();
      const d = day(date);
      const fact = d.yeuTo.find((x) => x.ma === ma)!;
      const spec = layDacTaNguonQ5MoRong(ma)!;
      expect(() =>
        kiemTraNguonQ5MoRong(
          spec,
          d.yeuTo.filter((x) => x.ma !== ma),
          d.canChi,
          d.month,
        ),
      ).toThrow('không khớp');
      expect(() => kiemTraNguonQ5MoRong(spec, [...d.yeuTo, fact], d.canChi, d.month)).toThrow(
        'Trùng factor',
      );
      const corrupt = d.yeuTo.map((x) =>
        x.ma === ma ? { ...x, nguon: x.nguon.map((ref) => ({ ...ref, daXacMinh: false })) } : x,
      );
      const proof = kiemTraNguonQ5MoRong(spec, corrupt, d.canChi, d.month);
      expect(proof.daKhoaNguon).toBe(false);
      const { muc, rule } = original(ma);
      // Newly certified §§15/16 require the complete original 15/18 Yi
      // plus 12/13 Ji. A test that passes only [rule] is now an invalid
      // source contract, not an admissible legacy single-rule witness.
      const certified = ['Q11:SECTION_01', 'Q11:SECTION_15', 'Q11:SECTION_16'].includes(
        muc.maMucNguon,
      );
      const auditedRules = certified ? rules.layQuyTac(muc.maVerticalHienTai!) : [rule];
      const month = { chiThangTheoTiet: d.month, tietKhiDoiChiThangTrongNgay: [] };
      if (certified) {
        // Corrupted source evidence must fail closed for the WHOLE
        // original section, not downgrade to partial source coverage.
        expect(() =>
          layChungCuTungRuleNguonQ11(muc, auditedRules, corrupt, d.canChi, month),
        ).toThrow();
      } else {
        const q11 = layChungCuTungRuleNguonQ11(muc, auditedRules, corrupt, d.canChi, month);
        expect([...q11.nenCoChungCu, ...q11.kyCoChungCu]).toEqual([]);
        expect(q11.soRuleChuaDuNguon).toBe(1);
      }
    }
  });

  it('three IANA zones Lập Xuân suppress all month/season witnesses, except fixed Thiên Ân', () => {
    for (const tz of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland']) {
      const date = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, TietKhi.LAP_XUAN), tz);
      const b = bundle(date, tz);
      expect(b.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(TietKhi.LAP_XUAN);
      const traces = b.q11.theoMuc
        .flatMap((r) => [...r.nenCoChungCu, ...r.kyCoChungCu])
        .filter((x) => MA_Q5_MO_RONG_DA_CO_ORACLE.some((ma) => ma === x.maYeuTo));
      expect(traces.filter((x) => x.maYeuTo !== MaYeuTo.THIEN_AN)).toEqual([]);
      expect(b.q11.theoMuc.every((r) => r.daKhoaToanBoMucQ11 === false)).toBe(true);
    }
  });

  it('both Q11 query directions share Q5 proof and one factor pass per date', () => {
    const spy = vi.fn((ctx: Parameters<TinhYeuToNgayService['tinh']>[0]) => factors.tinh(ctx));
    const all = days();
    const { muc } = original(MaYeuTo.NGUYET_DUC);
    const res = traChungCuHaiChieuQ11(
      all,
      zone,
      { lich, yeuTo: { tinh: spy }, quyTac: rules },
      muc.maMucNguon,
    );
    expect(spy).toHaveBeenCalledTimes(all.length);
    for (const row of res.theoViec!.chiTietChungCuTheoNgay) {
      const onDate = res.theoNgay.find((x) => x.ngayDanSu === row.ngayDanSu)!;
      const match = onDate.chiTietMucCoChungCuNguon.find((x) => x.maMucNguon === muc.maMucNguon);
      if (match) expect(match).toBe(row.mucNguon);
      expect(row.mucNguon.daKhoaToanBoMucQ11).toBe(false);
    }
    expect(res.theoViec!.ngayChuaDuChungCuKetLuan).toEqual(all);
    expect(res).not.toHaveProperty('ngayTot');
  });
});
