import { describe, expect, it } from 'vitest';

import { TinhLichService } from '../calendar/calendar.service';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { DIA_CHI_THEO_THU_TU, DiaChi } from '../calendar/domain/earthly-branch';
import { THIEN_CAN_THEO_THU_TU } from '../calendar/domain/heavenly-stem';
import { ThapNhiTruc } from '../calendar/domain/twelve-officer';
import { tinhThapNhiTruc } from '../calendar/twelve-officer';
import { TietKhi } from '../calendar/domain/solar-term';
import { lapChungCuKhoangTietNguonQ11 } from './q11-seasonal-source-interval';
import { phuDinhNghiMuaVuQ11TheoNguon } from './q11-seasonal-necessary-predicate';

const solar = new TinhTietKhiService();
const lich = new TinhLichService(solar, new TinhThoVuongService(solar));

const season = (date: string, zone = 'Asia/Ho_Chi_Minh') =>
  lapChungCuKhoangTietNguonQ11(date, zone, lich);
const syntheticInside = season('2026-01-15').map((x) => ({
  ...x,
  ketQuaKhoang: 'KHOP_DIEU_KIEN' as const,
}));
const canChi = (i: number) => ({
  can: THIEN_CAN_THEO_THU_TU[i % 10]!,
  chi: DIA_CHI_THEO_THU_TU[i % 12]!,
});

describe('D4 Q11 seasonal necessary conditions: negate only with true source evidence, never emit Yi', () => {
  it('all 12 month branches x 60 CanChi days x 3 headings conserve three-valued logic', () => {
    let no = 0,
      unknown = 0;
    for (const month of DIA_CHI_THEO_THU_TU) {
      for (let i = 0; i < 60; i++) {
        const pair = canChi(i);
        const officer = tinhThapNhiTruc(month, pair.chi);
        const expected = [
          officer === ThapNhiTruc.NGUY || [DiaChi.NGO, DiaChi.THAN].includes(pair.chi),
          [ThapNhiTruc.CHAP, ThapNhiTruc.NGUY, ThapNhiTruc.THU].includes(officer),
          [ThapNhiTruc.CHAP, ThapNhiTruc.NGUY, ThapNhiTruc.THU].includes(officer),
        ];
        const result = phuDinhNghiMuaVuQ11TheoNguon(syntheticInside, pair, month, false);
        expect(result).toHaveLength(3);
        result.forEach((proof, index) => {
          expect(proof.dieuKienNgay).toBe(
            expected[index] ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN',
          );
          expect(proof.ketQuaToanMenhDe).toBe(
            expected[index] ? 'CHUA_DU_CHUNG_CU' : 'KHONG_KHOP_DIEU_KIEN',
          );
          expect(proof.duocKetLuanNgay).toBe(false);
          if (proof.ketQuaToanMenhDe === 'KHONG_KHOP_DIEU_KIEN') no++;
          else unknown++;
        });
      }
    }
    expect(no).toBeGreaterThan(900);
    expect(unknown).toBeGreaterThan(0);
  });

  it('OUTSIDE seasonal interval is sufficient to refute combined Yi, even if officer/branch matches', () => {
    const outside = season('2026-07-15');
    expect(outside.every((item) => item.ketQuaKhoang === 'KHONG_KHOP_DIEU_KIEN')).toBe(true);
    for (let i = 0; i < 60; i++) {
      const actual = phuDinhNghiMuaVuQ11TheoNguon(outside, canChi(i), DiaChi.MUI, false);
      expect(actual.every((x) => x.ketQuaToanMenhDe === 'KHONG_KHOP_DIEU_KIEN')).toBe(true);
      expect(actual.every((x) => x.duocKetLuanNgay === false)).toBe(true);
    }
  });

  it('a changing monthly Jie never converts a midday officer FALSE into a full-day refutation', () => {
    const pair = canChi(0);
    const result = phuDinhNghiMuaVuQ11TheoNguon(syntheticInside, pair, DiaChi.DAN, true);
    expect(result.every((item) => item.dieuKienNgay !== 'KHONG_KHOP_DIEU_KIEN')).toBe(true);
    expect(result.every((item) => item.ketQuaToanMenhDe === 'CHUA_DU_CHUNG_CU')).toBe(true);
  });

  it('a stable day branch 午/申 in §63 remains a source operand, but no positive Yi verdict', () => {
    for (const branch of [DiaChi.NGO, DiaChi.THAN]) {
      const pair = { can: THIEN_CAN_THEO_THU_TU[0]!, chi: branch };
      const proof = phuDinhNghiMuaVuQ11TheoNguon(syntheticInside, pair, DiaChi.DAN, true)[0]!;
      expect(proof.dieuKienNgay).toBe('KHOP_DIEU_KIEN');
      expect(proof.ketQuaToanMenhDe).toBe('CHUA_DU_CHUNG_CU');
      expect(proof.duocKetLuanNgay).toBe(false);
    }
  });

  it('365 real days, three independent season windows and 3-zone Jie boundaries never turn into positive Yi', () => {
    let outside = 0,
      unresolved = 0;
    for (let i = 0; i < 365; i++) {
      const date = congNgayDanSu('2026-01-01', i);
      const interval = season(date);
      const month = lich.tinhChiThangTaiThoiDiem(new Date(date + 'T12:00:00+07:00'));
      const pair = lich.tinhCanChiNgay(date);
      const actual = phuDinhNghiMuaVuQ11TheoNguon(interval, pair, month, false);
      for (const row of actual) {
        expect(row.ketQuaToanMenhDe).not.toBe('KHOP_DIEU_KIEN');
        expect(row.duocKetLuanNgay).toBe(false);
        if (row.ketQuaToanMenhDe === 'KHONG_KHOP_DIEU_KIEN') outside++;
        else unresolved++;
      }
    }
    expect(outside).toBeGreaterThan(0);
    expect(unresolved).toBeGreaterThan(0);
    for (const zone of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland']) {
      for (const term of [
        TietKhi.LAP_DONG,
        TietKhi.LAP_XUAN,
        TietKhi.SUONG_GIANG,
        TietKhi.VU_THUY,
        TietKhi.LAP_HA,
      ]) {
        const date = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, term), zone);
        const witness = season(date, zone);
        const pair = lich.tinhCanChiNgay(date);
        const result = phuDinhNghiMuaVuQ11TheoNguon(witness, pair, DiaChi.DAN, true);
        expect(result.every((x) => x.duocKetLuanNgay === false)).toBe(true);
        expect(
          result.every((x) =>
            ['KHONG_KHOP_DIEU_KIEN', 'CHUA_DU_CHUNG_CU'].includes(x.ketQuaToanMenhDe),
          ),
        ).toBe(true);
      }
    }
  }, 90000);

  it('invalid/fake seasonal section IDs, order, original Yi and evidence scope fail closed', () => {
    const original = season('2026-01-15');
    const first = original[0]!;
    for (const bad of [
      original.slice(1),
      [...original].reverse(),
      [{ ...first, maMucNguon: 'Q11:SECTION_01' }, ...original.slice(1)],
      [{ ...first, cacNgayNguonHan: ['午日'] }, ...original.slice(1)],
      [{ ...first, ketQuaToanMenhDe: 'KHOP_DIEU_KIEN' as never }, ...original.slice(1)],
      [{ ...first, duocKetLuanNgay: true as never }, ...original.slice(1)],
    ]) {
      expect(() => phuDinhNghiMuaVuQ11TheoNguon(bad, canChi(0), DiaChi.DAN, false)).toThrow();
    }
  });
});
