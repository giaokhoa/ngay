import { describe, expect, it, vi } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { QUY_TAC_CHINH_DUNG_CAT_TOC } from '../activities/chinh-dung-cat-toc-rules';
import { QUY_TAC_SUA_MONG_TAY_CHAN } from '../activities/sua-mong-tay-chan-rules';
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
const service = new DungSuService();
const zone = 'Asia/Ho_Chi_Minh';
const source = (n: number) => DANH_MUC_73_DUNG_SU_Q11[n - 1]!;
const bundle = (d: string, tz = zone) =>
  lapBoChungCuNguonQ10Q11TheoNgay(d, tz, lich, factors, service);
const row = (b: ReturnType<typeof bundle>, n: number) => b.q11.theoMuc[n - 1]!;
const truth = (a: boolean) => (a ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN');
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
const originalYi = ['除日', '解神', '除神'];
const originalJi = ['月建', '月破', '劫煞', '災煞', '月煞', '月刑', '月厭'];
const cases = [
  {
    n: 34,
    title: '整容剃頭',
    han: '15b',
    viet: 853,
    yi: '宜除日解神除神',
    ji: '忌月建月破劫煞災煞月煞月刑月厭丁日每月十二日十五日',
    j: [...originalJi, '丁日', '十二日', '十五日'],
    days: [12, 15],
    rules: QUY_TAC_CHINH_DUNG_CAT_TOC,
  },
  {
    n: 35,
    title: '整手足甲',
    han: '16a',
    viet: 853,
    yi: '宜除日解神除神',
    ji: '忌月建月破劫煞災煞月煞月刑月厭每月一日六日十五日十九日二十一日二十三日',
    j: [...originalJi, '一日', '六日', '十五日', '十九日', '二十一日', '二十三日'],
    days: [1, 6, 15, 19, 21, 23],
    rules: QUY_TAC_SUA_MONG_TAY_CHAN,
  },
] as const;

describe('D4 source Q11 §§34/35 grooming: exact 3 Yi, 10/13 Ji and local sóc-based lunar 12/15 vs 1/6/15/19/21/23', () => {
  it('pins Hán WYG_011-15b/16a and Việt I p853/PDF860; 3 Yi + exactly 10/13 ORIGINAL Ji, not extra stars', () => {
    for (const c of cases) {
      const muc = source(c.n);
      expect(muc).toMatchObject({
        so: c.n,
        tenHan: c.title,
        tieuDeHan: c.title,
        maMucNguon: `Q11:SECTION_${c.n}`,
        trangHanMoDau: c.han,
        coVerticalHienTai: true,
      });
      expect(layNguyenVanHanMucQ11(muc.maMucNguon)).toMatchObject({
        tieuDeHan: c.title,
        trangHanMoDau: c.han,
        nenHan: c.yi,
        kyHan: c.ji,
      });
      expect(c.rules).toHaveLength(originalYi.length + c.j.length);
      for (const r of c.rules) {
        expect(timChuHanChoRuleNguonQ11(muc.maMucNguon, r)).not.toBeNull();
        expect(r.nguon).toHaveLength(2);
        expect(r.nguon[0]?.loaiNguon).toBe('BAN_VIET');
        expect(r.nguon[0]?.trang).toBe(853);
        expect(r.nguon[1]?.loaiNguon).toBe('HAN_BAN');
        expect(r.nguon[1]?.ghiChu).toContain('WYG_011-' + c.han);
      }
      const cert = chungNhanTronMenhDeNguonQ11(muc, c.rules)!;
      expect(cert).toMatchObject({
        maMucNguon: muc.maMucNguon,
        trangHanMoDau: c.han,
        trangViet: 853,
        chuHanNen: c.yi,
        chuHanKy: c.ji,
        soMenhDeKyGoc: c.j.length,
        daKhoaVanBanHaiChungBan: true,
        daKhoaToanBoMucQ11TrongNgay: false,
        duocKetLuanNgay: false,
      });
      expect(cert.cacMenhDeNen.map((x) => x.chuHan)).toEqual(originalYi);
      expect(cert.cacMenhDeKy.map((x) => x.chuHan)).toEqual(c.j);
      expect(cert.cacMenhDeKy.filter((x) => x.loai === 'NGAY_AM').map((x) => x.ngay)).toEqual(
        c.days,
      );
      expect(cert).not.toHaveProperty('ngayTot');
    }
    expect(cases[0].j).not.toContain('一日');
    expect(cases[1].j).not.toContain('丁日');
    expect(cases[1].j).toContain('二十一日');
  });

  it('720 month×CanChi: Q4 Trực Trừ/Kiến, Q20 Nguyệt Phá, Q5 除神 alias remain independently testable; no lunar proof without sóc witness', () => {
    let tru = 0,
      kien = 0,
      breaks = 0,
      dayDinh = 0;
    for (const month of DIA_CHI_THEO_THU_TU)
      for (let i = 0; i < 60; i++) {
        const pair = { can: THIEN_CAN_THEO_THU_TU[i % 10]!, chi: DIA_CHI_THEO_THU_TU[i % 12]! };
        const ys = factors.tinh({
          chiThang: month,
          canNgay: pair.can,
          chiNgay: pair.chi,
          dangThoVuong: false,
        });
        const officer = tinhThapNhiTruc(month, pair.chi);
        const ctx = {
          chiThangTheoTiet: month,
          canChiNgay: pair,
          tietKhiDoiChiThangTrongNgay: [],
          yeuTo: ys,
        };
        for (const c of cases) {
          const cert = chungNhanTronMenhDeNguonQ11(source(c.n), c.rules, ctx)!;
          expect(cert.cacMenhDeNen[0]!.ketQuaDieuKien).toBe(truth(officer === ThapNhiTruc.TRU));
          expect(cert.cacMenhDeKy[0]!.ketQuaDieuKien).toBe(truth(officer === ThapNhiTruc.KIEN));
          expect(cert.cacMenhDeKy[1]!.ketQuaDieuKien).toBe(
            truth(pair.chi === DIA_CHI_THEO_THU_TU[(DIA_CHI_THEO_THU_TU.indexOf(month) + 6) % 12]),
          );
          expect(
            cert.cacMenhDeKy
              .filter((x) => x.loai === 'NGAY_AM')
              .every((x) => x.ketQuaDieuKien === unknown),
          ).toBe(true);
          if (c.n === 34) {
            expect(cert.cacMenhDeKy.find((x) => x.chuHan === '丁日')?.ketQuaDieuKien).toBe(
              truth(pair.can === ThienCan.DINH),
            );
          }
          expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(false);
          expect(cert.duocKetLuanNgay).toBe(false);
        }
        if (officer === ThapNhiTruc.TRU) tru++;
        if (officer === ThapNhiTruc.KIEN) kien++;
        if (pair.chi === DIA_CHI_THEO_THU_TU[(DIA_CHI_THEO_THU_TU.indexOf(month) + 6) % 12])
          breaks++;
        if (pair.can === ThienCan.DINH) dayDinh++;
      }
    expect(tru).toBe(60);
    expect(kien).toBe(60);
    expect(breaks).toBe(60);
    expect(dayDinh).toBe(72);
  }, 45000);

  it('365 real 2026 civil dates: 62 bilingual texts and SAME lunar day from shared new moon; 34/35 full source on non-Jie only', () => {
    let complete34 = 0,
      complete35 = 0,
      unknown34 = 0,
      unknown35 = 0;
    const seenDays = new Set<number>();
    for (let i = 0; i < 365; i++) {
      const date = congNgayDanSu('2026-01-01', i),
        b = bundle(date);
      expect(b.soLanTinhYeuToNgay).toBe(1);
      expect(b.q11.theoMuc.filter((x) => x.chungNhanTronMenhDeNguon !== null)).toHaveLength(65);
      const lunar = b.ngayAm.ngayTrongThang;
      expect(lunar).toBeGreaterThanOrEqual(1);
      expect(lunar).toBeLessThanOrEqual(30);
      seenDays.add(lunar);
      for (const c of cases) {
        const r = row(b, c.n),
          cert = r.chungNhanTronMenhDeNguon!;
        expect(cert.cacMenhDeNen).toHaveLength(3);
        expect(cert.cacMenhDeKy).toHaveLength(c.j.length);
        for (const leaf of cert.cacMenhDeKy.filter((x) => x.loai === 'NGAY_AM')) {
          expect(leaf.ketQuaDieuKien).toBe(truth(leaf.ngay === lunar));
        }
        expect(
          r.kyCoChungCu.filter((x) => x.loaiDieuKien === 'NGAY_AM').map((x) => x.maNgayAm),
        ).toEqual(c.days.includes(lunar as never) ? [lunar] : []);
        expect(cert.duocKetLuanNgay).toBe(false);
        expect(r.daKhoaToanBoMucQ11).toBe(false);
        if (cert.daKhoaToanBoMucQ11TrongNgay) {
          if (c.n === 34) complete34++;
          else complete35++;
        } else if (c.n === 34) unknown34++;
        else unknown35++;
      }
    }
    expect(complete34).toBeGreaterThan(300);
    expect(complete35).toBeGreaterThan(300);
    expect(unknown34).toBeGreaterThanOrEqual(12);
    expect(unknown35).toBeGreaterThanOrEqual(12);
    for (const d of [1, 6, 12, 15, 19, 21, 23]) expect(seenDays.has(d)).toBe(true);
  }, 60000);

  it('36 month-changing Jie ×3 IANA zones: lunar 1/6/12/15... and 丁 stem still known; monthly Q4/Q5/Q6 remain UNKNOWN', () => {
    for (const z of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland'])
      for (const term of jie) {
        const date = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, term), z),
          b = bundle(date, z);
        expect(b.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(term);
        for (const c of cases) {
          const cert = row(b, c.n).chungNhanTronMenhDeNguon!;
          // Trừ nhật Q4 and Giải Thần Q5 depend on the changing
          // solar month. 除神 = 五離 is a fixed 申/酉 DAY branch and
          // therefore stays independently provable even on Jie.
          expect(cert.cacMenhDeNen[0]!.ketQuaDieuKien).toBe(unknown);
          expect(cert.cacMenhDeNen[1]!.ketQuaDieuKien).toBe(unknown);
          expect(cert.cacMenhDeNen[2]!.ketQuaDieuKien).toBe(
            truth([DiaChi.THAN, DiaChi.DAU].includes(lich.tinhCanChiNgay(date).chi)),
          );
          expect(cert.cacMenhDeKy.slice(0, 7).every((x) => x.ketQuaDieuKien === unknown)).toBe(
            true,
          );
          expect(
            cert.cacMenhDeKy
              .filter((x) => x.loai === 'NGAY_AM')
              .every((x) => x.ketQuaDieuKien !== unknown),
          ).toBe(true);
          if (c.n === 34)
            expect(cert.cacMenhDeKy[7]!.ketQuaDieuKien).toBe(
              truth(lich.tinhCanChiNgay(date).can === ThienCan.DINH),
            );
          expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(false);
          expect(cert.duocKetLuanNgay).toBe(false);
        }
      }
  }, 30000);

  it('29 bidirectional original-source day↔work queries per heading share SAME certificate and ONE factor pass/date', () => {
    const dates = Array.from({ length: 29 }, (_, i) => congNgayDanSu('2026-11-01', i));
    for (const c of cases) {
      const spy = vi.fn((ctx: Parameters<TinhYeuToNgayService['tinh']>[0]) => factors.tinh(ctx));
      const dual = traChungCuHaiChieuQ11(
        dates,
        zone,
        { lich, yeuTo: { tinh: spy }, quyTac: service },
        source(c.n).maMucNguon,
      );
      expect(spy).toHaveBeenCalledTimes(dates.length);
      expect(dual.theoViec?.chungNhanNguonQ11TheoNgay).toHaveLength(dates.length);
      for (let i = 0; i < dates.length; i++) {
        const cert = dual.theoViec!.chungNhanNguonQ11TheoNgay[i]!.chungNhan!;
        const r = dual.theoViec!.chiTietChungCuTheoNgay[i]!.mucNguon;
        expect(r.chungNhanTronMenhDeNguon).toBe(cert);
        expect(
          cert.cacMenhDeKy
            .filter((x) => x.loai === 'NGAY_AM')
            .every((x) => x.ketQuaDieuKien !== unknown),
        ).toBe(true);
        expect(cert.duocKetLuanNgay).toBe(false);
        expect(dual.theoViec!.ngayChuaDuChungCuKetLuan).toContain(dates[i]);
      }
    }
  }, 45000);

  it('fail closed on forged heading/page, missing/duplicate rules, Q11 Hán anchor and impossible lunar sóc / civil-day mismatch', () => {
    for (const c of cases) {
      const sec = source(c.n);
      expect(() =>
        chungNhanTronMenhDeNguonQ11({ ...sec, tenHan: '假' + c.title }, c.rules),
      ).toThrow();
      expect(() =>
        chungNhanTronMenhDeNguonQ11({ ...sec, trangHanMoDau: '20a' }, c.rules),
      ).toThrow();
      expect(() => chungNhanTronMenhDeNguonQ11(sec, c.rules.slice(0, -1))).toThrow();
      expect(() => chungNhanTronMenhDeNguonQ11(sec, [...c.rules, c.rules[0]!])).toThrow();
      const fake = structuredClone(c.rules);
      fake[0]!.nguon[1]!.ghiChu = 'fake original Q11 page';
      expect(() => chungNhanTronMenhDeNguonQ11(sec, fake)).toThrow();
    }
    const date = '2026-11-29',
      b = bundle(date),
      canChi = lich.tinhCanChiNgay(date);
    const f = factors.tinh({
      chiThang: b.q10.ngay.chiThangTaiGiuaNgay,
      canNgay: canChi.can,
      chiNgay: canChi.chi,
      dangThoVuong: b.thoVuong.dangThoVuong,
    });
    for (const c of cases) {
      const fake = structuredClone(b);
      fake.q11.theoMuc[c.n - 1]!.chungNhanTronMenhDeNguon!.cacMenhDeKy.find(
        (x) => x.loai === 'NGAY_AM',
      )!.ketQuaDieuKien = unknown;
      expect(() => kiemTraTinhNhatQuanNguonQ10Q11(fake, canChi, f, lich)).toThrow();
    }
    for (const wrong of [
      { ...b.ngayAm, ngayTrongThang: 31 },
      { ...b.ngayAm, ngayTrongThang: b.ngayAm.ngayTrongThang === 1 ? 2 : 1 },
      { ...b.ngayAm, ngaySocKeTiep: b.ngayAm.ngaySoc },
    ]) {
      expect(() =>
        chungNhanTronMenhDeNguonQ11(source(34), QUY_TAC_CHINH_DUNG_CAT_TOC, {
          chiThangTheoTiet: b.q10.ngay.chiThangTaiGiuaNgay,
          tietKhiDoiChiThangTrongNgay: [],
          canChiNgay: canChi,
          yeuTo: f,
          ngayAm: wrong,
        }),
      ).toThrow('Sóc');
    }
  });

  it('fixed 12/15 vs six 1/6/15/19/21/23 lunar Ji are exact source days; do not collapse to civil date or stem', () => {
    for (const c of cases) {
      const cert = chungNhanTronMenhDeNguonQ11(source(c.n), c.rules)!;
      expect(cert.cacMenhDeKy.filter((x) => x.loai === 'NGAY_AM').map((x) => x.ngay)).toEqual(
        c.days,
      );
      expect(cert.cacMenhDeKy.filter((x) => x.loai === 'CAN_NGAY').map((x) => x.chuHan)).toEqual(
        c.n === 34 ? ['丁日'] : [],
      );
      expect(
        cert.cacMenhDeKy
          .filter((x) => x.loai === 'NGAY_AM')
          .every((x) => x.ketQuaDieuKien === unknown),
      ).toBe(true);
    }
  });
});
