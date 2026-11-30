import { describe, expect, it, vi } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { QUY_TAC_CAI_TANG_KHAI_TOAN } from '../activities/cai-tang-khai-toan-rules';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { DIA_CHI_THEO_THU_TU, DiaChi } from '../calendar/domain/earthly-branch';
import { THIEN_CAN_THEO_THU_TU, ThienCan } from '../calendar/domain/heavenly-stem';
import { ThapNhiTruc } from '../calendar/domain/twelve-officer';
import { tinhThapNhiTruc } from '../calendar/twelve-officer';
import { TietKhi } from '../calendar/domain/solar-term';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { DINH_NGHIA_O_PHE_DOI } from '../factors/an-tang-factor-definitions';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { kiemTraTinhNhatQuanNguonQ10Q11 } from './q10-q11-source-consistency';
import { traChungCuHaiChieuQ11 } from './q11-dual-source-query';
import { chungNhanTronMenhDeNguonQ11 } from './q11-original-section-closure';
import { timChuHanChoRuleNguonQ11 } from './q11-original-lexical-proof';

const solar = new TinhTietKhiService();
const lich = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const zone = 'Asia/Ho_Chi_Minh';
const sec = DANH_MUC_73_DUNG_SU_Q11[72]!;
const bundle = (d: string, z = zone) => lapBoChungCuNguonQ10Q11TheoNgay(d, z, lich, factors, rules);
const row = (b: ReturnType<typeof bundle>) => b.q11.theoMuc[72]!;
const truth = (x: boolean) => (x ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN');
const unknown = 'CHUA_DU_CHUNG_CU';
const yi = ['鳴吠對'];
const ji = [
  '月建',
  '月破',
  '平日',
  '收日',
  '劫煞',
  '災煞',
  '月煞',
  '月刑',
  '月害',
  '月厭',
  '四廢',
  '五墓',
  '復日',
  '重日',
];
const hanyi = '宜鳴吠對';
const hanji = '忌月建月破平日收日劫煞災煞月煞月刑月害月厭四廢五墓復日重日';
const canPhucNhat = [
  ThienCan.QUY,
  ThienCan.KY,
  ThienCan.GIAP,
  ThienCan.AT,
  ThienCan.MAU,
  ThienCan.BINH,
  ThienCan.DINH,
  ThienCan.KY,
  ThienCan.CANH,
  ThienCan.TAN,
  ThienCan.MAU,
  ThienCan.NHAM,
];
const sourceOPhFeDoi = new Set([
  'BINH:TY',
  'CANH:TY',
  'NHAM:TY',
  'GIAP:DAN',
  'BINH:DAN',
  'CANH:DAN',
  'NHAM:DAN',
  'AT:MAO',
  'DINH:MAO',
  'TAN:MAO',
  'QUY:MAO',
]);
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

describe('D4 Q11 §73 啓攢 Cải táng (Khai toản): one 鳴吠對 Yi / 14 exact Ji; 11 Q5 corrected days', () => {
  it('pins exact Hán WYG_011-26a and Việt I p862/PDF869, 1 original Yi and 14 Ji, not funeral §72 or earthwork §71', () => {
    expect(sec).toMatchObject({
      so: 73,
      maMucNguon: 'Q11:SECTION_73',
      tieuDeHan: '啓攢',
      tenHan: '啓攢',
      trangHanMoDau: '26a',
      coVerticalHienTai: true,
    });
    expect(layNguyenVanHanMucQ11(sec.maMucNguon)).toMatchObject({
      tieuDeHan: '啓攢',
      trangHanMoDau: '26a',
      nenHan: hanyi,
      kyHan: hanji,
    });
    expect(QUY_TAC_CAI_TANG_KHAI_TOAN).toHaveLength(15);
    for (const r of QUY_TAC_CAI_TANG_KHAI_TOAN) {
      expect(timChuHanChoRuleNguonQ11(sec.maMucNguon, r)).not.toBeNull();
      expect(r.nguon).toHaveLength(2);
      expect(r.nguon[0]).toMatchObject({
        loaiNguon: 'BAN_VIET',
        quyen: 11,
        tap: 1,
        trang: 862,
        tenGoc: '啓攢',
        daXacMinh: true,
      });
      expect(r.nguon[1]).toMatchObject({
        loaiNguon: 'HAN_BAN',
        quyen: 11,
        tenGoc: '啓攢',
        daXacMinh: true,
      });
      expect(r.nguon[1]?.ghiChu).toContain('WYG_011-26a');
    }
    const cert = chungNhanTronMenhDeNguonQ11(sec, QUY_TAC_CAI_TANG_KHAI_TOAN)!;
    expect(cert).toMatchObject({
      maMucNguon: 'Q11:SECTION_73',
      trangViet: 862,
      trangHanMoDau: '26a',
      chuHanNen: hanyi,
      chuHanKy: hanji,
      soMenhDeKyGoc: 14,
      daKhoaVanBanHaiChungBan: true,
      daKhoaToanBoMucQ11TrongNgay: false,
      duocKetLuanNgay: false,
    });
    expect(cert.cacMenhDeNen.map((x) => x.chuHan)).toEqual(yi);
    expect(cert.cacMenhDeKy.map((x) => x.chuHan)).toEqual(ji);
    expect(ji.slice(-2)).toEqual(['復日', '重日']);
    expect(cert).not.toHaveProperty('ngayTot');
  });

  it('Q5 original corrected 立成 鳴吠對 = 11 CanChi exact; never old 10-day lists or distinct 鳴吠 13-day table', () => {
    const original = DINH_NGHIA_O_PHE_DOI;
    expect(original.canChiNgay).toHaveLength(11);
    expect(new Set(original.canChiNgay.map((x) => x.can + ':' + x.chi))).toEqual(sourceOPhFeDoi);
    expect(original.nguon).toHaveLength(2);
    expect(original.nguon).toContainEqual(
      expect.objectContaining({
        loaiNguon: 'BAN_VIET',
        quyen: 5,
        tap: 1,
        trang: 470,
        tenGoc: '鳴吠對',
        daXacMinh: true,
      }),
    );
    expect(original.nguon).toContainEqual(
      expect.objectContaining({
        loaiNguon: 'HAN_BAN',
        quyen: 5,
        tenGoc: '鳴吠對',
        daXacMinh: true,
      }),
    );
    expect(sourceOPhFeDoi.has('GIAP:TY')).toBe(false);
    expect(sourceOPhFeDoi.has('GIAP:NGO')).toBe(false);
    expect(sourceOPhFeDoi.has('CANH:DAN')).toBe(true);
  });

  it('720 month×60 CanChi: Q5 鳴吠對 132 source Yi, 復日 72 month-stem, 重日 120 Chi fixed, Q4/Q20 original Ji', () => {
    let oPhe = 0,
      phuc = 0,
      trong = 0;
    for (const month of DIA_CHI_THEO_THU_TU)
      for (let i = 0; i < 60; i++) {
        const pair = { can: THIEN_CAN_THEO_THU_TU[i % 10]!, chi: DIA_CHI_THEO_THU_TU[i % 12]! };
        const facts = factors.tinh({
          chiThang: month,
          canNgay: pair.can,
          chiNgay: pair.chi,
          dangThoVuong: false,
        });
        const cert = chungNhanTronMenhDeNguonQ11(sec, QUY_TAC_CAI_TANG_KHAI_TOAN, {
          chiThangTheoTiet: month,
          canChiNgay: pair,
          tietKhiDoiChiThangTrongNgay: [],
          yeuTo: facts,
        })!;
        const k = (name: string) => cert.cacMenhDeKy.find((x) => x.chuHan === name)!.ketQuaDieuKien;
        const sourceMatch = sourceOPhFeDoi.has(pair.can + ':' + pair.chi);
        expect(cert.cacMenhDeNen[0]!.ketQuaDieuKien).toBe(truth(sourceMatch));
        expect(k('月建')).toBe(truth(tinhThapNhiTruc(month, pair.chi) === ThapNhiTruc.KIEN));
        expect(k('月破')).toBe(
          truth(pair.chi === DIA_CHI_THEO_THU_TU[(DIA_CHI_THEO_THU_TU.indexOf(month) + 6) % 12]),
        );
        expect(k('平日')).toBe(truth(tinhThapNhiTruc(month, pair.chi) === ThapNhiTruc.BINH));
        expect(k('收日')).toBe(truth(tinhThapNhiTruc(month, pair.chi) === ThapNhiTruc.THU));
        expect(k('復日')).toBe(truth(pair.can === canPhucNhat[DIA_CHI_THEO_THU_TU.indexOf(month)]));
        expect(k('重日')).toBe(truth([DiaChi.TI, DiaChi.HOI].includes(pair.chi)));
        expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(true);
        expect(cert.duocKetLuanNgay).toBe(false);
        if (sourceMatch) oPhe++;
        if (k('復日') === 'KHOP_DIEU_KIEN') phuc++;
        if (k('重日') === 'KHOP_DIEU_KIEN') trong++;
      }
    expect(oPhe).toBe(132);
    expect(phuc).toBe(72);
    expect(trong).toBe(120);
  }, 40000);

  it('365 actual 2026 civil dates contain 64 source-text certificates, §73 full source stable days, never a Q10 day verdict', () => {
    let complete = 0,
      unknownCount = 0,
      yiPositive = 0;
    for (let i = 0; i < 365; i++) {
      const day = congNgayDanSu('2026-01-01', i),
        b = bundle(day),
        cert = row(b).chungNhanTronMenhDeNguon!;
      expect(b.soLanTinhYeuToNgay).toBe(1);
      expect(b.q11.theoMuc.filter((x) => x.chungNhanTronMenhDeNguon !== null)).toHaveLength(67);
      expect(cert.cacMenhDeNen.map((x) => x.chuHan)).toEqual(yi);
      expect(cert.cacMenhDeKy.map((x) => x.chuHan)).toEqual(ji);
      expect(cert.duocKetLuanNgay).toBe(false);
      expect(row(b).daKhoaToanBoMucQ11).toBe(false);
      if (cert.daKhoaToanBoMucQ11TrongNgay) complete++;
      else unknownCount++;
      if (cert.cacMenhDeNen[0]!.ketQuaDieuKien === 'KHOP_DIEU_KIEN') yiPositive++;
    }
    expect(complete).toBeGreaterThan(300);
    expect(unknownCount).toBeGreaterThanOrEqual(12);
    expect(yiPositive).toBeGreaterThan(0);
  }, 60000);

  it('36 Jie ×3 IANA zones: Q5 original fixed 鳴吠對/重日 stays decidable; 月建/復日 and all month-based Ji UNKNOWN', () => {
    for (const z of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland'])
      for (const t of jie) {
        const day = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, t), z),
          b = bundle(day, z),
          cert = row(b).chungNhanTronMenhDeNguon!;
        expect(b.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(t);
        const pair = lich.tinhCanChiNgay(day);
        expect(cert.cacMenhDeNen[0]!.ketQuaDieuKien).toBe(
          truth(sourceOPhFeDoi.has(pair.can + ':' + pair.chi)),
        );
        expect(
          cert.cacMenhDeKy.filter((x) => x.chuHan === '重日').map((x) => x.ketQuaDieuKien),
        ).toEqual([truth([DiaChi.TI, DiaChi.HOI].includes(pair.chi))]);
        expect(
          cert.cacMenhDeKy.filter((x) => x.chuHan === '復日').map((x) => x.ketQuaDieuKien),
        ).toEqual([unknown]);
        expect(cert.cacMenhDeKy.slice(0, 12).every((x) => x.ketQuaDieuKien === unknown)).toBe(true);
        expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(false);
        expect(cert.duocKetLuanNgay).toBe(false);
      }
  }, 30000);

  it('29 date↔reinterment queries share exact source certificate and one factor pass per date', () => {
    const days = Array.from({ length: 29 }, (_, i) => congNgayDanSu('2026-11-01', i));
    const spy = vi.fn((ctx: Parameters<TinhYeuToNgayService['tinh']>[0]) => factors.tinh(ctx));
    const both = traChungCuHaiChieuQ11(
      days,
      zone,
      { lich, yeuTo: { tinh: spy }, quyTac: rules },
      sec.maMucNguon,
    );
    expect(spy).toHaveBeenCalledTimes(days.length);
    expect(both.theoViec?.chungNhanNguonQ11TheoNgay).toHaveLength(days.length);
    for (let i = 0; i < days.length; i++) {
      const cert = both.theoViec!.chungNhanNguonQ11TheoNgay[i]!.chungNhan!;
      const r = both.theoViec!.chiTietChungCuTheoNgay[i]!.mucNguon;
      expect(r.chungNhanTronMenhDeNguon).toBe(cert);
      expect(cert.cacMenhDeNen).toHaveLength(1);
      expect(cert.cacMenhDeKy).toHaveLength(14);
      expect(cert.duocKetLuanNgay).toBe(false);
      expect(both.theoViec!.ngayChuaDuChungCuKetLuan).toContain(days[i]);
    }
  }, 30000);

  it('fail closed on source forgery, missing or duplicate 15 existing rules, wrong Hán refs, false Q5 Yi, and claimed Q10 verdict', () => {
    expect(() =>
      chungNhanTronMenhDeNguonQ11({ ...sec, tenHan: '假啓攢' }, QUY_TAC_CAI_TANG_KHAI_TOAN),
    ).toThrow();
    expect(() =>
      chungNhanTronMenhDeNguonQ11({ ...sec, trangHanMoDau: '25b' }, QUY_TAC_CAI_TANG_KHAI_TOAN),
    ).toThrow();
    expect(() =>
      chungNhanTronMenhDeNguonQ11(sec, QUY_TAC_CAI_TANG_KHAI_TOAN.slice(0, -1)),
    ).toThrow();
    expect(() =>
      chungNhanTronMenhDeNguonQ11(sec, [
        ...QUY_TAC_CAI_TANG_KHAI_TOAN,
        QUY_TAC_CAI_TANG_KHAI_TOAN[0]!,
      ]),
    ).toThrow();
    const refs = structuredClone(QUY_TAC_CAI_TANG_KHAI_TOAN);
    refs[0]!.nguon[1]!.ghiChu = 'WYG_011-25b fake';
    expect(() => chungNhanTronMenhDeNguonQ11(sec, refs)).toThrow();
    const day = '2026-11-29',
      b = bundle(day),
      pair = lich.tinhCanChiNgay(day);
    const f = factors.tinh({
      chiThang: b.q10.ngay.chiThangTaiGiuaNgay,
      canNgay: pair.can,
      chiNgay: pair.chi,
      dangThoVuong: b.thoVuong.dangThoVuong,
    });
    for (const poison of [
      (x: ReturnType<typeof bundle>) => {
        const leaf = x.q11.theoMuc[72]!.chungNhanTronMenhDeNguon!.cacMenhDeNen[0]!;
        leaf.ketQuaDieuKien = leaf.ketQuaDieuKien === 'KHOP_DIEU_KIEN' ? unknown : 'KHOP_DIEU_KIEN';
      },
      (x: ReturnType<typeof bundle>) => {
        Object.assign(x.q11.theoMuc[72]!.chungNhanTronMenhDeNguon!, { duocKetLuanNgay: true });
      },
    ]) {
      const copy = structuredClone(b);
      poison(copy);
      expect(() => kiemTraTinhNhatQuanNguonQ10Q11(copy, pair, f, lich)).toThrow();
    }
  });
});
