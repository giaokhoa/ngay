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
  MA_Q5_BON_BANG_DA_CO_ORACLE,
} from '../factors/q5-extended-source-proof';
import {
  layDacTaYeuToThangDaKhoaQ11,
  layDinhNghiaChiNgayQ5DaKhoaQ11,
} from '../factors/q11-monthly-verified-registry';
import { LoaiNguon } from '../sources/source-reference';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { kiemKeRuleNguonQ11, coPhepDocTungDieuKienNguonQ11 } from './q11-source-coverage-audit';
import { traChungCuHaiChieuQ11 } from './q11-dual-source-query';
import { layChungCuTungRuleNguonQ11, sourceRuleQ11DaKhoa } from './q11-native-fact-witness';

// Manually transcribed from Hán Q5 and Vietnamese T1:
// 王/民 day Q5 WYG_005-34b..37a, 四耗 41b, 九空 39b,
// 復日 59b, 重日/五合 56b..58a.
const MUA: Readonly<Record<DiaChi, Mua>> = {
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
};
const DAN_NHAT: Readonly<Record<Mua, DiaChi>> = {
  XUAN: DiaChi.NGO,
  HA: DiaChi.DAU,
  THU: DiaChi.TY,
  DONG: DiaChi.MAO,
};
const VUONG_NHAT: Readonly<Record<Mua, DiaChi>> = {
  XUAN: DiaChi.DAN,
  HA: DiaChi.TI,
  THU: DiaChi.THAN,
  DONG: DiaChi.HOI,
};
const PHUC_NHAT: Readonly<Record<DiaChi, string>> = {
  DAN: 'GIAP',
  MAO: 'AT',
  THIN: 'MAU',
  TI: 'BINH',
  NGO: 'DINH',
  MUI: 'KY',
  THAN: 'CANH',
  DAU: 'TAN',
  TUAT: 'MAU',
  HOI: 'NHAM',
  TY: 'QUY',
  SUU: 'KY',
};
const TU_HAO: Readonly<Record<Mua, string>> = {
  XUAN: 'NHAM:TY',
  HA: 'AT:MAO',
  THU: 'MAU:NGO',
  DONG: 'TAN:DAU',
};
const CUU_KHONG: Readonly<Record<DiaChi, DiaChi>> = {
  DAN: DiaChi.THIN,
  MAO: DiaChi.SUU,
  THIN: DiaChi.TUAT,
  TI: DiaChi.MUI,
  NGO: DiaChi.THIN,
  MUI: DiaChi.SUU,
  THAN: DiaChi.TUAT,
  DAU: DiaChi.MUI,
  TUAT: DiaChi.THIN,
  HOI: DiaChi.SUU,
  TY: DiaChi.TUAT,
  SUU: DiaChi.MUI,
};
const FIXED = {
  [MaYeuTo.TRONG_NHAT]: [DiaChi.TI, DiaChi.HOI],
  [MaYeuTo.NGU_HOP]: [DiaChi.DAN, DiaChi.MAO],
} as const;
const CODES = [
  MaYeuTo.DAN_NHAT,
  MaYeuTo.VUONG_NHAT,
  MaYeuTo.PHUC_NHAT,
  MaYeuTo.TU_HAO,
  MaYeuTo.CUU_KHONG,
  MaYeuTo.TRONG_NHAT,
  MaYeuTo.NGU_HOP,
] as const;
const HAN = {
  [MaYeuTo.DAN_NHAT]: '民日',
  [MaYeuTo.VUONG_NHAT]: '王日',
  [MaYeuTo.PHUC_NHAT]: '復日',
  [MaYeuTo.TU_HAO]: '四耗',
  [MaYeuTo.CUU_KHONG]: '九空',
  [MaYeuTo.TRONG_NHAT]: '重日',
  [MaYeuTo.NGU_HOP]: '五合',
} as const;
function expected(ma: MaYeuTo, month: DiaChi, can: string, chi: DiaChi): boolean {
  const mua = MUA[month];
  switch (ma) {
    case MaYeuTo.DAN_NHAT:
      return DAN_NHAT[mua] === chi;
    case MaYeuTo.VUONG_NHAT:
      return VUONG_NHAT[mua] === chi;
    case MaYeuTo.PHUC_NHAT:
      return PHUC_NHAT[month] === can;
    case MaYeuTo.TU_HAO:
      return TU_HAO[mua] === can + ':' + chi;
    case MaYeuTo.CUU_KHONG:
      return CUU_KHONG[month] === chi;
    case MaYeuTo.TRONG_NHAT:
      return FIXED[MaYeuTo.TRONG_NHAT].some((x) => x === chi);
    case MaYeuTo.NGU_HOP:
      return FIXED[MaYeuTo.NGU_HOP].some((x) => x === chi);
    default:
      throw new Error('Unverified Q5 code: ' + ma);
  }
}
const terms = new TinhTietKhiService();
const lich = new TinhLichService(terms, new TinhThoVuongService(terms));
const factor = new TinhYeuToNgayService();
const rules = new DungSuService();
const tz = 'Asia/Ho_Chi_Minh';
function day(date: string, z = tz) {
  const canChi = lich.tinhCanChiNgay(date);
  const chiThang = lich.tinhChiThangTaiThoiDiem(taoThoiDiemGiuaNgayTaiMuiGio(date, z));
  return {
    canChi,
    chiThang,
    yeuTo: factor.tinh({ chiThang, chiNgay: canChi.chi, canNgay: canChi.can, dangThoVuong: false }),
  };
}
const bundle = (date: string, z = tz) =>
  lapBoChungCuNguonQ10Q11TheoNgay(date, z, lich, factor, rules);
function original(ma: MaYeuTo) {
  for (const muc of DANH_MUC_73_DUNG_SU_Q11) {
    if (!muc.maVerticalHienTai) continue;
    // This legacy, single-rule mutation helper intentionally selects
    // an UNCERTIFIED whole-heading vertical. §§51/52 now require ALL
    // 25/26 original clauses in one call: feeding only [rule] must
    // throw, even when its factor source is valid. Their independent
    // full-heading fail-closed tests live in the commerce source spec.
    if (muc.maMucNguon === 'Q11:SECTION_51') continue;
    if (muc.maMucNguon === 'Q11:SECTION_52' && ma !== MaYeuTo.NGU_HOP) continue;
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
  throw new Error('Missing original Q11 rule ' + ma);
}

describe('D4 Q5: seven verified formulas, one Q11 source reader without per-use evaluator', () => {
  it('exact Hán identity & Việt/Hán source refs for 7, old 王/官 interpretation preserved', () => {
    expect(MA_Q5_BON_BANG_DA_CO_ORACLE).toEqual([
      MaYeuTo.DAN_NHAT,
      MaYeuTo.VUONG_NHAT,
      MaYeuTo.PHUC_NHAT,
      MaYeuTo.TU_HAO,
    ]);
    for (const ma of CODES) {
      const spec =
        layDacTaNguonQ5MoRong(ma) ??
        layDacTaYeuToThangDaKhoaQ11(ma) ??
        layDinhNghiaChiNgayQ5DaKhoaQ11(ma);
      expect(spec, ma).toBeDefined();
      const defs =
        spec && 'danhMuc' in spec
          ? spec.danhMuc.filter((x) => x.ma === ma)
          : spec && 'dinhNghia' in spec
            ? [spec.dinhNghia]
            : [spec];
      expect(defs).toHaveLength(1);
      expect(defs[0]!.nguon.map((x) => x.loaiNguon).sort()).toEqual([
        LoaiNguon.BAN_VIET,
        LoaiNguon.HAN_BAN,
      ]);
      expect(
        defs[0]!.nguon.every((r) => r.quyen === 5 && r.tenGoc === HAN[ma] && r.daXacMinh),
      ).toBe(true);
      expect(coPhepDocTungDieuKienNguonQ11(original(ma).rule)).toBe(true);
    }
    expect(VUONG_NHAT[Mua.XUAN]).toBe(DiaChi.DAN); // Q5 says old 王日 is 寅, not later 卯.
    expect(VUONG_NHAT[Mua.HA]).toBe(DiaChi.TI);
    expect(layDacTaNguonQ5MoRong(MaYeuTo.PHUC_XA)).toBeNull();
  });

  it('12 Chi months × 60 CanChi × 7: independent source formulas checked', () => {
    for (const month of DIA_CHI_THEO_THU_TU) {
      for (let i = 0; i < 60; i++) {
        const cc = { can: THIEN_CAN_THEO_THU_TU[i % 10]!, chi: DIA_CHI_THEO_THU_TU[i % 12]! };
        const facts = factor.tinh({
          chiThang: month,
          canNgay: cc.can,
          chiNgay: cc.chi,
          dangThoVuong: false,
        });
        for (const ma of CODES) {
          const want = expected(ma, month, cc.can, cc.chi);
          const found = facts.some((x) => x.ma === ma);
          expect(found, ma + '/' + month + '/' + cc.can + cc.chi).toBe(want);
          const spec = layDacTaNguonQ5MoRong(ma);
          if (spec) {
            const got = kiemTraNguonQ5MoRong(spec, facts, cc, month);
            expect(got.coYeuTo).toBe(want);
            expect(got.coPhepDocNgay).toBe(true);
            expect(got.daKhoaNguon).toBe(true);
          }
        }
      }
    }
  });

  it('distinct source shapes: 王/民 season-branch; 復 month-stem; 四耗 season-CanChi; 九空 month-branch; 重/五合 fixed branches', () => {
    expect(layDacTaNguonQ5MoRong(MaYeuTo.DAN_NHAT)?.phuongPhap).toBe('CHI_NGAY_THEO_MUA');
    expect(layDacTaNguonQ5MoRong(MaYeuTo.VUONG_NHAT)?.phuongPhap).toBe('CHI_NGAY_THEO_MUA');
    expect(layDacTaNguonQ5MoRong(MaYeuTo.PHUC_NHAT)?.phuongPhap).toBe('CAN_NGAY_THEO_CHI_THANG');
    expect(layDacTaNguonQ5MoRong(MaYeuTo.TU_HAO)?.phuongPhap).toBe('CAN_CHI_THEO_MUA');
    expect(layDacTaYeuToThangDaKhoaQ11(MaYeuTo.CUU_KHONG)?.tenHan).toBe('九空');
    expect(layDinhNghiaChiNgayQ5DaKhoaQ11(MaYeuTo.TRONG_NHAT)?.chiNgay).toEqual(
      FIXED[MaYeuTo.TRONG_NHAT],
    );
    expect(layDinhNghiaChiNgayQ5DaKhoaQ11(MaYeuTo.NGU_HOP)?.chiNgay).toEqual(
      FIXED[MaYeuTo.NGU_HOP],
    );
    expect(layDinhNghiaChiNgayQ5DaKhoaQ11(MaYeuTo.GIAI_THAN)).toBeNull();
    expect(layDacTaYeuToThangDaKhoaQ11(MaYeuTo.VUONG_NHAT)).toBeNull();
  });

  it('24 more Q11 code rules have source methods; still 73 source headings unverified', () => {
    const audit = kiemKeRuleNguonQ11(rules);
    expect(audit.soMucGoc).toBe(73);
    expect(audit.soMucCoCrosswalk).toBe(38);
    expect(audit.soRuleDaKhoaNguonQ11TrongCode).toBe(698);
    expect(audit.soRuleDaCoPhepDocDieuKien).toBeGreaterThanOrEqual(604);
    expect(audit.soRuleChuaCoPhepDocDieuKien).toBeLessThanOrEqual(20);
    expect(audit.soRuleKhongThuocNguonQ11).toBe(67);
    expect(
      audit.theoMuc.every((x) =>
        ['CHUA_CO_CROSSWALK', 'CO_CROSSWALK_CHUA_DU_73_MUC_ORACLE'].includes(x.trangThai),
      ),
    ).toBe(true);
  });

  it('365 real civil days reflect original Q5 Yi/Ji conditions, no good-day conclusion', () => {
    const seen = new Set<MaYeuTo>();
    for (let i = 0; i < 365; i++) {
      const date = congNgayDanSu('2026-01-01', i);
      const b = bundle(date);
      const d = day(date);
      const monthChanging = b.q10.ngay.tietKhiDoiChiThangTrongNgay.length > 0;
      for (const ma of CODES) {
        const witnesses = b.q11.theoMuc
          .flatMap((x) => [...x.nenCoChungCu, ...x.kyCoChungCu])
          .filter((x) => x.maYeuTo === ma);
        const fixed = ma === MaYeuTo.TRONG_NHAT || ma === MaYeuTo.NGU_HOP;
        expect(witnesses.length > 0, ma + ' ' + date).toBe(
          expected(ma, d.chiThang, d.canChi.can, d.canChi.chi) && (fixed || !monthChanging),
        );
        if (witnesses.length) seen.add(ma);
        for (const x of witnesses) {
          expect(x.nguonYeuTo.every((r) => r.quyen === 5 && r.daXacMinh)).toBe(true);
          expect(x.nguonQ11.every((r) => r.quyen === 11 && r.daXacMinh)).toBe(true);
        }
      }
      expect(b.q11.theoMuc.every((x) => x.daKhoaToanBoMucQ11 === false)).toBe(true);
      expect(b).not.toHaveProperty('ngayTot');
    }
    expect(seen).toEqual(new Set(CODES));
  }, 40000);

  it('all 7 families reject missing/duplicate/revoked factor sources', () => {
    for (const ma of CODES) {
      const date = Array.from({ length: 366 }, (_, i) => congNgayDanSu('2026-01-01', i)).find((d) =>
        day(d).yeuTo.some((x) => x.ma === ma),
      )!;
      expect(date, ma).toBeDefined();
      const d = day(date);
      const fact = d.yeuTo.find((x) => x.ma === ma)!;
      const { muc, rule } = original(ma);
      // §52, §§15/16 and §39 MAY_DO are now source-certified. For any certified
      // original whole section the exact FULL source rule contract
      // is mandatory, even when exercising a single Q5 factor.
      const certified = [
        'Q11:SECTION_15',
        'Q11:SECTION_16',
        'Q11:SECTION_39',
        'Q11:SECTION_52',
        'Q11:SECTION_53', // Q11 §53 original full text; 母倉 day predicate stays UNKNOWN.
        'Q11:SECTION_69', // Q11 §69 original full text; 母倉 remains UNKNOWN.
        'Q11:SECTION_70', // Q11 §70 original full text; 母倉 remains UNKNOWN.
        'Q11:SECTION_71', // Q11 §71 original 2 Yi/18 Ji; 後 土王用事 STILL UNKNOWN.
      ].includes(muc.maMucNguon);
      const auditedRules = certified ? rules.layQuyTac(muc.maVerticalHienTai!) : [rule];
      const month = { chiThangTheoTiet: d.chiThang, tietKhiDoiChiThangTrongNgay: [] };
      expect(() =>
        layChungCuTungRuleNguonQ11(
          muc,
          auditedRules,
          d.yeuTo.filter((x) => x.ma !== ma),
          d.canChi,
          month,
        ),
      ).toThrow();
      expect(() =>
        layChungCuTungRuleNguonQ11(muc, auditedRules, [...d.yeuTo, fact], d.canChi, month),
      ).toThrow('Trùng factor');
      const forged = d.yeuTo.map((x) =>
        x.ma === ma ? { ...x, nguon: x.nguon.map((r) => ({ ...r, daXacMinh: false })) } : x,
      );
      if (certified) {
        // A complete original heading must fail closed when its
        // source-backed Yi/Ji factor loses primary provenance.
        expect(() =>
          layChungCuTungRuleNguonQ11(muc, auditedRules, forged, d.canChi, month),
        ).toThrow();
      } else {
        const proof = layChungCuTungRuleNguonQ11(muc, auditedRules, forged, d.canChi, month);
        expect([...proof.nenCoChungCu, ...proof.kyCoChungCu]).toEqual([]);
        expect(proof.soRuleChuaDuNguon).toBe(1);
      }
    }
  });

  it('Lập Xuân 3 timezones suppress month/season Yi/Ji, preserve independent fixed CanChi rules', () => {
    for (const zone of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland']) {
      const date = tinhNgayDanSuTaiMuiGio(terms.tinhThoiDiemTietKhi(2026, TietKhi.LAP_XUAN), zone);
      const b = bundle(date, zone);
      expect(b.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(TietKhi.LAP_XUAN);
      const monthDependent = b.q11.theoMuc
        .flatMap((x) => [...x.nenCoChungCu, ...x.kyCoChungCu])
        .filter((x) =>
          [
            MaYeuTo.DAN_NHAT,
            MaYeuTo.VUONG_NHAT,
            MaYeuTo.PHUC_NHAT,
            MaYeuTo.TU_HAO,
            MaYeuTo.CUU_KHONG,
          ].some((ma) => ma === x.maYeuTo),
        );
      expect(monthDependent).toEqual([]);
    }
  });

  it('two query orientations share Q5 proof with a single factor pass per date', () => {
    const spy = vi.fn((ctx: Parameters<TinhYeuToNgayService['tinh']>[0]) => factor.tinh(ctx));
    const days = Array.from({ length: 30 }, (_, i) => congNgayDanSu('2026-11-01', i));
    const sec = original(MaYeuTo.DAN_NHAT).muc;
    const out = traChungCuHaiChieuQ11(
      days,
      tz,
      { lich, yeuTo: { tinh: spy }, quyTac: rules },
      sec.maMucNguon,
    );
    expect(spy).toHaveBeenCalledTimes(days.length);
    for (const row of out.theoViec!.chiTietChungCuTheoNgay) {
      const onDate = out.theoNgay.find((x) => x.ngayDanSu === row.ngayDanSu)!;
      const matched = onDate.chiTietMucCoChungCuNguon.find((x) => x.maMucNguon === sec.maMucNguon);
      if (matched) expect(matched).toBe(row.mucNguon);
      expect(row.mucNguon.daKhoaToanBoMucQ11).toBe(false);
    }
    expect(out.theoViec!.ngayChuaDuChungCuKetLuan).toEqual(days);
  });
});
