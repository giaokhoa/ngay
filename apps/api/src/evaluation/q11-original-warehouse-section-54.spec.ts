import { describe, expect, it, vi } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { QUY_TAC_MO_KHO_XUAT_HANG_TIEN } from '../activities/mo-kho-xuat-hang-tien-rules';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { DIA_CHI_THEO_THU_TU, DiaChi } from '../calendar/domain/earthly-branch';
import { THIEN_CAN_THEO_THU_TU, ThienCan } from '../calendar/domain/heavenly-stem';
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
import {
  chungNhanTronMenhDeNguonQ11,
  gopDiDanhDuongTinhNguonQ11,
} from './q11-original-section-closure';
import { timChuHanChoRuleNguonQ11 } from './q11-original-lexical-proof';
import { kiemKeRuleNguonQ11 } from './q11-source-coverage-audit';

const solar = new TinhTietKhiService();
const lich = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const source = DANH_MUC_73_DUNG_SU_Q11[53]!;
const tz = 'Asia/Ho_Chi_Minh';
const bundle = (date: string, zone = tz) =>
  lapBoChungCuNguonQ10Q11TheoNgay(date, zone, lich, factors, rules);
const row = (b: ReturnType<typeof bundle>) => b.q11.theoMuc[53]!;
const truth = (condition: boolean) => (condition ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN');
const yi = ['月恩', '四相', '時徳', '滿日', '五富'];
const ji = [
  '月建',
  '月破',
  '大耗',
  '平日',
  '收日',
  '閉日',
  '劫煞',
  '災煞',
  '月煞',
  '月虚',
  '月刑',
  '月害',
  '月厭',
  '大時',
  '天吏',
  '小耗',
  '天賊',
  '四耗',
  '四廢',
  '四窮',
  '五虚',
  '九空',
  '甲日',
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
const q5FiveEmptiness: Readonly<Record<DiaChi, readonly DiaChi[]>> = {
  [DiaChi.DAN]: [DiaChi.TI, DiaChi.DAU, DiaChi.SUU],
  [DiaChi.MAO]: [DiaChi.TI, DiaChi.DAU, DiaChi.SUU],
  [DiaChi.THIN]: [DiaChi.TI, DiaChi.DAU, DiaChi.SUU],
  [DiaChi.TI]: [DiaChi.THAN, DiaChi.TY, DiaChi.THIN],
  [DiaChi.NGO]: [DiaChi.THAN, DiaChi.TY, DiaChi.THIN],
  [DiaChi.MUI]: [DiaChi.THAN, DiaChi.TY, DiaChi.THIN],
  [DiaChi.THAN]: [DiaChi.HOI, DiaChi.MAO, DiaChi.MUI],
  [DiaChi.DAU]: [DiaChi.HOI, DiaChi.MAO, DiaChi.MUI],
  [DiaChi.TUAT]: [DiaChi.HOI, DiaChi.MAO, DiaChi.MUI],
  [DiaChi.HOI]: [DiaChi.DAN, DiaChi.NGO, DiaChi.TUAT],
  [DiaChi.TY]: [DiaChi.DAN, DiaChi.NGO, DiaChi.TUAT],
  [DiaChi.SUU]: [DiaChi.DAN, DiaChi.NGO, DiaChi.TUAT],
};
const q6ThienTac: Readonly<Record<DiaChi, DiaChi>> = {
  [DiaChi.DAN]: DiaChi.SUU,
  [DiaChi.MAO]: DiaChi.TY,
  [DiaChi.THIN]: DiaChi.HOI,
  [DiaChi.TI]: DiaChi.TUAT,
  [DiaChi.NGO]: DiaChi.DAU,
  [DiaChi.MUI]: DiaChi.THAN,
  [DiaChi.THAN]: DiaChi.MUI,
  [DiaChi.DAU]: DiaChi.NGO,
  [DiaChi.TUAT]: DiaChi.TI,
  [DiaChi.HOI]: DiaChi.THIN,
  [DiaChi.TY]: DiaChi.MAO,
  [DiaChi.SUU]: DiaChi.DAN,
};

describe('D4 Q11 §54 開倉庫出貨財: five Yi and 23 original Ji lexemes but only 22 canonical Ji rules', () => {
  it('exact Việt I p858/PDF865 and Hán WYG_011-21a; 月煞 + 月虚 both kept and Q10 marks same position', () => {
    expect(source).toMatchObject({
      so: 54,
      maMucNguon: 'Q11:SECTION_54',
      tenHan: '開倉庫出貨財',
      coVerticalHienTai: true,
    });
    const han = layNguyenVanHanMucQ11(source.maMucNguon)!;
    expect(han).toMatchObject({
      trangHanMoDau: '21a',
      nenHan: '宜月恩四相時徳滿日五富',
      kyHan:
        '忌月建月破大耗平日收日閉日劫煞災煞月煞月虚月刑月害月厭大時天吏小耗天賊四耗四廢四窮五虚九空甲日',
    });
    const y = QUY_TAC_MO_KHO_XUAT_HANG_TIEN.filter((x) => x.tacDong === 'NEN');
    const k = QUY_TAC_MO_KHO_XUAT_HANG_TIEN.filter((x) => x.tacDong === 'KY');
    expect(y).toHaveLength(5);
    expect(k).toHaveLength(22);
    expect(
      k.filter((x) => x.dieuKien.loai === 'YEU_TO' && x.dieuKien.ma === MaYeuTo.NGUYET_SAT),
    ).toHaveLength(1);
    for (const rule of QUY_TAC_MO_KHO_XUAT_HANG_TIEN) {
      expect(rule.nguon).toHaveLength(2);
      expect(rule.nguon[0]).toMatchObject({
        loaiNguon: 'BAN_VIET',
        quyen: 11,
        tap: 1,
        trang: 858,
        tenGoc: '開倉庫出貨財',
        daXacMinh: true,
      });
      expect(rule.nguon[1]).toMatchObject({
        loaiNguon: 'HAN_BAN',
        quyen: 11,
        tenGoc: '開倉庫出貨財',
        daXacMinh: true,
      });
      expect(timChuHanChoRuleNguonQ11(source.maMucNguon, rule)).not.toBeNull();
    }
    const proof = chungNhanTronMenhDeNguonQ11(source, QUY_TAC_MO_KHO_XUAT_HANG_TIEN)!;
    expect(proof).toMatchObject({
      trangViet: 858,
      trangHanMoDau: '21a',
      soMenhDeKyGoc: 23,
      daKhoaVanBanHaiChungBan: true,
      daKhoaToanBoMucQ11TrongNgay: false,
      duocKetLuanNgay: false,
    });
    expect(proof.cacMenhDeNen.map((x) => x.chuHan)).toEqual(yi);
    expect(proof.cacMenhDeKy.map((x) => x.chuHan)).toEqual(ji);
    expect(proof.cacMenhDeKy[8]).toMatchObject({ loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_SAT });
    expect(proof.cacMenhDeKy[9]).toMatchObject({ loai: 'YEU_TO', maYeuTo: MaYeuTo.NGUYET_SAT });
    expect(proof).not.toHaveProperty('ngayTot');
  });

  it('720 month×60 CanChi: Q4 月建/Mãn, Q20 月破, Q6 天賊, Q5 五虚, 甲日 and the source alias', () => {
    let matchedQ5 = 0,
      matchedQ6 = 0,
      giap = 0,
      alias = 0;
    for (const month of DIA_CHI_THEO_THU_TU)
      for (let i = 0; i < 60; i++) {
        const pair = { can: THIEN_CAN_THEO_THU_TU[i % 10]!, chi: DIA_CHI_THEO_THU_TU[i % 12]! };
        const facts = factors.tinh({
          chiThang: month,
          canNgay: pair.can,
          chiNgay: pair.chi,
          dangThoVuong: false,
        });
        const cert = chungNhanTronMenhDeNguonQ11(source, QUY_TAC_MO_KHO_XUAT_HANG_TIEN, {
          chiThangTheoTiet: month,
          canChiNgay: pair,
          tietKhiDoiChiThangTrongNgay: [],
          yeuTo: facts,
        })!;
        const offset =
          (DIA_CHI_THEO_THU_TU.indexOf(pair.chi) - DIA_CHI_THEO_THU_TU.indexOf(month) + 12) % 12;
        const five = q5FiveEmptiness[month].includes(pair.chi),
          thief = q6ThienTac[month] === pair.chi;
        expect(cert.cacMenhDeNen[3]!.ketQuaDieuKien).toBe(truth(offset === 2));
        expect(cert.cacMenhDeKy[0]!.ketQuaDieuKien).toBe(truth(offset === 0));
        expect(cert.cacMenhDeKy[1]!.ketQuaDieuKien).toBe(truth(offset === 6));
        expect(cert.cacMenhDeKy[16]!.ketQuaDieuKien).toBe(truth(thief));
        expect(cert.cacMenhDeKy[20]!.ketQuaDieuKien).toBe(truth(five));
        expect(cert.cacMenhDeKy[22]!.ketQuaDieuKien).toBe(truth(pair.can === ThienCan.GIAP));
        expect(cert.cacMenhDeKy[8]!.ketQuaDieuKien).toBe(cert.cacMenhDeKy[9]!.ketQuaDieuKien);
        expect(cert.cacMenhDeNen.every((x) => x.ketQuaDieuKien !== 'CHUA_DU_CHUNG_CU')).toBe(true);
        expect(cert.cacMenhDeKy.every((x) => x.ketQuaDieuKien !== 'CHUA_DU_CHUNG_CU')).toBe(true);
        expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(true);
        expect(cert.duocKetLuanNgay).toBe(false);
        if (five) matchedQ5++;
        if (thief) matchedQ6++;
        if (pair.can === ThienCan.GIAP) giap++;
        if (cert.cacMenhDeKy[8]!.ketQuaDieuKien === 'KHOP_DIEU_KIEN') alias++;
      }
    expect(matchedQ5).toBe(180);
    expect(matchedQ6).toBe(60);
    expect(giap).toBe(72);
    expect(alias).toBe(60);
  }, 20000);

  it('365 real dates in 2026: 44 Q11 original text headings; complete §54 source only on stable dates, NO Q10 day verdict', () => {
    let stable = 0,
      monthChanging = 0,
      aliasPositive = 0;
    for (let i = 0; i < 365; i++) {
      const date = congNgayDanSu('2026-01-01', i),
        b = bundle(date),
        r = row(b),
        cert = r.chungNhanTronMenhDeNguon!;
      expect(b.soLanTinhYeuToNgay).toBe(1);
      expect(b.q11.theoMuc.filter((x) => x.chungNhanTronMenhDeNguon !== null)).toHaveLength(64);
      expect(cert.cacMenhDeNen).toHaveLength(5);
      expect(cert.cacMenhDeKy.map((x) => x.chuHan)).toEqual(ji);
      expect(cert.cacMenhDeKy[8]!.ketQuaDieuKien).toBe(cert.cacMenhDeKy[9]!.ketQuaDieuKien);
      if (b.q10.ngay.tietKhiDoiChiThangTrongNgay.length) {
        expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(false);
        monthChanging++;
      } else {
        expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(true);
        stable++;
      }
      expect(r.daKhoaToanBoMucQ11).toBe(false);
      expect(cert.duocKetLuanNgay).toBe(false);
      expect(r.kyCoChungCu.filter((x) => x.maYeuTo === MaYeuTo.NGUYET_SAT)).toHaveLength(
        cert.cacMenhDeKy[8]!.ketQuaDieuKien === 'KHOP_DIEU_KIEN' ? 1 : 0,
      );
      if (cert.cacMenhDeKy[8]!.ketQuaDieuKien === 'KHOP_DIEU_KIEN') aliasPositive++;
    }
    expect(stable).toBeGreaterThan(0);
    expect(monthChanging).toBeGreaterThan(0);
    expect(aliasPositive).toBeGreaterThan(0);
  }, 20000);

  it('36 changing-month Jie across 3 IANA zones preserve only fixed 甲-day Ji; all other source predicates UNKNOWN', () => {
    for (const zone of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland'])
      for (const term of jie) {
        const date = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, term), zone),
          b = bundle(date, zone);
        const cert = row(b).chungNhanTronMenhDeNguon!;
        expect(b.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(term);
        expect(cert.cacMenhDeNen.every((x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU')).toBe(true);
        expect(
          cert.cacMenhDeKy.slice(0, 22).every((x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU'),
        ).toBe(true);
        expect(cert.cacMenhDeKy[22]!.ketQuaDieuKien).toBe(
          truth(lich.tinhCanChiNgay(date).can === ThienCan.GIAP),
        );
        expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(false);
        expect(cert.duocKetLuanNgay).toBe(false);
      }
  }, 20000);

  it('29 bidirectional date↔work searches reuse one source certificate and one factor pass, never duplicate raw 月煞/虚', () => {
    const dates = Array.from({ length: 29 }, (_, i) => congNgayDanSu('2026-11-01', i));
    const spy = vi.fn((ctx: Parameters<TinhYeuToNgayService['tinh']>[0]) => factors.tinh(ctx));
    const both = traChungCuHaiChieuQ11(
      dates,
      tz,
      { lich, yeuTo: { tinh: spy }, quyTac: rules },
      source.maMucNguon,
    );
    expect(spy).toHaveBeenCalledTimes(dates.length);
    expect(both.theoViec?.chungNhanNguonQ11TheoNgay).toHaveLength(29);
    for (let i = 0; i < dates.length; i++) {
      const cert = both.theoViec!.chungNhanNguonQ11TheoNgay[i]!.chungNhan!;
      const original = both.theoViec!.chiTietChungCuTheoNgay[i]!.mucNguon;
      expect(original.chungNhanTronMenhDeNguon).toBe(cert);
      expect(
        original.kyCoChungCu.filter((x) => x.maYeuTo === MaYeuTo.NGUYET_SAT).length,
      ).toBeLessThanOrEqual(1);
      expect(cert.duocKetLuanNgay).toBe(false);
      expect(both.theoViec!.ngayChuaDuChungCuKetLuan).toContain(dates[i]);
    }
  }, 20000);

  it('fail closed on missing alias, fake title/page, duplicate rule, fake negative or positive single-name alias and Q10 verdict', () => {
    expect(() =>
      chungNhanTronMenhDeNguonQ11(
        { ...source, tenHan: '假開倉庫出貨財' },
        QUY_TAC_MO_KHO_XUAT_HANG_TIEN,
      ),
    ).toThrow();
    expect(() =>
      chungNhanTronMenhDeNguonQ11(
        { ...source, trangHanMoDau: '21b' },
        QUY_TAC_MO_KHO_XUAT_HANG_TIEN,
      ),
    ).toThrow();
    expect(() =>
      chungNhanTronMenhDeNguonQ11(source, QUY_TAC_MO_KHO_XUAT_HANG_TIEN.slice(0, 26)),
    ).toThrow();
    const fake = structuredClone(QUY_TAC_MO_KHO_XUAT_HANG_TIEN);
    fake[0]!.nguon[0]!.trang = 857;
    expect(() => chungNhanTronMenhDeNguonQ11(source, fake)).toThrow();
    const alias = 'YEU_TO:' + MaYeuTo.NGUYET_SAT;
    expect(gopDiDanhDuongTinhNguonQ11(source.maMucNguon, [alias, alias, 'CAN_NGAY:GIAP'])).toEqual([
      'CAN_NGAY:GIAP',
      alias,
    ]);
    expect(() => gopDiDanhDuongTinhNguonQ11(source.maMucNguon, [alias])).toThrow();
    expect(() => gopDiDanhDuongTinhNguonQ11(source.maMucNguon, [alias, alias, alias])).toThrow();
    expect(gopDiDanhDuongTinhNguonQ11('Q11:SECTION_53', [alias, alias])).toEqual([alias, alias]);
    const date = '2026-11-29',
      b = bundle(date),
      pair = lich.tinhCanChiNgay(date);
    const f = factors.tinh({
      chiThang: b.q10.ngay.chiThangTaiGiuaNgay,
      canNgay: pair.can,
      chiNgay: pair.chi,
      dangThoVuong: b.thoVuong.dangThoVuong,
    });
    for (const poison of [
      (x: ReturnType<typeof bundle>) => {
        x.q11.theoMuc[53]!.chungNhanTronMenhDeNguon!.cacMenhDeKy[9]!.ketQuaDieuKien =
          'CHUA_DU_CHUNG_CU';
      },
      (x: ReturnType<typeof bundle>) => {
        Object.assign(x.q11.theoMuc[53]!.chungNhanTronMenhDeNguon!, { duocKetLuanNgay: true });
      },
      (x: ReturnType<typeof bundle>) => {
        x.q11.theoMuc[53]!.chungNhanTronMenhDeNguon!.cacMenhDeKy[22]!.ketQuaDieuKien =
          'CHUA_DU_CHUNG_CU';
      },
    ]) {
      const copy = structuredClone(b);
      poison(copy);
      expect(() => kiemTraTinhNhatQuanNguonQ10Q11(copy, pair, f, lich)).toThrow();
    }
  });

  it('765 legacy code rule audit is unchanged; source certification is NOT Q10 full-day precedence', () => {
    const audit = kiemKeRuleNguonQ11(rules);
    expect(audit.soRuleTongTrongCode).toBe(765);
    expect(audit.soRuleDaKhoaNguonQ11TrongCode).toBe(698);
    expect(audit.soRuleDaCoPhepDocDieuKien).toBe(688);
    expect(audit.soRuleKhongThuocNguonQ11).toBe(67);
    expect(audit.soRuleChuaCoPhepDocDieuKien).toBe(10);
  });
});
