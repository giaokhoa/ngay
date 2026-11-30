import { describe, expect, it, vi } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { DiaChi, DIA_CHI_THEO_THU_TU } from '../calendar/domain/earthly-branch';
import { ThienCan, THIEN_CAN_THEO_THU_TU } from '../calendar/domain/heavenly-stem';
import { Mua } from '../calendar/domain/season';
import { TietKhi } from '../calendar/domain/solar-term';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { tinhMuaTheoChiThang } from '../calendar/season';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { ThapNhiTruc } from '../calendar/domain/twelve-officer';
import { MaYeuTo } from '../factors/domain/factor-code';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { layDacTaCanChiQ5DaKhoaQ11 } from '../factors/q5-source-can-chi-proof';
import { layDacTaNguyetPhaLienQuyenQ11 } from '../factors/q20-cross-volume-monthly-break-proof';
import { layDacTaYeuToThangDaKhoaQ11 } from '../factors/q11-monthly-verified-registry';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import {
  layNguyenVanHanMucQ11,
  LOI_KET_CHUNG_HAN_Q11,
} from '../sources/hiep-ky-q11-han-clause-ledger';
import { layDauHieuNguPhapHanMucQ11 } from './q11-original-grammar-ledger';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { kiemTraTinhNhatQuanNguonQ10Q11 } from './q10-q11-source-consistency';
import { traChungCuHaiChieuQ11 } from './q11-dual-source-query';
import { chungNhanTronMenhDeNguonQ11 } from './q11-original-section-closure';

// Independently transcribed 12 Chi month tables (Dần, Mão, Thìn, Tỵ, Ngọ,
// Mùi, Thân, Dậu, Tuất, Hợi, Tý, Sửu) from Q4/Q5/Q6/Q20 original-book
// oracles. No imports of runtime definitions to derive expected values.
const MONTHS: readonly DiaChi[] = [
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
];
const monthMap = (values: readonly DiaChi[]): Readonly<Record<DiaChi, DiaChi>> => {
  if (values.length !== 12) throw new Error('Expected twelve source months');
  return Object.fromEntries(MONTHS.map((x, i) => [x, values[i]!])) as Record<DiaChi, DiaChi>;
};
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
const JIAO = monthMap([
  DiaChi.THIN,
  DiaChi.TY,
  DiaChi.THAN,
  DiaChi.MUI,
  DiaChi.MAO,
  DiaChi.HOI,
  DiaChi.TUAT,
  DiaChi.NGO,
  DiaChi.DAN,
  DiaChi.SUU,
  DiaChi.DAU,
  DiaChi.TI,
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
const dayBranch = (month: DiaChi, offset: number): DiaChi =>
  DIA_CHI_THEO_THU_TU[(DIA_CHI_THEO_THU_TU.indexOf(month) + offset) % 12]!;
const expected = (month: DiaChi, day: { can: ThienCan; chi: DiaChi }): boolean[] => [
  day.chi === PHA[month],
  day.chi === dayBranch(month, 3),
  day.chi === dayBranch(month, 9),
  day.chi === KIEP[month],
  day.chi === TAI[month],
  day.chi === SAT[month],
  day.chi === HINH[month],
  day.chi === YEM[month],
  PHE[tinhMuaTheoChiThang(month)].some(([can, chi]) => day.can === can && day.chi === chi),
  day.chi === JIAO[month],
];
const status = (v: boolean) => (v ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN');
const section = DANH_MUC_73_DUNG_SU_Q11[46]!;
const solar = new TinhTietKhiService();
const lich = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const zone = 'Asia/Ho_Chi_Minh';
const bundle = (day: string, z = zone) =>
  lapBoChungCuNguonQ10Q11TheoNgay(day, z, lich, factors, rules);
const row = (b: ReturnType<typeof bundle>) => b.q11.theoMuc[46]!;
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
const fullJi = ['月破', '平日', '收日', '劫煞', '災煞', '月煞', '月刑', '月厭', '四廢', '九焦'];

describe('D4 Q11 §47 鼓鑄: one no-Yi bilingual source with all TEN original Ji Q4/Q5/Q6/Q20', () => {
  it('exact Việt p856/Hán WYG_011-19b, Q11 no Yi note and 10 different original Ji operands', () => {
    expect(section).toMatchObject({
      so: 47,
      maMucNguon: 'Q11:SECTION_47',
      tenHan: '鼓鑄',
      trangHanMoDau: '19b',
      coVerticalHienTai: false,
    });
    expect(section.maVerticalHienTai).toBeUndefined();
    expect(layNguyenVanHanMucQ11(section.maMucNguon)).toMatchObject({
      tieuDeHan: '鼓鑄',
      trangHanMoDau: '19b',
      nenHan: null,
      kyHan: '忌月破平日收日劫煞災煞月煞月刑月厭四廢九焦',
    });
    expect(LOI_KET_CHUNG_HAN_Q11).toContain('鼓鑄苫蓋無宜日與修造同也');
    expect(layDauHieuNguPhapHanMucQ11(section.maMucNguon)?.dauHieu).toContainEqual(
      expect.objectContaining({
        loai: 'KHONG_CO_DONG_NEN_RIENG',
        phia: 'LOI_KET_CHUNG',
        chuHanNguon: '鼓鑄苫蓋無宜日',
      }),
    );
    const textOnly = chungNhanTronMenhDeNguonQ11(section, [])!;
    expect(textOnly).toMatchObject({
      maMucNguon: 'Q11:SECTION_47',
      trangViet: 856,
      trangHanMoDau: '19b',
      chuHanNen: null,
      chuHanKy: '忌月破平日收日劫煞災煞月煞月刑月厭四廢九焦',
      cacMenhDeNen: [],
      soMenhDeKyGoc: 10,
      daKhoaVanBanHaiChungBan: true,
      duocKetLuanNgay: false,
    });
    expect(textOnly.cacMenhDeKy.map((x) => x.chuHan)).toEqual(fullJi);
    expect(textOnly.cacMenhDeKy[1]).toMatchObject({ loai: 'TRUC', truc: ThapNhiTruc.BINH });
    expect(textOnly.cacMenhDeKy[2]).toMatchObject({ loai: 'TRUC', truc: ThapNhiTruc.THU });
    expect(textOnly.cacMenhDeKy[9]).toMatchObject({
      loai: 'YEU_TO',
      maYeuTo: MaYeuTo.CUU_KHAM,
      chuHan: '九焦',
    });
    expect(textOnly.cacMenhDeKy.every((x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU')).toBe(true);
    // The original Q5 alias 九焦/九坎 is a source fact; the Han Q11
    // clause must NOT be normalized to a different string.
    expect(layDacTaYeuToThangDaKhoaQ11(MaYeuTo.CUU_KHAM)?.tenHan).toBe('九坎');
    expect(layDacTaNguyetPhaLienQuyenQ11(MaYeuTo.NGUYET_PHA)?.tenHan).toBe('月破');
    expect(layDacTaCanChiQ5DaKhoaQ11(MaYeuTo.TU_PHE)?.tenHan).toBe('四廢');
  });

  it('720 month × 60 CanChi: TEN original tables are independent of the runtime definitions', () => {
    const matchedCounts = Array.from({ length: 10 }, () => 0);
    for (const month of MONTHS) {
      for (let i = 0; i < 60; i++) {
        const day = {
          can: THIEN_CAN_THEO_THU_TU[i % 10]!,
          chi: DIA_CHI_THEO_THU_TU[i % 12]!,
        };
        const facts = factors.tinh({
          chiThang: month,
          canNgay: day.can,
          chiNgay: day.chi,
          dangThoVuong: false,
        });
        const proof = chungNhanTronMenhDeNguonQ11(section, [], {
          chiThangTheoTiet: month,
          canChiNgay: day,
          tietKhiDoiChiThangTrongNgay: [],
          yeuTo: facts,
        })!;
        const oracle = expected(month, day);
        expect(proof.cacMenhDeKy.map((x) => x.ketQuaDieuKien)).toEqual(oracle.map(status));
        expect(proof.cacMenhDeNen).toEqual([]);
        expect(proof.daKhoaToanBoMucQ11TrongNgay).toBe(true);
        expect(proof.trangThai).toBe('DA_KHOA_MENH_DE_TRONG_NGAY');
        expect(proof.duocKetLuanNgay).toBe(false);
        oracle.forEach((hit, j) => {
          if (hit) matchedCounts[j] = (matchedCounts[j] ?? 0) + 1;
        });
      }
    }
    expect(matchedCounts.every((x) => x > 0)).toBe(true);
  }, 20000);

  it('365 civil days 2026: one factor pass, whole source Ji only on stable days, never raw legacy Yi/Ji', () => {
    let stable = 0,
      unknown = 0;
    for (let i = 0; i < 365; i++) {
      const date = congNgayDanSu('2026-01-01', i);
      const b = bundle(date);
      const original = row(b);
      const proof = original.chungNhanTronMenhDeNguon!;
      expect(b.q11.theoMuc.filter((x) => x.chungNhanTronMenhDeNguon)).toHaveLength(69);
      expect(original.nenCoChungCu).toEqual([]);
      expect(original.kyCoChungCu).toEqual([]);
      expect(original.daKhoaToanBoMucQ11).toBe(false);
      expect(proof.cacMenhDeNen).toEqual([]);
      expect(proof.cacMenhDeKy.map((x) => x.chuHan)).toEqual(fullJi);
      expect(proof.duocKetLuanNgay).toBe(false);
      expect(b.soLanTinhYeuToNgay).toBe(1);
      expect(b).not.toHaveProperty('ngayTot');
      if (b.q10.ngay.tietKhiDoiChiThangTrongNgay.length) {
        unknown++;
        expect(proof.daKhoaToanBoMucQ11TrongNgay).toBe(false);
        expect(proof.cacMenhDeKy.every((x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU')).toBe(true);
      } else {
        stable++;
        const month = b.q10.ngay.chiThangTaiGiuaNgay;
        const day = lich.tinhCanChiNgay(date);
        expect(proof.cacMenhDeKy.map((x) => x.ketQuaDieuKien)).toEqual(
          expected(month, day).map(status),
        );
        expect(proof.daKhoaToanBoMucQ11TrongNgay).toBe(true);
      }
    }
    expect(stable).toBeGreaterThan(320);
    expect(unknown).toBeGreaterThan(0);
  }, 90000);

  it('12 Jie × 3 IANA timezones: all month/officer/season Ji UNKNOWN for the WHOLE local day', () => {
    for (const tz of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland']) {
      for (const term of jie) {
        const date = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, term), tz);
        const b = bundle(date, tz);
        const proof = row(b).chungNhanTronMenhDeNguon!;
        expect(b.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(term);
        expect(proof.cacMenhDeKy.every((x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU')).toBe(true);
        expect(proof.daKhoaToanBoMucQ11TrongNgay).toBe(false);
        expect(proof.duocKetLuanNgay).toBe(false);
      }
    }
  }, 20000);

  it('same source object in date→use and use→date, one factor pass, no per-activity engine', () => {
    const dates = Array.from({ length: 29 }, (_, i) => congNgayDanSu('2026-11-01', i));
    const spy = vi.fn((ctx: Parameters<TinhYeuToNgayService['tinh']>[0]) => factors.tinh(ctx));
    const result = traChungCuHaiChieuQ11(
      dates,
      zone,
      { lich, yeuTo: { tinh: spy }, quyTac: rules },
      'Q11:SECTION_47',
    );
    expect(spy).toHaveBeenCalledTimes(dates.length);
    for (const [i, d] of result.theoNgay.entries()) {
      const detail = result.theoViec!.chiTietChungCuTheoNgay[i]!.mucNguon;
      const complete = d.mucDaKhoaTronNguonQ11.find((x) => x.maMucNguon === 'Q11:SECTION_47');
      if (complete) expect(complete).toBe(detail);
      else expect(detail.chungNhanTronMenhDeNguon?.daKhoaToanBoMucQ11TrongNgay).toBe(false);
      expect(detail.nenCoChungCu).toEqual([]);
      expect(detail.kyCoChungCu).toEqual([]);
      expect(result.theoViec!.ngayChuaDuChungCuKetLuan).toContain(d.ngayDanSu);
    }
  }, 20000);

  it('forged factor, provenance, source lexical alias, Ji count and completion are rejected', () => {
    const month = DiaChi.DAN;
    const day = { can: ThienCan.GIAP, chi: DiaChi.THAN };
    const facts = factors.tinh({
      chiThang: month,
      canNgay: day.can,
      chiNgay: day.chi,
      dangThoVuong: false,
    });
    expect(facts.some((x) => x.ma === MaYeuTo.NGUYET_PHA)).toBe(true);
    const input = {
      chiThangTheoTiet: month,
      canChiNgay: day,
      tietKhiDoiChiThangTrongNgay: [],
      yeuTo: facts,
    };
    expect(chungNhanTronMenhDeNguonQ11(section, [], input)?.daKhoaToanBoMucQ11TrongNgay).toBe(true);
    for (const tampered of [
      facts.filter((x) => x.ma !== MaYeuTo.NGUYET_PHA),
      [...facts, ...facts.filter((x) => x.ma === MaYeuTo.NGUYET_PHA)],
      facts.map((x) => (x.ma === MaYeuTo.NGUYET_PHA ? { ...x, nguon: [] } : x)),
    ]) {
      expect(() =>
        chungNhanTronMenhDeNguonQ11(section, [], { ...input, yeuTo: tampered }),
      ).toThrow();
    }
    const b = bundle('2026-11-29');
    const canChi = lich.tinhCanChiNgay('2026-11-29');
    const computed = factors.tinh({
      chiThang: b.q10.ngay.chiThangTaiGiuaNgay,
      canNgay: canChi.can,
      chiNgay: canChi.chi,
      dangThoVuong: b.thoVuong.dangThoVuong,
    });
    for (const modifier of [
      (x: ReturnType<typeof bundle>) => {
        x.q11.theoMuc[46]!.chungNhanTronMenhDeNguon!.chuHanKy =
          '忌月破平日收日劫煞災煞月煞月刑月厭四廢九坎';
      },
      (x: ReturnType<typeof bundle>) => {
        x.q11.theoMuc[46]!.chungNhanTronMenhDeNguon!.cacMenhDeKy[9]!.chuHan = '九坎';
      },
      (x: ReturnType<typeof bundle>) => {
        x.q11.theoMuc[46]!.chungNhanTronMenhDeNguon!.cacMenhDeKy[0]!.ketQuaDieuKien =
          'CHUA_DU_CHUNG_CU';
      },
    ]) {
      const clone = structuredClone(b);
      modifier(clone);
      expect(() => kiemTraTinhNhatQuanNguonQ10Q11(clone, canChi, computed, lich)).toThrow(
        'Q11 có chứng nhận toàn mệnh đề giả',
      );
    }
  });
});
