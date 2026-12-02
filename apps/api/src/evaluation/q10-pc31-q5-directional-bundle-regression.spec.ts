import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it, vi } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { DiaChi, DIA_CHI_THEO_THU_TU } from '../calendar/domain/earthly-branch';
import { DINH_NGHIA_TIET_KHI_THEO_NAM } from '../calendar/domain/solar-term';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { THIEN_CAN_THEO_THU_TU } from '../calendar/domain/heavenly-stem';
import { MaYeuTo } from '../factors/domain/factor-code';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { kiemTraTinhNhatQuanNguonQ10Q11 } from './q10-q11-source-consistency';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { doiChieuBonYeuToNguonQ5ChoPC31 } from './q10-pc31-four-factor-source-presence';

const solar = new TinhTietKhiService();
const calendar = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const zone = 'Asia/Ho_Chi_Minh';
const UNKNOWN = 'CHUA_DU_CHUNG_CU';
const FALSE = 'KHONG_KHOP_DIEU_KIEN';
const TRUE = 'KHOP_DIEU_KIEN';
const directional = [DiaChi.MAO, DiaChi.NGO, DiaChi.DAU, DiaChi.TY] as const;
const fourCodes = [
  MaYeuTo.THIEN_DUC_HOP,
  MaYeuTo.NGUYET_DUC_HOP,
  MaYeuTo.THIEN_XA,
  MaYeuTo.THIEN_NGUYEN,
] as const;

const day = (d: string, tz = zone, fac: Pick<TinhYeuToNgayService, 'tinh'> = factors) =>
  lapBoChungCuNguonQ10Q11TheoNgay(d, tz, calendar, fac, rules);

describe('Q10 PC31: original Q5 directional 天徳合 missing day-stem MUST be UNKNOWN in one shared source kernel', () => {
  it('pins Hán Q5/Q10 bytes and the exact 4-仲 missing-day-stem original; original Vietnamese T1 in398–399/PDF405–406 has blank wheel', () => {
    for (const [volume, sha, anchor] of [
      [
        '005',
        '93e4a01b085403bd50da4f1efdd107bab4e39a3b1e2247acb958e87dc51eb9c4',
        '四仲之月天徳居四維故無合也',
      ],
      [
        '010',
        '48327766b9f9b1acaaac986e7f86a653d06a15e532d835dce9316ef40d8acdd5',
        '徳合與赦願所㑹之辰諸事不忌',
      ],
    ] as const) {
      const bytes = readFileSync(
        resolve(process.cwd(), 'src/sources/source-archive/KR3g0051_' + volume + '.txt'),
      );
      expect(createHash('sha256').update(bytes).digest('hex')).toBe(sha);
      expect(bytes.toString('utf8').replace(/[¶\s\u3000]/g, '')).toContain(anchor);
    }
    expect(directional).toHaveLength(4);
    expect(fourCodes).toHaveLength(4);
  });

  it('12 original Jie months ×60 day CanChi: 240 directional UNKNOWN, no illicit negative or Q10 waiver', () => {
    let unknownDayStems = 0,
      positivelyMatchingStem = 0;
    for (const month of DIA_CHI_THEO_THU_TU) {
      for (let i = 0; i < 60; i++) {
        const can = THIEN_CAN_THEO_THU_TU[i % 10]!;
        const chi = DIA_CHI_THEO_THU_TU[i % 12]!;
        const rows = factors.tinh({
          chiThang: month,
          canNgay: can,
          chiNgay: chi,
          dangThoVuong: false,
        });
        const r = doiChieuBonYeuToNguonQ5ChoPC31(month, { can, chi }, false, rows);
        const first = r.cacYeuTo[0]!;
        expect(r.cacYeuTo.map((x) => x.ma)).toEqual(fourCodes);
        if (directional.includes(month as (typeof directional)[number])) {
          expect(first.coPhepDocNgayNguonQ5).toBe(false);
          expect(first.ketQuaDieuKien).toBe(UNKNOWN);
          expect(r.cacYeuTo.slice(1).every((x) => x.coPhepDocNgayNguonQ5)).toBe(true);
          unknownDayStems++;
        } else {
          expect(first.coPhepDocNgayNguonQ5).toBe(true);
          expect([TRUE, FALSE]).toContain(first.ketQuaDieuKien);
          if (first.ketQuaDieuKien === TRUE) positivelyMatchingStem++;
        }
        expect(r.duocXacNhanDongHoiTheoQ10).toBe(false);
        expect(r.duocBoTatCaKy).toBe(false);
        expect(r.duocKetLuanNgay).toBe(false);
      }
    }
    expect(unknownDayStems).toBe(240);
    expect(positivelyMatchingStem).toBe(48);
  });

  it('every real civil day in 2026: source-day bundle uses same ONE factor snapshot and source witness, never new Yi/Ji', () => {
    const spy = vi.fn((ctx: Parameters<TinhYeuToNgayService['tinh']>[0]) => factors.tinh(ctx));
    let unknownDirectional = 0,
      stableDirectional = 0,
      stableStem = 0,
      onJie = 0;
    for (let i = 0; i < 365; i++) {
      const date = congNgayDanSu('2026-01-01', i);
      const b = day(date, zone, { tinh: spy });
      const p = b.bonYeuToNguonQ5ChoPC31;
      const chiThang = b.q10.ngay.chiThangTaiGiuaNgay;
      const isJie = b.q10.ngay.tietKhiDoiChiThangTrongNgay.length > 0;
      expect(p.chiThangTheoTiet).toBe(chiThang);
      expect(p.canChiNgay).toEqual(calendar.tinhCanChiNgay(date));
      expect(p.cacYeuTo.map((x) => x.ma)).toEqual(fourCodes);
      if (directional.includes(chiThang as (typeof directional)[number])) {
        expect(p.cacYeuTo[0]!.coPhepDocNgayNguonQ5).toBe(false);
        expect(p.cacYeuTo[0]!.ketQuaDieuKien).toBe(UNKNOWN);
        unknownDirectional++;
        if (!isJie) stableDirectional++;
      } else if (!isJie) {
        expect(p.cacYeuTo[0]!.coPhepDocNgayNguonQ5).toBe(true);
        expect(p.cacYeuTo[0]!.ketQuaDieuKien).not.toBe(UNKNOWN);
        stableStem++;
      }
      if (isJie) {
        onJie++;
        expect(p.cacYeuTo.every((x) => x.ketQuaDieuKien === UNKNOWN)).toBe(true);
      }
      expect(p.duocXacNhanDongHoiTheoQ10).toBe(false);
      expect(p.duocBoTatCaKy).toBe(false);
      expect(p.duocKetLuanNgay).toBe(false);
      expect(b.nguonSauKhoanConLaiQ10.ungVienPC29PC31.pc31.duocBoTatCaKy).toBe(false);
      expect(b.soLanTinhYeuToNgay).toBe(1);
    }
    expect(spy).toHaveBeenCalledTimes(365);
    expect(unknownDirectional).toBeGreaterThan(100);
    expect(stableDirectional).toBeGreaterThan(100);
    expect(stableStem).toBeGreaterThan(150);
    expect(onJie).toBe(12);
  }, 90000);

  it('12 local changing-month Jie across three IANA zones: all four Q5 day operands UNKNOWN, no positive date', () => {
    for (const tz of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland']) {
      for (const term of DINH_NGHIA_TIET_KHI_THEO_NAM.filter((x) => x.chiThangMoi !== undefined)) {
        const date = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, term.tietKhi), tz);
        const b = day(date, tz);
        expect(b.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(term.tietKhi);
        const witness = b.bonYeuToNguonQ5ChoPC31;
        expect(witness.cacYeuTo.every((x) => x.ketQuaDieuKien === UNKNOWN)).toBe(true);
        expect(witness.duocBoTatCaKy).toBe(false);
        expect(b.soLanTinhYeuToNgay).toBe(1);
      }
    }
  }, 90000);

  it('29 Q11 source dates reuses exactly one factor pass each and never treats directional absence as post-Q10 Ji/Yi', () => {
    const spy = vi.fn((ctx: Parameters<TinhYeuToNgayService['tinh']>[0]) => factors.tinh(ctx));
    for (let i = 0; i < 29; i++) {
      const date = congNgayDanSu('2026-03-01', i);
      const b = day(date, zone, { tinh: spy });
      expect(b.bonYeuToNguonQ5ChoPC31.duocBoTatCaKy).toBe(false);
      expect(b.bonYeuToNguonQ5ChoPC31.duocKetLuanNgay).toBe(false);
      expect(b.soLanTinhYeuToNgay).toBe(1);
      expect(b.q11.theoMuc).toHaveLength(73);
      expect(
        b.q11.theoMuc.every((x) => x.chungNhanTronMenhDeNguon?.duocKetLuanNgay === false),
      ).toBe(true);
    }
    expect(spy).toHaveBeenCalledTimes(29);
  }, 90000);

  it('integrity gate refuses source-negative for directional month, false source stem, forged note and fake Ji waiver', () => {
    const dates = ['2026-03-20', '2026-06-20', '2026-09-20', '2026-12-20', '2026-11-29'];
    for (const date of dates) {
      const good = day(date);
      const cc = calendar.tinhCanChiNgay(date);
      const f = factors.tinh({
        chiThang: good.q10.ngay.chiThangTaiGiuaNgay,
        canNgay: cc.can,
        chiNgay: cc.chi,
        dangThoVuong: good.thoVuong.dangThoVuong,
      });
      expect(() => kiemTraTinhNhatQuanNguonQ10Q11(good, cc, f, calendar)).not.toThrow();
      const original = good.bonYeuToNguonQ5ChoPC31;
      const directionalMonth = directional.includes(
        original.chiThangTheoTiet as (typeof directional)[number],
      );
      if (directionalMonth) expect(original.cacYeuTo[0]!.ketQuaDieuKien).toBe(UNKNOWN);
      const fakeRows: readonly object[] = [
        {
          ...original.cacYeuTo[0],
          ketQuaDieuKien: original.cacYeuTo[0]!.ketQuaDieuKien === FALSE ? UNKNOWN : FALSE,
        },
        {
          ...original.cacYeuTo[0],
          coPhepDocNgayNguonQ5: !original.cacYeuTo[0]!.coPhepDocNgayNguonQ5,
        },
        { ...original.cacYeuTo[0], folioHanQ5: 'WYG_005-14b' },
        { ...original.cacYeuTo[0], trangVietQ5: 400 },
      ];
      for (const poison of fakeRows) {
        const forged = structuredClone(good);
        Object.assign(forged.bonYeuToNguonQ5ChoPC31.cacYeuTo[0]!, poison);
        expect(() => kiemTraTinhNhatQuanNguonQ10Q11(forged, cc, f, calendar)).toThrow();
      }
      for (const field of [
        { duocXacNhanDongHoiTheoQ10: true },
        { duocBoTatCaKy: true },
        { duocKetLuanNgay: true },
        { tinhTrangPhepDongHoi: 'DA_KHOA_Q10' },
        { maKhoan: 'Q10:PHO_CHU_30' },
      ]) {
        const forged = structuredClone(good);
        Object.assign(forged.bonYeuToNguonQ5ChoPC31, field);
        expect(() => kiemTraTinhNhatQuanNguonQ10Q11(forged, cc, f, calendar)).toThrow();
      }
      const absent = structuredClone(good);
      Object.assign(absent, { bonYeuToNguonQ5ChoPC31: null });
      expect(() => kiemTraTinhNhatQuanNguonQ10Q11(absent, cc, f, calendar)).toThrow();
    }
  }, 90000);
});
