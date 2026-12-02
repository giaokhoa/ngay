import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import {
  taoThoiDiemGiuaNgayTaiMuiGio,
  tinhNgayDanSuTaiMuiGio,
} from '../calendar/civil-date-timezone';
import { DINH_NGHIA_TIET_KHI_THEO_NAM } from '../calendar/domain/solar-term';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { DiaChi, DIA_CHI_THEO_THU_TU } from '../calendar/domain/earthly-branch';
import { ThienCan, THIEN_CAN_THEO_THU_TU } from '../calendar/domain/heavenly-stem';
import { MaYeuTo } from '../factors/domain/factor-code';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { doiChieuBonYeuToNguonQ5ChoPC31 } from './q10-pc31-four-factor-source-presence';

/** Four INDEPENDENT Hán Q5 witness rows, not imported from factor runtime:
 * WYG_005-12b/14b/20b/23b (Thiên Đức Hợp, Nguyệt Đức Hợp, Xá, Nguyện).
 * Beware original Hán '巳' in 6th-stem column must mean 己, not Chi Tỵ.
 * Never infer Q10 徳合 與 赦 願 clause as an AND/OR out of these tables.
 */
const TC = ThienCan,
  DC = DiaChi;
const THIEN_DUC_HOP: Readonly<Partial<Record<DiaChi, ThienCan>>> = {
  [DC.DAN]: TC.NHAM,
  [DC.THIN]: TC.DINH,
  [DC.TI]: TC.BINH,
  [DC.MUI]: TC.KY,
  [DC.THAN]: TC.MAU,
  [DC.TUAT]: TC.TAN,
  [DC.HOI]: TC.CANH,
  [DC.SUU]: TC.AT,
};
const NGUYET_DUC_HOP: Readonly<Record<DiaChi, ThienCan>> = {
  [DC.DAN]: TC.TAN,
  [DC.MAO]: TC.KY,
  [DC.THIN]: TC.DINH,
  [DC.TI]: TC.AT,
  [DC.NGO]: TC.TAN,
  [DC.MUI]: TC.KY,
  [DC.THAN]: TC.DINH,
  [DC.DAU]: TC.AT,
  [DC.TUAT]: TC.TAN,
  [DC.HOI]: TC.KY,
  [DC.TY]: TC.DINH,
  [DC.SUU]: TC.AT,
};
const THIEN_XA: Readonly<Record<DiaChi, [ThienCan, DiaChi]>> = {
  [DC.DAN]: [TC.MAU, DC.DAN],
  [DC.MAO]: [TC.MAU, DC.DAN],
  [DC.THIN]: [TC.MAU, DC.DAN],
  [DC.TI]: [TC.GIAP, DC.NGO],
  [DC.NGO]: [TC.GIAP, DC.NGO],
  [DC.MUI]: [TC.GIAP, DC.NGO],
  [DC.THAN]: [TC.MAU, DC.THAN],
  [DC.DAU]: [TC.MAU, DC.THAN],
  [DC.TUAT]: [TC.MAU, DC.THAN],
  [DC.HOI]: [TC.GIAP, DC.TY],
  [DC.TY]: [TC.GIAP, DC.TY],
  [DC.SUU]: [TC.GIAP, DC.TY],
};
const THIEN_NGUYEN: Readonly<Record<DiaChi, [ThienCan, DiaChi]>> = {
  [DC.DAN]: [TC.GIAP, DC.NGO],
  [DC.MAO]: [TC.GIAP, DC.TUAT],
  [DC.THIN]: [TC.AT, DC.DAU],
  [DC.TI]: [TC.BINH, DC.TY],
  [DC.NGO]: [TC.DINH, DC.SUU],
  [DC.MUI]: [TC.MAU, DC.NGO],
  [DC.THAN]: [TC.GIAP, DC.DAN],
  [DC.DAU]: [TC.BINH, DC.THIN],
  [DC.TUAT]: [TC.TAN, DC.MAO],
  [DC.HOI]: [TC.MAU, DC.THIN],
  [DC.TY]: [TC.GIAP, DC.TY],
  [DC.SUU]: [TC.QUY, DC.MUI],
};
const factory = new TinhYeuToNgayService();
const expectedCodes = [
  MaYeuTo.THIEN_DUC_HOP,
  MaYeuTo.NGUYET_DUC_HOP,
  MaYeuTo.THIEN_XA,
  MaYeuTo.THIEN_NGUYEN,
] as const;
const snapshot = (month: DiaChi, can: ThienCan, chi: DiaChi) =>
  factory.tinh({ chiThang: month, canNgay: can, chiNgay: chi, dangThoVuong: false });

function originalPredicate(month: DiaChi, can: ThienCan, chi: DiaChi): readonly (boolean | null)[] {
  const xa = THIEN_XA[month],
    nguyen = THIEN_NGUYEN[month];
  return [
    // Four 4-仲 directional months have no original day-stem cell:
    // source-day status UNKNOWN (null), never a demonstrated negative.
    THIEN_DUC_HOP[month] === undefined ? null : THIEN_DUC_HOP[month] === can,
    NGUYET_DUC_HOP[month] === can,
    xa[0] === can && xa[1] === chi,
    nguyen[0] === can && nguyen[1] === chi,
  ];
}

describe('D4 Q10 PC31 Q5 four god presence: independently proved operands but NO grammatical co-occurrence oracle', () => {
  it('Q5 original Hán bytes and 4 distinct source chapters; no alias with Q10 徳合', () => {
    const bytes = readFileSync(
      resolve(process.cwd(), 'src/sources/source-archive/KR3g0051_005.txt'),
    );
    expect(createHash('sha256').update(bytes).digest('hex')).toBe(
      '93e4a01b085403bd50da4f1efdd107bab4e39a3b1e2247acb958e87dc51eb9c4',
    );
    const han = bytes.toString('utf8').replace(/<pb:[^>]+>|[¶\u3000\s]/g, '');
    expect(han).toContain('天徳合者正月壬三月丁四月丙六月巳七月戊九月辛十月庚十二月乙');
    expect(han).toContain('月徳合者正五九月在辛二六十月在巳三七十一月在丁四八十二月在乙');
    expect(han).toContain('春戊寅夏甲午秋戊申冬甲子');
    expect(han).toContain(
      '天願者正月甲午二月甲戌三月乙酉四月丙子五月丁丑六月戊午七月甲寅八月丙辰九月辛卯十月戊辰十一月甲子十二月癸未',
    );
  });

  it('12 original solar-term months×60 sexagenary CanChi: 2880 independently transcribed factor operands, with 0 Q10 Ji waivers', () => {
    const counts = [0, 0, 0, 0];
    let undefinedDirectionalDayCells = 0;
    for (const month of DIA_CHI_THEO_THU_TU)
      for (let i = 0; i < 60; i++) {
        const can = THIEN_CAN_THEO_THU_TU[i % 10]!;
        const chi = DIA_CHI_THEO_THU_TU[i % 12]!;
        const r = doiChieuBonYeuToNguonQ5ChoPC31(
          month,
          { can, chi },
          false,
          snapshot(month, can, chi),
        );
        const expected = originalPredicate(month, can, chi);
        expect(r.cacYeuTo.map((x) => x.ma)).toEqual(expectedCodes);
        expect(r.cacYeuTo.map((x) => x.ketQuaDieuKien)).toEqual(
          expected.map((hit) =>
            hit === null ? 'CHUA_DU_CHUNG_CU' : hit ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN',
          ),
        );
        expect(r.cacYeuTo.map((x) => x.trangVietQ5)).toEqual([398, 400, 407, 411]);
        expect(r.cacYeuTo.map((x) => x.coPhepDocNgayNguonQ5)).toEqual([
          THIEN_DUC_HOP[month] !== undefined,
          true,
          true,
          true,
        ]);
        expect(r.duocXacNhanDongHoiTheoQ10).toBe(false);
        expect(r.duocBoTatCaKy).toBe(false);
        expect(r.duocKetLuanNgay).toBe(false);
        expected.forEach((hit, j) => {
          if (hit === null) undefinedDirectionalDayCells++;
          if (hit === true) counts[j] = (counts[j] ?? 0) + 1;
        });
      }
    expect(counts.every((n) => n > 0 && n < 720)).toBe(true);
    // Four original blank months × 60 sexagenary days, never FALSE.
    expect(undefinedDirectionalDayCells).toBe(240);
  });

  it('entire-day-changing Jie and missing Jie witness NEVER use a noon absence or presence to parse PC31', () => {
    for (const month of DIA_CHI_THEO_THU_TU) {
      for (let i = 0; i < 60; i += 5) {
        const can = THIEN_CAN_THEO_THU_TU[i % 10]!;
        const chi = DIA_CHI_THEO_THU_TU[i % 12]!;
        const factors = snapshot(month, can, chi);
        for (const change of [true, undefined]) {
          const proof = doiChieuBonYeuToNguonQ5ChoPC31(month, { can, chi }, change, factors);
          expect(proof.cacYeuTo.map((x) => x.ketQuaDieuKien)).toEqual(
            Array(4).fill('CHUA_DU_CHUNG_CU'),
          );
          expect(proof.duocXacNhanDongHoiTheoQ10).toBe(false);
        }
      }
    }
  });

  it('365 real 2026 dates: compute factor inventory ONCE, project four separate Q5 operands without Q10 relief', () => {
    const solar = new TinhTietKhiService();
    const lich = new TinhLichService(solar, new TinhThoVuongService(solar));
    const zone = 'Asia/Ho_Chi_Minh';
    let passes = 0,
      stable = 0,
      unknown = 0;
    for (let i = 0; i < 365; i++) {
      const date = congNgayDanSu('2026-01-01', i);
      const midday = taoThoiDiemGiuaNgayTaiMuiGio(date, zone);
      const month = lich.tinhChiThangTaiThoiDiem(midday);
      const pair = lich.tinhCanChiNgay(date);
      const switching = lich
        .tinhTietKhiTrongNgay(date, zone)
        .some((t) =>
          DINH_NGHIA_TIET_KHI_THEO_NAM.some((x) => x.tietKhi === t && x.chiThangMoi !== undefined),
        );
      const factors = factory.tinh({
        chiThang: month,
        canNgay: pair.can,
        chiNgay: pair.chi,
        dangThoVuong: false,
      });
      passes++;
      const proof = doiChieuBonYeuToNguonQ5ChoPC31(month, pair, switching, factors);
      expect(proof.cacYeuTo.map((x) => x.ma)).toEqual(expectedCodes);
      expect(proof.duocXacNhanDongHoiTheoQ10).toBe(false);
      expect(proof.duocBoTatCaKy).toBe(false);
      expect(proof.duocKetLuanNgay).toBe(false);
      if (switching) {
        expect(proof.cacYeuTo.every((x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU')).toBe(true);
        unknown++;
      } else {
        const expected = originalPredicate(month, pair.can, pair.chi);
        expect(proof.cacYeuTo.map((x) => x.ketQuaDieuKien)).toEqual(
          expected.map((hit) =>
            hit === null ? 'CHUA_DU_CHUNG_CU' : hit ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN',
          ),
        );
        stable++;
      }
    }
    expect(passes).toBe(365);
    expect(stable + unknown).toBe(365);
    expect(unknown).toBeGreaterThan(0);
  });

  it('36 original Jie (2024–26) ×3 IANA zones: noon source facts never become 4 whole-day Q5 operands', () => {
    const solar = new TinhTietKhiService();
    const lich = new TinhLichService(solar, new TinhThoVuongService(solar));
    let probes = 0;
    for (const year of [2024, 2025, 2026])
      for (const zone of ['Asia/Shanghai', 'Asia/Ho_Chi_Minh', 'America/New_York']) {
        for (const term of DINH_NGHIA_TIET_KHI_THEO_NAM.filter(
          (x) => x.chiThangMoi !== undefined,
        )) {
          const date = tinhNgayDanSuTaiMuiGio(lich.tinhThoiDiemTietKhi(year, term.tietKhi), zone);
          const month = lich.tinhChiThangTaiThoiDiem(taoThoiDiemGiuaNgayTaiMuiGio(date, zone));
          const pair = lich.tinhCanChiNgay(date);
          const factors = factory.tinh({
            chiThang: month,
            canNgay: pair.can,
            chiNgay: pair.chi,
            dangThoVuong: false,
          });
          const proof = doiChieuBonYeuToNguonQ5ChoPC31(month, pair, true, factors);
          expect(proof.cacYeuTo.every((x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU')).toBe(true);
          expect(proof.duocBoTatCaKy).toBe(false);
          probes++;
        }
      }
    expect(probes).toBe(108);
  });

  it('forged missing, duplicate, unexpected, or wrong original-book provenance fails closed', () => {
    const month = DC.DAN,
      can = TC.NHAM,
      chi = DC.TUAT;
    const rows = snapshot(month, can, chi);
    const matched = rows.find((x) => x.ma === MaYeuTo.THIEN_DUC_HOP)!;
    expect(matched).toBeDefined();
    expect(() =>
      doiChieuBonYeuToNguonQ5ChoPC31(
        month,
        { can, chi },
        false,
        rows.filter((x) => x !== matched),
      ),
    ).toThrow('kho yếu tố ngày');
    expect(() =>
      doiChieuBonYeuToNguonQ5ChoPC31(month, { can, chi }, false, [...rows, matched]),
    ).toThrow('trùng thần');
    expect(() =>
      doiChieuBonYeuToNguonQ5ChoPC31(
        month,
        { can, chi },
        false,
        rows.map((x) => (x === matched ? { ...x, nguon: [] } : x)),
      ),
    ).toThrow('sai chứng thư');
    const other = snapshot(DC.MAO, TC.KY, DC.TY).find((x) => x.ma === MaYeuTo.NGUYET_DUC_HOP)!;
    expect(() =>
      doiChieuBonYeuToNguonQ5ChoPC31(month, { can, chi }, false, [...rows, other]),
    ).toThrow('kho yếu tố ngày');
  });
});
