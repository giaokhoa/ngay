import { describe, expect, it, vi } from 'vitest';

import { DungSuService } from '../activities/activities.service';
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
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { kiemTraTinhNhatQuanNguonQ10Q11 } from './q10-q11-source-consistency';
import { traChungCuHaiChieuQ11 } from './q11-dual-source-query';
import { layCauGhepNguonQ11 } from './q11-compound-source-proposition';
import { chungNhanTronMenhDeNguonQ11 } from './q11-original-section-closure';
import { layDauHieuNguPhapHanMucQ11 } from './q11-original-grammar-ledger';
import { layCauNguonCoPhamViQ11 } from './q11-source-proposition';

const solar = new TinhTietKhiService();
const lich = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const tz = 'Asia/Ho_Chi_Minh';
const source = (n: number) => DANH_MUC_73_DUNG_SU_Q11[n - 1]!;
const bundle = (d: string, z = tz) => lapBoChungCuNguonQ10Q11TheoNgay(d, z, lich, factors, rules);
const row = (b: ReturnType<typeof bundle>, n: number) => b.q11.theoMuc[n - 1]!;
const truth = (value: boolean) => (value ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN');
const unknown = 'CHUA_DU_CHUNG_CU';
// Independently transcribed Q5 天恩 fifteen fixed CanChi, Việt Tập I
// p404–405/PDF411–412 and Hán WYG_005-18b..19a; NOT from production.
const NGAY_THIEN_AN_GOC = new Set([
  'GIAP:TY',
  'AT:SUU',
  'BINH:DAN',
  'DINH:MAO',
  'MAU:THIN',
  'KY:MAO',
  'CANH:THIN',
  'TAN:TI',
  'NHAM:NGO',
  'QUY:MUI',
  'KY:DAU',
  'CANH:TUAT',
  'TAN:HOI',
  'NHAM:TY',
  'QUY:SUU',
]);
// Q6 8b/51b independent day-branch circles: 驛馬 and 天馬 are TWO
// operands of Q11 §§6/12, and neither can be substituted for 建日.
const HAI_MA_Q6_GOC: Readonly<Record<DiaChi, readonly [DiaChi, DiaChi]>> = {
  DAN: [DiaChi.THAN, DiaChi.NGO],
  MAO: [DiaChi.TI, DiaChi.THAN],
  THIN: [DiaChi.DAN, DiaChi.TUAT],
  TI: [DiaChi.HOI, DiaChi.TY],
  NGO: [DiaChi.THAN, DiaChi.DAN],
  MUI: [DiaChi.TI, DiaChi.THIN],
  THAN: [DiaChi.DAN, DiaChi.NGO],
  DAU: [DiaChi.HOI, DiaChi.THAN],
  TUAT: [DiaChi.THAN, DiaChi.TUAT],
  HOI: [DiaChi.TI, DiaChi.TY],
  TY: [DiaChi.DAN, DiaChi.DAN],
  SUU: [DiaChi.HOI, DiaChi.THIN],
};
const ketQuaCauGhepThienAn = (
  n: number,
  can: string,
  chi: DiaChi,
  thang?: DiaChi,
  dayStable = true,
) =>
  (n === 6 || n === 12) &&
  (!NGAY_THIEN_AN_GOC.has(can + ':' + chi) ||
    (thang !== undefined &&
      dayStable &&
      HAI_MA_Q6_GOC[thang].every((x) => x !== chi) &&
      chi !== thang))
    ? 'KHONG_KHOP_DIEU_KIEN'
    : unknown;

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
const yi6 = [
  '天徳',
  '月徳',
  '天徳合',
  '月徳合',
  '天赦',
  '天願',
  '王日',
  '開日',
  '又天恩與驛馬天馬建日併者',
];
const yi8 = [
  '天徳',
  '月徳',
  '天徳合',
  '月徳合',
  '天赦',
  '天願',
  '月恩',
  '四相',
  '時徳',
  '王日',
  '建日',
  '吉期',
  '天喜',
  '開日',
  '官日守日相日止宜襲爵受封',
];
const yi9 = [
  '天徳',
  '月徳',
  '天徳合',
  '月徳合',
  '天赦',
  '天願',
  '王日',
  '建日',
  '開日',
  '又月恩四相時徳吉期天喜與驛馬天馬併者',
];
const ji6 = [
  '月破',
  '平日',
  '收日',
  '閉日',
  '劫煞',
  '災煞',
  '月煞',
  '月刑',
  '月厭',
  '四廢',
  '往亡',
];
const ji8 = [
  '月破',
  '平日',
  '收日',
  '滿日',
  '閉日',
  '劫煞',
  '災煞',
  '月煞',
  '月刑',
  '月厭',
  '大時',
  '天吏',
  '四廢',
];
const baseYi6 = '宜天徳月徳天徳合月徳合天赦天願王日開日又天恩與驛馬天馬建日併者';
const baseJi6 = '忌月破平日收日閉日劫煞災煞月煞月刑月厭四廢往亡';
const cases = [
  {
    n: 6,
    title: '頒詔',
    hanTitle: '頒詔',
    viet: 845,
    han: '7b',
    yi: baseYi6,
    ji: baseJi6,
    y: yi6,
    j: ji6,
    clause: '又天恩與驛馬天馬建日併者',
  },
  {
    n: 8,
    title: '施恩封拜',
    hanTitle: '施恩封拜(襲爵受封同/)',
    viet: 846,
    han: '8a',
    yi: '宜天徳月徳天徳合月徳合天赦天願月恩四相時徳王日建日吉期天喜開日官日守日相日止宜襲爵受封',
    ji: '忌月破平日收日滿日閉日劫煞災煞月煞月刑月厭大時天吏四廢',
    y: yi8,
    j: ji8,
    clause: '官日守日相日止宜襲爵受封',
  },
  {
    n: 9,
    title: '詔命公卿招賢',
    hanTitle: '詔命公卿招賢',
    viet: 846,
    han: '8a',
    yi: '宜天徳月徳天徳合月徳合天赦天願王日建日開日又月恩四相時徳吉期天喜與驛馬天馬併者',
    ji: '忌月破平日收日滿日閉日劫煞災煞月煞月刑月厭大時天吏四廢往亡',
    y: yi9,
    j: [...ji8, '往亡'],
    clause: '又月恩四相時徳吉期天喜與驛馬天馬併者',
  },
  {
    n: 12,
    title: '宣政事',
    hanTitle: '宣政事',
    viet: 847,
    han: '9a',
    yi: baseYi6,
    ji: baseJi6,
    y: yi6,
    j: ji6,
    clause: '又天恩與驛馬天馬建日併者',
  },
] as const;

describe('D4 Q11 §§6/8/9/12 exact imperial edict source clauses: grouped Yi vs scoped investiture Yi', () => {
  it('pins EXACT Hán WYG_011-7b/8a/9a and Vietnamese vol I p845–847; no production vertical', () => {
    for (const c of cases) {
      const sec = source(c.n);
      expect(sec).toMatchObject({
        so: c.n,
        maMucNguon: `Q11:SECTION_${String(c.n).padStart(2, '0')}`,
        tieuDeHan: c.hanTitle,
        tenHan: c.title,
        trangHanMoDau: c.han,
        coVerticalHienTai: false,
      });
      expect(layNguyenVanHanMucQ11(sec.maMucNguon)).toMatchObject({
        tieuDeHan: c.hanTitle,
        trangHanMoDau: c.han,
        nenHan: c.yi,
        kyHan: c.ji,
      });
      const cert = chungNhanTronMenhDeNguonQ11(sec, [])!;
      expect(cert).toMatchObject({
        maMucNguon: sec.maMucNguon,
        trangViet: c.viet,
        trangHanMoDau: c.han,
        chuHanNen: c.yi,
        chuHanKy: c.ji,
        soMenhDeKyGoc: c.j.length,
        daKhoaVanBanHaiChungBan: true,
        daKhoaToanBoMucQ11TrongNgay: false,
        duocKetLuanNgay: false,
      });
      expect(cert.cacMenhDeNen.map((x) => x.chuHan)).toEqual(c.y);
      expect(cert.cacMenhDeKy.map((x) => x.chuHan)).toEqual(c.j);
      expect(cert.cacMenhDeNen.at(-1)!.ketQuaDieuKien).toBe(unknown);
      expect(cert).not.toHaveProperty('ngayTot');
    }
  });

  it('§6/§9/§12 each have ONE source-linked 又/與/併者 Yi conjunction; not 4–7 blanket extra Yi', () => {
    for (const n of [6, 9, 12]) {
      const original = cases.find((x) => x.n === n)!;
      const compounds = layCauGhepNguonQ11(source(n).maMucNguon);
      expect(compounds).toHaveLength(1);
      expect(compounds[0]).toMatchObject({
        maMucNguon: source(n).maMucNguon,
        tenHan: original.title,
        trangViet: original.viet,
        trangHanMoDau: original.han,
        phiaVanBanHan: 'YI',
        chuHanNguon: original.clause,
        dauHieuGhep: '又_與_併者',
        ketQuaDieuKien: unknown,
        duocKetLuanNgay: false,
      });
      expect(compounds[0]?.nhomTruoc.cacThanhPhanHan.length).toBeGreaterThan(0);
      expect(compounds[0]?.nhomSau.cacThanhPhanHan.length).toBeGreaterThan(0);
      expect(layDauHieuNguPhapHanMucQ11(source(n).maMucNguon)?.dauHieu).toContainEqual(
        expect.objectContaining({
          phia: 'YI',
          loai: 'TO_HOP_DIEU_KIEN_VOI_NHAU',
          chuHanNguon: original.clause,
        }),
      );
    }
    expect(layCauGhepNguonQ11('Q11:SECTION_08')).toEqual([]);
  });

  it('§8 explicitly restricts 官/守/相日 to subactivity 襲爵受封; never three root Yi or a date recommendation', () => {
    const original = source(8),
      scopes = layCauNguonCoPhamViQ11(original.maMucNguon);
    expect(scopes).toHaveLength(1);
    expect(scopes[0]).toMatchObject({
      maMucNguon: 'Q11:SECTION_08',
      chuHanNguon: '止宜襲爵受封',
      tenViecConHan: '襲爵受封',
      phiaVanBanHan: 'YI',
    });
    expect(layDauHieuNguPhapHanMucQ11(original.maMucNguon)?.dauHieu).toContainEqual(
      expect.objectContaining({
        loai: 'GIOI_HAN_CHI_RIENG_VIEC',
        phia: 'YI',
        chuHanNguon: '止宜襲爵受封',
      }),
    );
    const cert = chungNhanTronMenhDeNguonQ11(original, [])!;
    expect(cert.cacMenhDeNen).toHaveLength(15);
    expect(cert.cacMenhDeNen[14]!.chuHan).toBe('官日守日相日止宜襲爵受封');
    expect(cert.cacMenhDeNen[14]!.ketQuaDieuKien).toBe(unknown);
    expect(layCauNguonCoPhamViQ11('Q11:SECTION_06')).toEqual([]);
  });

  it('720 month×60 CanChi: Q4 建/開/平/收/滿/閉 and Q20 月破 independent Yi/Ji values; conjunction stays UNKNOWN', () => {
    let khai = 0,
      kien = 0,
      breaks = 0;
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
          const cert = chungNhanTronMenhDeNguonQ11(source(c.n), [], ctx)!;
          if (c.n === 9 || c.n === 8) {
            expect(['KHONG_KHOP_DIEU_KIEN', unknown]).toContain(
              cert.cacMenhDeNen.at(-1)!.ketQuaDieuKien,
            );
          } else {
            expect(cert.cacMenhDeNen.at(-1)!.ketQuaDieuKien).toBe(
              ketQuaCauGhepThienAn(c.n, day.can, day.chi, month),
            );
          }
          expect(cert.cacMenhDeKy.every((x) => x.ketQuaDieuKien !== unknown)).toBe(true);
          expect(cert.cacMenhDeKy[0]!.ketQuaDieuKien).toBe(
            truth(DIA_CHI_THEO_THU_TU[(DIA_CHI_THEO_THU_TU.indexOf(month) + 6) % 12] === day.chi),
          );
          expect(cert.cacMenhDeKy[1]!.ketQuaDieuKien).toBe(truth(officer === ThapNhiTruc.BINH));
          if (c.n === 8 || c.n === 9) {
            const kienIndex = c.n === 8 ? 10 : 7;
            expect(cert.cacMenhDeNen[kienIndex]!.ketQuaDieuKien).toBe(
              truth(officer === ThapNhiTruc.KIEN),
            );
            expect(cert.cacMenhDeKy[3]!.ketQuaDieuKien).toBe(truth(officer === ThapNhiTruc.MAN));
          }
          expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(
            [...cert.cacMenhDeNen, ...cert.cacMenhDeKy].every((x) => x.ketQuaDieuKien !== unknown),
          );
          expect(cert.duocKetLuanNgay).toBe(false);
        }
        if (officer === ThapNhiTruc.KHAI) khai++;
        if (officer === ThapNhiTruc.KIEN) kien++;
        if (day.chi === DIA_CHI_THEO_THU_TU[(DIA_CHI_THEO_THU_TU.indexOf(month) + 6) % 12])
          breaks++;
      }
    expect(khai).toBe(60);
    expect(kien).toBe(60);
    expect(breaks).toBe(60);
  }, 45000);

  it('365 real civil 2026 dates: 56 source-text certificates but all four edict headings have NO raw Yi/Ji or whole-source permission', () => {
    let during = 0,
      outside = 0;
    for (let i = 0; i < 365; i++) {
      const date = congNgayDanSu('2026-01-01', i),
        b = bundle(date);
      expect(b.soLanTinhYeuToNgay).toBe(1);
      expect(b.q11.theoMuc.filter((x) => x.chungNhanTronMenhDeNguon !== null)).toHaveLength(73);
      const pair = lich.tinhCanChiNgay(date);
      for (const c of cases) {
        const r = row(b, c.n),
          cert = r.chungNhanTronMenhDeNguon!;
        expect(r.nenCoChungCu).toEqual([]);
        expect(r.kyCoChungCu).toEqual([]);
        expect(cert.cacMenhDeNen).toHaveLength(c.y.length);
        expect(cert.cacMenhDeKy).toHaveLength(c.j.length);
        if (c.n === 9 || c.n === 8) {
          expect(['KHONG_KHOP_DIEU_KIEN', unknown]).toContain(
            cert.cacMenhDeNen.at(-1)!.ketQuaDieuKien,
          );
        } else {
          expect(cert.cacMenhDeNen.at(-1)!.ketQuaDieuKien).toBe(
            ketQuaCauGhepThienAn(
              c.n,
              pair.can,
              pair.chi,
              b.q10.ngay.chiThangTaiGiuaNgay,
              b.q10.ngay.tietKhiDoiChiThangTrongNgay.length === 0,
            ),
          );
        }
        expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(
          [...cert.cacMenhDeNen, ...cert.cacMenhDeKy].every((x) => x.ketQuaDieuKien !== unknown),
        );
        expect(cert.duocKetLuanNgay).toBe(false);
        expect(r.daKhoaToanBoMucQ11).toBe(false);
      }
      if (b.thoVuong.dangThoVuong) during++;
      else outside++;
    }
    expect(during).toBeGreaterThan(0);
    expect(outside).toBeGreaterThan(0);
  }, 90000);

  it('36 month-changing Jie ×3 IANA zones: every monthly root Yi/Ji UNKNOWN for civil day, grouped/scoped Yi remains UNKNOWN', () => {
    for (const zone of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland'])
      for (const term of jie) {
        const date = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, term), zone),
          b = bundle(date, zone);
        expect(b.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(term);
        for (const c of cases) {
          const cert = row(b, c.n).chungNhanTronMenhDeNguon!;
          // The fixed Q5 天恩 is still decidable on a solar Jie, though
          // month-based leaves are UNKNOWN for the entire local civil day.
          const pair = lich.tinhCanChiNgay(date);
          expect(cert.cacMenhDeNen.slice(0, -1).every((x) => x.ketQuaDieuKien === unknown)).toBe(
            true,
          );
          expect(cert.cacMenhDeNen.at(-1)!.ketQuaDieuKien).toBe(
            ketQuaCauGhepThienAn(c.n, pair.can, pair.chi),
          );
          expect(cert.cacMenhDeKy.every((x) => x.ketQuaDieuKien === unknown)).toBe(true);
          expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(false);
          expect(cert.duocKetLuanNgay).toBe(false);
        }
      }
  }, 30000);

  it('29 bidirectional date↔activity queries per heading share one source certificate and exactly one factor pass/date', () => {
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
      expect(dual.theoViec?.ngayCoChungCuNenNguon).toEqual([]);
      expect(dual.theoViec?.ngayCoChungCuKyNguon).toEqual([]);
      for (let i = 0; i < dates.length; i++) {
        const cert = dual.theoViec!.chungNhanNguonQ11TheoNgay[i]!.chungNhan!;
        const r = dual.theoViec!.chiTietChungCuTheoNgay[i]!.mucNguon;
        expect(r.chungNhanTronMenhDeNguon).toBe(cert);
        const pair = lich.tinhCanChiNgay(dates[i]!);
        if (c.n === 9 || c.n === 8) {
          expect(['KHONG_KHOP_DIEU_KIEN', unknown]).toContain(
            cert.cacMenhDeNen.at(-1)!.ketQuaDieuKien,
          );
        } else {
          expect(cert.cacMenhDeNen.at(-1)!.ketQuaDieuKien).toBe(
            ketQuaCauGhepThienAn(
              c.n,
              pair.can,
              pair.chi,
              bundle(dates[i]!).q10.ngay.chiThangTaiGiuaNgay,
              bundle(dates[i]!).q10.ngay.tietKhiDoiChiThangTrongNgay.length === 0,
            ),
          );
        }
        expect(cert.duocKetLuanNgay).toBe(false);
        expect(dual.theoViec!.ngayChuaDuChungCuKetLuan).toContain(dates[i]);
      }
    }
  }, 45000);

  it('fail closed on forged header/pagination/production vertical, altered source evidence and counterfeit whole-day selection', () => {
    for (const c of cases) {
      const sec = source(c.n);
      expect(() =>
        chungNhanTronMenhDeNguonQ11({ ...sec, tenHan: '假' + sec.tenHan }, []),
      ).toThrow();
      expect(() => chungNhanTronMenhDeNguonQ11({ ...sec, trangHanMoDau: '0a' }, [])).toThrow();
      expect(() => chungNhanTronMenhDeNguonQ11({ ...sec, coVerticalHienTai: true }, [])).toThrow();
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
      for (const poison of [
        (x: ReturnType<typeof bundle>) => {
          x.q11.theoMuc[c.n - 1]!.chungNhanTronMenhDeNguon!.cacMenhDeNen.at(-1)!.ketQuaDieuKien =
            'KHOP_DIEU_KIEN';
        },
        (x: ReturnType<typeof bundle>) => {
          Object.assign(x.q11.theoMuc[c.n - 1]!.chungNhanTronMenhDeNguon!, {
            daKhoaToanBoMucQ11TrongNgay:
              !x.q11.theoMuc[c.n - 1]!.chungNhanTronMenhDeNguon!.daKhoaToanBoMucQ11TrongNgay,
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
        expect(() => kiemTraTinhNhatQuanNguonQ10Q11(copy, canChi, f, lich)).toThrow();
      }
    }
    expect(ketQuaCauGhepThienAn(6, canChi.can, canChi.chi)).toBe('KHONG_KHOP_DIEU_KIEN');
    for (const section of [6, 12]) {
      const fakeMissingNegative = structuredClone(b);
      fakeMissingNegative.q11.theoMuc[section - 1]!.chungNhanTronMenhDeNguon!.cacMenhDeNen.at(
        -1,
      )!.ketQuaDieuKien = 'CHUA_DU_CHUNG_CU';
      expect(() => kiemTraTinhNhatQuanNguonQ10Q11(fakeMissingNegative, canChi, f, lich)).toThrow();
    }
    const fakeCompound = structuredClone(b);
    fakeCompound.q11.theoMuc[5]!.menhDeToHop = [];
    expect(() => kiemTraTinhNhatQuanNguonQ10Q11(fakeCompound, canChi, f, lich)).toThrow();
    const fakeScope = structuredClone(b);
    fakeScope.q11.theoMuc[7]!.menhDeCoPhamVi = [];
    expect(() => kiemTraTinhNhatQuanNguonQ10Q11(fakeScope, canChi, f, lich)).toThrow();
  });
});
