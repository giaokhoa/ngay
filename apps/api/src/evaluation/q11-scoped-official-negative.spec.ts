import { describe, expect, it, vi } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { DIA_CHI_THEO_THU_TU, DiaChi } from '../calendar/domain/earthly-branch';
import { THIEN_CAN_THEO_THU_TU } from '../calendar/domain/heavenly-stem';
import { TietKhi } from '../calendar/domain/solar-term';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { kiemTraTinhNhatQuanNguonQ10Q11 } from './q10-q11-source-consistency';
import { traChungCuHaiChieuQ11 } from './q11-dual-source-query';
import { chungNhanTronMenhDeNguonQ11 } from './q11-original-section-closure';
import { layCauNguonCoPhamViQ11 } from './q11-source-proposition';

const solar = new TinhTietKhiService();
const lich = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const tz = 'Asia/Ho_Chi_Minh';
const bundle = (date: string, zone = tz) =>
  lapBoChungCuNguonQ10Q11TheoNgay(date, zone, lich, factors, rules);
const section = DANH_MUC_73_DUNG_SU_Q11[7]!;
const unknown = 'CHUA_DU_CHUNG_CU';
const falseResult = 'KHONG_KHOP_DIEU_KIEN';

// ORIGINAL Q5 author-corrected seasonal table, independently read from
// Vietnamese canonical Tập I printed p429/PDF436 and Hán WYG_005-34b..37b.
// Never use the old 守日 春酉夏子秋卯冬午, or swap 官日 with 王日.
const VI_TRI_BA_NGAY_Q5: Readonly<Record<DiaChi, readonly [DiaChi, DiaChi, DiaChi]>> = {
  [DiaChi.DAN]: [DiaChi.MAO, DiaChi.THIN, DiaChi.TI],
  [DiaChi.MAO]: [DiaChi.MAO, DiaChi.THIN, DiaChi.TI],
  [DiaChi.THIN]: [DiaChi.MAO, DiaChi.THIN, DiaChi.TI],
  [DiaChi.TI]: [DiaChi.NGO, DiaChi.MUI, DiaChi.THAN],
  [DiaChi.NGO]: [DiaChi.NGO, DiaChi.MUI, DiaChi.THAN],
  [DiaChi.MUI]: [DiaChi.NGO, DiaChi.MUI, DiaChi.THAN],
  [DiaChi.THAN]: [DiaChi.DAU, DiaChi.TUAT, DiaChi.HOI],
  [DiaChi.DAU]: [DiaChi.DAU, DiaChi.TUAT, DiaChi.HOI],
  [DiaChi.TUAT]: [DiaChi.DAU, DiaChi.TUAT, DiaChi.HOI],
  [DiaChi.HOI]: [DiaChi.TY, DiaChi.SUU, DiaChi.DAN],
  [DiaChi.TY]: [DiaChi.TY, DiaChi.SUU, DiaChi.DAN],
  [DiaChi.SUU]: [DiaChi.TY, DiaChi.SUU, DiaChi.DAN],
};

function expectedOfficial(month: DiaChi, day: DiaChi, stable: boolean) {
  return stable && !VI_TRI_BA_NGAY_Q5[month].includes(day) ? falseResult : unknown;
}

const jie = [
  TietKhi.LAP_XUAN,
  TietKhi.KINH_TRAP,
  TietKhi.THANH_MINH,
  TietKhi.LAP_HA,
  TietKhi.MANG_CHUNG,
  TietKhi.TIEU_THU,
  TietKhi.LAP_THU,
  TietKhi.BACH_LO,
  TietKhi.HAN_LO,
  TietKhi.LAP_DONG,
  TietKhi.DAI_TUYET,
  TietKhi.TIEU_HAN,
] as const;

describe('Q11 §8 scoped 官日守日相日止宜襲爵受封: original source NEGATIVE only', () => {
  it('direct Hán–Việt source restricts Yi to investiture, and ordinary root Yi is never injected', () => {
    const original = layNguyenVanHanMucQ11('Q11:SECTION_08')!;
    expect(original.trangHanMoDau).toBe('8a');
    expect(original.nenHan).toContain('官日守日相日止宜襲爵受封');
    const scopes = layCauNguonCoPhamViQ11(section.maMucNguon);
    expect(scopes).toHaveLength(1);
    expect(scopes[0]).toMatchObject({
      chuHanNguon: '止宜襲爵受封',
      tenViecConHan: '襲爵受封',
      phiaVanBanHan: 'YI',
    });
    const direct = chungNhanTronMenhDeNguonQ11(section, [])!;
    expect(direct.trangViet).toBe(846);
    expect(direct.cacMenhDeNen).toHaveLength(15);
    expect(direct.cacMenhDeNen.at(-1)!.chuHan).toBe('官日守日相日止宜襲爵受封');
    expect(direct.cacMenhDeNen.at(-1)!.ketQuaDieuKien).toBe(unknown);
    expect(direct.duocKetLuanNgay).toBe(false);
  });

  it('12 months×60 CanChi compare independently to THREE distinct Q5 seasonal positions, never grant the scoped Yi', () => {
    let provedAbsent = 0;
    let sourceUnknown = 0;
    for (const month of DIA_CHI_THEO_THU_TU) {
      for (let i = 0; i < 60; i++) {
        const pair = {
          can: THIEN_CAN_THEO_THU_TU[i % 10]!,
          chi: DIA_CHI_THEO_THU_TU[i % 12]!,
        };
        const proof = chungNhanTronMenhDeNguonQ11(section, [], {
          chiThangTheoTiet: month,
          canChiNgay: pair,
          tietKhiDoiChiThangTrongNgay: [],
          yeuTo: factors.tinh({
            chiThang: month,
            canNgay: pair.can,
            chiNgay: pair.chi,
            dangThoVuong: false,
          }),
        })!;
        const expected = expectedOfficial(month, pair.chi, true);
        expect(proof.cacMenhDeNen.at(-1)!.ketQuaDieuKien).toBe(expected);
        expect(proof.cacMenhDeNen.at(-1)!.ketQuaDieuKien).not.toBe('KHOP_DIEU_KIEN');
        expect(proof.duocKetLuanNgay).toBe(false);
        if (expected === falseResult) provedAbsent++;
        else sourceUnknown++;
      }
    }
    expect(provedAbsent).toBe(540);
    expect(sourceUnknown).toBe(180);
    expect(VI_TRI_BA_NGAY_Q5[DiaChi.DAN]).toEqual([DiaChi.MAO, DiaChi.THIN, DiaChi.TI]);
    expect(VI_TRI_BA_NGAY_Q5[DiaChi.HOI]).toEqual([DiaChi.TY, DiaChi.SUU, DiaChi.DAN]);
    // Rejected old 守日 Spring 酉 is absent, while corrected Spring 辰 is present.
    expect(expectedOfficial(DiaChi.DAN, DiaChi.DAU, true)).toBe(falseResult);
    expect(expectedOfficial(DiaChi.DAN, DiaChi.THIN, true)).toBe(unknown);
  }, 45000);

  it('365 civil days: one shared factor pass, scoped leaf FALSE only when all Q5 positions absent', () => {
    let noMembership = 0;
    let possibleMember = 0;
    for (let i = 0; i < 365; i++) {
      const day = congNgayDanSu('2026-01-01', i);
      const b = bundle(day);
      const canChi = lich.tinhCanChiNgay(day);
      const stable = b.q10.ngay.tietKhiDoiChiThangTrongNgay.length === 0;
      const expected = expectedOfficial(b.q10.ngay.chiThangTaiGiuaNgay, canChi.chi, stable);
      const certificate = b.q11.theoMuc[7]!.chungNhanTronMenhDeNguon!;
      expect(certificate.cacMenhDeNen.at(-1)!.ketQuaDieuKien).toBe(expected);
      expect(certificate.cacMenhDeNen.at(-1)!.ketQuaDieuKien).not.toBe('KHOP_DIEU_KIEN');
      expect(certificate.duocKetLuanNgay).toBe(false);
      expect(b.soLanTinhYeuToNgay).toBe(1);
      expect(b.phamVi).toBe('D4_SOURCE_EVIDENCE_ONLY_NO_Q10_BALANCE_OR_DATE_VERDICT');
      if (expected === falseResult) noMembership++;
      else possibleMember++;
    }
    expect(noMembership).toBeGreaterThan(200);
    expect(possibleMember).toBeGreaterThan(10);
  }, 90000);

  it('12 Jie×3 zones retain UNKNOWN even if the local-day Chi is not a named Q5 official position', () => {
    for (const zone of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland'])
      for (const term of jie) {
        const date = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, term), zone);
        const b = bundle(date, zone);
        expect(b.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(term);
        const scoped = b.q11.theoMuc[7]!.chungNhanTronMenhDeNguon!.cacMenhDeNen.at(-1)!;
        expect(scoped.ketQuaDieuKien).toBe(unknown);
        expect(b.phamVi).toBe('D4_SOURCE_EVIDENCE_ONLY_NO_Q10_BALANCE_OR_DATE_VERDICT');
      }
  }, 45000);

  it('29 bidirectional date↔activity queries share same certificate and EXACTLY one factor pass per day', () => {
    const dates = Array.from({ length: 29 }, (_, i) => congNgayDanSu('2026-11-01', i));
    const spy = vi.fn((input: Parameters<TinhYeuToNgayService['tinh']>[0]) => factors.tinh(input));
    const pair = traChungCuHaiChieuQ11(
      dates,
      tz,
      { lich, yeuTo: { tinh: spy }, quyTac: rules },
      'Q11:SECTION_08',
    );
    expect(spy).toHaveBeenCalledTimes(dates.length);
    for (let i = 0; i < dates.length; i++) {
      const day = dates[i]!;
      const evidence = pair.theoNgay[i]!.chiTietMucCoMenhDePhamVi.find(
        (row) => row.maMucNguon === 'Q11:SECTION_08',
      );
      const cert = pair.theoViec!.chungNhanNguonQ11TheoNgay[i]!.chungNhan!;
      expect(evidence?.chungNhanTronMenhDeNguon).toBe(cert);
      expect(['KHONG_KHOP_DIEU_KIEN', unknown]).toContain(cert.cacMenhDeNen.at(-1)!.ketQuaDieuKien);
      expect(pair.theoViec!.ngayChuaDuChungCuKetLuan).toContain(day);
      expect(cert.duocKetLuanNgay).toBe(false);
    }
  }, 45000);

  it('29/11/2026 false scoped Yi cannot be raised TRUE, deleted, or converted to all-day selection', () => {
    const date = '2026-11-29';
    const b = bundle(date);
    const pair = lich.tinhCanChiNgay(date);
    const sourceFactors = factors.tinh({
      chiThang: b.q10.ngay.chiThangTaiGiuaNgay,
      canNgay: pair.can,
      chiNgay: pair.chi,
      dangThoVuong: b.thoVuong.dangThoVuong,
    });
    const cert = b.q11.theoMuc[7]!.chungNhanTronMenhDeNguon!;
    expect(cert.cacMenhDeNen.at(-1)!.ketQuaDieuKien).toBe(falseResult);
    expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(true);
    expect(cert.duocKetLuanNgay).toBe(false);
    expect(() => kiemTraTinhNhatQuanNguonQ10Q11(b, pair, sourceFactors, lich)).not.toThrow();
    for (const forgedResult of ['KHOP_DIEU_KIEN', unknown] as const) {
      const forged = structuredClone(b);
      forged.q11.theoMuc[7]!.chungNhanTronMenhDeNguon!.cacMenhDeNen.at(-1)!.ketQuaDieuKien =
        forgedResult;
      expect(() => kiemTraTinhNhatQuanNguonQ10Q11(forged, pair, sourceFactors, lich)).toThrow();
    }
    const bogusVerdict = structuredClone(b);
    Object.assign(bogusVerdict.q11.theoMuc[7]!.chungNhanTronMenhDeNguon!, {
      duocKetLuanNgay: true,
    });
    expect(() => kiemTraTinhNhatQuanNguonQ10Q11(bogusVerdict, pair, sourceFactors, lich)).toThrow();
  });
});
