import { describe, expect, it, vi } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { DiaChi, DIA_CHI_THEO_THU_TU } from '../calendar/domain/earthly-branch';
import { ThienCan, THIEN_CAN_THEO_THU_TU } from '../calendar/domain/heavenly-stem';
import { Mua } from '../calendar/domain/season';
import { TietKhi } from '../calendar/domain/solar-term';
import { ThapNhiTruc } from '../calendar/domain/twelve-officer';
import { tinhThapNhiTruc } from '../calendar/twelve-officer';
import { tinhMuaTheoChiThang } from '../calendar/season';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { MaYeuTo } from '../factors/domain/factor-code';
import type { YeuToNgay } from '../factors/domain/day-factor';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { layDacTaNguonQ5MoRong } from '../factors/q5-extended-source-proof';
import { layDacTaYeuToTrucDaKhoaQ11 } from '../factors/q11-officer-verified-registry';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { kiemTraTinhNhatQuanNguonQ10Q11 } from './q10-q11-source-consistency';
import { traChungCuHaiChieuQ11 } from './q11-dual-source-query';
import { chungNhanTronMenhDeNguonQ11 } from './q11-original-section-closure';
import { expectedQ5Yi, FOUR_TRIGRAM_MONTHS } from './q11-q5-seven-yi-test-helper';

const { TY, SUU, DAN, MAO, THIN, TI, NGO, MUI, THAN, DAU, TUAT, HOI } = DiaChi;
const { GIAP, AT, BINH, DINH, MAU, KY, CANH, TAN, NHAM, QUY } = ThienCan;
const MONTHS = [DAN, MAO, THIN, TI, NGO, MUI, THAN, DAU, TUAT, HOI, TY, SUU] as const;
const MONTHLY: Readonly<Record<string, readonly DiaChi[]>> = {
  NGUYET_PHA: [THAN, DAU, TUAT, HOI, TY, SUU, DAN, MAO, THIN, TI, NGO, MUI],
  KIEP_SAT: [HOI, THAN, TI, DAN, HOI, THAN, TI, DAN, HOI, THAN, TI, DAN],
  TAI_SAT: [TY, DAU, NGO, MAO, TY, DAU, NGO, MAO, TY, DAU, NGO, MAO],
  NGUYET_SAT: [SUU, TUAT, MUI, THIN, SUU, TUAT, MUI, THIN, SUU, TUAT, MUI, THIN],
  NGUYET_HINH: [TI, TY, THIN, THAN, NGO, SUU, DAN, DAU, MUI, HOI, MAO, TUAT],
  NGUYET_YEM: [TUAT, DAU, THAN, MUI, NGO, TI, THIN, MAO, DAN, SUU, TY, HOI],
  DAI_THOI: [MAO, TY, DAU, NGO, MAO, TY, DAU, NGO, MAO, TY, DAU, NGO],
  THIEN_LAI: [DAU, NGO, MAO, TY, DAU, NGO, MAO, TY, DAU, NGO, MAO, TY],
};
// 12 original 月恩 stems, Vietnamese Q5 p417, not production runtime map.
const NGUYET_AN = [BINH, DINH, CANH, KY, MAU, TAN, NHAM, QUY, CANH, AT, GIAP, TAN];
const TU_TUONG: Readonly<Record<Mua, readonly ThienCan[]>> = {
  [Mua.XUAN]: [BINH, DINH],
  [Mua.HA]: [MAU, KY],
  [Mua.THU]: [NHAM, QUY],
  [Mua.DONG]: [GIAP, AT],
};
const THOI_DUC: Readonly<Record<Mua, DiaChi>> = {
  [Mua.XUAN]: NGO,
  [Mua.HA]: THIN,
  [Mua.THU]: TY,
  [Mua.DONG]: DAN,
};
const PHE: Readonly<Record<Mua, readonly (readonly [ThienCan, DiaChi])[]>> = {
  [Mua.XUAN]: [
    [CANH, THAN],
    [TAN, DAU],
  ],
  [Mua.HA]: [
    [NHAM, TY],
    [QUY, HOI],
  ],
  [Mua.THU]: [
    [GIAP, DAN],
    [AT, MAO],
  ],
  [Mua.DONG]: [
    [BINH, NGO],
    [DINH, TI],
  ],
};
const SEC = DANH_MUC_73_DUNG_SU_Q11[9]!;
const ID = 'Q11:SECTION_10';
const YI = '宜天徳月徳天徳合月徳合天赦天願月恩四相時徳王日建日吉期天喜開日';
const JI = '忌月破平日收日滿日閉日劫煞災煞月煞月刑月厭大時天吏四廢';
const YI_TOKENS = [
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
];
const JI_TOKENS = [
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
const status = (x: boolean) => (x ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN');
const solar = new TinhTietKhiService();
const lich = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const tz = 'Asia/Ho_Chi_Minh';
const bundle = (date: string, z = tz) =>
  lapBoChungCuNguonQ10Q11TheoNgay(date, z, lich, factors, rules);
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
] as const;
function expected(
  month: DiaChi,
  day: { can: ThienCan; chi: DiaChi },
  present: readonly YeuToNgay[],
  changing: boolean,
) {
  const idx = MONTHS.indexOf(month as (typeof MONTHS)[number]);
  const season = tinhMuaTheoChiThang(month);
  const officer = tinhThapNhiTruc(month, day.chi);
  const monthly = (code: string) => day.chi === MONTHLY[code]![idx];
  const q5 = (code: MaYeuTo) =>
    expectedQ5Yi(code as Parameters<typeof expectedQ5Yi>[0], month, day, present, changing);
  const srcYi = [
    q5(MaYeuTo.THIEN_DUC),
    q5(MaYeuTo.NGUYET_DUC),
    q5(MaYeuTo.THIEN_DUC_HOP),
    q5(MaYeuTo.NGUYET_DUC_HOP),
    q5(MaYeuTo.THIEN_XA),
    q5(MaYeuTo.THIEN_NGUYEN),
    status(day.can === NGUYET_AN[idx]),
    status(TU_TUONG[season].includes(day.can)),
    status(day.chi === THOI_DUC[season]),
    q5(MaYeuTo.VUONG_NHAT),
    status(officer === ThapNhiTruc.KIEN),
    status(officer === ThapNhiTruc.TRU),
    status(officer === ThapNhiTruc.THANH),
    status(officer === ThapNhiTruc.KHAI),
  ];
  const srcJi = [
    monthly('NGUYET_PHA'),
    officer === ThapNhiTruc.BINH,
    officer === ThapNhiTruc.THU,
    officer === ThapNhiTruc.MAN,
    officer === ThapNhiTruc.BE,
    monthly('KIEP_SAT'),
    monthly('TAI_SAT'),
    monthly('NGUYET_SAT'),
    monthly('NGUYET_HINH'),
    monthly('NGUYET_YEM'),
    monthly('DAI_THOI'),
    monthly('THIEN_LAI'),
    PHE[season].some(([c, b]) => c === day.can && b === day.chi),
  ].map(status);
  return {
    yi: changing ? srcYi.map(() => 'CHUA_DU_CHUNG_CU') : srcYi,
    ji: changing ? srcJi.map(() => 'CHUA_DU_CHUNG_CU') : srcJi,
    complete: !changing && !FOUR_TRIGRAM_MONTHS.includes(month),
  };
}
describe('D4 §10 舉正直 / Cử người chính trực: original 14 Yi and 13 Ji Q4/Q5/Q6/Q20', () => {
  it('exact original text Việt T1 p846 / Hán WYG_011-8b, and Q4/Q5 factors use distinct original proof', () => {
    expect(SEC).toMatchObject({
      so: 10,
      maMucNguon: ID,
      tenHan: '舉正直',
      trangHanMoDau: '8b',
      coVerticalHienTai: false,
    });
    expect(layNguyenVanHanMucQ11(ID)).toMatchObject({
      tieuDeHan: '舉正直',
      trangHanMoDau: '8b',
      nenHan: YI,
      kyHan: JI,
    });
    const text = chungNhanTronMenhDeNguonQ11(SEC, [])!;
    expect(text).toMatchObject({
      maMucNguon: ID,
      tenHan: '舉正直',
      trangHanMoDau: '8b',
      trangViet: 846,
      chuHanNen: YI,
      chuHanKy: JI,
      soMenhDeKyGoc: 13,
      daKhoaVanBanHaiChungBan: true,
      daKhoaToanBoMucQ11TrongNgay: false,
      duocKetLuanNgay: false,
    });
    expect(text.cacMenhDeNen.map((x) => x.chuHan)).toEqual(YI_TOKENS);
    expect(text.cacMenhDeKy.map((x) => x.chuHan)).toEqual(JI_TOKENS);
    expect(text.cacMenhDeNen).toHaveLength(14);
    expect(text.cacMenhDeKy).toHaveLength(13);
    for (const [code, han, page, method] of [
      [MaYeuTo.NGUYET_AN, '月恩', 417, 'CAN_NGAY_THEO_CHI_THANG'],
      [MaYeuTo.TU_TUONG, '四相', 420, 'TAP_CAN_NGAY_THEO_MUA'],
      [MaYeuTo.THOI_DUC, '時德', 422, 'CHI_NGAY_THEO_MUA'],
    ] as const) {
      const ref = layDacTaNguonQ5MoRong(code)!;
      expect(ref).toMatchObject({ ma: code, tenHan: han, phuongPhap: method });
      expect(ref.dinhNghia.nguon).toEqual([
        expect.objectContaining({
          loaiNguon: 'BAN_VIET',
          tap: 1,
          quyen: 5,
          trang: page,
          tenGoc: han,
        }),
        expect.objectContaining({ loaiNguon: 'HAN_BAN', quyen: 5, tenGoc: han }),
      ]);
    }
    for (const [code, han, page, officer] of [
      [MaYeuTo.CAT_KY, '吉期', 306, ThapNhiTruc.TRU],
      [MaYeuTo.THIEN_HY, '天喜', 323, ThapNhiTruc.THANH],
    ] as const) {
      const spec = layDacTaYeuToTrucDaKhoaQ11(code)!;
      expect(spec).toMatchObject({ ma: code, quyen: 4, tenHan: han });
      const defs = spec.danhMuc.filter((d) => d.ma === code);
      expect(defs).toHaveLength(1);
      expect(defs[0]!.viTri).toEqual([{ truc: officer }]);
      expect(defs[0]!.nguon).toEqual([
        expect.objectContaining({
          loaiNguon: 'BAN_VIET',
          tap: 1,
          quyen: 4,
          trang: page,
          tenGoc: han,
        }),
        expect.objectContaining({ loaiNguon: 'HAN_BAN', quyen: 4, tenGoc: han }),
      ]);
    }
  });

  it('720 month×CanChi original checks: 14 independent Yi, 13 independent Ji; directional Q5 months UNKNOWN', () => {
    let full = 0,
      directional = 0,
      catKy = 0,
      thienHy = 0;
    for (const month of MONTHS) {
      for (let i = 0; i < 60; i++) {
        const day = { can: THIEN_CAN_THEO_THU_TU[i % 10]!, chi: DIA_CHI_THEO_THU_TU[i % 12]! };
        const present = factors.tinh({
          chiThang: month,
          canNgay: day.can,
          chiNgay: day.chi,
          dangThoVuong: false,
        });
        const cert = chungNhanTronMenhDeNguonQ11(SEC, [], {
          chiThangTheoTiet: month,
          canChiNgay: day,
          tietKhiDoiChiThangTrongNgay: [],
          yeuTo: present,
        })!;
        const oracle = expected(month, day, present, false);
        expect(cert.cacMenhDeNen.map((x) => x.ketQuaDieuKien)).toEqual(oracle.yi);
        expect(cert.cacMenhDeKy.map((x) => x.ketQuaDieuKien)).toEqual(oracle.ji);
        expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(oracle.complete);
        expect(cert.trangThai).toBe(
          oracle.complete ? 'DA_KHOA_MENH_DE_TRONG_NGAY' : 'CHUA_CO_ORACLE_DINH_NGAY_YEU_TO',
        );
        expect(cert.duocKetLuanNgay).toBe(false);
        expect(
          cert.cacMenhDeNen.filter((x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU'),
        ).toHaveLength(oracle.complete ? 0 : 2);
        if (oracle.complete) full++;
        else directional++;
        if (cert.cacMenhDeNen[11]?.ketQuaDieuKien === 'KHOP_DIEU_KIEN') catKy++;
        if (cert.cacMenhDeNen[12]?.ketQuaDieuKien === 'KHOP_DIEU_KIEN') thienHy++;
      }
    }
    expect(full).toBe(480);
    expect(directional).toBe(240);
    expect(catKy).toBe(60);
    expect(thienHy).toBe(60);
  }, 20000);

  it('365 real 2026 dates: one factor pass, source-only, all 14 Yi/13 Ji checked only on stable nontrigram days', () => {
    let universal = 0,
      conditional = 0,
      unknown = 0;
    for (let i = 0; i < 365; i++) {
      const date = congNgayDanSu('2026-01-01', i);
      const b = bundle(date);
      const cert = b.q11.theoMuc[9]!.chungNhanTronMenhDeNguon!;
      const month = b.q10.ngay.chiThangTaiGiuaNgay;
      const day = lich.tinhCanChiNgay(date);
      const changed = b.q10.ngay.tietKhiDoiChiThangTrongNgay.length > 0;
      const proof = expected(
        month,
        day,
        factors.tinh({
          chiThang: month,
          canNgay: day.can,
          chiNgay: day.chi,
          dangThoVuong: b.thoVuong.dangThoVuong,
        }),
        changed,
      );
      expect(b.q11.theoMuc.filter((x) => x.chungNhanTronMenhDeNguon)).toHaveLength(31);
      expect(b.soLanTinhYeuToNgay).toBe(1);
      expect(b.q11.theoMuc[9]!.nenCoChungCu).toEqual([]);
      expect(b.q11.theoMuc[9]!.kyCoChungCu).toEqual([]);
      expect(cert.cacMenhDeNen.map((x) => x.ketQuaDieuKien)).toEqual(proof.yi);
      expect(cert.cacMenhDeKy.map((x) => x.ketQuaDieuKien)).toEqual(proof.ji);
      expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(proof.complete);
      expect(cert.duocKetLuanNgay).toBe(false);
      const root = b.q11.theoMuc
        .filter((x) => x.chungNhanTronMenhDeNguon?.daKhoaToanBoMucQ11TrongNgay)
        .map((x) => x.maMucNguon);
      expect(root.includes(ID)).toBe(proof.complete);
      if (proof.complete) conditional++;
      else unknown++;
      if (!changed) universal++;
    }
    expect(conditional).toBeGreaterThan(0);
    expect(unknown).toBeGreaterThan(0);
    expect(universal).toBeGreaterThan(300);
  }, 20000);

  it('12 local changing Jie × 3 IANA zones: all 27 Q11 source predicates UNKNOWN (no fixed Tianen)', () => {
    for (const zone of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland']) {
      for (const term of jie) {
        const date = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, term), zone);
        const b = bundle(date, zone);
        expect(b.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(term);
        const cert = b.q11.theoMuc[9]!.chungNhanTronMenhDeNguon!;
        expect(cert.cacMenhDeNen).toHaveLength(14);
        expect(cert.cacMenhDeKy).toHaveLength(13);
        expect(cert.cacMenhDeNen.every((x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU')).toBe(true);
        expect(cert.cacMenhDeKy.every((x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU')).toBe(true);
        expect(cert.trangThai).toBe('CHUA_DU_NGU_CANH_CA_NGAY_GIAO_TIET');
        expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(false);
        expect(cert.duocKetLuanNgay).toBe(false);
        expect(b.q11.theoMuc[9]!.nenCoChungCu).toEqual([]);
        expect(b.q11.theoMuc[9]!.kyCoChungCu).toEqual([]);
      }
    }
  }, 20000);

  it('29 date↔work requests: one shared original contract and factor pass, no Q10 verdict', () => {
    const dates = Array.from({ length: 29 }, (_, i) => congNgayDanSu('2026-11-01', i));
    const spy = vi.fn((ctx: Parameters<TinhYeuToNgayService['tinh']>[0]) => factors.tinh(ctx));
    const query = traChungCuHaiChieuQ11(
      dates,
      tz,
      { lich, yeuTo: { tinh: spy }, quyTac: rules },
      ID,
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
  }, 20000);

  it('adversarial mutation: fabricated Yi/Ji, wrong officer and full-day completion fail independently', () => {
    const day = '2026-11-29';
    const b = bundle(day);
    const pair = lich.tinhCanChiNgay(day);
    const present = factors.tinh({
      chiThang: b.q10.ngay.chiThangTaiGiuaNgay,
      canNgay: pair.can,
      chiNgay: pair.chi,
      dangThoVuong: b.thoVuong.dangThoVuong,
    });
    for (const attack of [
      (x: ReturnType<typeof bundle>) => {
        x.q11.theoMuc[9]!.chungNhanTronMenhDeNguon!.chuHanNen = '宜天徳月徳';
      },
      (x: ReturnType<typeof bundle>) => {
        x.q11.theoMuc[9]!.chungNhanTronMenhDeNguon!.cacMenhDeKy[0]!.ketQuaDieuKien =
          'CHUA_DU_CHUNG_CU';
      },
      (x: ReturnType<typeof bundle>) => {
        x.q11.theoMuc[9]!.chungNhanTronMenhDeNguon!.cacMenhDeNen[11]!.ketQuaDieuKien =
          'CHUA_DU_CHUNG_CU';
      },
      (x: ReturnType<typeof bundle>) => {
        Object.assign(x.q11.theoMuc[9]!.chungNhanTronMenhDeNguon!, { cacMenhDeNen: [] });
      },
      (x: ReturnType<typeof bundle>) => {
        x.q11.theoMuc[9]!.chungNhanTronMenhDeNguon!.daKhoaToanBoMucQ11TrongNgay = false;
      },
      (x: ReturnType<typeof bundle>) => {
        Object.assign(x.q11.theoMuc[9]!.chungNhanTronMenhDeNguon!, { duocKetLuanNgay: true });
      },
    ]) {
      const forged = structuredClone(b);
      attack(forged);
      expect(() => kiemTraTinhNhatQuanNguonQ10Q11(forged, pair, present, lich)).toThrow(
        'Q11 có chứng nhận toàn mệnh đề giả',
      );
    }
  });
});
