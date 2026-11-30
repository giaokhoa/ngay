import { describe, expect, it, vi } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { QUY_TAC_AN_TANG } from '../activities/an-tang-rules';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { DIA_CHI_THEO_THU_TU, DiaChi } from '../calendar/domain/earthly-branch';
import { THIEN_CAN_THEO_THU_TU } from '../calendar/domain/heavenly-stem';
import { ThapNhiTruc } from '../calendar/domain/twelve-officer';
import { tinhThapNhiTruc } from '../calendar/twelve-officer';
import { TietKhi } from '../calendar/domain/solar-term';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { DINH_NGHIA_O_PHE, DINH_NGHIA_O_PHE_DOI } from '../factors/an-tang-factor-definitions';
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
const sec = DANH_MUC_73_DUNG_SU_Q11[71]!;
const bundle = (d: string, z = zone) => lapBoChungCuNguonQ10Q11TheoNgay(d, z, lich, factors, rules);
const row = (b: ReturnType<typeof bundle>) => b.q11.theoMuc[71]!;
const truth = (x: boolean) => (x ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN');
const unknown = 'CHUA_DU_CHUNG_CU';
const yi = ['天徳', '月徳', '天徳合', '月徳合', '天赦', '天願', '六合', '鳴吠'];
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
  '四忌',
  '四窮',
  '五墓',
  '復日',
  '重日',
];
const originalYi = '宜天徳月徳天徳合月徳合天赦天願六合鳴吠';
const originalJi = '忌月建月破平日收日劫煞災煞月煞月刑月害月厭四廢四忌四窮五墓復日重日';
const oPhe13 = new Set([
  'GIAP:NGO',
  'BINH:NGO',
  'CANH:NGO',
  'NHAM:NGO',
  'GIAP:THAN',
  'BINH:THAN',
  'CANH:THAN',
  'NHAM:THAN',
  'AT:DAU',
  'DINH:DAU',
  'KY:DAU',
  'TAN:DAU',
  'QUY:DAU',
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

describe('D4 Q11 §72 安葬 An táng: original 8 Yi/16 Ji, Q5 鳴吠 13 CanChi != §73 鳴吠對 11 days', () => {
  it('certifies exact original Hán WYG_011-25b and Việt I p862/PDF869: 8 Yi and 16 Ji with no Q10 day verdict', () => {
    expect(sec).toMatchObject({
      so: 72,
      maMucNguon: 'Q11:SECTION_72',
      tieuDeHan: '安葬',
      tenHan: '安葬',
      trangHanMoDau: '25b',
      coVerticalHienTai: true,
    });
    expect(layNguyenVanHanMucQ11(sec.maMucNguon)).toMatchObject({
      tieuDeHan: '安葬',
      trangHanMoDau: '25b',
      nenHan: originalYi,
      kyHan: originalJi,
    });
    expect(QUY_TAC_AN_TANG).toHaveLength(24);
    for (const rule of QUY_TAC_AN_TANG) {
      expect(timChuHanChoRuleNguonQ11(sec.maMucNguon, rule)).not.toBeNull();
      expect(rule.nguon).toHaveLength(2);
      expect(rule.nguon[0]).toMatchObject({
        loaiNguon: 'BAN_VIET',
        quyen: 11,
        tap: 1,
        trang: 862,
        tenGoc: '安葬',
        daXacMinh: true,
      });
      expect(rule.nguon[1]).toMatchObject({
        loaiNguon: 'HAN_BAN',
        quyen: 11,
        tenGoc: '安葬',
        daXacMinh: true,
      });
      expect(rule.nguon[1]?.ghiChu).toContain('WYG_011-25b');
    }
    const cert = chungNhanTronMenhDeNguonQ11(sec, QUY_TAC_AN_TANG)!;
    expect(cert).toMatchObject({
      maMucNguon: sec.maMucNguon,
      trangViet: 862,
      trangHanMoDau: '25b',
      chuHanNen: originalYi,
      chuHanKy: originalJi,
      soMenhDeKyGoc: 16,
      daKhoaVanBanHaiChungBan: true,
      daKhoaToanBoMucQ11TrongNgay: false,
      duocKetLuanNgay: false,
    });
    expect(cert.cacMenhDeNen.map((x) => x.chuHan)).toEqual(yi);
    expect(cert.cacMenhDeKy.map((x) => x.chuHan)).toEqual(ji);
    expect(cert).not.toHaveProperty('ngayTot');
  });

  it('Q5 original 鳴吠 requires exactly 13 corrected CanChi, not §73 鳴吠對 eleven and not legacy 14-day folklore', () => {
    const original = DINH_NGHIA_O_PHE;
    expect(original.canChiNgay).toHaveLength(13);
    expect(new Set(original.canChiNgay.map((x) => x.can + ':' + x.chi))).toEqual(oPhe13);
    expect(original.nguon).toHaveLength(2);
    expect(original.nguon).toContainEqual(
      expect.objectContaining({
        loaiNguon: 'BAN_VIET',
        quyen: 5,
        tap: 1,
        trang: 470,
        tenGoc: '鳴吠',
        daXacMinh: true,
      }),
    );
    expect(original.nguon).toContainEqual(
      expect.objectContaining({ loaiNguon: 'HAN_BAN', quyen: 5, tenGoc: '鳴吠', daXacMinh: true }),
    );
    expect(DINH_NGHIA_O_PHE_DOI.canChiNgay).toHaveLength(11);
    expect(oPhe13.has('GIAP:NGO')).toBe(true);
    expect(oPhe13.has('CANH:DAN')).toBe(false);
    expect(oPhe13.has('GIAP:TY')).toBe(false);
  });

  it('720 month×60 CanChi: Q5 鳴吠 156 true, Q4 Kiến/Bình/Thu, Q5 復日 vs 重日, Q20 月破; 480 source-complete, 240 trigram UNKNOWN', () => {
    let phe = 0,
      sourceComplete = 0,
      unresolved = 0;
    for (const month of DIA_CHI_THEO_THU_TU)
      for (let i = 0; i < 60; i++) {
        const pair = { can: THIEN_CAN_THEO_THU_TU[i % 10]!, chi: DIA_CHI_THEO_THU_TU[i % 12]! };
        const f = factors.tinh({
          chiThang: month,
          canNgay: pair.can,
          chiNgay: pair.chi,
          dangThoVuong: false,
        });
        const cert = chungNhanTronMenhDeNguonQ11(sec, QUY_TAC_AN_TANG, {
          chiThangTheoTiet: month,
          canChiNgay: pair,
          tietKhiDoiChiThangTrongNgay: [],
          yeuTo: f,
        })!;
        const officer = tinhThapNhiTruc(month, pair.chi);
        const k = (name: string) => cert.cacMenhDeKy.find((x) => x.chuHan === name)!.ketQuaDieuKien;
        expect(cert.cacMenhDeNen[7]!.ketQuaDieuKien).toBe(
          truth(oPhe13.has(pair.can + ':' + pair.chi)),
        );
        expect(k('月建')).toBe(truth(officer === ThapNhiTruc.KIEN));
        expect(k('月破')).toBe(
          truth(pair.chi === DIA_CHI_THEO_THU_TU[(DIA_CHI_THEO_THU_TU.indexOf(month) + 6) % 12]),
        );
        expect(k('平日')).toBe(truth(officer === ThapNhiTruc.BINH));
        expect(k('收日')).toBe(truth(officer === ThapNhiTruc.THU));
        expect(k('重日')).toBe(truth([DiaChi.TI, DiaChi.HOI].includes(pair.chi)));
        expect(cert.duocKetLuanNgay).toBe(false);
        if (cert.daKhoaToanBoMucQ11TrongNgay) sourceComplete++;
        else unresolved++;
        if (oPhe13.has(pair.can + ':' + pair.chi)) phe++;
      }
    expect(phe).toBe(156);
    expect(sourceComplete).toBe(480);
    expect(unresolved).toBe(240);
  }, 45000);

  it('365 real civil 2026 dates: 65 original text source certificates, §72 conditional month-proof only, no auspicious burial date', () => {
    let full = 0,
      unknownCount = 0,
      phe = 0;
    for (let i = 0; i < 365; i++) {
      const date = congNgayDanSu('2026-01-01', i),
        b = bundle(date),
        cert = row(b).chungNhanTronMenhDeNguon!;
      expect(b.soLanTinhYeuToNgay).toBe(1);
      expect(b.q11.theoMuc.filter((x) => x.chungNhanTronMenhDeNguon !== null)).toHaveLength(69);
      expect(cert.cacMenhDeNen).toHaveLength(8);
      expect(cert.cacMenhDeKy).toHaveLength(16);
      expect(cert.duocKetLuanNgay).toBe(false);
      expect(row(b).daKhoaToanBoMucQ11).toBe(false);
      if (cert.daKhoaToanBoMucQ11TrongNgay) full++;
      else unknownCount++;
      if (cert.cacMenhDeNen[7]!.ketQuaDieuKien === 'KHOP_DIEU_KIEN') phe++;
    }
    expect(full).toBeGreaterThan(200);
    expect(unknownCount).toBeGreaterThan(50);
    expect(phe).toBeGreaterThan(0);
  }, 90000);

  it('36 changing Jie ×3 zones: fixed Q5 鳴吠 / 重日 stay true-false, all monthly original predicates UNKNOWN for entire civil day', () => {
    for (const z of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland'])
      for (const t of jie) {
        const date = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, t), z),
          b = bundle(date, z),
          cert = row(b).chungNhanTronMenhDeNguon!;
        expect(b.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(t);
        const pair = lich.tinhCanChiNgay(date);
        expect(cert.cacMenhDeNen.slice(0, 7).every((x) => x.ketQuaDieuKien === unknown)).toBe(true);
        expect(cert.cacMenhDeNen[7]!.ketQuaDieuKien).toBe(
          truth(oPhe13.has(pair.can + ':' + pair.chi)),
        );
        expect(cert.cacMenhDeKy.slice(0, 15).every((x) => x.ketQuaDieuKien === unknown)).toBe(true);
        expect(cert.cacMenhDeKy[15]!.ketQuaDieuKien).toBe(
          truth([DiaChi.TI, DiaChi.HOI].includes(pair.chi)),
        );
        expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(false);
        expect(cert.duocKetLuanNgay).toBe(false);
      }
  }, 30000);

  it('29 bidirectional date↔An táng searches share the same source contract and one factor pass/date', () => {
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
      expect(both.theoViec!.chiTietChungCuTheoNgay[i]!.mucNguon.chungNhanTronMenhDeNguon).toBe(
        cert,
      );
      expect(cert.cacMenhDeNen).toHaveLength(8);
      expect(cert.cacMenhDeKy).toHaveLength(16);
      expect(cert.duocKetLuanNgay).toBe(false);
      expect(both.theoViec!.ngayChuaDuChungCuKetLuan).toContain(days[i]);
    }
  }, 30000);

  it('fail closed on borrowed §73 鳴吠對, false Hán page, omitted/duplicated existing rules, and invented auspicious date', () => {
    expect(() =>
      chungNhanTronMenhDeNguonQ11({ ...sec, tenHan: '假安葬' }, QUY_TAC_AN_TANG),
    ).toThrow();
    expect(() =>
      chungNhanTronMenhDeNguonQ11({ ...sec, trangHanMoDau: '26a' }, QUY_TAC_AN_TANG),
    ).toThrow();
    expect(() => chungNhanTronMenhDeNguonQ11(sec, QUY_TAC_AN_TANG.slice(0, -1))).toThrow();
    expect(() =>
      chungNhanTronMenhDeNguonQ11(sec, [...QUY_TAC_AN_TANG, QUY_TAC_AN_TANG[0]!]),
    ).toThrow();
    const wrong = structuredClone(QUY_TAC_AN_TANG);
    wrong[7]!.dieuKien = { loai: 'YEU_TO', ma: 'O_PHE_DOI' as never };
    expect(() => chungNhanTronMenhDeNguonQ11(sec, wrong)).toThrow();
    const refs = structuredClone(QUY_TAC_AN_TANG);
    refs[0]!.nguon[1]!.ghiChu = 'WYG_011-26a fake burial source';
    expect(() => chungNhanTronMenhDeNguonQ11(sec, refs)).toThrow();
    const date = '2026-11-29',
      b = bundle(date),
      pair = lich.tinhCanChiNgay(date);
    const f = factors.tinh({
      chiThang: b.q10.ngay.chiThangTaiGiuaNgay,
      canNgay: pair.can,
      chiNgay: pair.chi,
      dangThoVuong: b.thoVuong.dangThoVuong,
    });
    for (const mutate of [
      (x: ReturnType<typeof bundle>) => {
        const leaf = x.q11.theoMuc[71]!.chungNhanTronMenhDeNguon!.cacMenhDeNen[7]!;
        leaf.ketQuaDieuKien = leaf.ketQuaDieuKien === 'KHOP_DIEU_KIEN' ? unknown : 'KHOP_DIEU_KIEN';
      },
      (x: ReturnType<typeof bundle>) => {
        Object.assign(x.q11.theoMuc[71]!.chungNhanTronMenhDeNguon!, { duocKetLuanNgay: true });
      },
    ]) {
      const copy = structuredClone(b);
      mutate(copy);
      expect(() => kiemTraTinhNhatQuanNguonQ10Q11(copy, pair, f, lich)).toThrow();
    }
  });
});
