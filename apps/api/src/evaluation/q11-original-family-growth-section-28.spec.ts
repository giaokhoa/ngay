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
import { tinhMuaTheoChiThang } from '../calendar/season';
import { tinhThapNhiTruc } from '../calendar/twelve-officer';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { MaYeuTo } from '../factors/domain/factor-code';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { layDacTaYeuToThangDaKhoaQ11 } from '../factors/q11-monthly-verified-registry';
import { layDacTaYeuToTrucDaKhoaQ11 } from '../factors/q11-officer-verified-registry';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { kiemTraTinhNhatQuanNguonQ10Q11 } from './q10-q11-source-consistency';
import { traChungCuHaiChieuQ11 } from './q11-dual-source-query';
import { chungNhanTronMenhDeNguonQ11 } from './q11-original-section-closure';

const { TY, SUU, DAN, MAO, THIN, TI, NGO, MUI, THAN, DAU, TUAT, HOI } = DiaChi;
const { GIAP, AT, BINH, DINH, MAU, CANH, TAN, NHAM, QUY } = ThienCan;
const MONTHS = [DAN, MAO, THIN, TI, NGO, MUI, THAN, DAU, TUAT, HOI, TY, SUU] as const;
const M: Readonly<Record<string, readonly (readonly DiaChi[])[]>> = {
  TAM_HOP: [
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
  ],
  LUC_HOP: [[HOI], [TUAT], [DAU], [THAN], [MUI], [NGO], [TI], [THIN], [MAO], [DAN], [SUU], [TY]],
  THIEN_THUONG: [
    [DAN],
    [SUU],
    [TY],
    [HOI],
    [TUAT],
    [DAU],
    [THAN],
    [MUI],
    [NGO],
    [TI],
    [THIN],
    [MAO],
  ],
  NGUYET_PHA: [[THAN], [DAU], [TUAT], [HOI], [TY], [SUU], [DAN], [MAO], [THIN], [TI], [NGO], [MUI]],
  KIEP_SAT: [[HOI], [THAN], [TI], [DAN], [HOI], [THAN], [TI], [DAN], [HOI], [THAN], [TI], [DAN]],
  TAI_SAT: [[TY], [DAU], [NGO], [MAO], [TY], [DAU], [NGO], [MAO], [TY], [DAU], [NGO], [MAO]],
  NGUYET_SAT: [
    [SUU],
    [TUAT],
    [MUI],
    [THIN],
    [SUU],
    [TUAT],
    [MUI],
    [THIN],
    [SUU],
    [TUAT],
    [MUI],
    [THIN],
  ],
  NGUYET_HINH: [
    [TI],
    [TY],
    [THIN],
    [THAN],
    [NGO],
    [SUU],
    [DAN],
    [DAU],
    [MUI],
    [HOI],
    [MAO],
    [TUAT],
  ],
  NGUYET_HAI: [[TI], [THIN], [MAO], [DAN], [SUU], [TY], [HOI], [TUAT], [DAU], [THAN], [MUI], [NGO]],
  NGUYET_YEM: [[TUAT], [DAU], [THAN], [MUI], [NGO], [TI], [THIN], [MAO], [DAN], [SUU], [TY], [HOI]],
  DAI_THOI: [[MAO], [TY], [DAU], [NGO], [MAO], [TY], [DAU], [NGO], [MAO], [TY], [DAU], [NGO]],
  THIEN_LAI: [[DAU], [NGO], [MAO], [TY], [DAU], [NGO], [MAO], [TY], [DAU], [NGO], [MAO], [TY]],
  CUU_KHONG: [
    [THIN],
    [SUU],
    [TUAT],
    [MUI],
    [THIN],
    [SUU],
    [TUAT],
    [MUI],
    [THIN],
    [SUU],
    [TUAT],
    [MUI],
  ],
  VANG_VONG: [[DAN], [TI], [THAN], [HOI], [MAO], [NGO], [DAU], [TY], [THIN], [MUI], [TUAT], [SUU]],
};
const TIEN_NGUYEN: readonly (readonly [ThienCan, DiaChi])[] = [
  [GIAP, NGO],
  [GIAP, TUAT],
  [AT, DAU],
  [BINH, TY],
  [DINH, SUU],
  [MAU, NGO],
  [GIAP, DAN],
  [BINH, THIN],
  [TAN, MAO],
  [MAU, THIN],
  [GIAP, TY],
  [QUY, MUI],
];
const MIN_NHAT: Readonly<Record<Mua, DiaChi>> = {
  [Mua.XUAN]: NGO,
  [Mua.HA]: DAU,
  [Mua.THU]: TY,
  [Mua.DONG]: MAO,
};
const TU_PHE: Readonly<Record<Mua, readonly (readonly [ThienCan, DiaChi])[]>> = {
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
const TU_CUNG: Readonly<Record<Mua, readonly [ThienCan, DiaChi]>> = {
  [Mua.XUAN]: [AT, HOI],
  [Mua.HA]: [DINH, HOI],
  [Mua.THU]: [TAN, HOI],
  [Mua.DONG]: [QUY, HOI],
};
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
const h = {
  id: 'Q11:SECTION_28',
  name: '進人口',
  han: '14a',
  viet: 851,
  yi: '宜天願民日三合滿日收日六合天倉',
  ji: '忌月破平日死神閉日劫煞災煞月煞月刑月害月厭大時天吏四廢四窮五墓九空往亡',
  yiTokens: ['天願', '民日', '三合', '滿日', '收日', '六合', '天倉'],
  jiTokens: [
    '月破',
    '平日',
    '死神',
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
    '四窮',
    '五墓',
    '九空',
    '往亡',
  ],
} as const;
const section = DANH_MUC_73_DUNG_SU_Q11[27]!;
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
const e = (x: boolean) => (x ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN');
const pair = (a: readonly [ThienCan, DiaChi], d: { can: ThienCan; chi: DiaChi }) =>
  a[0] === d.can && a[1] === d.chi;
function expected(month: DiaChi, day: { can: ThienCan; chi: DiaChi }, boundary: boolean) {
  const idx = MONTHS.indexOf(month as (typeof MONTHS)[number]);
  const officer = tinhThapNhiTruc(month, day.chi);
  const season = tinhMuaTheoChiThang(month);
  const m = (code: string) => M[code]![idx]!.includes(day.chi);
  const yi = [
    pair(TIEN_NGUYEN[idx]!, day),
    day.chi === MIN_NHAT[season],
    m('TAM_HOP'),
    officer === ThapNhiTruc.MAN,
    officer === ThapNhiTruc.THU,
    m('LUC_HOP'),
    m('THIEN_THUONG'),
  ];
  const ji = [
    m('NGUYET_PHA'),
    officer === ThapNhiTruc.BINH,
    officer === ThapNhiTruc.BINH,
    officer === ThapNhiTruc.BE,
    m('KIEP_SAT'),
    m('TAI_SAT'),
    m('NGUYET_SAT'),
    m('NGUYET_HINH'),
    m('NGUYET_HAI'),
    m('NGUYET_YEM'),
    m('DAI_THOI'),
    m('THIEN_LAI'),
    TU_PHE[season].some((x) => pair(x, day)),
    pair(TU_CUNG[season], day),
    pair(NGU_MO[month], day),
    m('CUU_KHONG'),
    m('VANG_VONG'),
  ];
  return {
    yi: yi.map((x) => (boundary ? 'CHUA_DU_CHUNG_CU' : e(x))),
    ji: ji.map((x) => (boundary ? 'CHUA_DU_CHUNG_CU' : e(x))),
  };
}
describe('D4 Q11 §28 進人口: 7 original Yi, 17 Ji, no new vertical or date verdict', () => {
  it('locks exact Việt p851–852 / Hán WYG_011-14a; distinguishes 死神 from 平日', () => {
    expect(section).toMatchObject({
      so: 28,
      maMucNguon: h.id,
      tenHan: h.name,
      trangHanMoDau: h.han,
      coVerticalHienTai: false,
    });
    expect(layNguyenVanHanMucQ11(h.id)).toMatchObject({
      tieuDeHan: h.name,
      trangHanMoDau: h.han,
      nenHan: h.yi,
      kyHan: h.ji,
    });
    const cert = chungNhanTronMenhDeNguonQ11(section, [])!;
    expect(cert).toMatchObject({
      maMucNguon: h.id,
      tenHan: h.name,
      trangViet: h.viet,
      chuHanNen: h.yi,
      chuHanKy: h.ji,
      soMenhDeKyGoc: 17,
      daKhoaVanBanHaiChungBan: true,
      daKhoaToanBoMucQ11TrongNgay: false,
      duocKetLuanNgay: false,
    });
    expect(cert.cacMenhDeNen.map((x) => x.chuHan)).toEqual(h.yiTokens);
    expect(cert.cacMenhDeKy.map((x) => x.chuHan)).toEqual(h.jiTokens);
    expect(cert.cacMenhDeKy[1]).toMatchObject({ loai: 'TRUC', truc: ThapNhiTruc.BINH });
    expect(cert.cacMenhDeKy[2]).toMatchObject({ loai: 'YEU_TO', maYeuTo: MaYeuTo.TU_THAN });
    const q4 = layDacTaYeuToTrucDaKhoaQ11(MaYeuTo.TU_THAN)!;
    expect(q4).toMatchObject({ quyen: 4, tenHan: '死神' });
    expect(q4.danhMuc.filter((x) => x.ma === MaYeuTo.TU_THAN)[0]?.nguon).toEqual([
      expect.objectContaining({ loaiNguon: 'BAN_VIET', quyen: 4, trang: 312, tenGoc: '死神' }),
      expect.objectContaining({ loaiNguon: 'HAN_BAN', quyen: 4, tenGoc: '死神' }),
    ]);
    for (const [code, vol, han, page] of [
      [MaYeuTo.THIEN_THUONG, 6, '天倉', 508],
      [MaYeuTo.CUU_KHONG, 5, '九空', 432],
    ] as const) {
      const src = layDacTaYeuToThangDaKhoaQ11(code)!;
      expect(src).toMatchObject({ ma: code, quyen: vol, tenHan: han });
      expect(src.danhMuc.filter((x) => x.ma === code)[0]?.nguon).toEqual([
        expect.objectContaining({ loaiNguon: 'BAN_VIET', quyen: vol, trang: page, tenGoc: han }),
        expect.objectContaining({ loaiNguon: 'HAN_BAN', quyen: vol, tenGoc: han }),
      ]);
    }
  });
  it('720 month×sexagenary combinations compare 7 Yi and 17 Ji independently', () => {
    let samePos = 0,
      fully = 0,
      store = 0,
      nineEmpty = 0;
    for (const month of MONTHS) {
      for (let i = 0; i < 60; i++) {
        const day = { can: THIEN_CAN_THEO_THU_TU[i % 10]!, chi: DIA_CHI_THEO_THU_TU[i % 12]! };
        const source = factors.tinh({
          chiThang: month,
          canNgay: day.can,
          chiNgay: day.chi,
          dangThoVuong: false,
        });
        const cert = chungNhanTronMenhDeNguonQ11(section, [], {
          chiThangTheoTiet: month,
          canChiNgay: day,
          tietKhiDoiChiThangTrongNgay: [],
          yeuTo: source,
        })!;
        const exp = expected(month, day, false);
        expect(cert.cacMenhDeNen.map((x) => x.ketQuaDieuKien)).toEqual(exp.yi);
        expect(cert.cacMenhDeKy.map((x) => x.ketQuaDieuKien)).toEqual(exp.ji);
        expect(cert.cacMenhDeKy[1]?.ketQuaDieuKien).toBe(cert.cacMenhDeKy[2]?.ketQuaDieuKien);
        expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(true);
        expect(cert.duocKetLuanNgay).toBe(false);
        if (exp.ji[1] === 'KHOP_DIEU_KIEN') samePos++;
        if (exp.yi[6] === 'KHOP_DIEU_KIEN') store++;
        if (exp.ji[15] === 'KHOP_DIEU_KIEN') nineEmpty++;
        fully++;
      }
    }
    expect(fully).toBe(720);
    expect(samePos).toBe(60);
    expect(store).toBe(60);
    expect(nineEmpty).toBe(60);
  }, 20000);
  it('365 real civil dates in 2026 have one factor pass and full Q11 source only on stable days', () => {
    let stable = 0,
      change = 0;
    for (let i = 0; i < 365; i++) {
      const date = congNgayDanSu('2026-01-01', i);
      const b = bundle(date);
      expect(b.soLanTinhYeuToNgay).toBe(1);
      expect(b.q11.theoMuc.filter((x) => x.chungNhanTronMenhDeNguon)).toHaveLength(44);
      const month = b.q10.ngay.chiThangTaiGiuaNgay,
        day = lich.tinhCanChiNgay(date);
      const boundary = b.q10.ngay.tietKhiDoiChiThangTrongNgay.length > 0;
      const row = b.q11.theoMuc[27]!,
        cert = row.chungNhanTronMenhDeNguon!;
      const exp = expected(month, day, boundary);
      expect(cert.cacMenhDeNen.map((x) => x.ketQuaDieuKien)).toEqual(exp.yi);
      expect(cert.cacMenhDeKy.map((x) => x.ketQuaDieuKien)).toEqual(exp.ji);
      expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(!boundary);
      expect(cert.duocKetLuanNgay).toBe(false);
      expect(row.nenCoChungCu).toEqual([]);
      expect(row.kyCoChungCu).toEqual([]);
      if (boundary) change++;
      else stable++;
    }
    expect(change).toBeGreaterThan(0);
    expect(stable).toBeGreaterThan(320);
  }, 20000);
  it('12 month-changing Jie × 3 zones yield ALL 24 unknown source leaves, no false whole day', () => {
    for (const zone of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland']) {
      for (const term of JIE) {
        const date = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, term), zone);
        const b = bundle(date, zone);
        expect(b.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(term);
        const cert = b.q11.theoMuc[27]!.chungNhanTronMenhDeNguon!;
        expect(cert.cacMenhDeNen).toHaveLength(7);
        expect(cert.cacMenhDeKy).toHaveLength(17);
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
  it('29 day↔activity queries reuse same source object, no second factor pass', () => {
    const dates = Array.from({ length: 29 }, (_, i) => congNgayDanSu('2026-11-01', i));
    const spy = vi.fn((ctx: Parameters<TinhYeuToNgayService['tinh']>[0]) => factors.tinh(ctx));
    const query = traChungCuHaiChieuQ11(
      dates,
      tz,
      { lich, yeuTo: { tinh: spy }, quyTac: rules },
      h.id,
    );
    expect(spy).toHaveBeenCalledTimes(dates.length);
    for (const [i, item] of query.theoNgay.entries()) {
      const row = query.theoViec!.chiTietChungCuTheoNgay[i]!.mucNguon;
      expect(row.chungNhanTronMenhDeNguon).toBe(
        query.theoViec!.chungNhanNguonQ11TheoNgay[i]!.chungNhan,
      );
      expect(row.chungNhanTronMenhDeNguon?.duocKetLuanNgay).toBe(false);
      expect(query.theoViec!.ngayChuaDuChungCuKetLuan).toContain(item.ngayDanSu);
    }
  }, 20000);
  it('independent gate rejects forged Han, unknown Ji, rule absence or verdict', () => {
    const b = bundle('2026-11-29'),
      day = lich.tinhCanChiNgay('2026-11-29');
    const source = factors.tinh({
      chiThang: b.q10.ngay.chiThangTaiGiuaNgay,
      canNgay: day.can,
      chiNgay: day.chi,
      dangThoVuong: b.thoVuong.dangThoVuong,
    });
    for (const attack of [
      (x: ReturnType<typeof bundle>) => {
        x.q11.theoMuc[27]!.chungNhanTronMenhDeNguon!.chuHanKy = '忌月破';
      },
      (x: ReturnType<typeof bundle>) => {
        x.q11.theoMuc[27]!.chungNhanTronMenhDeNguon!.cacMenhDeKy[2]!.ketQuaDieuKien =
          'CHUA_DU_CHUNG_CU';
      },
      (x: ReturnType<typeof bundle>) => {
        Object.assign(x.q11.theoMuc[27]!.chungNhanTronMenhDeNguon!, { cacMenhDeNen: [] });
      },
      (x: ReturnType<typeof bundle>) => {
        x.q11.theoMuc[27]!.chungNhanTronMenhDeNguon!.daKhoaToanBoMucQ11TrongNgay = false;
      },
      (x: ReturnType<typeof bundle>) => {
        Object.assign(x.q11.theoMuc[27]!.chungNhanTronMenhDeNguon!, { duocKetLuanNgay: true });
      },
    ]) {
      const forged = structuredClone(b);
      attack(forged);
      expect(() => kiemTraTinhNhatQuanNguonQ10Q11(forged, day, source, lich)).toThrow(
        'Q11 có chứng nhận toàn mệnh đề giả',
      );
    }
  });
});
