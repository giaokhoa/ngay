import { describe, expect, it } from 'vitest';
import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { DIA_CHI_THEO_THU_TU, DiaChi } from '../calendar/domain/earthly-branch';
import { THIEN_CAN_THEO_THU_TU } from '../calendar/domain/heavenly-stem';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import { layCauGhepNguonQ11 } from './q11-compound-source-proposition';
import { chungNhanTronMenhDeNguonQ11 } from './q11-original-section-closure';

// Independently transcribed Q5 TianEn table, Việt I p404-405, Han 005-18b..19a.
const tienAn = new Set([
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
// Independently transcribed Q6 驛馬/天馬 seasonal positions,
// Vietnamese T1 p481/532; WYG_006-8b/51b. Kept separate, NOT merged.
const right: Readonly<Record<DiaChi, readonly [string, string]>> = {
  DAN: ['THAN', 'NGO'],
  MAO: ['TI', 'THAN'],
  THIN: ['DAN', 'TUAT'],
  TI: ['HOI', 'TY'],
  NGO: ['THAN', 'DAN'],
  MUI: ['TI', 'THIN'],
  THAN: ['DAN', 'NGO'],
  DAU: ['HOI', 'THAN'],
  TUAT: ['THAN', 'TUAT'],
  HOI: ['TI', 'TY'],
  TY: ['DAN', 'DAN'],
  SUU: ['HOI', 'THIN'],
} as const;
const factors = new TinhYeuToNgayService();
const phrase = '又天恩與驛馬天馬建日併者';

describe('Q11 §§6/12: TianEn mandatory left OR absent entire Q6 horses/Q4 Jian right group', () => {
  it('locks both original source paragraphs and groups; no invented positive Yi', () => {
    for (const section of [6, 12]) {
      const id = 'Q11:SECTION_' + String(section).padStart(2, '0');
      const original = layNguyenVanHanMucQ11(id)!;
      const grammar = layCauGhepNguonQ11(id);
      expect(original.nenHan).toContain(phrase);
      expect(original.trangHanMoDau).toBe(section === 6 ? '7b' : '9a');
      expect(grammar).toHaveLength(1);
      expect(grammar[0]).toMatchObject({
        chuHanNguon: phrase,
        nhomTruoc: { cacThanhPhanHan: ['天恩'] },
        nhomSau: { cacThanhPhanHan: ['驛馬', '天馬', '建日'] },
        duocKetLuanNgay: false,
      });
    }
  });
  it('12 Q6 months × 60 CanChi: disproof only when TianEn absent or ALL right operands absent', () => {
    let extra = 0,
      unknown = 0;
    for (const month of DIA_CHI_THEO_THU_TU)
      for (let i = 0; i < 60; i++) {
        const pair = { can: THIEN_CAN_THEO_THU_TU[i % 10]!, chi: DIA_CHI_THEO_THU_TU[i % 12]! };
        const matchedTianEn = tienAn.has(pair.can + ':' + pair.chi);
        const allRightMissing = right[month].every((x) => x !== pair.chi) && pair.chi !== month;
        const expected =
          !matchedTianEn || allRightMissing ? 'KHONG_KHOP_DIEU_KIEN' : 'CHUA_DU_CHUNG_CU';
        const ctx = {
          chiThangTheoTiet: month,
          canChiNgay: pair,
          tietKhiDoiChiThangTrongNgay: [],
          yeuTo: factors.tinh({
            chiThang: month,
            canNgay: pair.can,
            chiNgay: pair.chi,
            dangThoVuong: false,
          }),
        };
        for (const section of [6, 12]) {
          const cert = chungNhanTronMenhDeNguonQ11(DANH_MUC_73_DUNG_SU_Q11[section - 1]!, [], ctx)!;
          const clause = cert.cacMenhDeNen.at(-1)!;
          expect(clause.chuHan).toBe(phrase);
          expect(clause.ketQuaDieuKien).toBe(expected);
          expect(clause.ketQuaDieuKien).not.toBe('KHOP_DIEU_KIEN');
          expect(cert.duocKetLuanNgay).toBe(false);
        }
        if (matchedTianEn && allRightMissing) extra++;
        if (expected === 'CHUA_DU_CHUNG_CU') unknown++;
      }
    expect(extra).toBeGreaterThan(10);
    expect(unknown).toBeGreaterThan(0);
  }, 30000);
  it('real 2026 dates in two IANA zones retain two exactly matching source certificates, one factor pass and no selection', () => {
    const solar = new TinhTietKhiService();
    const calendar = new TinhLichService(solar, new TinhThoVuongService(solar));
    const activities = new DungSuService();
    let novel = 0,
      indeterminate = 0;
    for (const zone of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles']) {
      for (let index = 0; index < 120; index++) {
        const date = congNgayDanSu('2026-01-01', index);
        const b = lapBoChungCuNguonQ10Q11TheoNgay(date, zone, calendar, factors, activities);
        const pair = calendar.tinhCanChiNgay(date);
        const month = b.q10.ngay.chiThangTaiGiuaNgay;
        const steady = b.q10.ngay.tietKhiDoiChiThangTrongNgay.length === 0;
        const tianEn = tienAn.has(pair.can + ':' + pair.chi);
        const rightMissing =
          steady && right[month].every((x) => x !== pair.chi) && pair.chi !== month;
        const expected = !tianEn || rightMissing ? 'KHONG_KHOP_DIEU_KIEN' : 'CHUA_DU_CHUNG_CU';
        const first = b.q11.theoMuc[5]!.chungNhanTronMenhDeNguon!;
        const second = b.q11.theoMuc[11]!.chungNhanTronMenhDeNguon!;
        expect(first.cacMenhDeNen.at(-1)?.ketQuaDieuKien).toBe(expected);
        expect(second.cacMenhDeNen.at(-1)?.ketQuaDieuKien).toBe(expected);
        expect(first.duocKetLuanNgay).toBe(false);
        expect(second.duocKetLuanNgay).toBe(false);
        expect(b.nguonSauKhoanConLaiQ10.duocKetLuanNgay).toBe(false);
        expect(b.soLanTinhYeuToNgay).toBe(1);
        if (tianEn && rightMissing) novel++;
        if (expected === 'CHUA_DU_CHUNG_CU') indeterminate++;
      }
    }
    expect(novel).toBeGreaterThan(0);
    expect(indeterminate).toBeGreaterThan(0);
  }, 45000);

  it('a TianEn-present day can STILL be disproven on Q6 horse-free and non-Jian day', () => {
    const month = DiaChi.DAN;
    const pair = { can: THIEN_CAN_THEO_THU_TU[0]!, chi: DiaChi.TY }; // 甲子: Q5 天恩
    expect(tienAn.has(pair.can + ':' + pair.chi)).toBe(true);
    expect(right[month]).toEqual([DiaChi.THAN, DiaChi.NGO]);
    const ctx = {
      chiThangTheoTiet: month,
      canChiNgay: pair,
      tietKhiDoiChiThangTrongNgay: [],
      yeuTo: factors.tinh({
        chiThang: month,
        canNgay: pair.can,
        chiNgay: pair.chi,
        dangThoVuong: false,
      }),
    };
    for (const index of [5, 11]) {
      const result = chungNhanTronMenhDeNguonQ11(DANH_MUC_73_DUNG_SU_Q11[index]!, [], ctx)!;
      expect(result.cacMenhDeNen.at(-1)?.ketQuaDieuKien).toBe('KHONG_KHOP_DIEU_KIEN');
      expect(result.duocKetLuanNgay).toBe(false);
    }
  });
});
