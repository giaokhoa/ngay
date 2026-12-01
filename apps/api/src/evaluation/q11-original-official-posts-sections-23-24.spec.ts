import { describe, expect, it, vi } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { DiaChi, DIA_CHI_THEO_THU_TU } from '../calendar/domain/earthly-branch';
import { ThienCan, THIEN_CAN_THEO_THU_TU } from '../calendar/domain/heavenly-stem';
import { TietKhi } from '../calendar/domain/solar-term';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { MaYeuTo } from '../factors/domain/factor-code';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { layDacTaYeuToThangDaKhoaQ11 } from '../factors/q11-monthly-verified-registry';
import { layDacTaCanChiQ5DaKhoaQ11 } from '../factors/q5-source-can-chi-proof';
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
const { DAN, MAO, THIN, TI, NGO, MUI, THAN, DAU, TUAT, HOI, TY, SUU } = DiaChi;
const { AT, BINH, MAU, NHAM, TAN } = ThienCan;
const LUC_NGHI = [THIN, MAO, DAN, SUU, TY, HOI, TUAT, DAU, THAN, MUI, NGO, TI] as const;
const VANG_VONG = [DAN, TI, THAN, HOI, MAO, NGO, DAU, TY, THIN, MUI, TUAT, SUU] as const;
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
const UNKNOWN = ['官日', '守日', '相日', '臨日'] as const;
/** Direct Q6 Lâm Nhật: 12 lunar-named solar Jie months, original p479/PDF486. */
const LAM_NHAT: Readonly<Record<DiaChi, DiaChi>> = {
  [DAN]: NGO,
  [MAO]: HOI,
  [THIN]: THAN,
  [TI]: SUU,
  [NGO]: TUAT,
  [MUI]: MAO,
  [THAN]: TY,
  [DAU]: TI,
  [TUAT]: DAN,
  [HOI]: MUI,
  [TY]: THIN,
  [SUU]: DAU,
};
// Q5 WYG_005-36a..37b corrects the old 守日 table (春酉夏子秋卯冬午).
// Canonical Q5 OFFICIAL uses original 官日; later swapping with 王日 is rejected.
// Q5 minister 相日 is Yang 巳申亥寅, not the separate commoner 民日 午酉子卯.
const ORIGINAL_MINISTER: Readonly<Record<DiaChi, DiaChi>> = {
  [DAN]: TI,
  [MAO]: TI,
  [THIN]: TI,
  [TI]: THAN,
  [NGO]: THAN,
  [MUI]: THAN,
  [THAN]: HOI,
  [DAU]: HOI,
  [TUAT]: HOI,
  [HOI]: DAN,
  [TY]: DAN,
  [SUU]: DAN,
};
const CORRECTED_OFFICIAL: Readonly<Record<DiaChi, DiaChi>> = {
  [DAN]: MAO,
  [MAO]: MAO,
  [THIN]: MAO,
  [TI]: NGO,
  [NGO]: NGO,
  [MUI]: NGO,
  [THAN]: DAU,
  [DAU]: DAU,
  [TUAT]: DAU,
  [HOI]: TY,
  [TY]: TY,
  [SUU]: TY,
};
const CORRECTED_GUARD: Readonly<Record<DiaChi, DiaChi>> = {
  [DAN]: THIN,
  [MAO]: THIN,
  [THIN]: THIN,
  [TI]: MUI,
  [NGO]: MUI,
  [MUI]: MUI,
  [THAN]: TUAT,
  [DAU]: TUAT,
  [TUAT]: TUAT,
  [HOI]: SUU,
  [TY]: SUU,
  [SUU]: SUU,
};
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
  '王日',
  '官日',
  '守日',
  '相日',
  '臨日',
  '建日',
  '吉期',
  '天喜',
  '開日',
] as const;
const JI_BASE = [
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
  '五墓',
  '往亡',
] as const;
const SOURCE = [
  {
    index: 22,
    id: 'Q11:SECTION_23',
    name: '上官赴任',
    page: '12b',
    viet: 850,
    yi: '宜天徳月徳天徳合月徳合天赦天願月恩四相時徳王日官日守日相日臨日建日吉期天喜開日',
    ji: '忌月破平日收日滿日閉日劫煞災煞月煞月刑月厭大時天吏四廢五墓往亡',
    extra: false,
  },
  {
    index: 23,
    id: 'Q11:SECTION_24',
    name: '臨政親民',
    page: '12b',
    viet: 850,
    yi: '宜天徳月徳天徳合月徳合天赦天願月恩四相時徳王日官日守日相日臨日建日吉期天喜開日六儀',
    ji: '忌月破平日收日滿日閉日劫煞災煞月煞月刑月厭大時天吏四廢五墓往亡',
    extra: true,
  },
] as const;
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
];
const base = () => DANH_MUC_73_DUNG_SU_Q11[9]!;
function oracle(
  month: DiaChi,
  day: { can: ThienCan; chi: DiaChi },
  baseOriginal: NonNullable<ReturnType<typeof chungNhanTronMenhDeNguonQ11>>,
  extra: boolean,
  changing: boolean,
) {
  const pos = MONTHS.indexOf(month as (typeof MONTHS)[number]);
  const baseYi = baseOriginal.cacMenhDeNen.map((x) => x.ketQuaDieuKien);
  const baseJi = baseOriginal.cacMenhDeKy.map((x) => x.ketQuaDieuKien);
  const grave = NGU_MO[month];
  const resultYi = [
    ...baseYi.slice(0, 10),
    ...UNKNOWN.map((name) =>
      !changing && name === '官日'
        ? status(day.chi === CORRECTED_OFFICIAL[month])
        : !changing && name === '守日'
          ? status(day.chi === CORRECTED_GUARD[month])
          : !changing && name === '相日'
            ? status(day.chi === ORIGINAL_MINISTER[month])
            : !changing && name === '臨日'
              ? status(day.chi === LAM_NHAT[month])
              : 'CHUA_DU_CHUNG_CU',
    ),
    ...baseYi.slice(10),
    ...(extra ? [changing ? 'CHUA_DU_CHUNG_CU' : status(day.chi === LUC_NGHI[pos])] : []),
  ];
  const resultJi = [
    ...baseJi,
    changing ? 'CHUA_DU_CHUNG_CU' : status(day.can === grave[0] && day.chi === grave[1]),
    changing ? 'CHUA_DU_CHUNG_CU' : status(day.chi === VANG_VONG[pos]),
  ];
  return { yi: resultYi, ji: resultJi };
}
describe('D4 Q11 §23 上官赴任 and §24 臨政親民: full bilingual text, 臨日 Q6 plus Q5 official/guard/minister original source predicates, Q10 still blocked', () => {
  it('two separate original headings share 18 Yi/15 Ji; §24 adds ONLY 六儀, no legacy vertical', () => {
    for (const h of SOURCE) {
      const sec = DANH_MUC_73_DUNG_SU_Q11[h.index]!;
      expect(sec).toMatchObject({
        so: h.index + 1,
        maMucNguon: h.id,
        tenHan: h.name,
        trangHanMoDau: '12b',
        coVerticalHienTai: false,
      });
      expect(layNguyenVanHanMucQ11(h.id)).toMatchObject({
        tieuDeHan: h.name,
        trangHanMoDau: h.page,
        nenHan: h.yi,
        kyHan: h.ji,
      });
      const cert = chungNhanTronMenhDeNguonQ11(sec, [])!;
      expect(cert).toMatchObject({
        maMucNguon: h.id,
        tenHan: h.name,
        trangViet: h.viet,
        trangHanMoDau: '12b',
        chuHanNen: h.yi,
        chuHanKy: h.ji,
        soMenhDeKyGoc: 15,
        daKhoaVanBanHaiChungBan: true,
        daKhoaToanBoMucQ11TrongNgay: false,
        duocKetLuanNgay: false,
      });
      expect(cert.cacMenhDeNen.map((x) => x.chuHan)).toEqual(
        h.extra ? [...YI_BASE, '六儀'] : YI_BASE,
      );
      expect(cert.cacMenhDeKy.map((x) => x.chuHan)).toEqual(JI_BASE);
      expect(cert.cacMenhDeNen.slice(10, 14)).toEqual(
        UNKNOWN.map((name) =>
          expect.objectContaining({
            chuHan: name,
            loai: 'CHUA_KHOA',
            maDieuKienNguon: 'Q11:SOURCE:' + name,
            ketQuaDieuKien: 'CHUA_DU_CHUNG_CU',
          }),
        ),
      );
    }
    const q4 = layDacTaYeuToThangDaKhoaQ11(MaYeuTo.LUC_NGHI)!;
    expect(q4).toMatchObject({ ma: MaYeuTo.LUC_NGHI, quyen: 4, tenHan: '六儀' });
    expect(q4.danhMuc.find((d) => d.ma === MaYeuTo.LUC_NGHI)?.nguon).toEqual([
      expect.objectContaining({
        loaiNguon: 'BAN_VIET',
        tap: 1,
        quyen: 4,
        trang: 353,
        tenGoc: '六儀',
      }),
      expect.objectContaining({ loaiNguon: 'HAN_BAN', quyen: 4, tenGoc: '六儀' }),
    ]);
    const q5 = layDacTaCanChiQ5DaKhoaQ11(MaYeuTo.NGU_MO)!;
    expect(q5.dinhNghia.nguon).toEqual([
      expect.objectContaining({ loaiNguon: 'BAN_VIET', quyen: 5, trang: 435, tenGoc: '五墓' }),
      expect.objectContaining({ loaiNguon: 'HAN_BAN', quyen: 5, tenGoc: '五墓' }),
    ]);
    const q6 = layDacTaYeuToThangDaKhoaQ11(MaYeuTo.VANG_VONG)!;
    expect(q6).toMatchObject({ quyen: 6, tenHan: '往亡' });
    expect(q6.danhMuc.filter((x) => x.ma === MaYeuTo.VANG_VONG)[0]?.nguon).toEqual([
      expect.objectContaining({ loaiNguon: 'BAN_VIET', quyen: 6, trang: 550, tenGoc: '往亡' }),
      expect.objectContaining({ loaiNguon: 'HAN_BAN', quyen: 6, tenGoc: '往亡' }),
    ]);
  });

  it('720 month×60 sexagenary pairs: all 15 Ji known, 官日/守日/相日 source-certified, 臨日 Q6 verified, optional 六儀 Q4 known', () => {
    let luNghi = 0,
      wuMu = 0,
      wangVong = 0,
      full = 0;
    for (const month of MONTHS) {
      for (let i = 0; i < 60; i++) {
        const pair = { can: THIEN_CAN_THEO_THU_TU[i % 10]!, chi: DIA_CHI_THEO_THU_TU[i % 12]! };
        const present = factors.tinh({
          chiThang: month,
          canNgay: pair.can,
          chiNgay: pair.chi,
          dangThoVuong: false,
        });
        const ctx = {
          chiThangTheoTiet: month,
          canChiNgay: pair,
          tietKhiDoiChiThangTrongNgay: [],
          yeuTo: present,
        };
        const b = chungNhanTronMenhDeNguonQ11(base(), [], ctx)!;
        for (const h of SOURCE) {
          const cert = chungNhanTronMenhDeNguonQ11(DANH_MUC_73_DUNG_SU_Q11[h.index]!, [], ctx)!;
          const exp = oracle(month, pair, b, h.extra, false);
          expect(cert.cacMenhDeNen.map((x) => x.ketQuaDieuKien)).toEqual(exp.yi);
          expect(cert.cacMenhDeKy.map((x) => x.ketQuaDieuKien)).toEqual(exp.ji);
          expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(![MAO, NGO, DAU, TY].includes(month));
          expect(cert.trangThai).toBe(
            [MAO, NGO, DAU, TY].includes(month)
              ? 'CHUA_CO_ORACLE_DINH_NGAY_YEU_TO'
              : 'DA_KHOA_MENH_DE_TRONG_NGAY',
          );
          expect(cert.duocKetLuanNgay).toBe(false);
          expect(
            cert.cacMenhDeNen.filter((x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU'),
          ).toHaveLength([MAO, NGO, DAU, TY].includes(month) ? 2 : 0);
          expect(cert.cacMenhDeKy.every((x) => x.ketQuaDieuKien !== 'CHUA_DU_CHUNG_CU')).toBe(true);
          if (h.extra && exp.yi.at(-1) === 'KHOP_DIEU_KIEN') luNghi++;
        }
        if (pair.can === NGU_MO[month][0] && pair.chi === NGU_MO[month][1]) wuMu++;
        if (pair.chi === VANG_VONG[MONTHS.indexOf(month)]) wangVong++;
        full++;
      }
    }
    expect(full).toBe(720);
    expect(luNghi).toBe(60);
    expect(wuMu).toBeGreaterThan(0);
    expect(wangVong).toBe(60);
  }, 20000);

  it('365 real 2026 days: both source-text certificates, zero legacy raw and zero day verdict', () => {
    let stable = 0,
      changing = 0;
    for (let i = 0; i < 365; i++) {
      const date = congNgayDanSu('2026-01-01', i);
      const b = bundle(date);
      expect(b.q11.theoMuc.filter((x) => x.chungNhanTronMenhDeNguon !== null)).toHaveLength(73);
      expect(b.soLanTinhYeuToNgay).toBe(1);
      const month = b.q10.ngay.chiThangTaiGiuaNgay;
      const pair = lich.tinhCanChiNgay(date);
      const change = b.q10.ngay.tietKhiDoiChiThangTrongNgay.length > 0;
      const source = factors.tinh({
        chiThang: month,
        canNgay: pair.can,
        chiNgay: pair.chi,
        dangThoVuong: b.thoVuong.dangThoVuong,
      });
      const ctx = {
        chiThangTheoTiet: month,
        canChiNgay: pair,
        tietKhiDoiChiThangTrongNgay: b.q10.ngay.tietKhiDoiChiThangTrongNgay,
        yeuTo: source,
      };
      const b10 = chungNhanTronMenhDeNguonQ11(base(), [], ctx)!;
      for (const h of SOURCE) {
        const row = b.q11.theoMuc[h.index]!;
        const cert = row.chungNhanTronMenhDeNguon!;
        const exp = oracle(month, pair, b10, h.extra, change);
        expect(row.nenCoChungCu).toEqual([]);
        expect(row.kyCoChungCu).toEqual([]);
        expect(cert.cacMenhDeNen.map((x) => x.ketQuaDieuKien)).toEqual(exp.yi);
        expect(cert.cacMenhDeKy.map((x) => x.ketQuaDieuKien)).toEqual(exp.ji);
        expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(
          !change && ![MAO, NGO, DAU, TY].includes(month),
        );
        expect(cert.duocKetLuanNgay).toBe(false);
        expect(
          b.q11.theoMuc
            .filter((x) => x.chungNhanTronMenhDeNguon?.daKhoaToanBoMucQ11TrongNgay)
            .map((x) => x.maMucNguon)
            .includes(h.id),
        ).toBe(!change && ![MAO, NGO, DAU, TY].includes(month));
      }
      if (change) changing++;
      else stable++;
    }
    expect(stable).toBeGreaterThan(320);
    expect(changing).toBeGreaterThan(0);
  }, 90000);

  it('12 solar Jie × 3 IANA zones: all 18/19 Yi and 15 Ji UNKNOWN; never infer 王日 alias', () => {
    for (const zone of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland']) {
      for (const term of jie) {
        const date = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, term), zone);
        const b = bundle(date, zone);
        expect(b.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(term);
        for (const h of SOURCE) {
          const cert = b.q11.theoMuc[h.index]!.chungNhanTronMenhDeNguon!;
          expect(cert.cacMenhDeNen).toHaveLength(h.extra ? 19 : 18);
          expect(cert.cacMenhDeKy).toHaveLength(15);
          expect(cert.cacMenhDeNen.every((x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU')).toBe(
            true,
          );
          expect(cert.cacMenhDeKy.every((x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU')).toBe(true);
          expect(cert.trangThai).toBe('CHUA_DU_NGU_CANH_CA_NGAY_GIAO_TIET');
          expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(false);
          expect(cert.duocKetLuanNgay).toBe(false);
        }
      }
    }
  }, 20000);

  it('29 day↔work checks for each heading share the source object; one factor pass', () => {
    const dates = Array.from({ length: 29 }, (_, i) => congNgayDanSu('2026-11-01', i));
    for (const h of SOURCE) {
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
        expect(selected.chungNhanTronMenhDeNguon?.daKhoaToanBoMucQ11TrongNgay).toBe(
          selected.chungNhanTronMenhDeNguon?.cacMenhDeNen.every(
            (x) => x.ketQuaDieuKien !== 'CHUA_DU_CHUNG_CU',
          ) &&
            selected.chungNhanTronMenhDeNguon?.cacMenhDeKy.every(
              (x) => x.ketQuaDieuKien !== 'CHUA_DU_CHUNG_CU',
            ),
        );
        expect(query.theoViec!.ngayChuaDuChungCuKetLuan).toContain(day.ngayDanSu);
      }
    }
  }, 20000);

  it('forged missing oracle results, source textual changes and false completion fail closed', () => {
    const b = bundle('2026-11-29');
    const day = lich.tinhCanChiNgay('2026-11-29');
    const original = factors.tinh({
      chiThang: b.q10.ngay.chiThangTaiGiuaNgay,
      canNgay: day.can,
      chiNgay: day.chi,
      dangThoVuong: b.thoVuong.dangThoVuong,
    });
    for (const h of SOURCE) {
      for (const attack of [
        (x: ReturnType<typeof bundle>) => {
          x.q11.theoMuc[h.index]!.chungNhanTronMenhDeNguon!.chuHanKy = '忌月破';
        },
        (x: ReturnType<typeof bundle>) => {
          x.q11.theoMuc[h.index]!.chungNhanTronMenhDeNguon!.cacMenhDeNen[10]!.ketQuaDieuKien =
            'CHUA_DU_CHUNG_CU';
        },
        (x: ReturnType<typeof bundle>) => {
          Object.assign(x.q11.theoMuc[h.index]!.chungNhanTronMenhDeNguon!.cacMenhDeNen[13]!, {
            maDieuKienNguon: 'Q11:SOURCE:王日',
          });
        },
        (x: ReturnType<typeof bundle>) => {
          x.q11.theoMuc[h.index]!.chungNhanTronMenhDeNguon!.cacMenhDeKy[14]!.ketQuaDieuKien =
            'CHUA_DU_CHUNG_CU';
        },
        (x: ReturnType<typeof bundle>) => {
          x.q11.theoMuc[h.index]!.chungNhanTronMenhDeNguon!.daKhoaToanBoMucQ11TrongNgay = false;
        },
        (x: ReturnType<typeof bundle>) => {
          Object.assign(x.q11.theoMuc[h.index]!.chungNhanTronMenhDeNguon!, {
            duocKetLuanNgay: true,
          });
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
