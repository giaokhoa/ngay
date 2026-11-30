import { describe, expect, it, vi } from 'vitest';
import { DungSuService } from '../activities/activities.service';
import { QUY_TAC_DI_CHUYEN } from '../activities/di-chuyen-rules';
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
import { MaYeuTo } from '../factors/domain/factor-code';
import { DINH_NGHIA_THIEN_MA, DINH_NGHIA_QUY_KY } from '../factors/moving-factor-definitions';
import { layDacTaYeuToThangDaKhoaQ11 } from '../factors/q11-monthly-verified-registry';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { kiemTraTinhNhatQuanNguonQ10Q11 } from './q10-q11-source-consistency';
import { traChungCuHaiChieuQ11 } from './q11-dual-source-query';
import { chungNhanTronMenhDeNguonQ11 } from './q11-original-section-closure';
import { timChuHanChoRuleNguonQ11 } from './q11-original-lexical-proof';

const solar = new TinhTietKhiService();
const calendar = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const zone = 'Asia/Ho_Chi_Minh';
const sec = DANH_MUC_73_DUNG_SU_Q11[28]!;
const bundle = (d: string, z = zone) =>
  lapBoChungCuNguonQ10Q11TheoNgay(d, z, calendar, factors, rules);
const row = (b: ReturnType<typeof bundle>) => b.q11.theoMuc[28]!;
const truth = (x: boolean) => (x ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN');
const unknown = 'CHUA_DU_CHUNG_CU';
const yi = [
  '天徳',
  '月徳',
  '天徳合',
  '月徳合',
  '天赦',
  '天願',
  '月恩',
  '四相',
  '時徳',
  '民日',
  '驛馬',
  '天馬',
  '成日',
  '開日',
];
const ji = [
  '月破',
  '平日',
  '收日',
  '閉日',
  '劫煞',
  '災煞',
  '月煞',
  '月刑',
  '月厭',
  '大時',
  '天吏',
  '四廢',
  '五墓',
  '歸忌',
  '往亡',
];
const hanyi = '宜天徳月徳天徳合月徳合天赦天願月恩四相時徳民日驛馬天馬成日開日';
const hanji = '忌月破平日收日閉日劫煞災煞月煞月刑月厭大時天吏四廢五墓歸忌往亡';
const jue = [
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

describe('D4 original Q11 §29 般移〈移徙同〉, 14 Yi/15 Ji, Q6 驛馬 vs 天馬, and Q6 歸忌', () => {
  it('exact Hán WYG_011-14b / Việt I p852 PDF859; source heading scope and 14 Yi/15 Ji original order', () => {
    expect(sec).toMatchObject({
      so: 29,
      maMucNguon: 'Q11:SECTION_29',
      tenHan: '般移',
      tieuDeHan: '般移(移徙同/)',
      trangHanMoDau: '14b',
      coVerticalHienTai: true,
    });
    expect(layNguyenVanHanMucQ11(sec.maMucNguon)).toMatchObject({
      tieuDeHan: '般移(移徙同/)',
      trangHanMoDau: '14b',
      nenHan: hanyi,
      kyHan: hanji,
    });
    expect(QUY_TAC_DI_CHUYEN).toHaveLength(29);
    for (const rule of QUY_TAC_DI_CHUYEN) {
      expect(timChuHanChoRuleNguonQ11(sec.maMucNguon, rule)).not.toBeNull();
      expect(rule.nguon).toHaveLength(2);
      expect(rule.nguon[0]).toMatchObject({
        loaiNguon: 'BAN_VIET',
        quyen: 11,
        tap: 1,
        trang: 852,
        tenGoc: '般移',
        daXacMinh: true,
      });
      expect(rule.nguon[1]).toMatchObject({
        loaiNguon: 'HAN_BAN',
        quyen: 11,
        tenGoc: '般移',
        daXacMinh: true,
      });
      expect(rule.nguon[1]?.ghiChu).toContain('WYG_011-14b');
      expect(rule.nguon[1]?.muc).toBe('般移〈移徙同〉');
    }
    const cert = chungNhanTronMenhDeNguonQ11(sec, QUY_TAC_DI_CHUYEN)!;
    expect(cert).toMatchObject({
      maMucNguon: sec.maMucNguon,
      trangHanMoDau: '14b',
      trangViet: 852,
      chuHanNen: hanyi,
      chuHanKy: hanji,
      soMenhDeKyGoc: 15,
      daKhoaVanBanHaiChungBan: true,
      daKhoaToanBoMucQ11TrongNgay: false,
      duocKetLuanNgay: false,
    });
    expect(cert.cacMenhDeNen.map((x) => x.chuHan)).toEqual(yi);
    expect(cert.cacMenhDeKy.map((x) => x.chuHan)).toEqual(ji);
    expect(cert).not.toHaveProperty('ngayTot');
  });

  it('pins TWO independently proved Q6 month→branch Yi: 驛馬 first 寅月申, 天馬 first 寅月午, and 歸忌 Ji original twelve-month table', () => {
    const ma = layDacTaYeuToThangDaKhoaQ11(MaYeuTo.DICH_MA)!;
    const horse = layDacTaYeuToThangDaKhoaQ11(MaYeuTo.THIEN_MA)!;
    const taboo = layDacTaYeuToThangDaKhoaQ11(MaYeuTo.QUY_KY)!;
    expect(ma).toMatchObject({ quyen: 6, tenHan: '驛馬' });
    expect(horse).toMatchObject({ quyen: 6, tenHan: '天馬' });
    expect(taboo).toMatchObject({ quyen: 6, tenHan: '歸忌' });
    expect(ma.danhMuc.filter((x) => x.ma === MaYeuTo.DICH_MA)).toHaveLength(1);
    expect(horse.danhMuc).toEqual([DINH_NGHIA_THIEN_MA]);
    expect(taboo.danhMuc).toEqual([DINH_NGHIA_QUY_KY]);
    const m = ma.danhMuc.find((x) => x.ma === MaYeuTo.DICH_MA)!;
    expect(m.chiNgayTheoChiThang[DiaChi.DAN]).toEqual([DiaChi.THAN]);
    expect(DINH_NGHIA_THIEN_MA.chiNgayTheoChiThang[DiaChi.DAN]).toEqual([DiaChi.NGO]);
    expect(DINH_NGHIA_QUY_KY.chiNgayTheoChiThang[DiaChi.DAN]).toEqual([DiaChi.SUU]);
    for (const [entry, han, page] of [
      [m, '驛馬', 481],
      [DINH_NGHIA_THIEN_MA, '天馬', 532],
      [DINH_NGHIA_QUY_KY, '歸忌', 547],
    ] as const) {
      expect(entry.nguon).toHaveLength(2);
      expect(entry.nguon).toContainEqual(
        expect.objectContaining({
          loaiNguon: 'BAN_VIET',
          quyen: 6,
          tap: 1,
          trang: page,
          tenGoc: han,
          daXacMinh: true,
        }),
      );
      expect(entry.nguon).toContainEqual(
        expect.objectContaining({ loaiNguon: 'HAN_BAN', quyen: 6, tenGoc: han, daXacMinh: true }),
      );
      expect(Object.keys(entry.chiNgayTheoChiThang)).toHaveLength(12);
    }
  });

  it('720 month×60 CanChi: Q6 驛馬, 天馬, 歸忌 all independently 60/720 matches; Q4 Trực Thành/Khai and Nguyệt Phá exact', () => {
    let ma = 0,
      horse = 0,
      taboo = 0,
      than = 0,
      khai = 0;
    const bMa = layDacTaYeuToThangDaKhoaQ11(MaYeuTo.DICH_MA)!.danhMuc.find(
      (x) => x.ma === MaYeuTo.DICH_MA,
    )!;
    for (const month of DIA_CHI_THEO_THU_TU)
      for (let i = 0; i < 60; i++) {
        const canChi = { can: THIEN_CAN_THEO_THU_TU[i % 10]!, chi: DIA_CHI_THEO_THU_TU[i % 12]! };
        const f = factors.tinh({
          chiThang: month,
          canNgay: canChi.can,
          chiNgay: canChi.chi,
          dangThoVuong: false,
        });
        const cert = chungNhanTronMenhDeNguonQ11(sec, QUY_TAC_DI_CHUYEN, {
          chiThangTheoTiet: month,
          canChiNgay: canChi,
          tietKhiDoiChiThangTrongNgay: [],
          yeuTo: f,
        })!;
        const y = (han: string) => cert.cacMenhDeNen.find((x) => x.chuHan === han)!.ketQuaDieuKien;
        const k = (han: string) => cert.cacMenhDeKy.find((x) => x.chuHan === han)!.ketQuaDieuKien;
        const tru = tinhThapNhiTruc(month, canChi.chi);
        expect(y('驛馬')).toBe(truth(bMa.chiNgayTheoChiThang[month].includes(canChi.chi)));
        expect(y('天馬')).toBe(
          truth(DINH_NGHIA_THIEN_MA.chiNgayTheoChiThang[month].includes(canChi.chi)),
        );
        expect(k('歸忌')).toBe(
          truth(DINH_NGHIA_QUY_KY.chiNgayTheoChiThang[month].includes(canChi.chi)),
        );
        expect(y('成日')).toBe(truth(tru === ThapNhiTruc.THANH));
        expect(y('開日')).toBe(truth(tru === ThapNhiTruc.KHAI));
        expect(k('月破')).toBe(
          truth(canChi.chi === DIA_CHI_THEO_THU_TU[(DIA_CHI_THEO_THU_TU.indexOf(month) + 6) % 12]),
        );
        expect(cert.duocKetLuanNgay).toBe(false);
        if (y('驛馬') === 'KHOP_DIEU_KIEN') ma++;
        if (y('天馬') === 'KHOP_DIEU_KIEN') horse++;
        if (k('歸忌') === 'KHOP_DIEU_KIEN') taboo++;
        if (tru === ThapNhiTruc.THANH) than++;
        if (tru === ThapNhiTruc.KHAI) khai++;
      }
    expect(ma).toBe(60);
    expect(horse).toBe(60);
    expect(taboo).toBe(60);
    expect(than).toBe(60);
    expect(khai).toBe(60);
  }, 45000);

  it('365 real civil dates 2026: 68 original text contracts, §29 complete only when no Jie or Q5 directional-trigram gap', () => {
    let complete = 0,
      other = 0;
    for (let i = 0; i < 365; i++) {
      const d = congNgayDanSu('2026-01-01', i),
        b = bundle(d),
        cert = row(b).chungNhanTronMenhDeNguon!;
      expect(b.soLanTinhYeuToNgay).toBe(1);
      expect(b.q11.theoMuc.filter((x) => x.chungNhanTronMenhDeNguon !== null)).toHaveLength(68);
      expect(cert.cacMenhDeNen).toHaveLength(14);
      expect(cert.cacMenhDeKy).toHaveLength(15);
      expect(cert.duocKetLuanNgay).toBe(false);
      expect(row(b).daKhoaToanBoMucQ11).toBe(false);
      if (cert.daKhoaToanBoMucQ11TrongNgay) complete++;
      else other++;
    }
    expect(complete).toBeGreaterThan(200);
    expect(other).toBeGreaterThan(50);
  }, 90000);

  it('36 Jie dates in 3 IANA zones keep all Q6 moving factors and Q5 seasonal names UNKNOWN; no fake midday whole-day source', () => {
    for (const z of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland'])
      for (const t of jue) {
        const day = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, t), z),
          b = bundle(day, z),
          cert = row(b).chungNhanTronMenhDeNguon!;
        expect(b.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(t);
        expect(cert.cacMenhDeNen.every((x) => x.ketQuaDieuKien === unknown)).toBe(true);
        expect(cert.cacMenhDeKy.every((x) => x.ketQuaDieuKien === unknown)).toBe(true);
        expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(false);
        expect(cert.duocKetLuanNgay).toBe(false);
      }
  }, 30000);

  it('29 date↔moving queries use same certified Hán/Viet clauses, EXACTLY one factor pass per date', () => {
    const days = Array.from({ length: 29 }, (_, i) => congNgayDanSu('2026-11-01', i));
    const spy = vi.fn((ctx: Parameters<TinhYeuToNgayService['tinh']>[0]) => factors.tinh(ctx));
    const dual = traChungCuHaiChieuQ11(
      days,
      zone,
      { lich: calendar, yeuTo: { tinh: spy }, quyTac: rules },
      sec.maMucNguon,
    );
    expect(spy).toHaveBeenCalledTimes(days.length);
    expect(dual.theoViec?.chungNhanNguonQ11TheoNgay).toHaveLength(days.length);
    for (let i = 0; i < days.length; i++) {
      const cert = dual.theoViec!.chungNhanNguonQ11TheoNgay[i]!.chungNhan!;
      expect(dual.theoViec!.chiTietChungCuTheoNgay[i]!.mucNguon.chungNhanTronMenhDeNguon).toBe(
        cert,
      );
      expect(cert.cacMenhDeNen).toHaveLength(14);
      expect(cert.cacMenhDeKy).toHaveLength(15);
      expect(cert.duocKetLuanNgay).toBe(false);
      expect(dual.theoViec!.ngayChuaDuChungCuKetLuan).toContain(days[i]);
    }
  }, 30000);

  it('forged full Hán source heading, Hán page, missing/duplicate rules and fabricated verdict fail closed', () => {
    expect(() =>
      chungNhanTronMenhDeNguonQ11({ ...sec, tenHan: '假般移' }, QUY_TAC_DI_CHUYEN),
    ).toThrow();
    expect(() =>
      chungNhanTronMenhDeNguonQ11({ ...sec, trangHanMoDau: '15a' }, QUY_TAC_DI_CHUYEN),
    ).toThrow();
    expect(() => chungNhanTronMenhDeNguonQ11(sec, QUY_TAC_DI_CHUYEN.slice(0, -1))).toThrow();
    expect(() =>
      chungNhanTronMenhDeNguonQ11(sec, [...QUY_TAC_DI_CHUYEN, QUY_TAC_DI_CHUYEN[0]!]),
    ).toThrow();
    const forged = structuredClone(QUY_TAC_DI_CHUYEN);
    forged[0]!.nguon[1]!.ghiChu = 'WYG_011-15a fake heading';
    expect(() => chungNhanTronMenhDeNguonQ11(sec, forged)).toThrow();
    const d = '2026-11-29',
      b = bundle(d),
      pair = calendar.tinhCanChiNgay(d);
    const f = factors.tinh({
      chiThang: b.q10.ngay.chiThangTaiGiuaNgay,
      canNgay: pair.can,
      chiNgay: pair.chi,
      dangThoVuong: b.thoVuong.dangThoVuong,
    });
    for (const tamper of [
      (x: ReturnType<typeof bundle>) => {
        const leaf = x.q11.theoMuc[28]!.chungNhanTronMenhDeNguon!.cacMenhDeNen[11]!;
        leaf.ketQuaDieuKien = leaf.ketQuaDieuKien === 'KHOP_DIEU_KIEN' ? unknown : 'KHOP_DIEU_KIEN';
      },
      (x: ReturnType<typeof bundle>) => {
        Object.assign(x.q11.theoMuc[28]!.chungNhanTronMenhDeNguon!, { duocKetLuanNgay: true });
      },
    ]) {
      const copy = structuredClone(b);
      tamper(copy);
      expect(() => kiemTraTinhNhatQuanNguonQ10Q11(copy, pair, f, calendar)).toThrow();
    }
  });
});
