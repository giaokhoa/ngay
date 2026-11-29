import { describe, expect, it, vi } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { LoaiCongViec } from '../activities/activity-rule';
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
import { MaYeuTo } from '../factors/domain/factor-code';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { layDacTaNguonQ5MoRong } from '../factors/q5-extended-source-proof';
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

// Independent Vietnamese/Hán Q4/Q5/Q6 table oracle (NOT imported runtime factor arrays).
// Chiêu Diêu Q4 Việt I p353 / Hán WYG_004-50a, month→branch.
const ZHAO: Readonly<Record<DiaChi, DiaChi>> = {
  [DiaChi.DAN]: DiaChi.THIN,
  [DiaChi.MAO]: DiaChi.MAO,
  [DiaChi.THIN]: DiaChi.DAN,
  [DiaChi.TI]: DiaChi.SUU,
  [DiaChi.NGO]: DiaChi.TY,
  [DiaChi.MUI]: DiaChi.HOI,
  [DiaChi.THAN]: DiaChi.TUAT,
  [DiaChi.DAU]: DiaChi.DAU,
  [DiaChi.TUAT]: DiaChi.THAN,
  [DiaChi.HOI]: DiaChi.MUI,
  [DiaChi.TY]: DiaChi.NGO,
  [DiaChi.SUU]: DiaChi.TI,
};
// Hàm Trì = Đại Thời, Q6 Việt p496 / WYG_006-20b.
const XIAN: Readonly<Record<DiaChi, DiaChi>> = {
  [DiaChi.DAN]: DiaChi.MAO,
  [DiaChi.MAO]: DiaChi.TY,
  [DiaChi.THIN]: DiaChi.DAU,
  [DiaChi.TI]: DiaChi.NGO,
  [DiaChi.NGO]: DiaChi.MAO,
  [DiaChi.MUI]: DiaChi.TY,
  [DiaChi.THAN]: DiaChi.DAU,
  [DiaChi.DAU]: DiaChi.NGO,
  [DiaChi.TUAT]: DiaChi.MAO,
  [DiaChi.HOI]: DiaChi.TY,
  [DiaChi.TY]: DiaChi.DAU,
  [DiaChi.SUU]: DiaChi.NGO,
};
// Cửu Khảm Q5 Việt p442–443, WYG_005-45b..47a.
const JIU: Readonly<Record<DiaChi, DiaChi>> = {
  [DiaChi.DAN]: DiaChi.THIN,
  [DiaChi.MAO]: DiaChi.TY,
  [DiaChi.THIN]: DiaChi.THAN,
  [DiaChi.TI]: DiaChi.MUI,
  [DiaChi.NGO]: DiaChi.MAO,
  [DiaChi.MUI]: DiaChi.HOI,
  [DiaChi.THAN]: DiaChi.TUAT,
  [DiaChi.DAU]: DiaChi.NGO,
  [DiaChi.TUAT]: DiaChi.DAN,
  [DiaChi.HOI]: DiaChi.SUU,
  [DiaChi.TY]: DiaChi.DAU,
  [DiaChi.SUU]: DiaChi.TI,
};
// Bát Phong Q5 Việt p446, 2 stems+branches per solar season.
const WINDS: Readonly<Record<Mua, readonly [ThienCan, DiaChi][]>> = {
  [Mua.XUAN]: [
    [ThienCan.DINH, DiaChi.SUU],
    [ThienCan.DINH, DiaChi.TI],
  ],
  [Mua.HA]: [
    [ThienCan.GIAP, DiaChi.THAN],
    [ThienCan.GIAP, DiaChi.THIN],
  ],
  [Mua.THU]: [
    [ThienCan.DINH, DiaChi.MUI],
    [ThienCan.DINH, DiaChi.HOI],
  ],
  [Mua.DONG]: [
    [ThienCan.GIAP, DiaChi.TUAT],
    [ThienCan.GIAP, DiaChi.DAN],
  ],
};
// Xúc Thủy Long Q5 Việt p447, 3 fixed CanChi source days.
const WATER: readonly [ThienCan, DiaChi][] = [
  [ThienCan.BINH, DiaChi.TY],
  [ThienCan.QUY, DiaChi.MUI],
  [ThienCan.QUY, DiaChi.SUU],
];
const expected = (month: DiaChi, day: { can: ThienCan; chi: DiaChi }) => [
  day.chi === ZHAO[month],
  day.chi === XIAN[month],
  WINDS[tinhMuaTheoChiThang(month)].some(([can, chi]) => day.can === can && day.chi === chi),
  day.chi === JIU[month],
  WATER.some(([can, chi]) => day.can === can && day.chi === chi),
];
const label = (value: boolean) => (value ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN');
const sec = DANH_MUC_73_DUNG_SU_Q11[66]!;
const solar = new TinhTietKhiService();
const lich = new TinhLichService(solar, new TinhThoVuongService(solar));
const yeuTo = new TinhYeuToNgayService();
const rules = new DungSuService();
const zone = 'Asia/Ho_Chi_Minh';
const bundle = (date: string, tz = zone) =>
  lapBoChungCuNguonQ10Q11TheoNgay(date, tz, lich, yeuTo, rules);
const row = (b: ReturnType<typeof bundle>) => b.q11.theoMuc[66]!;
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

describe('D4 whole Q11 §67 乘船渡水: five original Ji Q4/Q5/Q6, NO standalone Yi and NO Q10 verdict', () => {
  it('certifies original Vietnamese I p861, Han WYG_011-24a, five exact Ji, common Q11 final note and their 5 separate source identities', () => {
    expect(sec).toMatchObject({
      so: 67,
      maMucNguon: 'Q11:SECTION_67',
      tenHan: '乘船渡水',
      trangHanMoDau: '24a',
      coVerticalHienTai: true,
      maVerticalHienTai: LoaiCongViec.DI_THUYEN_VUOT_SONG_NUOC,
    });
    expect(layNguyenVanHanMucQ11(sec.maMucNguon)).toMatchObject({
      tieuDeHan: '乘船渡水',
      trangHanMoDau: '24a',
      nenHan: null,
      kyHan: '忌招搖咸池八風九坎觸水龍',
    });
    expect(LOI_KET_CHUNG_HAN_Q11).toContain('遠迴乘船渡水無宜日');
    expect(layDauHieuNguPhapHanMucQ11(sec.maMucNguon)?.dauHieu).toContainEqual(
      expect.objectContaining({
        loai: 'KHONG_CO_DONG_NEN_RIENG',
        phia: 'LOI_KET_CHUNG',
        chuHanNguon: '遠迴乘船渡水無宜日',
      }),
    );
    const definitions: readonly {
      code: MaYeuTo;
      book: number;
      page: number;
      name: string;
      alias?: string;
    }[] = [
      { code: MaYeuTo.CHIEU_DIEU, book: 4, page: 353, name: '招搖' },
      { code: MaYeuTo.DAI_THOI, book: 6, page: 496, name: '大時', alias: 'Hàm Trì' },
      { code: MaYeuTo.BAT_PHONG, book: 5, page: 446, name: '八風' },
      { code: MaYeuTo.CUU_KHAM, book: 5, page: 442, name: '九坎' },
      { code: MaYeuTo.XUC_THUY_LONG, book: 5, page: 447, name: '觸水龍' },
    ];
    for (const d of definitions) {
      const registry = [MaYeuTo.BAT_PHONG, MaYeuTo.XUC_THUY_LONG].includes(d.code)
        ? layDacTaNguonQ5MoRong(d.code)
        : layDacTaYeuToThangDaKhoaQ11(d.code);
      expect(registry).not.toBeNull();
      const original =
        'danhMuc' in registry!
          ? registry.danhMuc.find((x) => x.ma === d.code)!
          : registry!.dinhNghia;
      expect(original.nguon).toEqual([
        expect.objectContaining({
          loaiNguon: 'BAN_VIET',
          tap: 1,
          quyen: d.book,
          trang: d.page,
          tenGoc: d.name,
          daXacMinh: true,
        }),
        expect.objectContaining({
          loaiNguon: 'HAN_BAN',
          quyen: d.book,
          tenGoc: d.name,
          daXacMinh: true,
        }),
      ]);
      if (d.alias) expect(original.tenKhac).toContain(d.alias);
    }
    const proof = chungNhanTronMenhDeNguonQ11(
      sec,
      rules.layQuyTac(LoaiCongViec.DI_THUYEN_VUOT_SONG_NUOC),
    )!;
    expect(proof).toMatchObject({
      trangViet: 861,
      trangHanMoDau: '24a',
      chuHanNen: null,
      chuHanKy: '忌招搖咸池八風九坎觸水龍',
      cacMenhDeNen: [],
      soMenhDeKyGoc: 5,
      daKhoaVanBanHaiChungBan: true,
      duocKetLuanNgay: false,
    });
    expect(
      proof.cacMenhDeKy.map((x) => [x.chuHan, x.loai, x.loai === 'YEU_TO' ? x.maYeuTo : null]),
    ).toEqual([
      ['招搖', 'YEU_TO', MaYeuTo.CHIEU_DIEU],
      ['咸池', 'YEU_TO', MaYeuTo.DAI_THOI],
      ['八風', 'YEU_TO', MaYeuTo.BAT_PHONG],
      ['九坎', 'YEU_TO', MaYeuTo.CUU_KHAM],
      ['觸水龍', 'YEU_TO', MaYeuTo.XUC_THUY_LONG],
    ]);
  });

  it('720 month×60 CanChi: five independent Q4/Q5/Q6 oracles, no false Yi from missing Ji', () => {
    const legacy = rules.layQuyTac(LoaiCongViec.DI_THUYEN_VUOT_SONG_NUOC);
    const counts = [0, 0, 0, 0, 0];
    for (const month of DIA_CHI_THEO_THU_TU) {
      for (let i = 0; i < 60; i++) {
        const day = {
          can: THIEN_CAN_THEO_THU_TU[i % 10]!,
          chi: DIA_CHI_THEO_THU_TU[i % 12]!,
        };
        const facts = yeuTo.tinh({
          chiThang: month,
          canNgay: day.can,
          chiNgay: day.chi,
          dangThoVuong: false,
        });
        const proof = chungNhanTronMenhDeNguonQ11(sec, legacy, {
          chiThangTheoTiet: month,
          canChiNgay: day,
          tietKhiDoiChiThangTrongNgay: [],
          yeuTo: facts,
        })!;
        const oracle = expected(month, day);
        expect(proof.cacMenhDeKy.map((x) => x.ketQuaDieuKien)).toEqual(oracle.map(label));
        expect(proof.cacMenhDeNen).toEqual([]);
        expect(proof.daKhoaToanBoMucQ11TrongNgay).toBe(true);
        expect(proof.trangThai).toBe('DA_KHOA_MENH_DE_TRONG_NGAY');
        expect(proof.duocKetLuanNgay).toBe(false);
        oracle.forEach((hit, j) => {
          if (hit) counts[j] = (counts[j] ?? 0) + 1;
        });
      }
    }
    expect(counts.every((x) => x > 0)).toBe(true);
  }, 20000);

  it('365 real 2026 days retain five source Ji and one factor pass, with original lexical alias 咸池', () => {
    let complete = 0,
      unknown = 0;
    for (let i = 0; i < 365; i++) {
      const date = congNgayDanSu('2026-01-01', i);
      const b = bundle(date);
      const source = row(b);
      const proof = source.chungNhanTronMenhDeNguon!;
      expect(b.q11.theoMuc.filter((r) => r.chungNhanTronMenhDeNguon)).toHaveLength(35);
      expect(proof.cacMenhDeNen).toEqual([]);
      expect(proof.cacMenhDeKy.map((c) => c.chuHan)).toEqual([
        '招搖',
        '咸池',
        '八風',
        '九坎',
        '觸水龍',
      ]);
      expect(source.nenCoChungCu).toEqual([]);
      expect(
        source.kyCoChungCu.every((x) => x.chuHanCuaDieuKien?.maMucNguon === 'Q11:SECTION_67'),
      ).toBe(true);
      expect(proof.duocKetLuanNgay).toBe(false);
      expect(b.soLanTinhYeuToNgay).toBe(1);
      expect(b).not.toHaveProperty('ngayTot');
      const month = b.q10.ngay.chiThangTaiGiuaNgay;
      const day = lich.tinhCanChiNgay(date);
      const oracle = expected(month, day);
      if (b.q10.ngay.tietKhiDoiChiThangTrongNgay.length) {
        unknown++;
        expect(
          proof.cacMenhDeKy.slice(0, 4).every((x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU'),
        ).toBe(true);
        expect(proof.cacMenhDeKy[4]?.ketQuaDieuKien).toBe(label(oracle[4]!));
        expect(proof.daKhoaToanBoMucQ11TrongNgay).toBe(false);
      } else {
        complete++;
        expect(proof.cacMenhDeKy.map((x) => x.ketQuaDieuKien)).toEqual(oracle.map(label));
        expect(proof.daKhoaToanBoMucQ11TrongNgay).toBe(true);
      }
    }
    expect(complete).toBeGreaterThan(320);
    expect(unknown).toBeGreaterThan(0);
  }, 20000);

  it('all 12 changing-month Jie × 3 IANA zones: only fixed 觸水龍 stays decidable', () => {
    for (const z of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland']) {
      for (const term of jie) {
        const date = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, term), z);
        const b = bundle(date, z);
        const proof = row(b).chungNhanTronMenhDeNguon!;
        expect(b.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(term);
        expect(
          proof.cacMenhDeKy.slice(0, 4).every((x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU'),
        ).toBe(true);
        const day = lich.tinhCanChiNgay(date);
        expect(proof.cacMenhDeKy[4]?.ketQuaDieuKien).toBe(
          label(WATER.some(([can, chi]) => day.can === can && day.chi === chi)),
        );
        expect(proof.daKhoaToanBoMucQ11TrongNgay).toBe(false);
        expect(proof.duocKetLuanNgay).toBe(false);
      }
    }
  }, 20000);

  it('date→use and use→date are the same certificate objects, one factor pass across 29 dates', () => {
    const dates = Array.from({ length: 29 }, (_, i) => congNgayDanSu('2026-11-01', i));
    const spy = vi.fn((context: Parameters<TinhYeuToNgayService['tinh']>[0]) =>
      yeuTo.tinh(context),
    );
    const result = traChungCuHaiChieuQ11(
      dates,
      zone,
      { lich, yeuTo: { tinh: spy }, quyTac: rules },
      'Q11:SECTION_67',
    );
    expect(spy).toHaveBeenCalledTimes(dates.length);
    for (const [i, d] of result.theoNgay.entries()) {
      const source = result.theoViec!.chiTietChungCuTheoNgay[i]!.mucNguon;
      expect(source.chungNhanTronMenhDeNguon).not.toBeNull();
      const match = d.mucDaKhoaTronNguonQ11.find((x) => x.maMucNguon === 'Q11:SECTION_67');
      if (match) expect(match).toBe(source);
      else expect(source.chungNhanTronMenhDeNguon?.daKhoaToanBoMucQ11TrongNgay).toBe(false);
      expect(result.theoViec!.ngayChuaDuChungCuKetLuan).toContain(d.ngayDanSu);
    }
  }, 20000);

  it('forged Q4/Q6/Q5 factor, duplicate and altered Q11 Ji source proof are all rejected', () => {
    const month = DiaChi.DAN;
    const day = { can: ThienCan.GIAP, chi: DiaChi.THIN };
    const original = yeuTo.tinh({
      chiThang: month,
      canNgay: day.can,
      chiNgay: day.chi,
      dangThoVuong: false,
    });
    expect(original.some((x) => x.ma === MaYeuTo.CHIEU_DIEU)).toBe(true);
    const legacy = rules.layQuyTac(LoaiCongViec.DI_THUYEN_VUOT_SONG_NUOC);
    const context = {
      chiThangTheoTiet: month,
      tietKhiDoiChiThangTrongNgay: [],
      canChiNgay: day,
      yeuTo: original,
    };
    expect(chungNhanTronMenhDeNguonQ11(sec, legacy, context)?.daKhoaToanBoMucQ11TrongNgay).toBe(
      true,
    );
    expect(() =>
      chungNhanTronMenhDeNguonQ11(sec, legacy, {
        ...context,
        yeuTo: original.filter((x) => x.ma !== MaYeuTo.CHIEU_DIEU),
      }),
    ).toThrow(/Q11|招搖|CHIEU_DIEU/);
    expect(() =>
      chungNhanTronMenhDeNguonQ11(sec, legacy, {
        ...context,
        yeuTo: [...original, ...original.filter((x) => x.ma === MaYeuTo.CHIEU_DIEU)],
      }),
    ).toThrow(/trùng|Nguồn|Q11/);
    expect(() =>
      chungNhanTronMenhDeNguonQ11(sec, legacy, {
        ...context,
        yeuTo: original.map((x) => (x.ma === MaYeuTo.CHIEU_DIEU ? { ...x, nguon: [] } : x)),
      }),
    ).toThrow(/Q11|Nguồn|nguồn/);
    const b = bundle('2026-11-29');
    const pair = lich.tinhCanChiNgay('2026-11-29');
    const computed = yeuTo.tinh({
      chiThang: b.q10.ngay.chiThangTaiGiuaNgay,
      canNgay: pair.can,
      chiNgay: pair.chi,
      dangThoVuong: b.thoVuong.dangThoVuong,
    });
    const fake = structuredClone(b);
    fake.q11.theoMuc[66]!.chungNhanTronMenhDeNguon!.cacMenhDeKy[1]!.chuHan = '大時';
    expect(() => kiemTraTinhNhatQuanNguonQ10Q11(fake, pair, computed, lich)).toThrow(
      'Q11 có chứng nhận toàn mệnh đề giả',
    );
  });
});
