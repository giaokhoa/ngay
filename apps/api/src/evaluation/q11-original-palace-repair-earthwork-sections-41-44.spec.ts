import { describe, expect, it, vi } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { QUY_TAC_DONG_THO, QUY_TAC_SUA_CUNG_THAT } from '../activities/earthwork-rules';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { DIA_CHI_THEO_THU_TU } from '../calendar/domain/earthly-branch';
import { THIEN_CAN_THEO_THU_TU } from '../calendar/domain/heavenly-stem';
import { ThapNhiTruc } from '../calendar/domain/twelve-officer';
import { tinhThapNhiTruc } from '../calendar/twelve-officer';
import { TietKhi } from '../calendar/domain/solar-term';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { MaYeuTo } from '../factors/domain/factor-code';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { kiemTraTinhNhatQuanNguonQ10Q11 } from './q10-q11-source-consistency';
import { traChungCuHaiChieuQ11 } from './q11-dual-source-query';
import { chungNhanTronMenhDeNguonQ11 } from './q11-original-section-closure';
import { sourceRuleQ11DaKhoa } from './q11-native-fact-witness';
import { layDauHieuNguPhapHanMucQ11 } from './q11-original-grammar-ledger';
import { kiemKeRuleNguonQ11 } from './q11-source-coverage-audit';
import { FOUR_TRIGRAM_MONTHS } from './q11-q5-seven-yi-test-helper';

const solar = new TinhTietKhiService();
const lich = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const tz = 'Asia/Ho_Chi_Minh';
const source = (n: number) => DANH_MUC_73_DUNG_SU_Q11[n - 1]!;
const bundle = (d: string, zone = tz) =>
  lapBoChungCuNguonQ10Q11TheoNgay(d, zone, lich, factors, rules);
const row = (b: ReturnType<typeof bundle>, n: number) => b.q11.theoMuc[n - 1]!;
const truth = (x: boolean) => (x ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN');
const unknown = 'CHUA_DU_CHUNG_CU';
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
const ji = [
  '月建',
  '土府',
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
  '土符',
  '地囊',
  '土王用事後',
];
const six41 = ['月恩', '四相', '時徳', '三合', '福徳', '開日'];
const eleven44 = [
  '天徳',
  '月徳',
  '天徳合',
  '月徳合',
  '天赦',
  '天願',
  '月恩',
  '四相',
  '時徳',
  '三合',
  '開日',
];
const cases = [
  {
    n: 41,
    title: '修宮室',
    hanTitle: '修宮室',
    viet: 854,
    han: '17b',
    yi: '宜月恩四相時徳三合福徳開日',
    ky: '忌月建土府月破平日收日閉日劫煞災煞月煞月刑月厭大時天吏四廢五墓土符地囊土王用事後',
    yiNames: six41,
    codeRules: QUY_TAC_SUA_CUNG_THAT,
  },
  {
    n: 44,
    title: '興造動土',
    hanTitle: '興造動土(修造同/)',
    viet: 855,
    han: '18a',
    yi: '宜天徳月徳天徳合月徳合天赦天願月恩四相時徳三合開日',
    ky: '忌月建土府月破平日收日閉日劫煞災煞月煞月刑月厭大時天吏四廢五墓土符地囊土王用事後',
    yiNames: eleven44,
    codeRules: QUY_TAC_DONG_THO,
  },
] as const;

describe('D4 Q11 §41 修宮室 & §44 興造動土(修造同/): exact 6/18 and 11/18 source clauses, 後 UNKNOWN', () => {
  it('two editions Việt I p854–855, Hán WYG_011-17b/18a, full Hán heading vs shorter §44 activity label', () => {
    for (const c of cases) {
      expect(source(c.n)).toMatchObject({
        so: c.n,
        maMucNguon: `Q11:SECTION_${c.n}`,
        tieuDeHan: c.hanTitle,
        tenHan: c.title,
        trangHanMoDau: c.han,
        coVerticalHienTai: true,
      });
      expect(layNguyenVanHanMucQ11(source(c.n).maMucNguon)).toMatchObject({
        tieuDeHan: c.hanTitle,
        trangHanMoDau: c.han,
        nenHan: c.yi,
        kyHan: c.ky,
      });
      expect(c.codeRules).toHaveLength(c.yiNames.length + 18);
      for (const rule of c.codeRules) {
        expect(rule.nguon).toHaveLength(2);
        expect(rule.nguon[0]).toMatchObject({
          loaiNguon: 'BAN_VIET',
          tap: 1,
          quyen: 11,
          trang: c.viet,
          tenGoc: c.title,
          daXacMinh: true,
        });
        expect(rule.nguon[1]).toMatchObject({
          loaiNguon: 'HAN_BAN',
          quyen: 11,
          tenGoc: c.title,
          muc: c.hanTitle,
          daXacMinh: true,
        });
        expect(rule.nguon[1]?.ghiChu).toContain(`WYG_011-${c.han}`);
        expect(sourceRuleQ11DaKhoa(rule.nguon, c.title)).toBe(true);
      }
      const cert = chungNhanTronMenhDeNguonQ11(source(c.n), c.codeRules)!;
      expect(cert).toMatchObject({
        trangViet: c.viet,
        trangHanMoDau: c.han,
        daKhoaVanBanHaiChungBan: true,
        soMenhDeKyGoc: 18,
        daKhoaToanBoMucQ11TrongNgay: false,
        duocKetLuanNgay: false,
      });
      expect(cert.cacMenhDeNen.map((x) => x.chuHan)).toEqual(c.yiNames);
      expect(cert.cacMenhDeKy.map((x) => x.chuHan)).toEqual(ji);
      expect(cert.cacMenhDeKy.at(-1)!.ketQuaDieuKien).toBe(unknown);
      expect(layDauHieuNguPhapHanMucQ11(source(c.n).maMucNguon)?.dauHieu).toContainEqual(
        expect.objectContaining({ loai: 'SAU_THO_VUONG', phia: 'JI', chuHanNguon: '土王用事後' }),
      );
      expect(cert).not.toHaveProperty('ngayTot');
    }
  });

  it('720 month×CanChi: Q4 月建=Trực Kiến, Q4 開, 17 Ji true/false, Q5/Q6 Yi retain trigram UNKNOWN', () => {
    let kien = 0,
      khai = 0,
      other = 0,
      known41 = 0;
    for (const month of DIA_CHI_THEO_THU_TU)
      for (let i = 0; i < 60; i++) {
        const day = { can: THIEN_CAN_THEO_THU_TU[i % 10]!, chi: DIA_CHI_THEO_THU_TU[i % 12]! };
        const yeuTo = factors.tinh({
          chiThang: month,
          canNgay: day.can,
          chiNgay: day.chi,
          dangThoVuong: false,
        });
        const ctx = {
          chiThangTheoTiet: month,
          canChiNgay: day,
          tietKhiDoiChiThangTrongNgay: [],
          yeuTo,
        };
        const officer = tinhThapNhiTruc(month, day.chi);
        for (const c of cases) {
          const cert = chungNhanTronMenhDeNguonQ11(source(c.n), c.codeRules, ctx)!;
          expect(cert.cacMenhDeKy).toHaveLength(18);
          expect(cert.cacMenhDeKy[0]!.ketQuaDieuKien).toBe(truth(officer === ThapNhiTruc.KIEN));
          expect(cert.cacMenhDeKy[1]!.ketQuaDieuKien).toBe(truth(officer === ThapNhiTruc.KIEN));
          expect(cert.cacMenhDeKy.slice(0, 17).every((x) => x.ketQuaDieuKien !== unknown)).toBe(
            true,
          );
          expect(cert.cacMenhDeKy[17]!.ketQuaDieuKien).toBe(unknown);
          expect(cert.cacMenhDeNen.at(-1)!.ketQuaDieuKien).toBe(
            truth(officer === ThapNhiTruc.KHAI),
          );
          expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(false);
          expect(cert.duocKetLuanNgay).toBe(false);
          if (c.n === 41) {
            expect(cert.cacMenhDeNen.every((x) => x.ketQuaDieuKien !== unknown)).toBe(true);
            known41++;
          } else if (!FOUR_TRIGRAM_MONTHS.includes(month)) {
            expect(cert.cacMenhDeNen.every((x) => x.ketQuaDieuKien !== unknown)).toBe(true);
          }
          if (cert.cacMenhDeKy.slice(2, 17).some((x) => x.ketQuaDieuKien === 'KHOP_DIEU_KIEN'))
            other++;
        }
        if (officer === ThapNhiTruc.KIEN) kien++;
        if (officer === ThapNhiTruc.KHAI) khai++;
      }
    expect(kien).toBe(60);
    expect(khai).toBe(60);
    expect(known41).toBe(720);
    expect(other).toBeGreaterThan(0);
  }, 25000);

  it('365 real civil 2026 dates: 50 whole-text headings, no §41/44 complete day due to AFTER Ji', () => {
    let during = 0,
      outside = 0;
    for (let i = 0; i < 365; i++) {
      const day = congNgayDanSu('2026-01-01', i),
        b = bundle(day);
      expect(b.soLanTinhYeuToNgay).toBe(1);
      expect(b.q11.theoMuc.filter((x) => x.chungNhanTronMenhDeNguon !== null)).toHaveLength(69);
      for (const c of cases) {
        const r = row(b, c.n),
          cert = r.chungNhanTronMenhDeNguon!;
        expect(cert.cacMenhDeNen).toHaveLength(c.yiNames.length);
        expect(cert.cacMenhDeKy).toHaveLength(18);
        expect(cert.cacMenhDeKy[17]!.ketQuaDieuKien).toBe(unknown);
        expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(false);
        expect(cert.duocKetLuanNgay).toBe(false);
        expect(r.daKhoaToanBoMucQ11).toBe(false);
        expect(r.kyCoChungCu.some((x) => x.loaiDieuKien === 'THO_VUONG')).toBe(false);
      }
      if (b.thoVuong.dangThoVuong) during++;
      else outside++;
    }
    expect(during).toBeGreaterThan(0);
    expect(outside).toBeGreaterThan(0);
  }, 90000);

  it('36 changing-month Jie ×3 IANA zones: no monthly Q11 Yi/Ji predicate turns into whole-day certainty', () => {
    for (const z of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland'])
      for (const term of jie) {
        const day = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, term), z),
          b = bundle(day, z);
        expect(b.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(term);
        for (const c of cases) {
          const cert = row(b, c.n).chungNhanTronMenhDeNguon!;
          expect(cert.cacMenhDeNen.every((x) => x.ketQuaDieuKien === unknown)).toBe(true);
          expect(cert.cacMenhDeKy.every((x) => x.ketQuaDieuKien === unknown)).toBe(true);
          expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(false);
          expect(cert.duocKetLuanNgay).toBe(false);
        }
      }
  }, 25000);

  it('29 bidirectional date↔work lookups per heading preserve ONE factor pass per date + SAME certificate', () => {
    const dates = Array.from({ length: 29 }, (_, i) => congNgayDanSu('2026-11-01', i));
    for (const c of cases) {
      const spy = vi.fn((ctx: Parameters<TinhYeuToNgayService['tinh']>[0]) => factors.tinh(ctx));
      const dual = traChungCuHaiChieuQ11(
        dates,
        tz,
        { lich, yeuTo: { tinh: spy }, quyTac: rules },
        source(c.n).maMucNguon,
      );
      expect(spy).toHaveBeenCalledTimes(dates.length);
      expect(dual.theoViec?.chungNhanNguonQ11TheoNgay).toHaveLength(dates.length);
      for (let i = 0; i < dates.length; i++) {
        const cert = dual.theoViec!.chungNhanNguonQ11TheoNgay[i]!.chungNhan!;
        const r = dual.theoViec!.chiTietChungCuTheoNgay[i]!.mucNguon;
        expect(r.chungNhanTronMenhDeNguon).toBe(cert);
        expect(cert.cacMenhDeKy[17]!.ketQuaDieuKien).toBe(unknown);
        expect(cert.duocKetLuanNgay).toBe(false);
        expect(dual.theoViec!.ngayChuaDuChungCuKetLuan).toContain(dates[i]);
      }
    }
  }, 25000);

  it('reject forgery of Hán title/page, missing after-rule, substituted 土府/土符, fake source ref or full-day certificate', () => {
    for (const c of cases) {
      expect(() =>
        chungNhanTronMenhDeNguonQ11({ ...source(c.n), tenHan: '假' + c.title }, c.codeRules),
      ).toThrow();
      expect(() =>
        chungNhanTronMenhDeNguonQ11({ ...source(c.n), trangHanMoDau: '19a' }, c.codeRules),
      ).toThrow();
      expect(() => chungNhanTronMenhDeNguonQ11(source(c.n), c.codeRules.slice(0, -1))).toThrow();
      const wrong = structuredClone(c.codeRules);
      wrong[c.yiNames.length + 1]!.dieuKien = { loai: 'YEU_TO', ma: MaYeuTo.THO_PHU_TIN };
      expect(() => chungNhanTronMenhDeNguonQ11(source(c.n), wrong)).toThrow();
      const fakeHan = structuredClone(c.codeRules);
      fakeHan[0]!.nguon[1]!.ghiChu = 'FAKE Q11 scan p0';
      expect(() => chungNhanTronMenhDeNguonQ11(source(c.n), fakeHan)).toThrow();
      if (c.n === 44) {
        const aliasFake = structuredClone(c.codeRules);
        Object.assign(aliasFake[0]!.nguon[1]!, { muc: '興造動土' });
        expect(() => chungNhanTronMenhDeNguonQ11(source(c.n), aliasFake)).toThrow();
      }
    }
    const date = '2026-11-29',
      b = bundle(date),
      pair = lich.tinhCanChiNgay(date),
      facts = factors.tinh({
        chiThang: b.q10.ngay.chiThangTaiGiuaNgay,
        canNgay: pair.can,
        chiNgay: pair.chi,
        dangThoVuong: b.thoVuong.dangThoVuong,
      });
    for (const c of cases) {
      for (const poison of [
        (x: ReturnType<typeof bundle>) => {
          x.q11.theoMuc[c.n - 1]!.chungNhanTronMenhDeNguon!.cacMenhDeKy[17]!.ketQuaDieuKien =
            'KHOP_DIEU_KIEN';
        },
        (x: ReturnType<typeof bundle>) => {
          Object.assign(x.q11.theoMuc[c.n - 1]!.chungNhanTronMenhDeNguon!, {
            daKhoaToanBoMucQ11TrongNgay: true,
          });
        },
        (x: ReturnType<typeof bundle>) => {
          Object.assign(x.q11.theoMuc[c.n - 1]!.chungNhanTronMenhDeNguon!, {
            duocKetLuanNgay: true,
          });
        },
      ]) {
        const copy = structuredClone(b);
        poison(copy);
        expect(() => kiemTraTinhNhatQuanNguonQ10Q11(copy, pair, facts, lich)).toThrow();
      }
    }
  });

  it('audit 765 unchanged legacy production rules: exact source-lock and readability gained, not a new date selector', () => {
    const audit = kiemKeRuleNguonQ11(rules);
    expect(audit.soRuleTongTrongCode).toBe(765);
    expect(audit.soRuleDaKhoaNguonQ11TrongCode).toBe(727);
    expect(audit.soRuleDaCoPhepDocDieuKien).toBe(717);
    expect(audit.soRuleKhongThuocNguonQ11).toBe(38);
    expect(audit.soRuleChuaCoPhepDocDieuKien).toBe(10);
  });
});
