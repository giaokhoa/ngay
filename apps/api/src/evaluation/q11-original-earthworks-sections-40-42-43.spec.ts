import { describe, expect, it, vi } from 'vitest';

import { DungSuService } from '../activities/activities.service';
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
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { kiemTraTinhNhatQuanNguonQ10Q11 } from './q10-q11-source-consistency';
import { traChungCuHaiChieuQ11 } from './q11-dual-source-query';
import { chungNhanTronMenhDeNguonQ11 } from './q11-original-section-closure';
import { layDauHieuNguPhapHanMucQ11 } from './q11-original-grammar-ledger';
import { FOUR_TRIGRAM_MONTHS } from './q11-q5-seven-yi-test-helper';

const solar = new TinhTietKhiService();
const lich = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const tz = 'Asia/Ho_Chi_Minh';
const bundle = (date: string, zone = tz) =>
  lapBoChungCuNguonQ10Q11TheoNgay(date, zone, lich, factors, rules);
const source = (n: number) => DANH_MUC_73_DUNG_SU_Q11[n - 1]!;
const row = (b: ReturnType<typeof bundle>, n: number) => b.q11.theoMuc[n - 1]!;
const truth = (ok: boolean) => (ok ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN');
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
const K40 = [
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
const commonYi = ['天徳', '月徳', '天徳合', '月徳合', '天赦', '天願'];
const cases = [
  {
    n: 40,
    title: '營建宮室',
    viet: 854,
    han: '17a',
    yi: '宜天徳月徳天徳合月徳合天赦天願',
    ji: '忌月建土府月破平日收日閉日劫煞災煞月煞月刑月厭大時天吏四廢五墓土符地囊土王用事後',
    yiNames: commonYi,
    jiNames: K40,
  },
  {
    n: 42,
    title: '繕城郭',
    viet: 855,
    han: '17b',
    yi: '宜天徳月徳天徳合月徳合天赦天願月恩四相時徳三合福徳開日',
    ji: '忌月建土府月破平日收日劫煞災煞月煞月刑月厭大時天吏四廢五墓土符地囊土王用事後',
    yiNames: [...commonYi, '月恩', '四相', '時徳', '三合', '福徳', '開日'],
    jiNames: K40.filter((x) => x !== '閉日'),
  },
  {
    n: 43,
    title: '築隄防',
    viet: 855,
    han: '18a',
    yi: '宜成日閉日',
    ji: '忌土府月破平日收日劫煞災煞月煞月刑月厭大時天吏四廢土符地囊土王用事後',
    yiNames: ['成日', '閉日'],
    jiNames: K40.filter((x) => !['月建', '閉日', '五墓'].includes(x)),
  },
] as const;

describe('D4 Q11 §40/42/43: original earthworks, DIFFERENT Ji lists, all 後 source-only UNKNOWN', () => {
  it('pins EXACT Việt I p854–855, Hán WYG_011-17a/17b/18a, no production vertical', () => {
    for (const c of cases) {
      expect(source(c.n)).toMatchObject({
        so: c.n,
        maMucNguon: `Q11:SECTION_${String(c.n).padStart(2, '0')}`,
        tenHan: c.title,
        trangHanMoDau: c.han,
        coVerticalHienTai: false,
      });
      expect(layNguyenVanHanMucQ11(source(c.n).maMucNguon)).toMatchObject({
        tieuDeHan: c.title,
        trangHanMoDau: c.han,
        nenHan: c.yi,
        kyHan: c.ji,
      });
      const cert = chungNhanTronMenhDeNguonQ11(source(c.n), [])!;
      expect(cert).toMatchObject({
        maMucNguon: source(c.n).maMucNguon,
        trangViet: c.viet,
        trangHanMoDau: c.han,
        chuHanNen: c.yi,
        chuHanKy: c.ji,
        soMenhDeKyGoc: c.jiNames.length,
        daKhoaVanBanHaiChungBan: true,
        daKhoaToanBoMucQ11TrongNgay: false,
        duocKetLuanNgay: false,
      });
      expect(cert.cacMenhDeNen.map((x) => x.chuHan)).toEqual(c.yiNames);
      expect(cert.cacMenhDeKy.map((x) => x.chuHan)).toEqual(c.jiNames);
      expect(cert.cacMenhDeKy.at(-1)!.ketQuaDieuKien).toBe(unknown);
      expect(layDauHieuNguPhapHanMucQ11(source(c.n).maMucNguon)?.dauHieu).toContainEqual(
        expect.objectContaining({ loai: 'SAU_THO_VUONG', phia: 'JI', chuHanNguon: '土王用事後' }),
      );
      expect(cert).not.toHaveProperty('ngayTot');
    }
    expect(cases[0]!.jiNames).toContain('閉日');
    expect(cases[1]!.jiNames).not.toContain('閉日');
    expect(cases[2]!.jiNames).not.toContain('月建');
    expect(cases[2]!.jiNames).not.toContain('五墓');
  });

  it('720 month×CanChi: all 50 Ji method leaves except three AFTER have true/false on stable days; §43 Thành vs Bế separate', () => {
    let thanh = 0,
      be = 0,
      phi = 0,
      completeInOtherMonths = 0;
    for (const month of DIA_CHI_THEO_THU_TU)
      for (let i = 0; i < 60; i++) {
        const day = { can: THIEN_CAN_THEO_THU_TU[i % 10]!, chi: DIA_CHI_THEO_THU_TU[i % 12]! };
        const yeuTo = factors.tinh({
          chiThang: month,
          canNgay: day.can,
          chiNgay: day.chi,
          dangThoVuong: false,
        });
        const context = {
          chiThangTheoTiet: month,
          canChiNgay: day,
          tietKhiDoiChiThangTrongNgay: [],
          yeuTo,
        };
        for (const c of cases) {
          const cert = chungNhanTronMenhDeNguonQ11(source(c.n), [], context)!;
          expect(cert.cacMenhDeKy.slice(0, -1).every((x) => x.ketQuaDieuKien !== unknown)).toBe(
            true,
          );
          expect(cert.cacMenhDeKy.at(-1)!.ketQuaDieuKien).toBe(unknown);
          expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(false);
          expect(cert.duocKetLuanNgay).toBe(false);
          if (c.n === 43) {
            const officer = tinhThapNhiTruc(month, day.chi);
            expect(cert.cacMenhDeNen[0]!.ketQuaDieuKien).toBe(truth(officer === ThapNhiTruc.THANH));
            expect(cert.cacMenhDeNen[1]!.ketQuaDieuKien).toBe(truth(officer === ThapNhiTruc.BE));
            if (officer === ThapNhiTruc.THANH) thanh++;
            if (officer === ThapNhiTruc.BE) be++;
            expect(cert.cacMenhDeKy[0]!.ketQuaDieuKien).toBe(truth(officer === ThapNhiTruc.KIEN));
          } else if (!FOUR_TRIGRAM_MONTHS.includes(month)) {
            expect(cert.cacMenhDeNen.every((x) => x.ketQuaDieuKien !== unknown)).toBe(true);
            completeInOtherMonths++;
          }
          if (cert.cacMenhDeKy.slice(0, -1).some((x) => x.ketQuaDieuKien === 'KHOP_DIEU_KIEN'))
            phi++;
        }
      }
    expect(thanh).toBe(60);
    expect(be).toBe(60);
    expect(phi).toBeGreaterThan(0);
    expect(completeInOtherMonths).toBeGreaterThan(0);
  }, 25000);

  it('365 real dates of 2026: 48 text certificates; all 3 have no raw Yi/Ji, 1 factor pass, no final day selection', () => {
    let during = 0,
      outside = 0,
      stable = 0;
    for (let i = 0; i < 365; i++) {
      const d = congNgayDanSu('2026-01-01', i),
        b = bundle(d);
      expect(b.soLanTinhYeuToNgay).toBe(1);
      expect(b.q11.theoMuc.filter((x) => x.chungNhanTronMenhDeNguon !== null)).toHaveLength(66);
      for (const c of cases) {
        const r = row(b, c.n),
          cert = r.chungNhanTronMenhDeNguon!;
        expect(r.nenCoChungCu).toEqual([]);
        expect(r.kyCoChungCu).toEqual([]);
        expect(cert.cacMenhDeNen).toHaveLength(c.yiNames.length);
        expect(cert.cacMenhDeKy).toHaveLength(c.jiNames.length);
        expect(cert.cacMenhDeKy.at(-1)!.ketQuaDieuKien).toBe(unknown);
        expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(false);
        expect(cert.duocKetLuanNgay).toBe(false);
        expect(r.daKhoaToanBoMucQ11).toBe(false);
        expect(r).not.toHaveProperty('ngayTot');
      }
      if (b.thoVuong.dangThoVuong) during++;
      else outside++;
      if (!b.q10.ngay.tietKhiDoiChiThangTrongNgay.length) stable++;
    }
    expect(during).toBeGreaterThan(0);
    expect(outside).toBeGreaterThan(0);
    expect(stable).toBeGreaterThan(0);
  }, 25000);

  it('36 changing-month Jie ×3 IANA zones: all original Yi and Ji UNKNOWN for the entire civil day', () => {
    for (const zone of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland'])
      for (const term of jie) {
        const d = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, term), zone),
          b = bundle(d, zone);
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

  it('29 date→work/work→date two-way lookups for EACH heading use one factor pass and the SAME certificate', () => {
    const dates = Array.from({ length: 29 }, (_, i) => congNgayDanSu('2026-11-01', i));
    for (const c of cases) {
      const spy = vi.fn((ctx: Parameters<TinhYeuToNgayService['tinh']>[0]) => factors.tinh(ctx));
      const b = traChungCuHaiChieuQ11(
        dates,
        tz,
        { lich, yeuTo: { tinh: spy }, quyTac: rules },
        source(c.n).maMucNguon,
      );
      expect(spy).toHaveBeenCalledTimes(dates.length);
      expect(b.theoViec?.chungNhanNguonQ11TheoNgay).toHaveLength(dates.length);
      expect(b.theoViec?.ngayCoChungCuNenNguon).toEqual([]);
      expect(b.theoViec?.ngayCoChungCuKyNguon).toEqual([]);
      for (let i = 0; i < dates.length; i++) {
        const cert = b.theoViec!.chungNhanNguonQ11TheoNgay[i]!.chungNhan!;
        const actual = b.theoViec!.chiTietChungCuTheoNgay[i]!.mucNguon;
        expect(actual.chungNhanTronMenhDeNguon).toBe(cert);
        expect(cert.cacMenhDeKy.at(-1)!.ketQuaDieuKien).toBe(unknown);
        expect(cert.duocKetLuanNgay).toBe(false);
        expect(b.theoViec!.ngayChuaDuChungCuKetLuan).toContain(dates[i]);
      }
    }
  }, 25000);

  it('fail closed on invented source rule, forged title/pagination, 17↔18 Ji confusion and fake AFTER day certainty', () => {
    for (const c of cases) {
      expect(() =>
        chungNhanTronMenhDeNguonQ11({ ...source(c.n), tenHan: '假' + c.title }, []),
      ).toThrow();
      expect(() =>
        chungNhanTronMenhDeNguonQ11({ ...source(c.n), trangHanMoDau: '18b' }, []),
      ).toThrow();
      expect(() =>
        chungNhanTronMenhDeNguonQ11({ ...source(c.n), coVerticalHienTai: true }, []),
      ).toThrow();
    }
    const date = '2026-11-29',
      b = bundle(date),
      pair = lich.tinhCanChiNgay(date);
    const facts = factors.tinh({
      chiThang: b.q10.ngay.chiThangTaiGiuaNgay,
      canNgay: pair.can,
      chiNgay: pair.chi,
      dangThoVuong: b.thoVuong.dangThoVuong,
    });
    for (const c of cases) {
      for (const poison of [
        (x: ReturnType<typeof bundle>) => {
          x.q11.theoMuc[c.n - 1]!.chungNhanTronMenhDeNguon!.cacMenhDeKy.at(-1)!.ketQuaDieuKien =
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
});
