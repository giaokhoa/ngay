import { describe, expect, it, vi } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { QUY_TAC_DAT_COI_XAY_GIA } from '../activities/dat-coi-xay-gia-rules';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { DIA_CHI_THEO_THU_TU, DiaChi } from '../calendar/domain/earthly-branch';
import { THIEN_CAN_THEO_THU_TU } from '../calendar/domain/heavenly-stem';
import { TietKhi } from '../calendar/domain/solar-term';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { MaYeuTo } from '../factors/domain/factor-code';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { kiemTraTinhNhatQuanNguonQ10Q11 } from './q10-q11-source-consistency';
import { traChungCuHaiChieuQ11 } from './q11-dual-source-query';
import { chungNhanTronMenhDeNguonQ11 } from './q11-original-section-closure';
import { layDauHieuNguPhapHanMucQ11 } from './q11-original-grammar-ledger';

const solar = new TinhTietKhiService();
const lich = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const section = DANH_MUC_73_DUNG_SU_Q11[56]!;
const tz = 'Asia/Ho_Chi_Minh';
const bundle = (d: string, z = tz) => lapBoChungCuNguonQ10Q11TheoNgay(d, z, lich, factors, rules);
const row = (b: ReturnType<typeof bundle>) => b.q11.theoMuc[56]!;
const trueIf = (ok: boolean) => (ok ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN');
const ji = [
  '土府',
  '月破',
  '劫煞',
  '災煞',
  '月煞',
  '月刑',
  '月厭',
  '四廢',
  '土符',
  '地囊',
  '土王用事後',
];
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
];
// Q6 三合, Việt T1 p476: exactly TWO day branches for each month branch.
// This is independent of the factor-service lookup or Trực 開.
const Q6_TAM_HOP: Readonly<Record<DiaChi, readonly [DiaChi, DiaChi]>> = {
  [DiaChi.DAN]: [DiaChi.NGO, DiaChi.TUAT],
  [DiaChi.MAO]: [DiaChi.MUI, DiaChi.HOI],
  [DiaChi.THIN]: [DiaChi.TY, DiaChi.THAN],
  [DiaChi.TI]: [DiaChi.SUU, DiaChi.DAU],
  [DiaChi.NGO]: [DiaChi.DAN, DiaChi.TUAT],
  [DiaChi.MUI]: [DiaChi.MAO, DiaChi.HOI],
  [DiaChi.THAN]: [DiaChi.TY, DiaChi.THIN],
  [DiaChi.DAU]: [DiaChi.SUU, DiaChi.TI],
  [DiaChi.TUAT]: [DiaChi.DAN, DiaChi.NGO],
  [DiaChi.HOI]: [DiaChi.MAO, DiaChi.MUI],
  [DiaChi.TY]: [DiaChi.THIN, DiaChi.THAN],
  [DiaChi.SUU]: [DiaChi.TI, DiaChi.DAU],
};

describe('D4 Q11 §57 安碓磑 Đặt cối xay, giã: 2 original Yi + 11 Ji, AFTER Thổ Vượng UNKNOWN', () => {
  it('exact Việt p859/PDF866 and Hán WYG_011-22a, two Yi / eleven Ji and strict Q11 bilingual legacy provenance', () => {
    expect(section).toMatchObject({
      so: 57,
      maMucNguon: 'Q11:SECTION_57',
      tenHan: '安碓磑',
      coVerticalHienTai: true,
    });
    expect(layNguyenVanHanMucQ11(section.maMucNguon)).toMatchObject({
      tieuDeHan: '安碓磑',
      trangHanMoDau: '22a',
      nenHan: '宜三合開日',
      kyHan: '忌土府月破劫煞災煞月煞月刑月厭四廢土符地囊土王用事後',
    });
    expect(QUY_TAC_DAT_COI_XAY_GIA).toHaveLength(13);
    for (const rule of QUY_TAC_DAT_COI_XAY_GIA) {
      expect(rule.nguon).toHaveLength(2);
      expect(rule.nguon[0]).toMatchObject({
        loaiNguon: 'BAN_VIET',
        quyen: 11,
        trang: 859,
        tenGoc: '安碓磑',
        daXacMinh: true,
      });
      expect(rule.nguon[1]).toMatchObject({
        loaiNguon: 'HAN_BAN',
        quyen: 11,
        tenGoc: '安碓磑',
        daXacMinh: true,
      });
    }
    expect(layDauHieuNguPhapHanMucQ11(section.maMucNguon)?.dauHieu).toContainEqual(
      expect.objectContaining({ loai: 'SAU_THO_VUONG', phia: 'JI', chuHanNguon: '土王用事後' }),
    );
    const cert = chungNhanTronMenhDeNguonQ11(section, QUY_TAC_DAT_COI_XAY_GIA)!;
    expect(cert).toMatchObject({
      trangViet: 859,
      trangHanMoDau: '22a',
      daKhoaVanBanHaiChungBan: true,
      soMenhDeKyGoc: 11,
      daKhoaToanBoMucQ11TrongNgay: false,
      duocKetLuanNgay: false,
    });
    expect(cert.cacMenhDeNen.map((x) => x.chuHan)).toEqual(['三合', '開日']);
    expect(cert.cacMenhDeKy.map((x) => x.chuHan)).toEqual(ji);
    expect(cert.cacMenhDeKy[10]!.ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
    expect(cert).not.toHaveProperty('ngayTot');
  });

  it('720 month×60 CanChi: Q6 三合 original two positions, Q4 開 Trực, ten source-backed Ji and AFTER never matched', () => {
    let totalTriads = 0,
      totalKhai = 0,
      otherJi = 0;
    for (const month of DIA_CHI_THEO_THU_TU)
      for (let i = 0; i < 60; i++) {
        const pair = { can: THIEN_CAN_THEO_THU_TU[i % 10]!, chi: DIA_CHI_THEO_THU_TU[i % 12]! };
        const sourceFactors = factors.tinh({
          chiThang: month,
          canNgay: pair.can,
          chiNgay: pair.chi,
          dangThoVuong: false,
        });
        const cert = chungNhanTronMenhDeNguonQ11(section, QUY_TAC_DAT_COI_XAY_GIA, {
          chiThangTheoTiet: month,
          canChiNgay: pair,
          tietKhiDoiChiThangTrongNgay: [],
          yeuTo: sourceFactors,
        })!;
        const triad = Q6_TAM_HOP[month].includes(pair.chi);
        const kai =
          DIA_CHI_THEO_THU_TU[(DIA_CHI_THEO_THU_TU.indexOf(month) + 10) % 12] === pair.chi;
        expect(cert.cacMenhDeNen[0]!.ketQuaDieuKien).toBe(trueIf(triad));
        expect(cert.cacMenhDeNen[1]!.ketQuaDieuKien).toBe(trueIf(kai));
        expect(
          cert.cacMenhDeKy.slice(0, 10).every((x) => x.ketQuaDieuKien !== 'CHUA_DU_CHUNG_CU'),
        ).toBe(true);
        expect(cert.cacMenhDeKy[10]!.ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
        expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(false);
        expect(cert.duocKetLuanNgay).toBe(false);
        if (triad) totalTriads++;
        if (kai) totalKhai++;
        if (cert.cacMenhDeKy.slice(0, 10).some((x) => x.ketQuaDieuKien === 'KHOP_DIEU_KIEN'))
          otherJi++;
      }
    expect(totalTriads).toBe(120);
    expect(totalKhai).toBe(60);
    expect(otherJi).toBeGreaterThan(0);
  }, 20000);

  it('365 actual 2026 dates: 41 original Q11 text contracts, one factor pass/day, DURING Q1 is not AFTER Q11', () => {
    let during = 0,
      outside = 0;
    for (let i = 0; i < 365; i++) {
      const date = congNgayDanSu('2026-01-01', i),
        b = bundle(date),
        r = row(b),
        cert = r.chungNhanTronMenhDeNguon!;
      expect(b.soLanTinhYeuToNgay).toBe(1);
      expect(b.q11.theoMuc.filter((x) => x.chungNhanTronMenhDeNguon !== null)).toHaveLength(62);
      expect(cert.cacMenhDeNen).toHaveLength(2);
      expect(cert.cacMenhDeKy.map((x) => x.chuHan)).toEqual(ji);
      expect(cert.cacMenhDeKy[10]!.ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
      expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(false);
      expect(cert.duocKetLuanNgay).toBe(false);
      expect(r.daKhoaToanBoMucQ11).toBe(false);
      expect(r.kyCoChungCu.some((x) => x.loaiDieuKien === 'THO_VUONG')).toBe(false);
      if (b.thoVuong.dangThoVuong) during++;
      else outside++;
    }
    expect(during).toBeGreaterThan(0);
    expect(outside).toBeGreaterThan(0);
  }, 20000);

  it('36 month-changing Jie across three IANA zones: no single mid-day factor grants whole-civil-day permission', () => {
    for (const zone of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland'])
      for (const term of jie) {
        const date = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, term), zone),
          b = bundle(date, zone);
        const cert = row(b).chungNhanTronMenhDeNguon!;
        expect(b.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(term);
        expect(cert.cacMenhDeNen.every((x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU')).toBe(true);
        expect(cert.cacMenhDeKy.every((x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU')).toBe(true);
        expect(cert.duocKetLuanNgay).toBe(false);
      }
  }, 20000);

  it('29 bidirectional date/work searches reuse exactly one original-source certificate and one factor pass/day', () => {
    const dates = Array.from({ length: 29 }, (_, i) => congNgayDanSu('2026-11-01', i));
    const spy = vi.fn((ctx: Parameters<TinhYeuToNgayService['tinh']>[0]) => factors.tinh(ctx));
    const dual = traChungCuHaiChieuQ11(
      dates,
      tz,
      { lich, yeuTo: { tinh: spy }, quyTac: rules },
      section.maMucNguon,
    );
    expect(spy).toHaveBeenCalledTimes(dates.length);
    expect(dual.theoViec?.chungNhanNguonQ11TheoNgay).toHaveLength(29);
    for (let i = 0; i < dates.length; i++) {
      const cert = dual.theoViec!.chungNhanNguonQ11TheoNgay[i]!.chungNhan!;
      expect(dual.theoViec!.chiTietChungCuTheoNgay[i]!.mucNguon.chungNhanTronMenhDeNguon).toBe(
        cert,
      );
      expect(cert.cacMenhDeKy[10]!.ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
      expect(cert.duocKetLuanNgay).toBe(false);
      expect(dual.theoViec!.ngayChuaDuChungCuKetLuan).toContain(dates[i]);
    }
  }, 20000);

  it('falsified Hán title, incomplete Ji set, swapped Q4 土府 with Q6 土符 and forced AFTER Ji/day verdict fail closed', () => {
    expect(() =>
      chungNhanTronMenhDeNguonQ11({ ...section, tenHan: '假安碓磑' }, QUY_TAC_DAT_COI_XAY_GIA),
    ).toThrow();
    expect(() =>
      chungNhanTronMenhDeNguonQ11(section, QUY_TAC_DAT_COI_XAY_GIA.slice(0, 12)),
    ).toThrow();
    const fake = structuredClone(QUY_TAC_DAT_COI_XAY_GIA);
    fake[2]!.dieuKien = { loai: 'YEU_TO', ma: MaYeuTo.THO_PHU_TIN };
    expect(() => chungNhanTronMenhDeNguonQ11(section, fake)).toThrow();
    const d = '2026-11-29',
      b = bundle(d),
      pair = lich.tinhCanChiNgay(d),
      src = factors.tinh({
        chiThang: b.q10.ngay.chiThangTaiGiuaNgay,
        canNgay: pair.can,
        chiNgay: pair.chi,
        dangThoVuong: b.thoVuong.dangThoVuong,
      });
    for (const poison of [
      (x: ReturnType<typeof bundle>) => {
        x.q11.theoMuc[56]!.chungNhanTronMenhDeNguon!.cacMenhDeKy[10]!.ketQuaDieuKien =
          'KHOP_DIEU_KIEN';
      },
      (x: ReturnType<typeof bundle>) => {
        Object.assign(x.q11.theoMuc[56]!.chungNhanTronMenhDeNguon!, {
          daKhoaToanBoMucQ11TrongNgay: true,
        });
      },
      (x: ReturnType<typeof bundle>) => {
        Object.assign(x.q11.theoMuc[56]!.chungNhanTronMenhDeNguon!, { duocKetLuanNgay: true });
      },
    ]) {
      const copy = structuredClone(b);
      poison(copy);
      expect(() => kiemTraTinhNhatQuanNguonQ10Q11(copy, pair, src, lich)).toThrow();
    }
  });
});
