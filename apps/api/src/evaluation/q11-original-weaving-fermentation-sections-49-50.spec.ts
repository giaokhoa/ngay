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
import { TinhYeuToNgayService } from '../factors/factors.service';
import { layDacTaYeuToThangDaKhoaQ11 } from '../factors/q11-monthly-verified-registry';
import { layDacTaNguonQ5MoRong } from '../factors/q5-extended-source-proof';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { kiemTraTinhNhatQuanNguonQ10Q11 } from './q10-q11-source-consistency';
import { traChungCuHaiChieuQ11 } from './q11-dual-source-query';
import { chungNhanTronMenhDeNguonQ11 } from './q11-original-section-closure';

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
const { TY, SUU, DAN, MAO, THIN, TI, NGO, MUI, THAN, DAU, TUAT, HOI } = DiaChi;
const e = (matched: boolean) => (matched ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN');
// Month tables independently transcribed from original Q6 p476/485/486/491/
// 493/494/502/506, Q4 p347, Q20 Tập II p311. Do not import the
// implementation's month->branch map as test expected values.
const MONTHLY: Readonly<Record<string, readonly (readonly DiaChi[])[]>> = {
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
  NGU_PHU: [[HOI], [DAN], [TI], [THAN], [HOI], [DAN], [TI], [THAN], [HOI], [DAN], [TI], [THAN]],
  NGUYET_HAI: [[TI], [THIN], [MAO], [DAN], [SUU], [TY], [HOI], [TUAT], [DAU], [THAN], [MUI], [NGO]],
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
  NGUYET_YEM: [[TUAT], [DAU], [THAN], [MUI], [NGO], [TI], [THIN], [MAO], [DAN], [SUU], [TY], [HOI]],
  NGUYET_PHA: [[THAN], [DAU], [TUAT], [HOI], [TY], [SUU], [DAN], [MAO], [THIN], [TI], [NGO], [MUI]],
};
const YUAN = [
  [ThienCan.GIAP, NGO],
  [ThienCan.GIAP, TUAT],
  [ThienCan.AT, DAU],
  [ThienCan.BINH, TY],
  [ThienCan.DINH, SUU],
  [ThienCan.MAU, NGO],
  [ThienCan.GIAP, DAN],
  [ThienCan.BINH, THIN],
  [ThienCan.TAN, MAO],
  [ThienCan.MAU, THIN],
  [ThienCan.GIAP, TY],
  [ThienCan.QUY, MUI],
] as const;
const PHE: Readonly<Record<Mua, readonly (readonly [ThienCan, DiaChi])[]>> = {
  [Mua.XUAN]: [
    [ThienCan.CANH, THAN],
    [ThienCan.TAN, DAU],
  ],
  [Mua.HA]: [
    [ThienCan.NHAM, TY],
    [ThienCan.QUY, HOI],
  ],
  [Mua.THU]: [
    [ThienCan.GIAP, DAN],
    [ThienCan.AT, MAO],
  ],
  [Mua.DONG]: [
    [ThienCan.BINH, NGO],
    [ThienCan.DINH, TI],
  ],
};
const heads = [
  {
    idx: 48,
    id: 'Q11:SECTION_49',
    name: '經絡',
    han: '19b',
    viet: 856,
    yi: '宜天願三合滿日六合五富',
    ji: '忌月破平日收日劫煞災煞月煞月刑月害月厭四廢庚日',
    tokensYi: ['天願', '三合', '滿日', '六合', '五富'],
    lastCan: ThienCan.CANH,
    last: '庚日',
  },
  {
    idx: 49,
    id: 'Q11:SECTION_50',
    name: '醞釀',
    han: '20a',
    viet: 857,
    yi: '宜天願三合六合五富',
    ji: '忌月破平日收日劫煞災煞月煞月刑月害月厭四廢辛日',
    tokensYi: ['天願', '三合', '六合', '五富'],
    lastCan: ThienCan.TAN,
    last: '辛日',
  },
] as const;
const jiTerms = [
  '月破',
  '平日',
  '收日',
  '劫煞',
  '災煞',
  '月煞',
  '月刑',
  '月害',
  '月厭',
  '四廢',
] as const;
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
const solar = new TinhTietKhiService();
const lich = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const tz = 'Asia/Ho_Chi_Minh';
const bundle = (date: string, z = tz) =>
  lapBoChungCuNguonQ10Q11TheoNgay(date, z, lich, factors, rules);
const monthly = (code: string, month: DiaChi, branch: DiaChi) => {
  const pos = MONTHS.indexOf(month as (typeof MONTHS)[number]);
  if (pos < 0 || !MONTHLY[code]) throw new Error('Missing independent source month ' + code);
  return MONTHLY[code]![pos]!.includes(branch);
};
function oracle(head: (typeof heads)[number], month: DiaChi, day: { can: ThienCan; chi: DiaChi }) {
  const officer = tinhThapNhiTruc(month, day.chi);
  const yii = [
    YUAN[MONTHS.indexOf(month as (typeof MONTHS)[number])]![0] === day.can &&
      YUAN[MONTHS.indexOf(month as (typeof MONTHS)[number])]![1] === day.chi,
    monthly('TAM_HOP', month, day.chi),
    ...(head.idx === 48 ? [officer === ThapNhiTruc.MAN] : []),
    monthly('LUC_HOP', month, day.chi),
    monthly('NGU_PHU', month, day.chi),
  ];
  const x = [
    monthly('NGUYET_PHA', month, day.chi),
    officer === ThapNhiTruc.BINH,
    officer === ThapNhiTruc.THU,
    monthly('KIEP_SAT', month, day.chi),
    monthly('TAI_SAT', month, day.chi),
    monthly('NGUYET_SAT', month, day.chi),
    monthly('NGUYET_HINH', month, day.chi),
    monthly('NGUYET_HAI', month, day.chi),
    monthly('NGUYET_YEM', month, day.chi),
    PHE[tinhMuaTheoChiThang(month)].some(([can, chi]) => can === day.can && chi === day.chi),
    day.can === head.lastCan,
  ];
  return { yi: yii.map(e), ji: x.map(e) };
}
describe('D4 Q11 §49 經絡 dan dệt and §50 醞釀 ủ men: full original Q4/Q5/Q6/Q20 source', () => {
  it('locks exact printed Viet p856/857 and Hán WYG_011-19b/20a, not 2 extra verticals', () => {
    for (const h of heads) {
      expect(DANH_MUC_73_DUNG_SU_Q11[h.idx]).toMatchObject({
        so: h.idx + 1,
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
      const cert = chungNhanTronMenhDeNguonQ11(DANH_MUC_73_DUNG_SU_Q11[h.idx]!, [])!;
      expect(cert).toMatchObject({
        maMucNguon: h.id,
        tenHan: h.name,
        trangHanMoDau: h.han,
        trangViet: h.viet,
        chuHanNen: h.yi,
        chuHanKy: h.ji,
        soMenhDeKyGoc: 11,
        daKhoaVanBanHaiChungBan: true,
        daKhoaToanBoMucQ11TrongNgay: false,
        duocKetLuanNgay: false,
      });
      expect(cert.cacMenhDeNen.map((x) => x.chuHan)).toEqual(h.tokensYi);
      expect(cert.cacMenhDeKy.map((x) => x.chuHan)).toEqual([...jiTerms, h.last]);
      expect(cert.cacMenhDeKy[10]).toMatchObject({
        chuHan: h.last,
        loai: 'CAN_NGAY',
        can: h.lastCan,
      });
      expect(cert.cacMenhDeNen.every((x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU')).toBe(true);
      expect(cert).not.toHaveProperty('ngayTot');
    }
    const source = layDacTaNguonQ5MoRong(MaYeuTo.THIEN_NGUYEN)!;
    expect(source).toMatchObject({ tenHan: '天願', phuongPhap: 'CAN_CHI_THEO_CHI_THANG' });
    expect(source.dinhNghia.nguon).toEqual([
      expect.objectContaining({ loaiNguon: 'BAN_VIET', quyen: 5, trang: 411, daXacMinh: true }),
      expect.objectContaining({ loaiNguon: 'HAN_BAN', quyen: 5, daXacMinh: true }),
    ]);
    for (const [code, han, page] of [
      [MaYeuTo.TAM_HOP, '三合', 476],
      [MaYeuTo.LUC_HOP, '六合', 502],
      [MaYeuTo.NGU_PHU, '五富', 506],
      [MaYeuTo.NGUYET_HAI, '月害', 494],
    ] as const) {
      const src = layDacTaYeuToThangDaKhoaQ11(code)!;
      expect(src).toMatchObject({ ma: code, quyen: 6, tenHan: han });
      expect(src.danhMuc.filter((x) => x.ma === code)[0]?.nguon).toEqual([
        expect.objectContaining({ loaiNguon: 'BAN_VIET', quyen: 6, trang: page, tenGoc: han }),
        expect.objectContaining({ loaiNguon: 'HAN_BAN', quyen: 6, tenGoc: han }),
      ]);
    }
  });
  it('720 month×sexagenary combinations independently compare 5/4 Yi and 11 Ji each', () => {
    let canh = 0,
      tan = 0,
      dayComplete = 0;
    for (const month of MONTHS) {
      for (let i = 0; i < 60; i++) {
        const day = { can: THIEN_CAN_THEO_THU_TU[i % 10]!, chi: DIA_CHI_THEO_THU_TU[i % 12]! };
        const present = factors.tinh({
          chiThang: month,
          canNgay: day.can,
          chiNgay: day.chi,
          dangThoVuong: false,
        });
        const context = {
          chiThangTheoTiet: month,
          canChiNgay: day,
          tietKhiDoiChiThangTrongNgay: [],
          yeuTo: present,
        };
        for (const h of heads) {
          const cert = chungNhanTronMenhDeNguonQ11(DANH_MUC_73_DUNG_SU_Q11[h.idx]!, [], context)!;
          const exp = oracle(h, month, day);
          expect(cert.cacMenhDeNen.map((x) => x.ketQuaDieuKien)).toEqual(exp.yi);
          expect(cert.cacMenhDeKy.map((x) => x.ketQuaDieuKien)).toEqual(exp.ji);
          expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(true);
          expect(cert.duocKetLuanNgay).toBe(false);
          if (h.idx === 48 && exp.ji[10] === 'KHOP_DIEU_KIEN') canh++;
          if (h.idx === 49 && exp.ji[10] === 'KHOP_DIEU_KIEN') tan++;
        }
        dayComplete++;
      }
    }
    expect(dayComplete).toBe(720);
    expect(canh).toBe(72);
    expect(tan).toBe(72);
  }, 20000);
  it('365 real dates: source-only 16 headings, both source complete stable, no raw Yi/Ji or Q10 verdict', () => {
    let stable = 0,
      changed = 0;
    for (let i = 0; i < 365; i++) {
      const date = congNgayDanSu('2026-01-01', i);
      const b = bundle(date);
      expect(b.q11.theoMuc.filter((r) => r.chungNhanTronMenhDeNguon !== null)).toHaveLength(70);
      expect(b.soLanTinhYeuToNgay).toBe(1);
      const month = b.q10.ngay.chiThangTaiGiuaNgay;
      const day = lich.tinhCanChiNgay(date);
      const boundary = b.q10.ngay.tietKhiDoiChiThangTrongNgay.length > 0;
      for (const h of heads) {
        const row = b.q11.theoMuc[h.idx]!;
        const cert = row.chungNhanTronMenhDeNguon!;
        const exp = oracle(h, month, day);
        expect(row.nenCoChungCu).toEqual([]);
        expect(row.kyCoChungCu).toEqual([]);
        expect(cert.cacMenhDeKy[10]?.ketQuaDieuKien).toBe(exp.ji[10]);
        expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(!boundary);
        expect(cert.duocKetLuanNgay).toBe(false);
        if (!boundary) {
          expect(cert.cacMenhDeNen.map((x) => x.ketQuaDieuKien)).toEqual(exp.yi);
          expect(cert.cacMenhDeKy.map((x) => x.ketQuaDieuKien)).toEqual(exp.ji);
        } else {
          expect(cert.cacMenhDeNen.every((x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU')).toBe(
            true,
          );
          expect(
            cert.cacMenhDeKy.slice(0, 10).every((x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU'),
          ).toBe(true);
        }
      }
      if (boundary) changed++;
      else stable++;
    }
    expect(stable).toBeGreaterThan(320);
    expect(changed).toBeGreaterThan(0);
  }, 20000);
  it('36 changing Jie × three zones: 21/20 monthly source clauses unknown, Kị 庚日/辛日 known', () => {
    for (const z of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland']) {
      for (const term of jie) {
        const date = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, term), z);
        const b = bundle(date, z);
        expect(b.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(term);
        for (const h of heads) {
          const row = b.q11.theoMuc[h.idx]!;
          const cert = row.chungNhanTronMenhDeNguon!;
          expect(cert.cacMenhDeNen.every((x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU')).toBe(
            true,
          );
          expect(
            cert.cacMenhDeKy.slice(0, 10).every((x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU'),
          ).toBe(true);
          expect(cert.cacMenhDeKy[10]?.ketQuaDieuKien).toBe(
            e(lich.tinhCanChiNgay(date).can === h.lastCan),
          );
          expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(false);
          expect(cert.duocKetLuanNgay).toBe(false);
          expect(row.nenCoChungCu).toEqual([]);
          expect(row.kyCoChungCu).toEqual([]);
        }
      }
    }
  }, 20000);
  it('29 day↔work queries share one original source object and one factor pass', () => {
    const dates = Array.from({ length: 29 }, (_, i) => congNgayDanSu('2026-11-01', i));
    for (const h of heads) {
      const counter = vi.fn((ctx: Parameters<TinhYeuToNgayService['tinh']>[0]) =>
        factors.tinh(ctx),
      );
      const both = traChungCuHaiChieuQ11(
        dates,
        tz,
        { lich, yeuTo: { tinh: counter }, quyTac: rules },
        h.id,
      );
      expect(counter).toHaveBeenCalledTimes(dates.length);
      for (const [i, one] of both.theoNgay.entries()) {
        const selected = both.theoViec!.chiTietChungCuTheoNgay[i]!.mucNguon;
        expect(selected.chungNhanTronMenhDeNguon).toBe(
          both.theoViec!.chungNhanNguonQ11TheoNgay[i]!.chungNhan,
        );
        expect(selected.chungNhanTronMenhDeNguon?.duocKetLuanNgay).toBe(false);
        expect(both.theoViec!.ngayChuaDuChungCuKetLuan).toContain(one.ngayDanSu);
      }
    }
  }, 20000);
  it('forged a source Yi, original day-stem CAN_NGAY, or completeness fails closed', () => {
    const b = bundle('2026-11-29');
    const day = lich.tinhCanChiNgay('2026-11-29');
    const present = factors.tinh({
      chiThang: b.q10.ngay.chiThangTaiGiuaNgay,
      canNgay: day.can,
      chiNgay: day.chi,
      dangThoVuong: b.thoVuong.dangThoVuong,
    });
    for (const h of heads) {
      for (const attack of [
        (x: ReturnType<typeof bundle>) => {
          x.q11.theoMuc[h.idx]!.chungNhanTronMenhDeNguon!.chuHanKy = '忌閉日';
        },
        (x: ReturnType<typeof bundle>) => {
          x.q11.theoMuc[h.idx]!.chungNhanTronMenhDeNguon!.cacMenhDeKy[10]!.ketQuaDieuKien =
            'CHUA_DU_CHUNG_CU';
        },
        (x: ReturnType<typeof bundle>) => {
          Object.assign(x.q11.theoMuc[h.idx]!.chungNhanTronMenhDeNguon!.cacMenhDeKy[10]!, {
            can: ThienCan.GIAP,
          });
        },
        (x: ReturnType<typeof bundle>) => {
          Object.assign(x.q11.theoMuc[h.idx]!.chungNhanTronMenhDeNguon!, { cacMenhDeNen: [] });
        },
        (x: ReturnType<typeof bundle>) => {
          x.q11.theoMuc[h.idx]!.chungNhanTronMenhDeNguon!.daKhoaToanBoMucQ11TrongNgay = false;
        },
      ]) {
        const forged = structuredClone(b);
        attack(forged);
        expect(() => kiemTraTinhNhatQuanNguonQ10Q11(forged, day, present, lich)).toThrow(
          'Q11 có chứng nhận toàn mệnh đề giả',
        );
      }
      const original = DANH_MUC_73_DUNG_SU_Q11[h.idx]!;
      expect(() =>
        chungNhanTronMenhDeNguonQ11(original, [{ ...rules.layQuyTac('TAM_GOI' as never)[0]! }], {
          chiThangTheoTiet: DiaChi.DAN,
          canChiNgay: day,
          tietKhiDoiChiThangTrongNgay: [],
          yeuTo: present,
        }),
      ).toThrow();
    }
  }, 20000);
});
