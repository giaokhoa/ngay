import { describe, expect, it, vi } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import {
  taoThoiDiemGiuaNgayTaiMuiGio,
  tinhNgayDanSuTaiMuiGio,
} from '../calendar/civil-date-timezone';
import { DiaChi, DIA_CHI_THEO_THU_TU } from '../calendar/domain/earthly-branch';
import { ThienCan, THIEN_CAN_THEO_THU_TU } from '../calendar/domain/heavenly-stem';
import { Mua } from '../calendar/domain/season';
import { CanChi } from '../calendar/domain/sexagenary-cycle';
import { TietKhi } from '../calendar/domain/solar-term';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { MaYeuTo } from '../factors/domain/factor-code';
import { TinhYeuToNgayService } from '../factors/factors.service';
import {
  kiemTraYeuToTheoCanChiQ5DaKhoa,
  layDacTaCanChiQ5DaKhoaQ11,
  MA_YEU_TO_Q5_CAN_CHI_DA_CO_ORACLE_Q11,
} from '../factors/q5-source-can-chi-proof';
import { LoaiNguon } from '../sources/source-reference';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { kiemKeRuleNguonQ11 } from './q11-source-coverage-audit';
import { traChungCuHaiChieuQ11 } from './q11-dual-source-query';
import { layChungCuTungRuleNguonQ11, sourceRuleQ11DaKhoa } from './q11-native-fact-witness';

/**
 * Source-transcribed (NOT imported from factor definitions):
 * Hán Q5 WYG_005-42a..43a, Vietnamese Tập I pages 439-440.
 */
const SHADOW_Q5_ORACLE = {
  [MaYeuTo.TU_PHE]: {
    [Mua.XUAN]: ['CANH:THAN', 'TAN:DAU'],
    [Mua.HA]: ['NHAM:TY', 'QUY:HOI'],
    [Mua.THU]: ['GIAP:DAN', 'AT:MAO'],
    [Mua.DONG]: ['BINH:NGO', 'DINH:TI'],
  },
  [MaYeuTo.TU_KY]: {
    [Mua.XUAN]: ['GIAP:TY'],
    [Mua.HA]: ['BINH:TY'],
    [Mua.THU]: ['CANH:TY'],
    [Mua.DONG]: ['NHAM:TY'],
  },
  [MaYeuTo.TU_CUNG]: {
    [Mua.XUAN]: ['AT:HOI'],
    [Mua.HA]: ['DINH:HOI'],
    [Mua.THU]: ['TAN:HOI'],
    [Mua.DONG]: ['QUY:HOI'],
  },
} as const;

const NGU_MO_Q5: Readonly<Record<DiaChi, string>> = {
  DAN: 'AT:MUI',
  MAO: 'AT:MUI',
  THIN: 'MAU:THIN',
  TI: 'BINH:TUAT',
  NGO: 'BINH:TUAT',
  MUI: 'MAU:THIN',
  THAN: 'TAN:SUU',
  DAU: 'TAN:SUU',
  TUAT: 'MAU:THIN',
  HOI: 'NHAM:THIN',
  TY: 'NHAM:THIN',
  SUU: 'MAU:THIN',
};
const BAT_CHUYEN_Q5 = ['DINH:MUI', 'KY:MUI', 'CANH:THAN', 'GIAP:DAN', 'QUY:SUU'] as const;
const MUA_THEO_THANG: Readonly<Record<DiaChi, Mua>> = {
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
const key = (cc: CanChi) => cc.can + ':' + cc.chi;
const solar = new TinhTietKhiService();
const lich = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const tz = 'Asia/Ho_Chi_Minh';
const days = () => Array.from({ length: 30 }, (_, i) => congNgayDanSu('2026-11-01', i));
const day = (date: string, zone = tz) => {
  const canChi = lich.tinhCanChiNgay(date);
  const month = lich.tinhChiThangTaiThoiDiem(taoThoiDiemGiuaNgayTaiMuiGio(date, zone));
  return {
    canChi,
    month,
    yeuTo: factors.tinh({
      chiThang: month,
      canNgay: canChi.can,
      chiNgay: canChi.chi,
      dangThoVuong: false,
    }),
  };
};
const one = (d: string, zone = tz) =>
  lapBoChungCuNguonQ10Q11TheoNgay(d, zone, lich, factors, rules);
function sourceRule(ma: MaYeuTo) {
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
  throw new Error('Thiếu rule gốc Q11: ' + ma);
}

describe('Q5 Can-Chi families: one source-backed proof for original 73 Q11 uses', () => {
  it('five Q5 definitions have exact identity and independent Việt-Hán source refs', () => {
    expect(MA_YEU_TO_Q5_CAN_CHI_DA_CO_ORACLE_Q11).toEqual([
      MaYeuTo.TU_PHE,
      MaYeuTo.TU_KY,
      MaYeuTo.TU_CUNG,
      MaYeuTo.NGU_MO,
      MaYeuTo.BAT_CHUYEN,
    ]);
    const hanNames = ['四廢', '四忌', '四窮', '五墓', '八專'];
    for (const [i, ma] of MA_YEU_TO_Q5_CAN_CHI_DA_CO_ORACLE_Q11.entries()) {
      const spec = layDacTaCanChiQ5DaKhoaQ11(ma)!;
      expect(spec.tenHan).toBe(hanNames[i]);
      expect(spec.dinhNghia.nguon.map((ref) => ref.loaiNguon).sort()).toEqual([
        LoaiNguon.BAN_VIET,
        LoaiNguon.HAN_BAN,
      ]);
      expect(
        spec.dinhNghia.nguon.every(
          (ref) => ref.daXacMinh && ref.quyen === 5 && ref.tenGoc === spec.tenHan,
        ),
      ).toBe(true);
    }
    expect(layDacTaCanChiQ5DaKhoaQ11(MaYeuTo.PHUC_XA)).toBeNull();
    expect(layDacTaCanChiQ5DaKhoaQ11(MaYeuTo.NGUYET_PHA)).toBeNull();
    expect(layDacTaCanChiQ5DaKhoaQ11(MaYeuTo.THIEN_DUC)).toBeNull();
  });

  it('source-independent oracle for all 12 Chi months × 60 Can Chi days × five Q5 families', () => {
    for (const chiThang of DIA_CHI_THEO_THU_TU) {
      const mua = MUA_THEO_THANG[chiThang];
      for (let i = 0; i < 60; i++) {
        const canChi = { can: THIEN_CAN_THEO_THU_TU[i % 10]!, chi: DIA_CHI_THEO_THU_TU[i % 12]! };
        const input = factors.tinh({
          chiThang,
          canNgay: canChi.can,
          chiNgay: canChi.chi,
          dangThoVuong: false,
        });
        const id = key(canChi);
        for (const ma of MA_YEU_TO_Q5_CAN_CHI_DA_CO_ORACLE_Q11) {
          const expected =
            ma === MaYeuTo.TU_PHE || ma === MaYeuTo.TU_KY || ma === MaYeuTo.TU_CUNG
              ? SHADOW_Q5_ORACLE[ma][mua].some((value) => value === id)
              : ma === MaYeuTo.NGU_MO
                ? NGU_MO_Q5[chiThang] === id
                : BAT_CHUYEN_Q5.some((value) => value === id);
          const proof = kiemTraYeuToTheoCanChiQ5DaKhoa(
            layDacTaCanChiQ5DaKhoaQ11(ma)!,
            input,
            canChi,
            chiThang,
          );
          expect(proof.coYeuTo, ma + ' / ' + chiThang + '/' + id).toBe(expected);
          expect(proof.daKhoaNguon).toBe(true);
        }
      }
    }
  });

  it('Hán Q5 seasonal Tứ Phế/Tứ Kị/Tứ Cùng exact four-season Can-Chi tables', () => {
    for (const ma of [MaYeuTo.TU_PHE, MaYeuTo.TU_KY, MaYeuTo.TU_CUNG] as const) {
      const spec = layDacTaCanChiQ5DaKhoaQ11(ma)!;
      for (const mua of Object.values(Mua)) {
        const values =
          spec.loai === 'TAP_CAN_CHI_THEO_MUA'
            ? spec.dinhNghia.tapCanChiNgayTheoMua[mua].map(key)
            : spec.loai === 'CAN_CHI_THEO_MUA'
              ? [key(spec.dinhNghia.canChiNgayTheoMua[mua])]
              : [];
        expect(values).toEqual([...SHADOW_Q5_ORACLE[ma][mua]]);
      }
    }
  });

  it('Hán Q5 five tombs monthly 12 branches and five fixed Bat Chuyen days', () => {
    const mo = layDacTaCanChiQ5DaKhoaQ11(MaYeuTo.NGU_MO)!;
    const bat = layDacTaCanChiQ5DaKhoaQ11(MaYeuTo.BAT_CHUYEN)!;
    expect(mo.loai).toBe('CAN_CHI_THEO_CHI_THANG');
    expect(bat.loai).toBe('CAN_CHI_CO_DINH');
    if (mo.loai !== 'CAN_CHI_THEO_CHI_THANG' || bat.loai !== 'CAN_CHI_CO_DINH')
      throw new Error('Wrong typed registry');
    expect(
      Object.fromEntries(
        DIA_CHI_THEO_THU_TU.map((chi) => [chi, key(mo.dinhNghia.canChiNgayTheoChiThang[chi])]),
      ),
    ).toEqual(NGU_MO_Q5);
    expect(bat.dinhNghia.canChiNgay.map(key)).toEqual(BAT_CHUYEN_Q5);
    expect(bat.canChiThangRequired).toBe(false);
    expect(mo.canChiThangRequired).toBe(true);
  });

  it('3 season groups and Ngũ Mộ change with Chi month, fixed Bát Chuyên does not', () => {
    const march = { can: ThienCan.CANH, chi: DiaChi.THAN };
    const spring = factors.tinh({
      chiThang: DiaChi.DAN,
      canNgay: march.can,
      chiNgay: march.chi,
      dangThoVuong: false,
    });
    const autumn = factors.tinh({
      chiThang: DiaChi.THAN,
      canNgay: march.can,
      chiNgay: march.chi,
      dangThoVuong: false,
    });
    const sp = layDacTaCanChiQ5DaKhoaQ11(MaYeuTo.TU_PHE)!;
    expect(kiemTraYeuToTheoCanChiQ5DaKhoa(sp, spring, march, DiaChi.DAN).coYeuTo).toBe(true);
    expect(kiemTraYeuToTheoCanChiQ5DaKhoa(sp, autumn, march, DiaChi.THAN).coYeuTo).toBe(false);
    expect(() => kiemTraYeuToTheoCanChiQ5DaKhoa(sp, spring, march, undefined)).toThrow(
      'Thiếu Chi tháng',
    );
    const bat = layDacTaCanChiQ5DaKhoaQ11(MaYeuTo.BAT_CHUYEN)!;
    expect(kiemTraYeuToTheoCanChiQ5DaKhoa(bat, spring, march, undefined).coYeuTo).toBe(true);
  });

  it('source admission audit supports all five methods but no 73-section completeness claim', () => {
    const report = kiemKeRuleNguonQ11(rules);
    expect(report.soMucGoc).toBe(73);
    expect(report.soMucCoCrosswalk).toBe(38);
    expect(report.soRuleDaKhoaNguonQ11TrongCode).toBe(759);
    // Q5's independently locked five families established a lower-bound of
    // 385 readable code rules; later cross-volume Q20 factors may extend it.
    expect(report.soRuleDaCoPhepDocDieuKien).toBeGreaterThanOrEqual(385);
    expect(report.soRuleChuaCoPhepDocDieuKien).toBeLessThanOrEqual(239);
    expect(report.soRuleKhongThuocNguonQ11).toBe(6);
    for (const ma of MA_YEU_TO_Q5_CAN_CHI_DA_CO_ORACLE_Q11) {
      const { muc, rule } = sourceRule(ma);
      expect(muc.maMucNguon).toMatch(/^Q11:SECTION_/);
      expect(rule.dieuKien.loai).toBe('YEU_TO');
    }
    expect(
      report.theoMuc.every((m) =>
        ['CHUA_CO_CROSSWALK', 'CO_CROSSWALK_CHUA_DU_73_MUC_ORACLE'].includes(m.trangThai),
      ),
    ).toBe(true);
  });

  it('one actual 2026 source bundle carries Q5 season/fixed witnesses but never a verdict', () => {
    const encountered = new Set<MaYeuTo>();
    for (let n = 0; n < 365; n++) {
      const date = congNgayDanSu('2026-01-01', n);
      const source = one(date);
      const f = day(date);
      for (const ma of MA_YEU_TO_Q5_CAN_CHI_DA_CO_ORACLE_Q11) {
        if (!f.yeuTo.some((x) => x.ma === ma)) continue;
        const traces = source.q11.theoMuc
          .flatMap((x) => [...x.nenCoChungCu, ...x.kyCoChungCu])
          .filter((x) => x.maYeuTo === ma);
        // A month-changing Jie cannot certify a season/month rule for the ENTIRE civil day.
        if (
          source.q10.ngay.tietKhiDoiChiThangTrongNgay.length > 0 &&
          layDacTaCanChiQ5DaKhoaQ11(ma)!.canChiThangRequired
        ) {
          expect(traces, ma + ' giao tiet ' + date).toHaveLength(0);
          continue;
        }
        expect(traces.length, ma + ' ' + date).toBeGreaterThan(0);
        for (const tr of traces) {
          expect(tr.nguonQ11.every((r) => r.quyen === 11 && r.daXacMinh)).toBe(true);
          expect(tr.nguonYeuTo.every((r) => r.quyen === 5 && r.daXacMinh)).toBe(true);
        }
        encountered.add(ma);
      }
      expect(source.q11.theoMuc.every((row) => row.daKhoaToanBoMucQ11 === false)).toBe(true);
      expect(source).not.toHaveProperty('ngayTot');
    }
    expect(encountered).toEqual(new Set(MA_YEU_TO_Q5_CAN_CHI_DA_CO_ORACLE_Q11));
  }, 40000);

  it('forged missing factor, duplicated factor, corrupt refs all fail closed or do not emit proof', () => {
    const ma = MaYeuTo.TU_PHE;
    const date = Array.from({ length: 70 }, (_, i) => congNgayDanSu('2026-01-01', i)).find((d) =>
      day(d).yeuTo.some((x) => x.ma === ma),
    )!;
    const f = day(date);
    const spec = layDacTaCanChiQ5DaKhoaQ11(ma)!;
    expect(f.yeuTo.some((x) => x.ma === ma)).toBe(true);
    const original = f.yeuTo.find((x) => x.ma === ma)!;
    expect(() =>
      kiemTraYeuToTheoCanChiQ5DaKhoa(
        spec,
        f.yeuTo.filter((x) => x.ma !== ma),
        f.canChi,
        f.month,
      ),
    ).toThrow('không khớp bảng');
    expect(() =>
      kiemTraYeuToTheoCanChiQ5DaKhoa(spec, [...f.yeuTo, original], f.canChi, f.month),
    ).toThrow('trùng factor');
    const forged = f.yeuTo.map((x) =>
      x.ma === ma ? { ...x, nguon: x.nguon.map((ref) => ({ ...ref, daXacMinh: false })) } : x,
    );
    expect(kiemTraYeuToTheoCanChiQ5DaKhoa(spec, forged, f.canChi, f.month).daKhoaNguon).toBe(false);
  });

  it('full-source §2 forbids singleton Q5 witness; Jie still admits no monthly Tứ Phế', () => {
    const { muc, rule } = sourceRule(MaYeuTo.TU_PHE);
    expect(muc.maMucNguon).toBe('Q11:SECTION_02');
    for (const zone of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland']) {
      const d = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, TietKhi.LAP_XUAN), zone);
      const f = day(d, zone);
      expect(() =>
        layChungCuTungRuleNguonQ11(muc, [rule], f.yeuTo, f.canChi, {
          chiThangTheoTiet: f.month,
          tietKhiDoiChiThangTrongNgay: [TietKhi.LAP_XUAN],
        }),
      ).toThrow('Mục Q11 đã khóa không còn đúng toàn văn');
      const source = one(d, zone);
      expect(source.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(TietKhi.LAP_XUAN);
      expect(
        source.q11.theoMuc[1]!.kyCoChungCu.some((trace) => trace.maYeuTo === MaYeuTo.TU_PHE),
      ).toBe(false);
    }
  });

  it('both lookup directions reuse same Q5 source trace and one factor pass per date', () => {
    const spy = vi.fn((ctx: Parameters<TinhYeuToNgayService['tinh']>[0]) => factors.tinh(ctx));
    const dates = days();
    const { muc } = sourceRule(MaYeuTo.TU_PHE);
    const result = traChungCuHaiChieuQ11(
      dates,
      tz,
      { lich, yeuTo: { tinh: spy }, quyTac: rules },
      muc.maMucNguon,
    );
    expect(spy).toHaveBeenCalledTimes(dates.length);
    for (const row of result.theoViec!.chiTietChungCuTheoNgay) {
      const onDate = result.theoNgay.find((x) => x.ngayDanSu === row.ngayDanSu)!;
      const listed = onDate.chiTietMucCoChungCuNguon.find((x) => x.maMucNguon === muc.maMucNguon);
      if (listed) expect(listed).toBe(row.mucNguon);
      expect(row.mucNguon.daKhoaToanBoMucQ11).toBe(false);
    }
    expect(result.theoViec!.ngayChuaDuChungCuKetLuan).toEqual(dates);
  });
});
