import { describe, expect, it, vi } from 'vitest';
import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { DiaChi, DIA_CHI_THEO_THU_TU } from '../calendar/domain/earthly-branch';
import { ThienCan, THIEN_CAN_THEO_THU_TU } from '../calendar/domain/heavenly-stem';
import { TietKhi } from '../calendar/domain/solar-term';
import { ThapNhiTruc } from '../calendar/domain/twelve-officer';
import { tinhThapNhiTruc } from '../calendar/twelve-officer';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { MaYeuTo } from '../factors/domain/factor-code';
import { layDacTaCanChiQ5DaKhoaQ11 } from '../factors/q5-source-can-chi-proof';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { kiemTraTinhNhatQuanNguonQ10Q11 } from './q10-q11-source-consistency';
import { traChungCuHaiChieuQ11 } from './q11-dual-source-query';
import { chungNhanTronMenhDeNguonQ11 } from './q11-original-section-closure';
import { FOUR_TRIGRAM_MONTHS } from './q11-q5-seven-yi-test-helper';

const { TY, SUU, DAN, MAO, THIN, TI, NGO, MUI, THAN, DAU, TUAT, HOI } = DiaChi;
const { AT, BINH, MAU, NHAM, TAN } = ThienCan;
const MONTHS = [DAN, MAO, THIN, TI, NGO, MUI, THAN, DAU, TUAT, HOI, TY, SUU] as const;
const TAM_HOP = [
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
] as const;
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
const SRC = DANH_MUC_73_DUNG_SU_Q11[44]!;
const SEC10 = DANH_MUC_73_DUNG_SU_Q11[9]!;
const ID = 'Q11:SECTION_45';
const YI = '宜天徳月徳天徳合月徳合天赦天願月恩四相時徳三合開日';
const JI = '忌月建月破平日收日閉日劫煞災煞月煞月刑月厭大時天吏四廢五墓';
const YI_NAMES = [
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
const JI_NAMES = [
  '月建',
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
];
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
const status = (matched: boolean) => (matched ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN');
function expected(
  month: DiaChi,
  day: { can: ThienCan; chi: DiaChi },
  base: NonNullable<ReturnType<typeof chungNhanTronMenhDeNguonQ11>>,
  boundary: boolean,
) {
  const idx = MONTHS.indexOf(month as (typeof MONTHS)[number]);
  const officer = tinhThapNhiTruc(month, day.chi);
  const unknown = 'CHUA_DU_CHUNG_CU';
  const officerMatch = (x: ThapNhiTruc) => (boundary ? unknown : status(officer === x));
  const original = base.cacMenhDeKy.map((x) => x.ketQuaDieuKien);
  const tomb = NGU_MO[month];
  return {
    yi: [
      ...base.cacMenhDeNen.slice(0, 9).map((x) => x.ketQuaDieuKien),
      boundary ? unknown : status(TAM_HOP[idx]!.includes(day.chi as never)),
      officerMatch(ThapNhiTruc.KHAI),
    ],
    ji: [
      officerMatch(ThapNhiTruc.KIEN),
      ...original.slice(0, 3),
      officerMatch(ThapNhiTruc.BE),
      ...original.slice(5),
      boundary ? unknown : status(day.can === tomb[0] && day.chi === tomb[1]),
    ],
    complete: !boundary && !FOUR_TRIGRAM_MONTHS.includes(month),
  };
}
describe('D4 §45 豎柱上梁 Dựng cột, cất xà: original 11 Yi /14 Ji', () => {
  it('locks whole original Vietnamese p855–856 and Hán WYG_011-18b, no vertical', () => {
    expect(SRC).toMatchObject({
      so: 45,
      maMucNguon: ID,
      tenHan: '豎柱上梁',
      trangHanMoDau: '18b',
      coVerticalHienTai: false,
    });
    expect(layNguyenVanHanMucQ11(ID)).toMatchObject({
      tieuDeHan: '豎柱上梁',
      trangHanMoDau: '18b',
      nenHan: YI,
      kyHan: JI,
    });
    const proof = chungNhanTronMenhDeNguonQ11(SRC, [])!;
    expect(proof).toMatchObject({
      maMucNguon: ID,
      tenHan: '豎柱上梁',
      trangViet: 855,
      trangHanMoDau: '18b',
      chuHanNen: YI,
      chuHanKy: JI,
      soMenhDeKyGoc: 14,
      daKhoaVanBanHaiChungBan: true,
      daKhoaToanBoMucQ11TrongNgay: false,
      duocKetLuanNgay: false,
    });
    expect(proof.cacMenhDeNen.map((x) => x.chuHan)).toEqual(YI_NAMES);
    expect(proof.cacMenhDeKy.map((x) => x.chuHan)).toEqual(JI_NAMES);
    const source = layDacTaCanChiQ5DaKhoaQ11(MaYeuTo.NGU_MO)!;
    expect(source).toMatchObject({
      ma: MaYeuTo.NGU_MO,
      tenHan: '五墓',
      loai: 'CAN_CHI_THEO_CHI_THANG',
    });
    expect(source.dinhNghia.nguon).toEqual([
      expect.objectContaining({ loaiNguon: 'BAN_VIET', quyen: 5, trang: 435, tenGoc: '五墓' }),
      expect.objectContaining({ loaiNguon: 'HAN_BAN', quyen: 5, tenGoc: '五墓' }),
    ]);
  });
  it('720 month×60 CanChi compare 11 Yi and 14 Ji against certified independent Q5 sources', () => {
    let full = 0,
      directional = 0,
      tamHop = 0,
      tomb = 0;
    for (const month of MONTHS) {
      for (let i = 0; i < 60; i++) {
        const day = { can: THIEN_CAN_THEO_THU_TU[i % 10]!, chi: DIA_CHI_THEO_THU_TU[i % 12]! };
        const dayFactors = factors.tinh({
          chiThang: month,
          canNgay: day.can,
          chiNgay: day.chi,
          dangThoVuong: false,
        });
        const ctx = {
          chiThangTheoTiet: month,
          canChiNgay: day,
          tietKhiDoiChiThangTrongNgay: [],
          yeuTo: dayFactors,
        };
        const base = chungNhanTronMenhDeNguonQ11(SEC10, [], ctx)!;
        const cert = chungNhanTronMenhDeNguonQ11(SRC, [], ctx)!;
        const exp = expected(month, day, base, false);
        expect(cert.cacMenhDeNen.map((x) => x.ketQuaDieuKien)).toEqual(exp.yi);
        expect(cert.cacMenhDeKy.map((x) => x.ketQuaDieuKien)).toEqual(exp.ji);
        expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(exp.complete);
        expect(cert.duocKetLuanNgay).toBe(false);
        expect(
          cert.cacMenhDeNen.filter((x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU'),
        ).toHaveLength(exp.complete ? 0 : 2);
        if (exp.complete) full++;
        else directional++;
        if (exp.yi[9] === 'KHOP_DIEU_KIEN') tamHop++;
        if (exp.ji[13] === 'KHOP_DIEU_KIEN') tomb++;
      }
    }
    expect(full).toBe(480);
    expect(directional).toBe(240);
    expect(tamHop).toBe(120);
    expect(tomb).toBeGreaterThan(0);
  }, 20000);
  it('365 real civil days 2026: one factor pass, no raw source-only Yi/Ji or date verdict', () => {
    let complete = 0,
      unknown = 0;
    for (let i = 0; i < 365; i++) {
      const date = congNgayDanSu('2026-01-01', i);
      const b = bundle(date);
      expect(b.soLanTinhYeuToNgay).toBe(1);
      expect(b.q11.theoMuc.filter((x) => x.chungNhanTronMenhDeNguon)).toHaveLength(66);
      const month = b.q10.ngay.chiThangTaiGiuaNgay;
      const day = lich.tinhCanChiNgay(date);
      const changing = b.q10.ngay.tietKhiDoiChiThangTrongNgay.length > 0;
      const present = factors.tinh({
        chiThang: month,
        canNgay: day.can,
        chiNgay: day.chi,
        dangThoVuong: b.thoVuong.dangThoVuong,
      });
      const base = chungNhanTronMenhDeNguonQ11(SEC10, [], {
        chiThangTheoTiet: month,
        canChiNgay: day,
        tietKhiDoiChiThangTrongNgay: b.q10.ngay.tietKhiDoiChiThangTrongNgay,
        yeuTo: present,
      })!;
      const exp = expected(month, day, base, changing);
      const row = b.q11.theoMuc[44]!,
        cert = row.chungNhanTronMenhDeNguon!;
      expect(cert.cacMenhDeNen.map((x) => x.ketQuaDieuKien)).toEqual(exp.yi);
      expect(cert.cacMenhDeKy.map((x) => x.ketQuaDieuKien)).toEqual(exp.ji);
      expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(exp.complete);
      expect(cert.duocKetLuanNgay).toBe(false);
      expect(row.nenCoChungCu).toEqual([]);
      expect(row.kyCoChungCu).toEqual([]);
      if (exp.complete) complete++;
      else unknown++;
    }
    expect(complete).toBeGreaterThan(0);
    expect(unknown).toBeGreaterThan(0);
  }, 20000);
  it('12 changing month Jie × 3 IANA zones: all 25 original source leaves UNKNOWN', () => {
    for (const zone of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland']) {
      for (const term of JIE) {
        const date = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, term), zone);
        const b = bundle(date, zone);
        expect(b.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(term);
        const cert = b.q11.theoMuc[44]!.chungNhanTronMenhDeNguon!;
        expect(cert.cacMenhDeNen).toHaveLength(11);
        expect(cert.cacMenhDeKy).toHaveLength(14);
        expect(
          [...cert.cacMenhDeNen, ...cert.cacMenhDeKy].every(
            (x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU',
          ),
        ).toBe(true);
        expect(cert.trangThai).toBe('CHUA_DU_NGU_CANH_CA_NGAY_GIAO_TIET');
        expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(false);
        expect(cert.duocKetLuanNgay).toBe(false);
      }
    }
  }, 20000);
  it('29 bidirectional dates reuse exactly one original certificate and factor pass', () => {
    const dates = Array.from({ length: 29 }, (_, i) => congNgayDanSu('2026-11-01', i));
    const spy = vi.fn((ctx: Parameters<TinhYeuToNgayService['tinh']>[0]) => factors.tinh(ctx));
    const query = traChungCuHaiChieuQ11(
      dates,
      tz,
      { lich, yeuTo: { tinh: spy }, quyTac: rules },
      ID,
    );
    expect(spy).toHaveBeenCalledTimes(dates.length);
    for (const [i, date] of query.theoNgay.entries()) {
      const row = query.theoViec!.chiTietChungCuTheoNgay[i]!.mucNguon;
      expect(row.chungNhanTronMenhDeNguon).toBe(
        query.theoViec!.chungNhanNguonQ11TheoNgay[i]!.chungNhan,
      );
      expect(row.chungNhanTronMenhDeNguon?.duocKetLuanNgay).toBe(false);
      expect(query.theoViec!.ngayChuaDuChungCuKetLuan).toContain(date.ngayDanSu);
    }
  }, 20000);
  it('forgery of original Hán text, missing Kị, Q5 NguMo or final day flag fails closed', () => {
    const b = bundle('2026-11-29'),
      day = lich.tinhCanChiNgay('2026-11-29');
    const present = factors.tinh({
      chiThang: b.q10.ngay.chiThangTaiGiuaNgay,
      canNgay: day.can,
      chiNgay: day.chi,
      dangThoVuong: b.thoVuong.dangThoVuong,
    });
    for (const attack of [
      (x: ReturnType<typeof bundle>) => {
        x.q11.theoMuc[44]!.chungNhanTronMenhDeNguon!.chuHanNen = '宜天徳';
      },
      (x: ReturnType<typeof bundle>) => {
        x.q11.theoMuc[44]!.chungNhanTronMenhDeNguon!.cacMenhDeKy[13]!.ketQuaDieuKien =
          'CHUA_DU_CHUNG_CU';
      },
      (x: ReturnType<typeof bundle>) => {
        Object.assign(x.q11.theoMuc[44]!.chungNhanTronMenhDeNguon!, { cacMenhDeNen: [] });
      },
      (x: ReturnType<typeof bundle>) => {
        x.q11.theoMuc[44]!.chungNhanTronMenhDeNguon!.daKhoaToanBoMucQ11TrongNgay = false;
      },
      (x: ReturnType<typeof bundle>) => {
        Object.assign(x.q11.theoMuc[44]!.chungNhanTronMenhDeNguon!, { duocKetLuanNgay: true });
      },
    ]) {
      const forged = structuredClone(b);
      attack(forged);
      expect(() => kiemTraTinhNhatQuanNguonQ10Q11(forged, day, present, lich)).toThrow(
        'Q11 có chứng nhận toàn mệnh đề giả',
      );
    }
  });
});
