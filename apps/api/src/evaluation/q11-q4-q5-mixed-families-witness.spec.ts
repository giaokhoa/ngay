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
import { kiemTraNguonQ5MoRong, layDacTaNguonQ5MoRong } from '../factors/q5-extended-source-proof';
import {
  layDacTaYeuToThangDaKhoaQ11,
  MA_Q4_VA_Q5_THANG_MO_RONG_DA_CO_ORACLE,
} from '../factors/q11-monthly-verified-registry';
import { LoaiNguon } from '../sources/source-reference';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { coPhepDocTungDieuKienNguonQ11, kiemKeRuleNguonQ11 } from './q11-source-coverage-audit';
import { traChungCuHaiChieuQ11 } from './q11-dual-source-query';
import { layChungCuTungRuleNguonQ11, sourceRuleQ11DaKhoa } from './q11-native-fact-witness';

// Independently transcribed Q4 WYG_004-14b..16a and 49b..51b,
// Q5 WYG_005-45b..50b; Việt T1 pp311,347,353,442-447.
// Q4 天狗: only month 申 / 戌 day, NOT all 滿 days (Q4 按).
const YUE_YAN: Readonly<Record<DiaChi, DiaChi>> = {
  DAN: DiaChi.TUAT,
  MAO: DiaChi.DAU,
  THIN: DiaChi.THAN,
  TI: DiaChi.MUI,
  NGO: DiaChi.NGO,
  MUI: DiaChi.TI,
  THAN: DiaChi.THIN,
  DAU: DiaChi.MAO,
  TUAT: DiaChi.DAN,
  HOI: DiaChi.SUU,
  TY: DiaChi.TY,
  SUU: DiaChi.HOI,
};
const OPPOSITE: Readonly<Record<DiaChi, DiaChi>> = {
  DAN: DiaChi.THIN,
  MAO: DiaChi.MAO,
  THIN: DiaChi.DAN,
  TI: DiaChi.SUU,
  NGO: DiaChi.TY,
  MUI: DiaChi.HOI,
  THAN: DiaChi.TUAT,
  DAU: DiaChi.DAU,
  TUAT: DiaChi.THAN,
  HOI: DiaChi.MUI,
  TY: DiaChi.NGO,
  SUU: DiaChi.TI,
};
const NINE_PITS: Readonly<Record<DiaChi, DiaChi>> = {
  DAN: DiaChi.THIN,
  MAO: DiaChi.TY,
  THIN: DiaChi.THAN,
  TI: DiaChi.MUI,
  NGO: DiaChi.MAO,
  MUI: DiaChi.HOI,
  THAN: DiaChi.TUAT,
  DAU: DiaChi.NGO,
  TUAT: DiaChi.DAN,
  HOI: DiaChi.SUU,
  TY: DiaChi.DAU,
  SUU: DiaChi.TI,
};
const SEASON: Readonly<Record<DiaChi, Mua>> = {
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
const WIND: Readonly<Record<Mua, readonly string[]>> = {
  XUAN: ['DINH:SUU', 'DINH:TI'],
  HA: ['GIAP:THAN', 'GIAP:THIN'],
  THU: ['DINH:MUI', 'DINH:HOI'],
  DONG: ['GIAP:TUAT', 'GIAP:DAN'],
};
const WATER_DRAGON = ['BINH:TY', 'QUY:MUI', 'QUY:SUU'] as const;
const FIVE_EMPTINESS: Readonly<Record<Mua, readonly DiaChi[]>> = {
  XUAN: [DiaChi.TI, DiaChi.DAU, DiaChi.SUU],
  HA: [DiaChi.THAN, DiaChi.TY, DiaChi.THIN],
  THU: [DiaChi.HOI, DiaChi.MAO, DiaChi.MUI],
  DONG: [DiaChi.DAN, DiaChi.NGO, DiaChi.TUAT],
};
const CODES = [
  MaYeuTo.THIEN_CAU,
  MaYeuTo.DIA_HOA,
  MaYeuTo.YEM_DOI,
  MaYeuTo.CHIEU_DIEU,
  MaYeuTo.CUU_KHAM,
  MaYeuTo.BAT_PHONG,
  MaYeuTo.XUC_THUY_LONG,
  MaYeuTo.NGU_HU,
] as const;
const HAN = {
  [MaYeuTo.THIEN_CAU]: '天狗',
  [MaYeuTo.DIA_HOA]: '地火',
  [MaYeuTo.YEM_DOI]: '厭對',
  [MaYeuTo.CHIEU_DIEU]: '招搖',
  [MaYeuTo.CUU_KHAM]: '九坎',
  [MaYeuTo.BAT_PHONG]: '八風',
  [MaYeuTo.XUC_THUY_LONG]: '觸水龍',
  [MaYeuTo.NGU_HU]: '五虚',
} as const;
function oracle(code: MaYeuTo, month: DiaChi, can: string, chi: DiaChi): boolean {
  const pair = can + ':' + chi;
  switch (code) {
    case MaYeuTo.THIEN_CAU:
      return month === DiaChi.THAN && chi === DiaChi.TUAT;
    case MaYeuTo.DIA_HOA:
      return YUE_YAN[month] === chi;
    case MaYeuTo.YEM_DOI:
    case MaYeuTo.CHIEU_DIEU:
      return OPPOSITE[month] === chi;
    case MaYeuTo.CUU_KHAM:
      return NINE_PITS[month] === chi;
    case MaYeuTo.BAT_PHONG:
      return WIND[SEASON[month]].includes(pair);
    case MaYeuTo.XUC_THUY_LONG:
      return WATER_DRAGON.some((x) => x === pair);
    case MaYeuTo.NGU_HU:
      return FIVE_EMPTINESS[SEASON[month]].includes(chi);
    default:
      throw new Error('No independently Q4/Q5-oracled source: ' + code);
  }
}
const solar = new TinhTietKhiService();
const lich = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const tz = 'Asia/Ho_Chi_Minh';
function day(d: string, z = tz) {
  const canChi = lich.tinhCanChiNgay(d);
  const chiThang = lich.tinhChiThangTaiThoiDiem(taoThoiDiemGiuaNgayTaiMuiGio(d, z));
  const yeuTo = factors.tinh({
    chiThang,
    canNgay: canChi.can,
    chiNgay: canChi.chi,
    dangThoVuong: false,
  });
  return { canChi, chiThang, yeuTo };
}
const bundle = (d: string, z = tz) => lapBoChungCuNguonQ10Q11TheoNgay(d, z, lich, factors, rules);
function original(ma: MaYeuTo) {
  for (const sec of DANH_MUC_73_DUNG_SU_Q11) {
    if (!sec.maVerticalHienTai) continue;
    const rule = rules
      .layQuyTac(sec.maVerticalHienTai)
      .find(
        (r) =>
          r.dieuKien.loai === 'YEU_TO' &&
          r.dieuKien.ma === ma &&
          sourceRuleQ11DaKhoa(r.nguon, sec.tenHan),
      );
    if (rule) return { sec, rule };
  }
  throw new Error('No source original section ' + ma);
}
describe('D4: Q4 source aliases + Q5 seasonal water voyage, all share Q11 source proof', () => {
  it('exact original Hán identities, source Q4/Q5 plus Hán-Việt verification', () => {
    expect(MA_Q4_VA_Q5_THANG_MO_RONG_DA_CO_ORACLE).toEqual([
      MaYeuTo.THIEN_CAU,
      MaYeuTo.DIA_HOA,
      MaYeuTo.YEM_DOI,
      MaYeuTo.CHIEU_DIEU,
      MaYeuTo.CUU_KHAM,
    ]);
    for (const ma of CODES) {
      const source = layDacTaYeuToThangDaKhoaQ11(ma) ?? layDacTaNguonQ5MoRong(ma);
      expect(source, ma).not.toBeNull();
      const def =
        source && 'danhMuc' in source ? source.danhMuc.find((x) => x.ma === ma) : source?.dinhNghia;
      expect(def).toBeDefined();
      const quyen = CODES.indexOf(ma) < 4 ? 4 : 5;
      expect(source!.tenHan).toBe(HAN[ma]);
      expect(def!.nguon.map((ref) => ref.loaiNguon).sort()).toEqual([
        LoaiNguon.BAN_VIET,
        LoaiNguon.HAN_BAN,
      ]);
      expect(
        def!.nguon.every((ref) => ref.quyen === quyen && ref.tenGoc === HAN[ma] && ref.daXacMinh),
      ).toBe(true);
      expect(coPhepDocTungDieuKienNguonQ11(original(ma).rule)).toBe(true);
    }
    expect(layDacTaYeuToThangDaKhoaQ11(MaYeuTo.PHUC_XA)).toBeNull();
  });

  it('independent 12 months × 60 CanChi × 8 sources: positions, matching and alias meanings', () => {
    for (const month of DIA_CHI_THEO_THU_TU) {
      for (let i = 0; i < 60; i++) {
        const cc = { can: THIEN_CAN_THEO_THU_TU[i % 10]!, chi: DIA_CHI_THEO_THU_TU[i % 12]! };
        const list = factors.tinh({
          chiThang: month,
          canNgay: cc.can,
          chiNgay: cc.chi,
          dangThoVuong: false,
        });
        for (const ma of CODES) {
          const wanted = oracle(ma, month, cc.can, cc.chi);
          expect(
            list.some((item) => item.ma === ma),
            ma + ' ' + month + '/' + cc.can + cc.chi,
          ).toBe(wanted);
          const extended = layDacTaNguonQ5MoRong(ma);
          if (extended) {
            const proof = kiemTraNguonQ5MoRong(extended, list, cc, month);
            expect(proof.coYeuTo).toBe(wanted);
            expect(proof.daKhoaNguon).toBe(true);
          }
        }
      }
    }
  });

  it('Q4 sources share positions, but their Q11 usage (Yi/Ji) is NOT aliased away', () => {
    expect(YUE_YAN.DAN).toBe(DiaChi.TUAT);
    expect(OPPOSITE.DAN).toBe(DiaChi.THIN);
    expect(OPPOSITE.THAN).toBe(DiaChi.TUAT);
    expect(oracle(MaYeuTo.THIEN_CAU, DiaChi.THAN, 'GIAP', DiaChi.TUAT)).toBe(true);
    expect(oracle(MaYeuTo.THIEN_CAU, DiaChi.DAN, 'GIAP', DiaChi.THIN)).toBe(false);
    expect(original(MaYeuTo.YEM_DOI).sec.tenHan).toBe('嫁娶');
    expect(original(MaYeuTo.CHIEU_DIEU).sec.tenHan).toBe('乘船渡水');
    expect(original(MaYeuTo.DIA_HOA).sec.tenHan).toBe('栽種');
  });

  it('Q11 code audit 604→613 source-ready individual rules; still no 73 full oracles', () => {
    const r = kiemKeRuleNguonQ11(rules);
    expect(r.soMucGoc).toBe(73);
    expect(r.soRuleDaKhoaNguonQ11TrongCode).toBe(727);
    expect(r.soRuleDaCoPhepDocDieuKien).toBeGreaterThanOrEqual(613);
    expect(r.soRuleChuaCoPhepDocDieuKien).toBeLessThanOrEqual(11);
    expect(r.soRuleKhongThuocNguonQ11).toBe(38);
    expect(
      r.theoMuc.every((sec) =>
        ['CHUA_CO_CROSSWALK', 'CO_CROSSWALK_CHUA_DU_73_MUC_ORACLE'].includes(sec.trangThai),
      ),
    ).toBe(true);
  });

  it('365 real dates: all source-positive facts match Q4/Q5 oracle except whole-day Jie', () => {
    const seen = new Set<MaYeuTo>();
    for (let i = 0; i < 365; i++) {
      const date = congNgayDanSu('2026-01-01', i);
      const b = bundle(date),
        d = day(date);
      const jie = b.q10.ngay.tietKhiDoiChiThangTrongNgay.length > 0;
      for (const ma of CODES) {
        const raw = b.q11.theoMuc
          .flatMap((x) => [...x.nenCoChungCu, ...x.kyCoChungCu])
          .filter((x) => x.maYeuTo === ma);
        const expected = oracle(ma, d.chiThang, d.canChi.can, d.canChi.chi);
        const independent = ma === MaYeuTo.XUC_THUY_LONG;
        expect(raw.length > 0, ma + ' ' + date).toBe(expected && (independent || !jie));
        if (raw.length) seen.add(ma);
        for (const trace of raw) {
          expect(trace.nguonQ11.every((x) => x.quyen === 11 && x.daXacMinh)).toBe(true);
          expect(
            trace.nguonYeuTo.every(
              (x) => x.quyen === (CODES.indexOf(ma) < 4 ? 4 : 5) && x.daXacMinh,
            ),
          ).toBe(true);
        }
      }
      expect(b.q11.theoMuc.every((sec) => sec.daKhoaToanBoMucQ11 === false)).toBe(true);
      expect(b).not.toHaveProperty('ngayTot');
    }
    expect(seen).toEqual(new Set(CODES));
  }, 60000);

  it('missing, duplicate, fake refs are rejected on each Q4/Q5 factor path', () => {
    for (const ma of CODES) {
      const date = Array.from({ length: 365 }, (_, i) => congNgayDanSu('2026-01-01', i)).find(
        (date) => day(date).yeuTo.some((f) => f.ma === ma),
      )!;
      expect(date, ma).toBeDefined();
      const d = day(date),
        fact = d.yeuTo.find((f) => f.ma === ma)!;
      const { sec, rule } = original(ma);
      const ctx = { chiThangTheoTiet: d.chiThang, tietKhiDoiChiThangTrongNgay: [] };
      expect(() =>
        layChungCuTungRuleNguonQ11(
          sec,
          [rule],
          d.yeuTo.filter((f) => f.ma !== ma),
          d.canChi,
          ctx,
        ),
      ).toThrow();
      expect(() =>
        layChungCuTungRuleNguonQ11(sec, [rule], [...d.yeuTo, fact], d.canChi, ctx),
      ).toThrow('Trùng factor');
      const forged = d.yeuTo.map((f) =>
        f.ma === ma ? { ...f, nguon: f.nguon.map((ref) => ({ ...ref, daXacMinh: false })) } : f,
      );
      // §67 and §54 are now FULL original-source certificates, so forged
      // single-rule subsets invalidate the WHOLE Q11 section instead of
      // returning a partial raw witness. Uncertified headings stay tri-state.
      if (
        [
          'Q11:SECTION_01',
          'Q11:SECTION_27',
          'Q11:SECTION_67',
          'Q11:SECTION_54',
          'Q11:SECTION_68',
        ].includes(sec.maMucNguon)
      ) {
        // §1 天狗 now source-complete: the deliberately ONE-rule call
        // is invalid even before the corrupted Q4 factor can be used.
        expect(() => layChungCuTungRuleNguonQ11(sec, [rule], forged, d.canChi, ctx)).toThrow(
          'Mục Q11 đã khóa không còn đúng toàn văn Hán–Việt và bộ rule gốc',
        );
      } else {
        const raw = layChungCuTungRuleNguonQ11(sec, [rule], forged, d.canChi, ctx);
        expect([...raw.nenCoChungCu, ...raw.kyCoChungCu]).toEqual([]);
        expect(raw.soRuleChuaDuNguon).toBe(1);
      }
    }
  });

  it('month-changing Jie suppresses whole day Q4/Q5 monthly proof in three zones', () => {
    for (const zone of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland']) {
      const date = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, TietKhi.LAP_XUAN), zone);
      const b = bundle(date, zone);
      expect(b.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(TietKhi.LAP_XUAN);
      const raw = b.q11.theoMuc
        .flatMap((x) => [...x.nenCoChungCu, ...x.kyCoChungCu])
        .filter((x) => x.maYeuTo !== MaYeuTo.XUC_THUY_LONG && CODES.some((ma) => ma === x.maYeuTo));
      expect(raw).toEqual([]);
    }
  });

  it('both book-led views share one Q4/Q5 proof and a single factor calculation/day', () => {
    const spy = vi.fn((ctx: Parameters<TinhYeuToNgayService['tinh']>[0]) => factors.tinh(ctx));
    const range = Array.from({ length: 30 }, (_, i) => congNgayDanSu('2026-11-01', i));
    const sec = original(MaYeuTo.BAT_PHONG).sec;
    const res = traChungCuHaiChieuQ11(
      range,
      tz,
      { lich, yeuTo: { tinh: spy }, quyTac: rules },
      sec.maMucNguon,
    );
    expect(spy).toHaveBeenCalledTimes(range.length);
    for (const row of res.theoViec!.chiTietChungCuTheoNgay) {
      const onDate = res.theoNgay.find((x) => x.ngayDanSu === row.ngayDanSu)!;
      const match = onDate.chiTietMucCoChungCuNguon.find((x) => x.maMucNguon === sec.maMucNguon);
      if (match) expect(match).toBe(row.mucNguon);
      expect(row.mucNguon.daKhoaToanBoMucQ11).toBe(false);
    }
    expect(res.theoViec!.ngayChuaDuChungCuKetLuan).toEqual(range);
  });
});
