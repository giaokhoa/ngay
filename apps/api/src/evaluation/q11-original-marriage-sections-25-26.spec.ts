import { describe, expect, it, vi } from 'vitest';
import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { DiaChi, DIA_CHI_THEO_THU_TU } from '../calendar/domain/earthly-branch';
import { ThienCan, THIEN_CAN_THEO_THU_TU } from '../calendar/domain/heavenly-stem';
import { TietKhi } from '../calendar/domain/solar-term';
import { Mua } from '../calendar/domain/season';
import { tinhMuaTheoChiThang } from '../calendar/season';
import { ThapNhiTruc } from '../calendar/domain/twelve-officer';
import { tinhThapNhiTruc } from '../calendar/twelve-officer';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { MaYeuTo } from '../factors/domain/factor-code';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { layDinhNghiaChiNgayQ5DaKhoaQ11 } from '../factors/q11-monthly-verified-registry';
import { layDacTaCanChiQ5DaKhoaQ11 } from '../factors/q5-source-can-chi-proof';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { kiemTraTinhNhatQuanNguonQ10Q11 } from './q10-q11-source-consistency';
import { traChungCuHaiChieuQ11 } from './q11-dual-source-query';
import { chungNhanTronMenhDeNguonQ11 } from './q11-original-section-closure';
import { FOUR_TRIGRAM_MONTHS } from './q11-q5-seven-yi-test-helper';

const MONTHS = [
  DiaChi.DAN,
  DiaChi.MAO,
  DiaChi.THIN,
  DiaChi.TI,
  DiaChi.NGO,
  DiaChi.MUI,
  DiaChi.THAN,
  DiaChi.DAU,
  DiaChi.TUAT,
  DiaChi.HOI,
  DiaChi.TY,
  DiaChi.SUU,
] as const;
const { DAN, MAO, THIN, TI, NGO, MUI, THAN, DAU, TUAT, HOI, TY, SUU } = DiaChi;
const { GIAP, AT, BINH, DINH, MAU, KY, CANH, TAN, NHAM, QUY } = ThienCan;
const T = [
  [NGO, TUAT],
  [MUI, HOI],
  [TY, THAN],
  [SUU, DAU],
  [DAN, TUAT],
  [MAO, HOI],
  [TY, THIN],
  [SUU, TI],
  [DAN, NGO],
  [MAO, MUI],
  [THIN, THAN],
  [TI, DAU],
] as const; // 三合 Q6 p476 two distinct day branches per month.
const LIU = [HOI, TUAT, DAU, THAN, MUI, NGO, TI, THIN, MAO, DAN, SUU, TY] as const;
const YUE_HAI = [TI, THIN, MAO, DAN, SUU, TY, HOI, TUAT, DAU, THAN, MUI, NGO] as const;
const NGU_MO: Readonly<Record<DiaChi, readonly [ThienCan, DiaChi]>> = {
  [DAN]: [AT, MUI],
  [MAO]: [AT, MUI],
  [THIN]: [MAU, THIN],
  [TI]: [BINH, TUAT],
  [NGO]: [BINH, TUAT],
  [MUI]: [MAU, THIN],
  [THAN]: [TAN, SUU],
  [DAU]: [TAN, SUU],
  [TUAT]: [MAU, THIN],
  [HOI]: [NHAM, THIN],
  [TY]: [NHAM, THIN],
  [SUU]: [MAU, THIN],
};
const TU_KY: Readonly<Record<Mua, readonly [ThienCan, DiaChi]>> = {
  [Mua.XUAN]: [GIAP, TY],
  [Mua.HA]: [BINH, TY],
  [Mua.THU]: [CANH, TY],
  [Mua.DONG]: [NHAM, TY],
};
const TU_CUNG: Readonly<Record<Mua, readonly [ThienCan, DiaChi]>> = {
  [Mua.XUAN]: [AT, HOI],
  [Mua.HA]: [DINH, HOI],
  [Mua.THU]: [TAN, HOI],
  [Mua.DONG]: [QUY, HOI],
};
const BAT_CHUYEN: readonly (readonly [ThienCan, DiaChi])[] = [
  [DINH, MUI],
  [KY, MUI],
  [CANH, THAN],
  [GIAP, DAN],
  [QUY, SUU],
]; // fixed five sexagenary dates Q5 p453, independent test oracle
const YI_BASE = [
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
  '三合',
  '天喜',
] as const;
const JI = [
  '月建',
  '月破',
  '平日',
  '收日',
  '滿日',
  '閉日',
  '劫煞',
  '災煞',
  '月煞',
  '月刑',
  '月害',
  '月厭',
  '大時',
  '天吏',
  '四廢',
  '四忌',
  '四窮',
  '五墓',
  '五離',
  '八專',
] as const;
const sections = [
  {
    idx: 24,
    id: 'Q11:SECTION_25',
    name: '結婚姻',
    page: '13a',
    viet: 850,
    yi: '宜天徳月徳天徳合月徳合天赦天願月恩四相時徳民日三合天喜六合五合',
    ji: '忌月建月破平日收日滿日閉日劫煞災煞月煞月刑月害月厭大時天吏四廢四忌四窮五墓五離八專',
    extra: true,
  },
  {
    idx: 25,
    id: 'Q11:SECTION_26',
    name: '納采問名',
    page: '13b',
    viet: 851,
    yi: '宜天徳月徳天徳合月徳合天赦天願月恩四相時徳民日三合天喜',
    ji: '忌月建月破平日收日滿日閉日劫煞災煞月煞月刑月害月厭大時天吏四廢四忌四窮五墓五離八專',
    extra: false,
  },
] as const;
const match = ([can, chi]: readonly [ThienCan, DiaChi], day: { can: ThienCan; chi: DiaChi }) =>
  can === day.can && chi === day.chi;
const status = (value: boolean) => (value ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN');
const solar = new TinhTietKhiService();
const lich = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const tz = 'Asia/Ho_Chi_Minh';
const bundle = (date: string, z = tz) =>
  lapBoChungCuNguonQ10Q11TheoNgay(date, z, lich, factors, rules);
const JIE = [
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
function oracle(
  section: (typeof sections)[number],
  month: DiaChi,
  day: { can: ThienCan; chi: DiaChi },
  source10: NonNullable<ReturnType<typeof chungNhanTronMenhDeNguonQ11>>,
  changing: boolean,
) {
  const position = MONTHS.indexOf(month as (typeof MONTHS)[number]);
  const season = tinhMuaTheoChiThang(month);
  const officer = tinhThapNhiTruc(month, day.chi);
  const tenXi = officer === ThapNhiTruc.THANH;
  const y10 = source10.cacMenhDeNen.map((x) => x.ketQuaDieuKien);
  const j10 = source10.cacMenhDeKy.map((x) => x.ketQuaDieuKien);
  const fixedYi = status(day.chi === DAN || day.chi === MAO);
  const yi = [
    ...y10.slice(0, 9),
    changing ? 'CHUA_DU_CHUNG_CU' : y10[9], // This is 王日, not 民日; must replace by independent 民日.
    changing ? 'CHUA_DU_CHUNG_CU' : status(T[position]!.includes(day.chi as never)),
    changing ? 'CHUA_DU_CHUNG_CU' : status(tenXi),
    ...(section.extra
      ? [changing ? 'CHUA_DU_CHUNG_CU' : status(day.chi === LIU[position]), fixedYi]
      : []),
  ];
  // 民日 is independent Q5 day-branch by season, NOT 王日 alias.
  const minRi: Readonly<Record<Mua, DiaChi>> = {
    [Mua.XUAN]: NGO,
    [Mua.HA]: DAU,
    [Mua.THU]: TY,
    [Mua.DONG]: MAO,
  };
  yi[9] = changing ? 'CHUA_DU_CHUNG_CU' : status(day.chi === minRi[season]);
  const ji = [
    changing ? 'CHUA_DU_CHUNG_CU' : status(officer === ThapNhiTruc.KIEN),
    ...j10.slice(0, 9), // §10 original Ji positions: 月破 through 月刑
    changing ? 'CHUA_DU_CHUNG_CU' : status(day.chi === YUE_HAI[position]),
    ...j10.slice(9), // 月厭 大時 天吏 四廢
    changing ? 'CHUA_DU_CHUNG_CU' : status(match(TU_KY[season], day)),
    changing ? 'CHUA_DU_CHUNG_CU' : status(match(TU_CUNG[season], day)),
    changing ? 'CHUA_DU_CHUNG_CU' : status(match(NGU_MO[month], day)),
    status(day.chi === THAN || day.chi === DAU), // Q5 五離 fixed day branches
    status(BAT_CHUYEN.some((pair) => match(pair, day))), // Q5 八專 fixed complete CanChi
  ];
  return { yi, ji, complete: !changing && !FOUR_TRIGRAM_MONTHS.includes(month) };
}
describe('D4 Q11 §25 結婚姻 and §26 納采問名 full original 14/12 Yi and 20 Ji', () => {
  it('exact two Vietnamese p850/851 + Hán 13a/13b sections, no fabricated legacy wedding vertical', () => {
    for (const h of sections) {
      const sec = DANH_MUC_73_DUNG_SU_Q11[h.idx]!;
      expect(sec).toMatchObject({
        so: h.idx + 1,
        maMucNguon: h.id,
        tenHan: h.name,
        trangHanMoDau: h.page,
        coVerticalHienTai: false,
      });
      expect(layNguyenVanHanMucQ11(h.id)).toMatchObject({
        tieuDeHan: h.name,
        trangHanMoDau: h.page,
        nenHan: h.yi,
        kyHan: h.ji,
      });
      const proof = chungNhanTronMenhDeNguonQ11(sec, [])!;
      expect(proof).toMatchObject({
        maMucNguon: h.id,
        tenHan: h.name,
        trangHanMoDau: h.page,
        trangViet: h.viet,
        chuHanNen: h.yi,
        chuHanKy: h.ji,
        soMenhDeKyGoc: 20,
        daKhoaVanBanHaiChungBan: true,
        daKhoaToanBoMucQ11TrongNgay: false,
        duocKetLuanNgay: false,
      });
      expect(proof.cacMenhDeNen.map((x) => x.chuHan)).toEqual([
        ...YI_BASE,
        ...(h.extra ? ['六合', '五合'] : []),
      ]);
      expect(proof.cacMenhDeKy.map((x) => x.chuHan)).toEqual(JI);
      expect(proof.cacMenhDeNen).toHaveLength(h.extra ? 14 : 12);
      expect(proof.cacMenhDeKy).toHaveLength(20);
      expect(proof.cacMenhDeKy[18]?.chuHan).toBe('五離');
      expect(proof.cacMenhDeKy[19]?.chuHan).toBe('八專');
    }
    for (const [code, name, page, method] of [
      [MaYeuTo.TU_KY, '四忌', 440, 'CAN_CHI_THEO_MUA'],
      [MaYeuTo.TU_CUNG, '四窮', 440, 'CAN_CHI_THEO_MUA'],
      [MaYeuTo.BAT_CHUYEN, '八專', 453, 'CAN_CHI_CO_DINH'],
      [MaYeuTo.NGU_MO, '五墓', 435, 'CAN_CHI_THEO_CHI_THANG'],
    ] as const) {
      const source = layDacTaCanChiQ5DaKhoaQ11(code)!;
      expect(source).toMatchObject({ ma: code, tenHan: name, loai: method });
      expect(source.dinhNghia.nguon).toEqual([
        expect.objectContaining({
          loaiNguon: 'BAN_VIET',
          quyen: 5,
          tap: 1,
          trang: page,
          tenGoc: name,
        }),
        expect.objectContaining({ loaiNguon: 'HAN_BAN', quyen: 5, tenGoc: name }),
      ]);
    }
    for (const [code, page, days] of [
      [MaYeuTo.NGU_HOP, 459, [DAN, MAO]],
      [MaYeuTo.NGU_LY, 460, [THAN, DAU]],
    ] as const) {
      const source = layDinhNghiaChiNgayQ5DaKhoaQ11(code)!;
      expect(source.chiNgay).toEqual(days);
      expect(source.nguon).toEqual([
        expect.objectContaining({ loaiNguon: 'BAN_VIET', quyen: 5, trang: page }),
        expect.objectContaining({ loaiNguon: 'HAN_BAN', quyen: 5 }),
      ]);
    }
  });
  it('720 month×60 CanChi verify original 14/12 Yi and 20 Ji via independent Q5/Q6/Q20 oracles', () => {
    let full = 0,
      unknown = 0,
      wuhe = 0,
      wuli = 0,
      bazhuan = 0;
    for (const month of MONTHS) {
      for (let i = 0; i < 60; i++) {
        const day = { can: THIEN_CAN_THEO_THU_TU[i % 10]!, chi: DIA_CHI_THEO_THU_TU[i % 12]! };
        const original = factors.tinh({
          chiThang: month,
          canNgay: day.can,
          chiNgay: day.chi,
          dangThoVuong: false,
        });
        const context = {
          chiThangTheoTiet: month,
          canChiNgay: day,
          tietKhiDoiChiThangTrongNgay: [],
          yeuTo: original,
        };
        const base = chungNhanTronMenhDeNguonQ11(DANH_MUC_73_DUNG_SU_Q11[9]!, [], context)!;
        for (const h of sections) {
          const cert = chungNhanTronMenhDeNguonQ11(DANH_MUC_73_DUNG_SU_Q11[h.idx]!, [], context)!;
          const expected = oracle(h, month, day, base, false);
          expect(cert.cacMenhDeNen.map((x) => x.ketQuaDieuKien)).toEqual(expected.yi);
          expect(cert.cacMenhDeKy.map((x) => x.ketQuaDieuKien)).toEqual(expected.ji);
          expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(expected.complete);
          expect(cert.duocKetLuanNgay).toBe(false);
          expect(
            cert.cacMenhDeNen.filter((x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU'),
          ).toHaveLength(expected.complete ? 0 : 2);
          if (h.extra && expected.yi[13] === 'KHOP_DIEU_KIEN') wuhe++;
          if (expected.ji[18] === 'KHOP_DIEU_KIEN' && h.extra) wuli++;
          if (expected.ji[19] === 'KHOP_DIEU_KIEN' && h.extra) bazhuan++;
        }
        if (FOUR_TRIGRAM_MONTHS.includes(month)) unknown++;
        else full++;
      }
    }
    expect(full).toBe(480);
    expect(unknown).toBe(240);
    expect(wuhe).toBe(120);
    expect(wuli).toBe(120);
    expect(bazhuan).toBe(60);
  }, 20000);
  it('365 real 2026 civil dates: exactly 21 bilingual source texts and conditional 25/26 source-day completeness', () => {
    let complete = 0,
      unknown = 0;
    for (let i = 0; i < 365; i++) {
      const date = congNgayDanSu('2026-01-01', i);
      const b = bundle(date);
      const month = b.q10.ngay.chiThangTaiGiuaNgay;
      const changing = b.q10.ngay.tietKhiDoiChiThangTrongNgay.length > 0;
      expect(b.q11.theoMuc.filter((x) => x.chungNhanTronMenhDeNguon !== null)).toHaveLength(40);
      expect(b.soLanTinhYeuToNgay).toBe(1);
      const day = lich.tinhCanChiNgay(date);
      const factorsNow = factors.tinh({
        chiThang: month,
        canNgay: day.can,
        chiNgay: day.chi,
        dangThoVuong: b.thoVuong.dangThoVuong,
      });
      const context = {
        chiThangTheoTiet: month,
        canChiNgay: day,
        tietKhiDoiChiThangTrongNgay: b.q10.ngay.tietKhiDoiChiThangTrongNgay,
        yeuTo: factorsNow,
      };
      const src10 = chungNhanTronMenhDeNguonQ11(DANH_MUC_73_DUNG_SU_Q11[9]!, [], context)!;
      for (const h of sections) {
        const row = b.q11.theoMuc[h.idx]!;
        const cert = row.chungNhanTronMenhDeNguon!;
        const exp = oracle(h, month, day, src10, changing);
        expect(row.nenCoChungCu).toEqual([]);
        expect(row.kyCoChungCu).toEqual([]);
        expect(cert.cacMenhDeNen.map((x) => x.ketQuaDieuKien)).toEqual(exp.yi);
        expect(cert.cacMenhDeKy.map((x) => x.ketQuaDieuKien)).toEqual(exp.ji);
        expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(exp.complete);
        expect(cert.duocKetLuanNgay).toBe(false);
      }
      if (!changing && !FOUR_TRIGRAM_MONTHS.includes(month)) complete++;
      else unknown++;
      expect(b).not.toHaveProperty('ngayTot');
    }
    expect(complete).toBeGreaterThan(0);
    expect(unknown).toBeGreaterThan(0);
  }, 20000);
  it('36 month-change Jie ×3 IANA zones: fixed 五合/五離/八專 known, all month/season predicates UNKNOWN', () => {
    for (const zone of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland']) {
      for (const term of JIE) {
        const date = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, term), zone);
        const b = bundle(date, zone);
        expect(b.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(term);
        const day = lich.tinhCanChiNgay(date);
        for (const h of sections) {
          const cert = b.q11.theoMuc[h.idx]!.chungNhanTronMenhDeNguon!;
          const yi = cert.cacMenhDeNen,
            ji = cert.cacMenhDeKy;
          expect(yi.slice(0, 12).every((x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU')).toBe(true);
          if (h.extra) {
            expect(yi[12]?.ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
            expect(yi[13]?.ketQuaDieuKien).toBe(status(day.chi === DAN || day.chi === MAO));
          }
          expect(ji.slice(0, 18).every((x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU')).toBe(true);
          expect(ji[18]?.ketQuaDieuKien).toBe(status(day.chi === THAN || day.chi === DAU));
          expect(ji[19]?.ketQuaDieuKien).toBe(status(BAT_CHUYEN.some((pair) => match(pair, day))));
          expect(cert.trangThai).toBe('CHUA_DU_NGU_CANH_CA_NGAY_GIAO_TIET');
          expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(false);
          expect(cert.duocKetLuanNgay).toBe(false);
        }
      }
    }
  }, 20000);
  it('29-day two-way source queries share objects and exactly one factor pass/day', () => {
    const dates = Array.from({ length: 29 }, (_, i) => congNgayDanSu('2026-11-01', i));
    for (const h of sections) {
      const spy = vi.fn((ctx: Parameters<TinhYeuToNgayService['tinh']>[0]) => factors.tinh(ctx));
      const query = traChungCuHaiChieuQ11(
        dates,
        tz,
        { lich, yeuTo: { tinh: spy }, quyTac: rules },
        h.id,
      );
      expect(spy).toHaveBeenCalledTimes(dates.length);
      for (const [i, day] of query.theoNgay.entries()) {
        const selected = query.theoViec!.chiTietChungCuTheoNgay[i]!.mucNguon;
        expect(selected.chungNhanTronMenhDeNguon).toBe(
          query.theoViec!.chungNhanNguonQ11TheoNgay[i]!.chungNhan,
        );
        expect(selected.chungNhanTronMenhDeNguon?.duocKetLuanNgay).toBe(false);
        expect(query.theoViec!.ngayChuaDuChungCuKetLuan).toContain(day.ngayDanSu);
      }
    }
  }, 20000);
  it('forged fixed Ji, Hán Yi, false day-complete and full-book verdict rejected by independent gate', () => {
    const b = bundle('2026-11-29');
    const day = lich.tinhCanChiNgay('2026-11-29');
    const original = factors.tinh({
      chiThang: b.q10.ngay.chiThangTaiGiuaNgay,
      canNgay: day.can,
      chiNgay: day.chi,
      dangThoVuong: b.thoVuong.dangThoVuong,
    });
    for (const h of sections) {
      for (const attack of [
        (x: ReturnType<typeof bundle>) => {
          x.q11.theoMuc[h.idx]!.chungNhanTronMenhDeNguon!.chuHanNen = '宜天恩';
        },
        (x: ReturnType<typeof bundle>) => {
          x.q11.theoMuc[h.idx]!.chungNhanTronMenhDeNguon!.cacMenhDeKy[19]!.ketQuaDieuKien =
            'CHUA_DU_CHUNG_CU';
        },
        (x: ReturnType<typeof bundle>) => {
          Object.assign(x.q11.theoMuc[h.idx]!.chungNhanTronMenhDeNguon!, { cacMenhDeKy: [] });
        },
        (x: ReturnType<typeof bundle>) => {
          x.q11.theoMuc[h.idx]!.chungNhanTronMenhDeNguon!.daKhoaToanBoMucQ11TrongNgay = false;
        },
        (x: ReturnType<typeof bundle>) => {
          Object.assign(x.q11.theoMuc[h.idx]!.chungNhanTronMenhDeNguon!, { duocKetLuanNgay: true });
        },
      ]) {
        const forged = structuredClone(b);
        attack(forged);
        expect(() => kiemTraTinhNhatQuanNguonQ10Q11(forged, day, original, lich)).toThrow(
          'Q11 có chứng nhận toàn mệnh đề giả',
        );
      }
    }
  });
});
