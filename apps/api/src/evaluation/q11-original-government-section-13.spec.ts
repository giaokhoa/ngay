import { describe, expect, it, vi } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { DIA_CHI_THEO_THU_TU, DiaChi } from '../calendar/domain/earthly-branch';
import { THIEN_CAN_THEO_THU_TU, ThienCan } from '../calendar/domain/heavenly-stem';
import { Mua } from '../calendar/domain/season';
import { TietKhi } from '../calendar/domain/solar-term';
import { ThapNhiTruc } from '../calendar/domain/twelve-officer';
import { tinhMuaTheoChiThang } from '../calendar/season';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { MaYeuTo } from '../factors/domain/factor-code';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { layDacTaNguonQ5MoRong } from '../factors/q5-extended-source-proof';
import { layDacTaNguyetPhaLienQuyenQ11 } from '../factors/q20-cross-volume-monthly-break-proof';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { kiemTraTinhNhatQuanNguonQ10Q11 } from './q10-q11-source-consistency';
import { traChungCuHaiChieuQ11 } from './q11-dual-source-query';
import { chungNhanTronMenhDeNguonQ11 } from './q11-original-section-closure';

// Original Q5 WYG_005-18b and scanned Vietnamese I printed p404 diagram:
// 甲子..戊辰, 己卯..癸未, 己酉..癸丑, 15 days in the 60-day cycle.
// NOT imported from fixed-seasonal-factor-definitions.ts.
const GRACE = new Set([
  'GIAP-TY',
  'AT-SUU',
  'BINH-DAN',
  'DINH-MAO',
  'MAU-THIN',
  'KY-MAO',
  'CANH-THIN',
  'TAN-TI',
  'NHAM-NGO',
  'QUY-MUI',
  'KY-DAU',
  'CANH-TUAT',
  'TAN-HOI',
  'NHAM-TY',
  'QUY-SUU',
]);
// The next 7 month maps independently transcribe Q4/Q6/Q20 original tables.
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
function mapMonth(values: readonly DiaChi[]): Readonly<Record<DiaChi, DiaChi>> {
  if (values.length !== 12) throw new Error('Source month table must have 12 values');
  return Object.fromEntries(MONTHS.map((x, i) => [x, values[i]!])) as Record<DiaChi, DiaChi>;
}
const PHA = mapMonth([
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
const KIEP = mapMonth([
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
const TAI = mapMonth([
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
const SAT = mapMonth([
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
const HINH = mapMonth([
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
const YEM = mapMonth([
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
const branchAt = (month: DiaChi, offset: number): DiaChi =>
  DIA_CHI_THEO_THU_TU[(DIA_CHI_THEO_THU_TU.indexOf(month) + offset) % 12]!;
function independentOracle(month: DiaChi, day: { can: ThienCan; chi: DiaChi }) {
  return {
    yi: GRACE.has(day.can + '-' + day.chi),
    ji: [
      day.chi === PHA[month],
      day.chi === branchAt(month, 3),
      day.chi === branchAt(month, 9),
      day.chi === branchAt(month, 11),
      day.chi === KIEP[month],
      day.chi === TAI[month],
      day.chi === SAT[month],
      day.chi === HINH[month],
      day.chi === YEM[month],
      PHE[tinhMuaTheoChiThang(month)].some(([can, chi]) => can === day.can && chi === day.chi),
    ],
  };
}
const state = (v: boolean) => (v ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN');
const sec = DANH_MUC_73_DUNG_SU_Q11[12]!;
const solar = new TinhTietKhiService();
const lich = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const tz = 'Asia/Ho_Chi_Minh';
const bundle = (date: string, zone = tz) =>
  lapBoChungCuNguonQ10Q11TheoNgay(date, zone, lich, factors, rules);
const row = (result: ReturnType<typeof bundle>) => result.q11.theoMuc[12]!;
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

describe('D4 Q11 §13 布政事: independent Q5 天恩 Yi plus ten Q4/Q5/Q6/Q20 Ji; NO Q10 verdict', () => {
  it('locks entire scanned Vietnamese I p847 and WYG_011-9b 1 Yi/10 Ji, no invented crosswalk', () => {
    expect(sec).toMatchObject({
      so: 13,
      maMucNguon: 'Q11:SECTION_13',
      tieuDeHan: '布政事',
      trangHanMoDau: '9b',
      coVerticalHienTai: false,
    });
    expect(sec.maVerticalHienTai).toBeUndefined();
    expect(layNguyenVanHanMucQ11(sec.maMucNguon)).toMatchObject({
      tieuDeHan: '布政事',
      trangHanMoDau: '9b',
      nenHan: '宜天恩',
      kyHan: '忌月破平日收日閉日劫煞災煞月煞月刑月厭四廢',
    });
    const spec = layDacTaNguonQ5MoRong(MaYeuTo.THIEN_AN)!;
    if (!spec || spec.ma !== MaYeuTo.THIEN_AN || spec.phuongPhap !== 'CAN_CHI_CO_DINH') {
      throw new Error('Thiếu nguồn Can Chi cố định Q5 Thiên Ân');
    }
    expect(spec).toMatchObject({
      ma: MaYeuTo.THIEN_AN,
      tenHan: '天恩',
      phuongPhap: 'CAN_CHI_CO_DINH',
      canChiThangRequired: false,
    });
    expect(spec.dinhNghia.nguon).toEqual([
      expect.objectContaining({
        loaiNguon: 'BAN_VIET',
        tap: 1,
        quyen: 5,
        trang: 404,
        tenGoc: '天恩',
        daXacMinh: true,
      }),
      expect.objectContaining({
        loaiNguon: 'HAN_BAN',
        quyen: 5,
        tenGoc: '天恩',
        daXacMinh: true,
      }),
    ]);
    expect(spec.dinhNghia.canChiNgay.map((day) => day.can + '-' + day.chi).sort()).toEqual(
      [...GRACE].sort(),
    );
    expect(layDacTaNguyetPhaLienQuyenQ11(MaYeuTo.NGUYET_PHA)?.tenHan).toBe('月破');
    const textOnly = chungNhanTronMenhDeNguonQ11(sec, [])!;
    expect(textOnly).toMatchObject({
      maMucNguon: 'Q11:SECTION_13',
      trangViet: 847,
      trangHanMoDau: '9b',
      chuHanNen: '宜天恩',
      chuHanKy: '忌月破平日收日閉日劫煞災煞月煞月刑月厭四廢',
      soMenhDeKyGoc: 10,
      daKhoaVanBanHaiChungBan: true,
      daKhoaToanBoMucQ11TrongNgay: false,
      duocKetLuanNgay: false,
    });
    expect(textOnly.cacMenhDeNen).toEqual([
      {
        chuHan: '天恩',
        loai: 'YEU_TO',
        maYeuTo: MaYeuTo.THIEN_AN,
        ketQuaDieuKien: 'CHUA_DU_CHUNG_CU',
      },
    ]);
    expect(textOnly.cacMenhDeKy.map((x) => x.chuHan)).toEqual([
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
    ]);
    expect(textOnly.cacMenhDeKy[1]).toMatchObject({ loai: 'TRUC', truc: ThapNhiTruc.BINH });
    expect(textOnly.cacMenhDeKy[2]).toMatchObject({ loai: 'TRUC', truc: ThapNhiTruc.THU });
    expect(textOnly.cacMenhDeKy[3]).toMatchObject({ loai: 'TRUC', truc: ThapNhiTruc.BE });
    expect(textOnly).not.toHaveProperty('ngayTot');
  });

  it('12 months × 60 sexagenary days independently validate 1 Yi and 10 Ji from source tables', () => {
    let yiCount = 0,
      jiCount = 0,
      neitherCount = 0;
    for (const month of MONTHS) {
      for (let i = 0; i < 60; i++) {
        const day = {
          can: THIEN_CAN_THEO_THU_TU[i % 10]!,
          chi: DIA_CHI_THEO_THU_TU[i % 12]!,
        };
        const y = factors.tinh({
          chiThang: month,
          canNgay: day.can,
          chiNgay: day.chi,
          dangThoVuong: false,
        });
        const actual = chungNhanTronMenhDeNguonQ11(sec, [], {
          chiThangTheoTiet: month,
          canChiNgay: day,
          tietKhiDoiChiThangTrongNgay: [],
          yeuTo: y,
        })!;
        const expected = independentOracle(month, day);
        expect(actual.cacMenhDeNen.map((x) => x.ketQuaDieuKien)).toEqual([state(expected.yi)]);
        expect(actual.cacMenhDeKy.map((x) => x.ketQuaDieuKien)).toEqual(expected.ji.map(state));
        expect(actual.daKhoaToanBoMucQ11TrongNgay).toBe(true);
        expect(actual.trangThai).toBe('DA_KHOA_MENH_DE_TRONG_NGAY');
        expect(actual.duocKetLuanNgay).toBe(false);
        if (expected.yi) yiCount++;
        if (expected.ji.some(Boolean)) jiCount++;
        if (!expected.yi && !expected.ji.some(Boolean)) neitherCount++;
      }
    }
    expect(yiCount).toBe(180);
    expect(jiCount).toBeGreaterThan(0);
    expect(neitherCount).toBeGreaterThan(0);
  }, 20000);

  it('365 real days 2026: no fake legacy raw Yi/Ji, one factor pass, true Q5 Yi regardless of forbidden Ji', () => {
    let complete = 0,
      unknown = 0;
    for (let i = 0; i < 365; i++) {
      const date = congNgayDanSu('2026-01-01', i);
      const b = bundle(date);
      const r = row(b);
      const proof = r.chungNhanTronMenhDeNguon!;
      expect(b.q11.theoMuc.filter((x) => x.chungNhanTronMenhDeNguon)).toHaveLength(17);
      expect(r.nenCoChungCu).toEqual([]);
      expect(r.kyCoChungCu).toEqual([]);
      expect(r.daKhoaToanBoMucQ11).toBe(false);
      expect(proof.cacMenhDeNen.map((x) => x.chuHan)).toEqual(['天恩']);
      expect(proof.cacMenhDeKy).toHaveLength(10);
      expect(proof.duocKetLuanNgay).toBe(false);
      expect(b.soLanTinhYeuToNgay).toBe(1);
      expect(b).not.toHaveProperty('ngayTot');
      const day = lich.tinhCanChiNgay(date);
      const month = b.q10.ngay.chiThangTaiGiuaNgay;
      const original = independentOracle(month, day);
      expect(proof.cacMenhDeNen[0]?.ketQuaDieuKien).toBe(state(original.yi));
      if (b.q10.ngay.tietKhiDoiChiThangTrongNgay.length) {
        unknown++;
        expect(proof.cacMenhDeKy.every((x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU')).toBe(true);
        expect(proof.daKhoaToanBoMucQ11TrongNgay).toBe(false);
      } else {
        complete++;
        expect(proof.cacMenhDeKy.map((x) => x.ketQuaDieuKien)).toEqual(original.ji.map(state));
        expect(proof.daKhoaToanBoMucQ11TrongNgay).toBe(true);
      }
    }
    expect(complete).toBeGreaterThan(320);
    expect(unknown).toBeGreaterThan(0);
  }, 20000);

  it('12 solar month-change dates × 3 IANA zones: Q5 fixed Thiên Ân Yi known, all 10 Ji UNKNOWN', () => {
    for (const z of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland']) {
      for (const term of jie) {
        const date = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, term), z);
        const b = bundle(date, z);
        const proof = row(b).chungNhanTronMenhDeNguon!;
        expect(b.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(term);
        const day = lich.tinhCanChiNgay(date);
        expect(proof.cacMenhDeNen[0]?.ketQuaDieuKien).toBe(
          state(GRACE.has(day.can + '-' + day.chi)),
        );
        expect(proof.cacMenhDeKy.every((x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU')).toBe(true);
        expect(proof.daKhoaToanBoMucQ11TrongNgay).toBe(false);
        expect(proof.trangThai).toBe('CHUA_DU_NGU_CANH_CA_NGAY_GIAO_TIET');
        expect(proof.duocKetLuanNgay).toBe(false);
      }
    }
  }, 20000);

  it('29 date→use and use→date queries share certificate, exactly 1 factors pass per day', () => {
    const dates = Array.from({ length: 29 }, (_, i) => congNgayDanSu('2026-11-01', i));
    const call = vi.fn((ctx: Parameters<TinhYeuToNgayService['tinh']>[0]) => factors.tinh(ctx));
    const result = traChungCuHaiChieuQ11(
      dates,
      tz,
      { lich, yeuTo: { tinh: call }, quyTac: rules },
      'Q11:SECTION_13',
    );
    expect(call).toHaveBeenCalledTimes(dates.length);
    for (const [i, day] of result.theoNgay.entries()) {
      const selected = result.theoViec!.chiTietChungCuTheoNgay[i]!.mucNguon;
      const complete = day.mucDaKhoaTronNguonQ11.find((x) => x.maMucNguon === 'Q11:SECTION_13');
      if (complete) expect(complete).toBe(selected);
      else expect(selected.chungNhanTronMenhDeNguon?.daKhoaToanBoMucQ11TrongNgay).toBe(false);
      expect(selected.nenCoChungCu).toEqual([]);
      expect(selected.kyCoChungCu).toEqual([]);
      expect(result.theoViec!.ngayChuaDuChungCuKetLuan).toContain(day.ngayDanSu);
    }
  }, 20000);

  it('forged Q5 Tianen factor/source, duplicate, changed Ji and fake complete-day evidence rejected', () => {
    const month = DiaChi.DAN;
    const day = { can: ThienCan.GIAP, chi: DiaChi.TY };
    const original = factors.tinh({
      chiThang: month,
      canNgay: day.can,
      chiNgay: day.chi,
      dangThoVuong: false,
    });
    expect(original.some((x) => x.ma === MaYeuTo.THIEN_AN)).toBe(true);
    const context = {
      chiThangTheoTiet: month,
      canChiNgay: day,
      tietKhiDoiChiThangTrongNgay: [],
      yeuTo: original,
    };
    expect(chungNhanTronMenhDeNguonQ11(sec, [], context)?.daKhoaToanBoMucQ11TrongNgay).toBe(true);
    for (const bad of [
      original.filter((x) => x.ma !== MaYeuTo.THIEN_AN),
      [...original, ...original.filter((x) => x.ma === MaYeuTo.THIEN_AN)],
      original.map((x) => (x.ma === MaYeuTo.THIEN_AN ? { ...x, nguon: [] } : x)),
    ]) {
      expect(() => chungNhanTronMenhDeNguonQ11(sec, [], { ...context, yeuTo: bad })).toThrow();
    }
    const b = bundle('2026-11-29');
    const pair = lich.tinhCanChiNgay('2026-11-29');
    const y = factors.tinh({
      chiThang: b.q10.ngay.chiThangTaiGiuaNgay,
      canNgay: pair.can,
      chiNgay: pair.chi,
      dangThoVuong: b.thoVuong.dangThoVuong,
    });
    for (const change of [
      (x: ReturnType<typeof bundle>) => {
        x.q11.theoMuc[12]!.chungNhanTronMenhDeNguon!.chuHanNen = '宜天德';
      },
      (x: ReturnType<typeof bundle>) => {
        x.q11.theoMuc[12]!.chungNhanTronMenhDeNguon!.cacMenhDeKy[3]!.chuHan = '定日';
      },
      (x: ReturnType<typeof bundle>) => {
        x.q11.theoMuc[12]!.chungNhanTronMenhDeNguon!.cacMenhDeNen[0]!.ketQuaDieuKien =
          'CHUA_DU_CHUNG_CU';
      },
    ]) {
      const fake = structuredClone(b);
      change(fake);
      expect(() => kiemTraTinhNhatQuanNguonQ10Q11(fake, pair, y, lich)).toThrow(
        'Q11 có chứng nhận toàn mệnh đề giả',
      );
    }
  });
});
