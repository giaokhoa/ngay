import { describe, expect, it, vi } from 'vitest';

import { LoaiCongViec } from '../activities/activity-rule';
import { DungSuService } from '../activities/activities.service';
import { QUY_TAC_AN_GIUONG } from '../activities/an-giuong-rules';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { DiaChi, DIA_CHI_THEO_THU_TU } from '../calendar/domain/earthly-branch';
import { ThienCan, THIEN_CAN_THEO_THU_TU } from '../calendar/domain/heavenly-stem';
import { Mua } from '../calendar/domain/season';
import { TietKhi } from '../calendar/domain/solar-term';
import { ThapNhiTruc, THAP_NHI_TRUC_THEO_THU_TU } from '../calendar/domain/twelve-officer';
import { tinhMuaTheoChiThang } from '../calendar/season';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { MaYeuTo } from '../factors/domain/factor-code';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { layDacTaCanChiQ5DaKhoaQ11 } from '../factors/q5-source-can-chi-proof';
import { layDacTaYeuToThangDaKhoaQ11 } from '../factors/q11-monthly-verified-registry';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import { timChuHanChoRuleNguonQ11 } from './q11-original-lexical-proof';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { kiemTraTinhNhatQuanNguonQ10Q11 } from './q10-q11-source-consistency';
import { traChungCuHaiChieuQ11 } from './q11-dual-source-query';
import { chungNhanTronMenhDeNguonQ11 } from './q11-original-section-closure';

// Source-derived independent oracle: twelve month-branch positions from
// Vietnamese T1 Q4/Q6, Q5 and Q20, NOT imported runtime factor maps.
// All month tables list branches in order Dần→Sửu.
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
function monthMap(table: readonly DiaChi[]): Readonly<Record<DiaChi, DiaChi>> {
  if (table.length !== 12) throw new Error('Expected original twelve months');
  return Object.fromEntries(MONTHS.map((x, i) => [x, table[i]!])) as Record<DiaChi, DiaChi>;
}
const PHA = monthMap([
  DiaChi.THAN,
  DiaChi.DAU,
  DiaChi.TUAT,
  DiaChi.HOI,
  DiaChi.TY,
  DiaChi.SUU,
  DiaChi.DAN,
  DiaChi.MAO,
  DiaChi.THIN,
  DiaChi.TI,
  DiaChi.NGO,
  DiaChi.MUI,
]);
const KIEP = monthMap([
  DiaChi.HOI,
  DiaChi.THAN,
  DiaChi.TI,
  DiaChi.DAN,
  DiaChi.HOI,
  DiaChi.THAN,
  DiaChi.TI,
  DiaChi.DAN,
  DiaChi.HOI,
  DiaChi.THAN,
  DiaChi.TI,
  DiaChi.DAN,
]);
const TAI = monthMap([
  DiaChi.TY,
  DiaChi.DAU,
  DiaChi.NGO,
  DiaChi.MAO,
  DiaChi.TY,
  DiaChi.DAU,
  DiaChi.NGO,
  DiaChi.MAO,
  DiaChi.TY,
  DiaChi.DAU,
  DiaChi.NGO,
  DiaChi.MAO,
]);
const SAT = monthMap([
  DiaChi.SUU,
  DiaChi.TUAT,
  DiaChi.MUI,
  DiaChi.THIN,
  DiaChi.SUU,
  DiaChi.TUAT,
  DiaChi.MUI,
  DiaChi.THIN,
  DiaChi.SUU,
  DiaChi.TUAT,
  DiaChi.MUI,
  DiaChi.THIN,
]);
const HINH = monthMap([
  DiaChi.TI,
  DiaChi.TY,
  DiaChi.THIN,
  DiaChi.THAN,
  DiaChi.NGO,
  DiaChi.SUU,
  DiaChi.DAN,
  DiaChi.DAU,
  DiaChi.MUI,
  DiaChi.HOI,
  DiaChi.MAO,
  DiaChi.TUAT,
]);
const YEM = monthMap([
  DiaChi.TUAT,
  DiaChi.DAU,
  DiaChi.THAN,
  DiaChi.MUI,
  DiaChi.NGO,
  DiaChi.TI,
  DiaChi.THIN,
  DiaChi.MAO,
  DiaChi.DAN,
  DiaChi.SUU,
  DiaChi.TY,
  DiaChi.HOI,
]);
const DAI = monthMap([
  DiaChi.MAO,
  DiaChi.TY,
  DiaChi.DAU,
  DiaChi.NGO,
  DiaChi.MAO,
  DiaChi.TY,
  DiaChi.DAU,
  DiaChi.NGO,
  DiaChi.MAO,
  DiaChi.TY,
  DiaChi.DAU,
  DiaChi.NGO,
]);
const LAI = monthMap([
  DiaChi.DAU,
  DiaChi.NGO,
  DiaChi.MAO,
  DiaChi.TY,
  DiaChi.DAU,
  DiaChi.NGO,
  DiaChi.MAO,
  DiaChi.TY,
  DiaChi.DAU,
  DiaChi.NGO,
  DiaChi.MAO,
  DiaChi.TY,
]);
const MO: Readonly<Record<DiaChi, readonly [ThienCan, DiaChi]>> = {
  [DiaChi.DAN]: [ThienCan.AT, DiaChi.MUI],
  [DiaChi.MAO]: [ThienCan.AT, DiaChi.MUI],
  [DiaChi.THIN]: [ThienCan.MAU, DiaChi.THIN],
  [DiaChi.TI]: [ThienCan.BINH, DiaChi.TUAT],
  [DiaChi.NGO]: [ThienCan.BINH, DiaChi.TUAT],
  [DiaChi.MUI]: [ThienCan.MAU, DiaChi.THIN],
  [DiaChi.THAN]: [ThienCan.TAN, DiaChi.SUU],
  [DiaChi.DAU]: [ThienCan.TAN, DiaChi.SUU],
  [DiaChi.TUAT]: [ThienCan.MAU, DiaChi.THIN],
  [DiaChi.HOI]: [ThienCan.NHAM, DiaChi.THIN],
  [DiaChi.TY]: [ThienCan.NHAM, DiaChi.THIN],
  [DiaChi.SUU]: [ThienCan.MAU, DiaChi.THIN],
};
const PHE: Readonly<Record<Mua, readonly [ThienCan, DiaChi][]>> = {
  [Mua.XUAN]: [
    [ThienCan.CANH, DiaChi.THAN],
    [ThienCan.TAN, DiaChi.DAU],
  ],
  [Mua.HA]: [
    [ThienCan.NHAM, DiaChi.TY],
    [ThienCan.QUY, DiaChi.HOI],
  ],
  [Mua.THU]: [
    [ThienCan.GIAP, DiaChi.DAN],
    [ThienCan.AT, DiaChi.MAO],
  ],
  [Mua.DONG]: [
    [ThienCan.BINH, DiaChi.NGO],
    [ThienCan.DINH, DiaChi.TI],
  ],
};
const status = (value: boolean) => (value ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN');
function expected(month: DiaChi, day: { can: ThienCan; chi: DiaChi }) {
  const offset =
    (DIA_CHI_THEO_THU_TU.indexOf(day.chi) - DIA_CHI_THEO_THU_TU.indexOf(month) + 12) % 12;
  const officer = THAP_NHI_TRUC_THEO_THU_TU[offset]!;
  const same = ([can, chi]: readonly [ThienCan, DiaChi]) => can === day.can && chi === day.chi;
  return {
    yi: officer === ThapNhiTruc.NGUY,
    ji: [
      day.chi === PHA[month],
      officer === ThapNhiTruc.BINH,
      officer === ThapNhiTruc.THU,
      officer === ThapNhiTruc.BE,
      day.chi === KIEP[month],
      day.chi === TAI[month],
      day.chi === SAT[month],
      day.chi === HINH[month],
      day.chi === YEM[month],
      day.chi === DAI[month],
      day.chi === LAI[month],
      PHE[tinhMuaTheoChiThang(month)].some(same),
      same(MO[month]),
      day.chi === DiaChi.THAN,
    ],
  };
}

const sec = DANH_MUC_73_DUNG_SU_Q11[30]!;
const solar = new TinhTietKhiService();
const lich = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const tz = 'Asia/Ho_Chi_Minh';
const get = (date: string, z = tz) =>
  lapBoChungCuNguonQ10Q11TheoNgay(date, z, lich, factors, rules);
const row = (b: ReturnType<typeof get>) => b.q11.theoMuc[30]!;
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
const HANS = [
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
  '申日',
];
describe('D4 original §31 安牀 Kê giường: one 危日 Yi, 14 independent Q4/Q5/Q6/Q20 Ji', () => {
  it('exact original Vietnamese I p852/Hán WYG_011-15a, all 15 original Yi/Ji rules source pinned', () => {
    expect(sec).toMatchObject({
      so: 31,
      maMucNguon: 'Q11:SECTION_31',
      tenHan: '安牀',
      trangHanMoDau: '15a',
      coVerticalHienTai: true,
      maVerticalHienTai: LoaiCongViec.AN_GIUONG,
    });
    expect(layNguyenVanHanMucQ11('Q11:SECTION_31')).toMatchObject({
      tieuDeHan: '安牀',
      trangHanMoDau: '15a',
      nenHan: '宜危日',
      kyHan: '忌月破平日收日閉日劫煞災煞月煞月刑月厭大時天吏四廢五墓申日',
    });
    expect(QUY_TAC_AN_GIUONG).toHaveLength(15);
    expect(QUY_TAC_AN_GIUONG).toBe(rules.layQuyTac(LoaiCongViec.AN_GIUONG));
    const terms = QUY_TAC_AN_GIUONG.map((r) => timChuHanChoRuleNguonQ11(sec.maMucNguon, r)!);
    expect(terms.map((x) => x.chuNguonHan)).toEqual(['危日', ...HANS]);
    for (const rule of QUY_TAC_AN_GIUONG) {
      expect(rule.nguon).toEqual([
        expect.objectContaining({
          loaiNguon: 'BAN_VIET',
          tap: 1,
          quyen: 11,
          tenGoc: '安牀',
          trang: 852,
          daXacMinh: true,
        }),
        expect.objectContaining({
          loaiNguon: 'HAN_BAN',
          quyen: 11,
          tenGoc: '安牀',
          daXacMinh: true,
          ghiChu: expect.stringContaining('WYG_011-15a'),
        }),
      ]);
    }
    const specs = [
      [MaYeuTo.DAI_THOI, 6, 496, '大時'],
      [MaYeuTo.THIEN_LAI, 6, 500, '天吏'],
    ] as const;
    for (const [code, volume, page, name] of specs) {
      const original = layDacTaYeuToThangDaKhoaQ11(code)!;
      expect(original).toMatchObject({ ma: code, quyen: volume, tenHan: name });
      const def = original.danhMuc.filter((x) => x.ma === code);
      expect(def).toHaveLength(1);
      expect(def[0]!.nguon).toEqual([
        expect.objectContaining({
          loaiNguon: 'BAN_VIET',
          tap: 1,
          quyen: volume,
          trang: page,
          tenGoc: name,
        }),
        expect.objectContaining({ loaiNguon: 'HAN_BAN', quyen: volume, tenGoc: name }),
      ]);
    }
    expect(layDacTaCanChiQ5DaKhoaQ11(MaYeuTo.NGU_MO)).toMatchObject({
      tenHan: '五墓',
      loai: 'CAN_CHI_THEO_CHI_THANG',
      dinhNghia: {
        nguon: [
          expect.objectContaining({
            loaiNguon: 'BAN_VIET',
            tap: 1,
            quyen: 5,
            trang: 435,
            tenGoc: '五墓',
          }),
          expect.objectContaining({ loaiNguon: 'HAN_BAN', quyen: 5, tenGoc: '五墓' }),
        ],
      },
    });
    const proof = chungNhanTronMenhDeNguonQ11(sec, QUY_TAC_AN_GIUONG)!;
    expect(proof).toMatchObject({
      maMucNguon: 'Q11:SECTION_31',
      trangViet: 852,
      trangHanMoDau: '15a',
      chuHanNen: '宜危日',
      chuHanKy: '忌月破平日收日閉日劫煞災煞月煞月刑月厭大時天吏四廢五墓申日',
      soMenhDeKyGoc: 14,
      cacMenhDeNen: [
        expect.objectContaining({ chuHan: '危日', loai: 'TRUC', truc: ThapNhiTruc.NGUY }),
      ],
      daKhoaVanBanHaiChungBan: true,
      duocKetLuanNgay: false,
    });
    expect(proof.cacMenhDeKy.map((x) => x.chuHan)).toEqual(HANS);
    expect(proof.cacMenhDeKy[13]).toMatchObject({ loai: 'CHI_NGAY', chi: DiaChi.THAN });
  });

  it('720 month×60 CanChi independent Q4/Q5/Q6/Q20 oracles for one Yi and fourteen Ji', () => {
    let seenYi = 0,
      seenMonkey = 0,
      seenWumu = 0;
    for (const month of MONTHS) {
      for (let i = 0; i < 60; i++) {
        const day = { can: THIEN_CAN_THEO_THU_TU[i % 10]!, chi: DIA_CHI_THEO_THU_TU[i % 12]! };
        const fact = factors.tinh({
          chiThang: month,
          canNgay: day.can,
          chiNgay: day.chi,
          dangThoVuong: false,
        });
        const proof = chungNhanTronMenhDeNguonQ11(sec, QUY_TAC_AN_GIUONG, {
          chiThangTheoTiet: month,
          canChiNgay: day,
          tietKhiDoiChiThangTrongNgay: [],
          yeuTo: fact,
        })!;
        const oracle = expected(month, day);
        expect(proof.cacMenhDeNen.map((x) => x.ketQuaDieuKien)).toEqual([status(oracle.yi)]);
        expect(proof.cacMenhDeKy.map((x) => x.ketQuaDieuKien)).toEqual(oracle.ji.map(status));
        expect(proof.daKhoaToanBoMucQ11TrongNgay).toBe(true);
        expect(proof.duocKetLuanNgay).toBe(false);
        if (oracle.yi) seenYi++;
        if (oracle.ji[13]) seenMonkey++;
        if (oracle.ji[12]) seenWumu++;
      }
    }
    expect(seenYi).toBe(60);
    expect(seenMonkey).toBe(60);
    expect(seenWumu).toBeGreaterThan(0);
  }, 20000);

  it('365 real days in 2026: positive legacy raw rules equal original source predicate on stable dates', () => {
    let steady = 0,
      jieCount = 0;
    for (let i = 0; i < 365; i++) {
      const date = congNgayDanSu('2026-01-01', i);
      const b = get(date);
      const r = row(b);
      const proof = r.chungNhanTronMenhDeNguon!;
      expect(b.q11.theoMuc.filter((x) => x.chungNhanTronMenhDeNguon)).toHaveLength(29);
      expect(proof.cacMenhDeNen.map((x) => x.chuHan)).toEqual(['危日']);
      expect(proof.cacMenhDeKy.map((x) => x.chuHan)).toEqual(HANS);
      expect(r.daKhoaToanBoMucQ11).toBe(false);
      expect(proof.duocKetLuanNgay).toBe(false);
      expect(b.soLanTinhYeuToNgay).toBe(1);
      expect(b).not.toHaveProperty('ngayTot');
      const day = lich.tinhCanChiNgay(date);
      const month = b.q10.ngay.chiThangTaiGiuaNgay;
      const oracle = expected(month, day);
      expect(proof.cacMenhDeKy[13]?.ketQuaDieuKien).toBe(status(oracle.ji[13]!));
      expect(r.kyCoChungCu.some((x) => x.loaiDieuKien === 'CHI_NGAY')).toBe(oracle.ji[13] === true);
      if (b.q10.ngay.tietKhiDoiChiThangTrongNgay.length) {
        jieCount++;
        expect(proof.cacMenhDeNen.every((x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU')).toBe(true);
        expect(
          proof.cacMenhDeKy.slice(0, 13).every((x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU'),
        ).toBe(true);
        expect(proof.daKhoaToanBoMucQ11TrongNgay).toBe(false);
      } else {
        steady++;
        expect(proof.cacMenhDeNen[0]?.ketQuaDieuKien).toBe(status(oracle.yi));
        expect(proof.cacMenhDeKy.map((x) => x.ketQuaDieuKien)).toEqual(oracle.ji.map(status));
        expect(proof.daKhoaToanBoMucQ11TrongNgay).toBe(true);
      }
    }
    expect(steady).toBeGreaterThan(320);
    expect(jieCount).toBeGreaterThan(0);
  }, 20000);

  it('12 changing Jie × 3 IANA zones: thirteen monthly Ji UNKNOWN and fixed 申日 still known', () => {
    for (const z of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland']) {
      for (const term of jie) {
        const date = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, term), z);
        const b = get(date, z);
        const r = row(b);
        const proof = r.chungNhanTronMenhDeNguon!;
        expect(b.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(term);
        expect(proof.cacMenhDeNen[0]?.ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
        expect(
          proof.cacMenhDeKy.slice(0, 13).every((x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU'),
        ).toBe(true);
        expect(proof.cacMenhDeKy[13]?.ketQuaDieuKien).toBe(
          status(lich.tinhCanChiNgay(date).chi === DiaChi.THAN),
        );
        expect(proof.daKhoaToanBoMucQ11TrongNgay).toBe(false);
        expect(proof.duocKetLuanNgay).toBe(false);
        expect(r.nenCoChungCu).toEqual([]);
        expect(r.kyCoChungCu.every((x) => x.loaiDieuKien === 'CHI_NGAY')).toBe(true);
      }
    }
  }, 20000);

  it('two-way date/use queries share exactly the same source object and one factor pass per day', () => {
    const dates = Array.from({ length: 29 }, (_, i) => congNgayDanSu('2026-11-01', i));
    const spy = vi.fn((ctx: Parameters<TinhYeuToNgayService['tinh']>[0]) => factors.tinh(ctx));
    const result = traChungCuHaiChieuQ11(
      dates,
      tz,
      { lich, yeuTo: { tinh: spy }, quyTac: rules },
      'Q11:SECTION_31',
    );
    expect(spy).toHaveBeenCalledTimes(dates.length);
    for (const [i, d] of result.theoNgay.entries()) {
      const selected = result.theoViec!.chiTietChungCuTheoNgay[i]!.mucNguon;
      const comp = d.mucDaKhoaTronNguonQ11.find((r) => r.maMucNguon === 'Q11:SECTION_31');
      if (comp) expect(comp).toBe(selected);
      else expect(selected.chungNhanTronMenhDeNguon?.daKhoaToanBoMucQ11TrongNgay).toBe(false);
      expect(selected.chungNhanTronMenhDeNguon).not.toBeNull();
      expect(result.theoViec!.ngayChuaDuChungCuKetLuan).toContain(d.ngayDanSu);
    }
  }, 20000);

  it('forged Q5 Ngũ Mộ, source rules, Hán 申日 and completion flags fail closed', () => {
    const month = DiaChi.DAN;
    const day = { can: ThienCan.AT, chi: DiaChi.MUI };
    const facts = factors.tinh({
      chiThang: month,
      canNgay: day.can,
      chiNgay: day.chi,
      dangThoVuong: false,
    });
    expect(facts.some((x) => x.ma === MaYeuTo.NGU_MO)).toBe(true);
    const context = {
      chiThangTheoTiet: month,
      canChiNgay: day,
      tietKhiDoiChiThangTrongNgay: [],
      yeuTo: facts,
    };
    expect(
      chungNhanTronMenhDeNguonQ11(sec, QUY_TAC_AN_GIUONG, context)?.daKhoaToanBoMucQ11TrongNgay,
    ).toBe(true);
    expect(() =>
      chungNhanTronMenhDeNguonQ11(sec, QUY_TAC_AN_GIUONG, {
        ...context,
        yeuTo: facts.filter((x) => x.ma !== MaYeuTo.NGU_MO),
      }),
    ).toThrow();
    expect(() =>
      chungNhanTronMenhDeNguonQ11(sec, QUY_TAC_AN_GIUONG, {
        ...context,
        yeuTo: [...facts, ...facts.filter((x) => x.ma === MaYeuTo.NGU_MO)],
      }),
    ).toThrow();
    expect(() =>
      chungNhanTronMenhDeNguonQ11(sec, QUY_TAC_AN_GIUONG, {
        ...context,
        yeuTo: facts.map((x) => (x.ma === MaYeuTo.NGU_MO ? { ...x, nguon: [] } : x)),
      }),
    ).toThrow();
    expect(() =>
      chungNhanTronMenhDeNguonQ11(sec, QUY_TAC_AN_GIUONG.slice(0, -1), context),
    ).toThrow();
    expect(() =>
      chungNhanTronMenhDeNguonQ11(
        sec,
        [
          ...QUY_TAC_AN_GIUONG.slice(0, -1),
          { ...QUY_TAC_AN_GIUONG.at(-1)!, dieuKien: { loai: 'CHI_NGAY', chi: DiaChi.MAO } },
        ],
        context,
      ),
    ).toThrow();

    const b = get('2026-11-29');
    const pair = lich.tinhCanChiNgay('2026-11-29');
    const y = factors.tinh({
      chiThang: b.q10.ngay.chiThangTaiGiuaNgay,
      canNgay: pair.can,
      chiNgay: pair.chi,
      dangThoVuong: b.thoVuong.dangThoVuong,
    });
    const broken = structuredClone(b);
    broken.q11.theoMuc[30]!.chungNhanTronMenhDeNguon!.cacMenhDeKy[13]!.chuHan = '卯日';
    expect(() => kiemTraTinhNhatQuanNguonQ10Q11(broken, pair, y, lich)).toThrow(
      'Q11 có chứng nhận toàn mệnh đề giả',
    );
  }, 20000);
});
