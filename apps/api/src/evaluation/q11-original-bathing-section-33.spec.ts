import { describe, expect, it, vi } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { QUY_TAC_TAM_GOI } from '../activities/tam-goi-rules';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { DIA_CHI_THEO_THU_TU, DiaChi } from '../calendar/domain/earthly-branch';
import { THIEN_CAN_THEO_THU_TU } from '../calendar/domain/heavenly-stem';
import { TietKhi } from '../calendar/domain/solar-term';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { kiemTraTinhNhatQuanNguonQ10Q11 } from './q10-q11-source-consistency';
import { traChungCuHaiChieuQ11 } from './q11-dual-source-query';
import { chungNhanTronMenhDeNguonQ11 } from './q11-original-section-closure';
import { phuDinhPhucXaNgoaiKhoangNguonQ12 } from './q11-q12-fu-she-negative';
import { timChuHanChoRuleNguonQ11 } from './q11-original-lexical-proof';

const solar = new TinhTietKhiService();
const lich = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const section = DANH_MUC_73_DUNG_SU_Q11[32]!;
const tz = 'Asia/Ho_Chi_Minh';
const bundle = (date: string, zone = tz) =>
  lapBoChungCuNguonQ10Q11TheoNgay(date, zone, lich, factors, rules);
const row = (value: ReturnType<typeof bundle>) => value.q11.theoMuc[32]!;
const Yi = ['除日', '解神', '除神', '亥子日', '子日'];
const Ji = ['伏社'];
const yesNo = (x: boolean) => (x ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN');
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

describe('D4 Q11 §33 沐浴 5 Yi and 伏社 Ji NEGATIVE only off Q12 wide source envelopes', () => {
  it('exact Vietnamese T1 p853 / PDF860 and Hán WYG_011-15b, five Yi + one Ji; combined 亥子日 keeps BOTH fixed Chi', () => {
    expect(section).toMatchObject({
      so: 33,
      maMucNguon: 'Q11:SECTION_33',
      tenHan: '沐浴',
      coVerticalHienTai: true,
    });
    expect(layNguyenVanHanMucQ11(section.maMucNguon)).toMatchObject({
      tieuDeHan: '沐浴',
      trangHanMoDau: '15b',
      nenHan: '宜除日解神除神亥子日',
      kyHan: '忌伏社日',
    });
    expect(QUY_TAC_TAM_GOI).toHaveLength(6);
    const certificate = chungNhanTronMenhDeNguonQ11(section, QUY_TAC_TAM_GOI)!;
    expect(certificate).toMatchObject({
      trangViet: 853,
      trangHanMoDau: '15b',
      daKhoaVanBanHaiChungBan: true,
      soMenhDeKyGoc: 1,
      daKhoaToanBoMucQ11TrongNgay: false,
      duocKetLuanNgay: false,
    });
    expect(certificate.cacMenhDeNen.map((x) => x.chuHan)).toEqual(Yi);
    expect(certificate.cacMenhDeKy.map((x) => x.chuHan)).toEqual(Ji);
    expect(certificate.cacMenhDeKy[0]!.ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
    expect(certificate).not.toHaveProperty('ngayTot');
    for (const rule of QUY_TAC_TAM_GOI) {
      expect(rule.nguon).toHaveLength(2);
      expect(rule.nguon[0]).toMatchObject({
        loaiNguon: 'BAN_VIET',
        trang: 853,
        quyen: 11,
        tenGoc: '沐浴',
        daXacMinh: true,
      });
      expect(rule.nguon[1]).toMatchObject({
        loaiNguon: 'HAN_BAN',
        quyen: 11,
        tenGoc: '沐浴',
        daXacMinh: true,
      });
      expect(timChuHanChoRuleNguonQ11(section.maMucNguon, rule)).not.toBeNull();
    }
  });

  it('720 months×60 CanChi: Trừ day, Q5 解神, fixed Q5 除神 and literal Hợi/Tý are independent; Phục Xã stays UNKNOWN', () => {
    let hop = 0,
      ty = 0,
      fixedNguLy = 0;
    for (const month of DIA_CHI_THEO_THU_TU)
      for (let i = 0; i < 60; i++) {
        const day = { can: THIEN_CAN_THEO_THU_TU[i % 10]!, chi: DIA_CHI_THEO_THU_TU[i % 12]! };
        const yeuTo = factors.tinh({
          chiThang: month,
          canNgay: day.can,
          chiNgay: day.chi,
          dangThoVuong: false,
        });
        const cert = chungNhanTronMenhDeNguonQ11(section, QUY_TAC_TAM_GOI, {
          chiThangTheoTiet: month,
          canChiNgay: day,
          tietKhiDoiChiThangTrongNgay: [],
          yeuTo,
        })!;
        const expectedTru =
          DIA_CHI_THEO_THU_TU[(DIA_CHI_THEO_THU_TU.indexOf(month) + 1) % 12] === day.chi;
        expect(cert.cacMenhDeNen[0]!.ketQuaDieuKien).toBe(yesNo(expectedTru));
        expect(cert.cacMenhDeNen[1]!.ketQuaDieuKien).not.toBe('CHUA_DU_CHUNG_CU');
        const nguLy = day.chi === DiaChi.THAN || day.chi === DiaChi.DAU;
        expect(cert.cacMenhDeNen[2]!.ketQuaDieuKien).toBe(yesNo(nguLy));
        expect(cert.cacMenhDeNen[3]!.ketQuaDieuKien).toBe(yesNo(day.chi === DiaChi.HOI));
        expect(cert.cacMenhDeNen[4]!.ketQuaDieuKien).toBe(yesNo(day.chi === DiaChi.TY));
        expect(cert.cacMenhDeKy[0]!.ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
        expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(false);
        expect(cert.duocKetLuanNgay).toBe(false);
        if (day.chi === DiaChi.HOI) hop++;
        if (day.chi === DiaChi.TY) ty++;
        if (nguLy) fixedNguLy++;
      }
    expect(hop).toBe(60);
    expect(ty).toBe(60);
    expect(fixedNguLy).toBe(120);
  }, 20000);

  it('365 civil 2026 dates: 38 bilingual Q11 texts; Phục Xã is never inferred from Q1 during flag or missing factor', () => {
    let during = 0,
      other = 0;
    for (let i = 0; i < 365; i++) {
      const date = congNgayDanSu('2026-01-01', i),
        b = bundle(date),
        r = row(b),
        proof = r.chungNhanTronMenhDeNguon!;
      expect(b.soLanTinhYeuToNgay).toBe(1);
      expect(b.q11.theoMuc.filter((x) => x.chungNhanTronMenhDeNguon !== null)).toHaveLength(73);
      expect(r.soRuleChuaDuPhuongPhap).toBeGreaterThan(0);
      expect(proof.cacMenhDeNen).toHaveLength(5);
      expect(proof.cacMenhDeKy).toHaveLength(1);
      expect(proof.cacMenhDeKy[0]!.ketQuaDieuKien).toBe(b.phuDinhPhucXaQ12.ketQuaDieuKien);
      expect(proof.cacMenhDeKy[0]!.ketQuaDieuKien).not.toBe('KHOP_DIEU_KIEN');
      expect(proof.daKhoaToanBoMucQ11TrongNgay).toBe(
        [...proof.cacMenhDeNen, ...proof.cacMenhDeKy].every(
          (c) => c.ketQuaDieuKien !== 'CHUA_DU_CHUNG_CU',
        ),
      );
      expect(proof.duocKetLuanNgay).toBe(false);
      expect(r.daKhoaToanBoMucQ11).toBe(false);
      if (b.thoVuong.dangThoVuong) during++;
      else other++;
    }
    expect(during).toBeGreaterThan(0);
    expect(other).toBeGreaterThan(0);
  }, 90000);

  it('all 12 changing-month Jie ×3 zones: fixed branches/Q5 除神 proven, monthly conditions UNKNOWN, 伏社 source-negative only outside Fu on non-Mậu', () => {
    for (const zone of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland'])
      for (const term of jie) {
        const date = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, term), zone),
          b = bundle(date, zone);
        const proof = row(b).chungNhanTronMenhDeNguon!;
        expect(b.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(term);
        expect(
          proof.cacMenhDeNen.slice(0, 2).every((x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU'),
        ).toBe(true);
        const chi = lich.tinhCanChiNgay(date).chi;
        expect(proof.cacMenhDeNen[2]!.ketQuaDieuKien).toBe(
          yesNo(chi === DiaChi.THAN || chi === DiaChi.DAU),
        );
        expect(proof.cacMenhDeNen[3]!.ketQuaDieuKien).toBe(yesNo(chi === DiaChi.HOI));
        expect(proof.cacMenhDeNen[4]!.ketQuaDieuKien).toBe(yesNo(chi === DiaChi.TY));
        expect(proof.cacMenhDeKy[0]!.ketQuaDieuKien).toBe(b.phuDinhPhucXaQ12.ketQuaDieuKien);
        expect(proof.cacMenhDeKy[0]!.ketQuaDieuKien).not.toBe('KHOP_DIEU_KIEN');
        expect(proof.duocKetLuanNgay).toBe(false);
      }
  }, 20000);

  it('29 two-way days preserve one source certificate with one factor pass and no Q10 full-day selection', () => {
    const dates = Array.from({ length: 29 }, (_, i) => congNgayDanSu('2026-11-01', i));
    const spy = vi.fn((ctx: Parameters<TinhYeuToNgayService['tinh']>[0]) => factors.tinh(ctx));
    const both = traChungCuHaiChieuQ11(
      dates,
      tz,
      { lich, yeuTo: { tinh: spy }, quyTac: rules },
      section.maMucNguon,
    );
    expect(spy).toHaveBeenCalledTimes(dates.length);
    for (let i = 0; i < dates.length; i++) {
      const cert = both.theoViec!.chungNhanNguonQ11TheoNgay[i]!.chungNhan!;
      expect(both.theoViec!.chiTietChungCuTheoNgay[i]!.mucNguon.chungNhanTronMenhDeNguon).toBe(
        cert,
      );
      expect(cert.cacMenhDeKy[0]!.ketQuaDieuKien).toBe(
        phuDinhPhucXaNgoaiKhoangNguonQ12(dates[i]!, tz, lich).ketQuaDieuKien,
      );
      expect(cert.duocKetLuanNgay).toBe(false);
      expect(both.theoViec!.ngayChuaDuChungCuKetLuan).toContain(dates[i]);
    }
  }, 20000);

  it('tampering with original source, missing Phục/Xã, invented Ky or forged all-day source passes fail closed', () => {
    expect(() => chungNhanTronMenhDeNguonQ11(section, QUY_TAC_TAM_GOI.slice(0, 5))).toThrow();
    const fake = structuredClone(QUY_TAC_TAM_GOI);
    fake[5]!.nguon[0]!.trang = 852;
    expect(() => chungNhanTronMenhDeNguonQ11(section, fake)).toThrow();
    expect(() =>
      chungNhanTronMenhDeNguonQ11({ ...section, tenHan: '偽沐浴' }, QUY_TAC_TAM_GOI),
    ).toThrow();
    const date = '2026-11-29',
      b = bundle(date),
      pair = lich.tinhCanChiNgay(date),
      factorsForDay = factors.tinh({
        chiThang: b.q10.ngay.chiThangTaiGiuaNgay,
        canNgay: pair.can,
        chiNgay: pair.chi,
        dangThoVuong: b.thoVuong.dangThoVuong,
      });
    expect(b.phuDinhPhucXaQ12.ketQuaDieuKien).toBe('KHONG_KHOP_DIEU_KIEN');
    const bothForged = structuredClone(b);
    Object.assign(bothForged.phuDinhPhucXaQ12, { ketQuaDieuKien: 'CHUA_DU_CHUNG_CU' });
    bothForged.q11.theoMuc[32]!.chungNhanTronMenhDeNguon!.cacMenhDeKy[0]!.ketQuaDieuKien =
      'CHUA_DU_CHUNG_CU';
    expect(() => kiemTraTinhNhatQuanNguonQ10Q11(bothForged, pair, factorsForDay, lich)).toThrow();
    for (const poison of [
      (x: ReturnType<typeof bundle>) => {
        x.q11.theoMuc[32]!.chungNhanTronMenhDeNguon!.cacMenhDeKy[0]!.ketQuaDieuKien =
          'KHOP_DIEU_KIEN';
      },
      (x: ReturnType<typeof bundle>) => {
        Object.assign(x.q11.theoMuc[32]!.chungNhanTronMenhDeNguon!, {
          daKhoaToanBoMucQ11TrongNgay:
            !x.q11.theoMuc[32]!.chungNhanTronMenhDeNguon!.daKhoaToanBoMucQ11TrongNgay,
        });
      },
      (x: ReturnType<typeof bundle>) => {
        Object.assign(x.q11.theoMuc[32]!.chungNhanTronMenhDeNguon!, { duocKetLuanNgay: true });
      },
    ]) {
      const copy = structuredClone(b);
      poison(copy);
      expect(() => kiemTraTinhNhatQuanNguonQ10Q11(copy, pair, factorsForDay, lich)).toThrow();
    }
  });
});
