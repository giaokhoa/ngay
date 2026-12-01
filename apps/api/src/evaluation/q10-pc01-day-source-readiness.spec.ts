import { describe, expect, it, vi } from 'vitest';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhLichService } from '../calendar/calendar.service';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { DungSuService } from '../activities/activities.service';
import { kiemTraNguonQ11TheoNgayTruocPC01 } from './q10-pc01-day-source-readiness';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { doiChieuSauKhoanNguonConLaiQ10TheoNgay } from './q10-remaining-source-day-bridges';

const solar = new TinhTietKhiService();
const lich = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const zone = 'Asia/Ho_Chi_Minh';
const day = (date: string, muiGio = zone) =>
  lapBoChungCuNguonQ10Q11TheoNgay(date, muiGio, lich, factors, rules);

describe('Q10 PC01 original-book operation order, NOT a full-day oracle', () => {
  it.each([
    ['2026-01-01', 20],
    ['2026-02-04', 0],
    ['2026-05-01', 37],
    ['2026-11-29', 37],
    ['2028-02-29', 37],
  ] as const)(
    '%s: text is 73/73 but only %i/73 Q11 daily conditions independently resolved',
    (date, verified) => {
      const b = day(date);
      const evidence = b.nguonSauKhoanConLaiQ10.pc01.trangThaiNguonTheoNgay;
      expect(evidence).toEqual(kiemTraNguonQ11TheoNgayTruocPC01(b.q11));
      expect(evidence.soMucQ11DaKhoaVanBan).toBe(73);
      expect(evidence.soMucQ11DaKhoaDieuKienTrongNgay).toBe(verified);
      expect(evidence.soMucQ11ChuaKhoaDieuKienTrongNgay).toBe(73 - verified);
      expect(evidence.mucQ11ChuaKhoaDieuKienTrongNgay).toHaveLength(73 - verified);
      expect(evidence.soMenhDeGocChuaKhoaDieuKienTrongNgay).toBeGreaterThan(0);
      expect(evidence.duDieuKienQ11DeBatDauCanQ10).toBe(false);
      expect(evidence.daKhoaCanCatHungVaNgoaiLeQ10).toBe(false);
      expect(evidence.duocQuyetDinhChuNenKy).toBe(false);
      expect(b.soLanTinhYeuToNgay).toBe(1);
      expect(b.nguonSauKhoanConLaiQ10.duocKetLuanNgay).toBe(false);
    },
  );

  it('day-changing Lập Xuân is UNKNOWN for all 73 original predicates, never falsely labeled verified absence', () => {
    const value = day('2026-02-04').nguonSauKhoanConLaiQ10.pc01.trangThaiNguonTheoNgay;
    expect(
      value.mucQ11ChuaKhoaDieuKienTrongNgay.every(
        (row) => row.trangThai === 'CHUA_DU_NGU_CANH_CA_NGAY_GIAO_TIET' && row.soMenhDeChuaKhoa > 0,
      ),
    ).toBe(true);
    expect(value.soMucQ11ChuaKhoaDieuKienTrongNgay).toBe(73);
  });

  it('no second calendar/factor pass: detailed Q11 readiness is a projection of the SAME bundle', () => {
    const spy = vi.fn((...args: Parameters<TinhYeuToNgayService['tinh']>) => factors.tinh(...args));
    const b = lapBoChungCuNguonQ10Q11TheoNgay('2026-11-29', zone, lich, { tinh: spy }, rules);
    expect(spy).toHaveBeenCalledTimes(1);
    const source = kiemTraNguonQ11TheoNgayTruocPC01(b.q11);
    expect(source).toEqual(b.nguonSauKhoanConLaiQ10.pc01.trangThaiNguonTheoNgay);
    expect(spy).toHaveBeenCalledTimes(1);
  });

  it('Q10 and Q11 witnesses must agree about month-changing Jie before even exposing PC01 source readiness', () => {
    const unstable = day('2026-02-04');
    expect(
      unstable.nguonSauKhoanConLaiQ10.pc01.trangThaiNguonTheoNgay.soMucQ11DaKhoaDieuKienTrongNgay,
    ).toBe(0);
    const stable = day('2026-11-29');
    const forgedUnstable = structuredClone(unstable);
    forgedUnstable.q10.ngay.tietKhiDoiChiThangTrongNgay = [];
    // The source bridge itself crosschecks Q10 calendar and Q11 text conditions.
    expect(() => doiChieuSauKhoanNguonConLaiQ10TheoNgay(forgedUnstable)).toThrow('Q10 PC01');
    const forgedStable = structuredClone(stable);
    forgedStable.q10.ngay.tietKhiDoiChiThangTrongNgay =
      unstable.q10.ngay.tietKhiDoiChiThangTrongNgay;
    expect(() => doiChieuSauKhoanNguonConLaiQ10TheoNgay(forgedStable)).toThrow('Q10 PC01');
  });

  it('all 73 sections reject individually forged source text, Q10/day authority and inconsistent predicate status', () => {
    const b = day('2026-11-29');
    let probes = 0;
    for (let i = 0; i < 73; i++) {
      const original = b.q11.theoMuc[i]!;
      const cert = original.chungNhanTronMenhDeNguon!;
      for (const patch of [
        { daKhoaToanBoMucQ11TrongNgay: !cert.daKhoaToanBoMucQ11TrongNgay },
        {
          trangThai:
            cert.trangThai === 'DA_KHOA_MENH_DE_TRONG_NGAY'
              ? 'CHUA_CO_ORACLE_DINH_NGAY_YEU_TO'
              : 'DA_KHOA_MENH_DE_TRONG_NGAY',
        },
        { duocKetLuanNgay: true },
        { maMucNguon: 'Q11:SECTION_74' },
        { daKhoaVanBanHaiChungBan: false },
      ]) {
        const forged = {
          ...b.q11,
          theoMuc: b.q11.theoMuc.map((x, j) =>
            j === i ? { ...original, chungNhanTronMenhDeNguon: { ...cert, ...patch } } : x,
          ),
        } as typeof b.q11;
        expect(() => kiemTraNguonQ11TheoNgayTruocPC01(forged)).toThrow('Q10 PC01');
        probes++;
      }
    }
    expect(probes).toBe(365);
    expect(() =>
      kiemTraNguonQ11TheoNgayTruocPC01({
        ...b.q11,
        theoMuc: [...b.q11.theoMuc].reverse(),
      }),
    ).toThrow('Q10 PC01');
    expect(() =>
      kiemTraNguonQ11TheoNgayTruocPC01({
        ...b.q11,
        theoMuc: b.q11.theoMuc.slice(1),
      }),
    ).toThrow('Q10 PC01');
  });
});
