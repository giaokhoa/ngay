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
import { MaYeuTo } from '../factors/domain/factor-code';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { layDacTaNguonQ5MoRong } from '../factors/q5-extended-source-proof';
import { layDacTaYeuToTrucDaKhoaQ11 } from '../factors/q11-officer-verified-registry';
import { layDacTaYeuToThangDaKhoaQ11 } from '../factors/q11-monthly-verified-registry';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { kiemTraTinhNhatQuanNguonQ10Q11 } from './q10-q11-source-consistency';
import { traChungCuHaiChieuQ11 } from './q11-dual-source-query';
import { chungNhanTronMenhDeNguonQ11 } from './q11-original-section-closure';

const { TY, SUU, DAN, MAO, THIN, TI, NGO, MUI, THAN, DAU, TUAT, HOI } = DiaChi;
const { GIAP, BINH, CANH, NHAM } = ThienCan;
const MONTHS = [DAN, MAO, THIN, TI, NGO, MUI, THAN, DAU, TUAT, HOI, TY, SUU] as const;
const NGUYET_KHONG: readonly ThienCan[] = [
  NHAM,
  CANH,
  BINH,
  GIAP,
  NHAM,
  CANH,
  BINH,
  GIAP,
  NHAM,
  CANH,
  BINH,
  GIAP,
];
/** Independent transcription of Q6 臨日 Vietnamese p479 / Hán WYG_006-6b. */
const LAM_NHAT: readonly DiaChi[] = [NGO, HOI, THAN, SUU, TUAT, MAO, TY, TI, DAN, MUI, THIN, DAU];
const GIAI_THAN: readonly DiaChi[] = [
  THAN,
  THAN,
  TUAT,
  TUAT,
  TY,
  TY,
  DAN,
  DAN,
  THIN,
  THIN,
  NGO,
  NGO,
];
const NGUYET_HAI: readonly DiaChi[] = [TI, THIN, MAO, DAN, SUU, TY, HOI, TUAT, DAU, THAN, MUI, NGO];
const VANG_VONG: readonly DiaChi[] = [DAN, TI, THAN, HOI, MAO, NGO, DAU, TY, THIN, MUI, TUAT, SUU];
const yiBase = [
  '天徳',
  '月徳',
  '天徳合',
  '月徳合',
  '天赦',
  '天願',
  '臨日',
  '福徳',
  '開日',
] as const;
const jiBase = [
  '月建',
  '月破',
  '平日',
  '收日',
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
  '往亡',
] as const;
const sections = [
  {
    index: 3,
    id: 'Q11:SECTION_04',
    title: '上冊進表章(上冊受封同/)',
    name: '上冊進表章',
    page: '6b',
    viet: 845,
    yi: '宜天徳月徳天徳合月徳合天赦天願臨日福徳開日',
    ji: '忌月建月破平日收日閉日劫煞災煞月煞月刑月害月厭大時天吏四廢往亡',
    add: false,
  },
  {
    index: 4,
    id: 'Q11:SECTION_05',
    title: '上表章',
    name: '上表章',
    page: '7a',
    viet: 845,
    yi: '宜天徳月徳天徳合月徳合月空天赦天願臨日福徳開日解神',
    ji: '忌月建月破平日收日閉日劫煞災煞月煞月刑月害月厭大時天吏四廢往亡',
    add: true,
  },
] as const;
const solar = new TinhTietKhiService();
const lich = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const tz = 'Asia/Ho_Chi_Minh';
const bundle = (day: string, zone = tz) =>
  lapBoChungCuNguonQ10Q11TheoNgay(day, zone, lich, factors, rules);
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
const state = (x: boolean) => (x ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN');
function oracle(
  section: (typeof sections)[number],
  month: DiaChi,
  day: { can: ThienCan; chi: DiaChi },
  baseline: NonNullable<ReturnType<typeof chungNhanTronMenhDeNguonQ11>>,
  changing: boolean,
) {
  const idx = MONTHS.indexOf(month as (typeof MONTHS)[number]);
  const officer = tinhThapNhiTruc(month, day.chi);
  const q5Yi = baseline.cacMenhDeNen.slice(0, 6).map((x) => x.ketQuaDieuKien);
  const unknown = 'CHUA_DU_CHUNG_CU';
  const lam = changing ? unknown : state(day.chi === LAM_NHAT[idx]);
  const monthStem = changing ? unknown : state(day.can === NGUYET_KHONG[idx]);
  const fude = changing ? unknown : state(officer === ThapNhiTruc.MAN);
  const khai = changing ? unknown : state(officer === ThapNhiTruc.KHAI);
  const giai = changing ? unknown : state(day.chi === GIAI_THAN[idx]);
  const yi = section.add
    ? [...q5Yi.slice(0, 4), monthStem, ...q5Yi.slice(4), lam, fude, khai, giai]
    : [...q5Yi, lam, fude, khai];
  const ji10 = baseline.cacMenhDeKy.map((x) => x.ketQuaDieuKien);
  const ji = [
    changing ? unknown : state(officer === ThapNhiTruc.KIEN),
    ...ji10.slice(0, 3),
    changing ? unknown : state(officer === ThapNhiTruc.BE),
    ...ji10.slice(5, 9),
    changing ? unknown : state(day.chi === NGUYET_HAI[idx]),
    ...ji10.slice(9),
    changing ? unknown : state(day.chi === VANG_VONG[idx]),
  ];
  return { yi, ji };
}
describe('D4 Q11 §§4/5 上冊進表章, 上表章: 9/11 original Yi and 15 Ji, named 臨日 Q6 independently source-verified, never Q10 final', () => {
  it('locks exact Hán+Việt p845 with §4 long original heading and short display name', () => {
    for (const h of sections) {
      const source = DANH_MUC_73_DUNG_SU_Q11[h.index]!;
      expect(source).toMatchObject({
        so: h.index + 1,
        maMucNguon: h.id,
        tieuDeHan: h.title,
        tenHan: h.name,
        trangHanMoDau: h.page,
        coVerticalHienTai: false,
      });
      expect(layNguyenVanHanMucQ11(h.id)).toMatchObject({
        tieuDeHan: h.title,
        trangHanMoDau: h.page,
        nenHan: h.yi,
        kyHan: h.ji,
      });
      const cert = chungNhanTronMenhDeNguonQ11(source, [])!;
      expect(cert).toMatchObject({
        maMucNguon: h.id,
        tenHan: h.name,
        trangHanMoDau: h.page,
        trangViet: 845,
        chuHanNen: h.yi,
        chuHanKy: h.ji,
        soMenhDeKyGoc: 15,
        daKhoaVanBanHaiChungBan: true,
        daKhoaToanBoMucQ11TrongNgay: false,
        duocKetLuanNgay: false,
      });
      expect(cert.cacMenhDeNen.map((x) => x.chuHan)).toEqual(
        h.add ? [...yiBase.slice(0, 4), '月空', ...yiBase.slice(4), '解神'] : yiBase,
      );
      expect(cert.cacMenhDeKy.map((x) => x.chuHan)).toEqual(jiBase);
      const index = h.add ? 7 : 6;
      expect(cert.cacMenhDeNen[index]).toMatchObject({
        chuHan: '臨日',
        loai: 'CHUA_KHOA',
        maDieuKienNguon: 'Q11:SOURCE:臨日',
        ketQuaDieuKien: 'CHUA_DU_CHUNG_CU',
      });
      expect(() =>
        chungNhanTronMenhDeNguonQ11(
          {
            ...source,
            tenHan: h.add ? h.title + '偽' : h.title,
          },
          [],
        ),
      ).toThrow('Q11');
    }
    const moon = layDacTaNguonQ5MoRong(MaYeuTo.NGUYET_KHONG)!;
    expect(moon).toMatchObject({
      ma: MaYeuTo.NGUYET_KHONG,
      tenHan: '月空',
      phuongPhap: 'CAN_NGAY_THEO_CHI_THANG',
    });
    expect(moon.dinhNghia.nguon).toEqual([
      expect.objectContaining({ loaiNguon: 'BAN_VIET', quyen: 5, trang: 402, tenGoc: '月空' }),
      expect.objectContaining({ loaiNguon: 'HAN_BAN', quyen: 5, tenGoc: '月空' }),
    ]);
    const officer = layDacTaYeuToTrucDaKhoaQ11(MaYeuTo.PHUC_DUC)!;
    expect(officer).toMatchObject({ quyen: 4, tenHan: '福德' });
    expect(officer.danhMuc.find((x) => x.ma === MaYeuTo.PHUC_DUC)?.nguon).toEqual([
      expect.objectContaining({ loaiNguon: 'BAN_VIET', quyen: 4, trang: 308, tenGoc: '福德' }),
      expect.objectContaining({ loaiNguon: 'HAN_BAN', quyen: 4, tenGoc: '福德' }),
    ]);
    const salvation = layDacTaYeuToThangDaKhoaQ11(MaYeuTo.GIAI_THAN)!;
    expect(salvation).toMatchObject({ quyen: 5, tenHan: '解神' });
    expect(salvation.danhMuc.find((x) => x.ma === MaYeuTo.GIAI_THAN)?.nguon).toEqual([
      expect.objectContaining({ loaiNguon: 'BAN_VIET', quyen: 5, trang: 462, tenGoc: '解神' }),
      expect.objectContaining({ loaiNguon: 'HAN_BAN', quyen: 5, tenGoc: '解神' }),
    ]);
  });
  it('720 month×CanChi: §4/5 each 15 known Ji, 臨日 verified (+2 trigram-only Yi)', () => {
    let full = 0,
      trigram = 0,
      moon = 0,
      salvation = 0;
    for (const month of MONTHS) {
      for (let i = 0; i < 60; i++) {
        const day = { can: THIEN_CAN_THEO_THU_TU[i % 10]!, chi: DIA_CHI_THEO_THU_TU[i % 12]! };
        const source = factors.tinh({
          chiThang: month,
          canNgay: day.can,
          chiNgay: day.chi,
          dangThoVuong: false,
        });
        const ctx = {
          chiThangTheoTiet: month,
          canChiNgay: day,
          tietKhiDoiChiThangTrongNgay: [],
          yeuTo: source,
        };
        const base = chungNhanTronMenhDeNguonQ11(DANH_MUC_73_DUNG_SU_Q11[9]!, [], ctx)!;
        for (const h of sections) {
          const cert = chungNhanTronMenhDeNguonQ11(DANH_MUC_73_DUNG_SU_Q11[h.index]!, [], ctx)!;
          const exp = oracle(h, month, day, base, false);
          expect(cert.cacMenhDeNen.map((x) => x.ketQuaDieuKien)).toEqual(exp.yi);
          expect(cert.cacMenhDeKy.map((x) => x.ketQuaDieuKien)).toEqual(exp.ji);
          const unknownCount = [MAO, NGO, DAU, TY].includes(month) ? 2 : 0;
          expect(
            cert.cacMenhDeNen.filter((x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU'),
          ).toHaveLength(unknownCount);
          expect(cert.cacMenhDeKy.every((x) => x.ketQuaDieuKien !== 'CHUA_DU_CHUNG_CU')).toBe(true);
          expect(cert.trangThai).toBe(
            unknownCount === 0 ? 'DA_KHOA_MENH_DE_TRONG_NGAY' : 'CHUA_CO_ORACLE_DINH_NGAY_YEU_TO',
          );
          expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(unknownCount === 0);
          expect(cert.duocKetLuanNgay).toBe(false);
          if (h.add && exp.yi[4] === 'KHOP_DIEU_KIEN') moon++;
          if (h.add && exp.yi[10] === 'KHOP_DIEU_KIEN') salvation++;
        }
        if ([MAO, NGO, DAU, TY].includes(month)) trigram++;
        else full++;
      }
    }
    expect(full).toBe(480);
    expect(trigram).toBe(240);
    expect(moon).toBe(72);
    expect(salvation).toBe(60);
  }, 20000);
  it('365 real 2026 civil days: §4/5 source-day complete only in months without directional trigram and not Jie', () => {
    let stable = 0,
      boundaries = 0;
    for (let i = 0; i < 365; i++) {
      const day = congNgayDanSu('2026-01-01', i),
        bundleDay = bundle(day);
      expect(bundleDay.soLanTinhYeuToNgay).toBe(1);
      expect(bundleDay.q11.theoMuc.filter((x) => x.chungNhanTronMenhDeNguon)).toHaveLength(73);
      const month = bundleDay.q10.ngay.chiThangTaiGiuaNgay;
      const changing = bundleDay.q10.ngay.tietKhiDoiChiThangTrongNgay.length > 0;
      const pair = lich.tinhCanChiNgay(day);
      const source = factors.tinh({
        chiThang: month,
        canNgay: pair.can,
        chiNgay: pair.chi,
        dangThoVuong: bundleDay.thoVuong.dangThoVuong,
      });
      const base = chungNhanTronMenhDeNguonQ11(DANH_MUC_73_DUNG_SU_Q11[9]!, [], {
        chiThangTheoTiet: month,
        canChiNgay: pair,
        tietKhiDoiChiThangTrongNgay: bundleDay.q10.ngay.tietKhiDoiChiThangTrongNgay,
        yeuTo: source,
      })!;
      for (const h of sections) {
        const cert = bundleDay.q11.theoMuc[h.index]!.chungNhanTronMenhDeNguon!;
        const exp = oracle(h, month, pair, base, changing);
        expect(cert.cacMenhDeNen.map((x) => x.ketQuaDieuKien)).toEqual(exp.yi);
        expect(cert.cacMenhDeKy.map((x) => x.ketQuaDieuKien)).toEqual(exp.ji);
        expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(
          !changing && ![MAO, NGO, DAU, TY].includes(month),
        );
        expect(cert.duocKetLuanNgay).toBe(false);
        expect(bundleDay.q11.theoMuc[h.index]!.nenCoChungCu).toEqual([]);
        expect(bundleDay.q11.theoMuc[h.index]!.kyCoChungCu).toEqual([]);
      }
      if (changing) boundaries++;
      else stable++;
    }
    expect(stable).toBeGreaterThan(320);
    expect(boundaries).toBeGreaterThan(0);
  }, 90000);
  it('36 changing Jie in 3 IANA zones: all 9/11 Yi and 15 Ji unknown, 臨日 never silently matched', () => {
    for (const zone of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland']) {
      for (const term of JIE) {
        const date = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, term), zone);
        const b = bundle(date, zone);
        expect(b.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(term);
        for (const h of sections) {
          const cert = b.q11.theoMuc[h.index]!.chungNhanTronMenhDeNguon!;
          expect(cert.cacMenhDeNen).toHaveLength(h.add ? 11 : 9);
          expect(cert.cacMenhDeKy).toHaveLength(15);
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
    }
  }, 20000);
  it('29 two-way date/activity queries share source object and one factor pass', () => {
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
      for (const [i, date] of query.theoNgay.entries()) {
        const row = query.theoViec!.chiTietChungCuTheoNgay[i]!.mucNguon;
        expect(row.chungNhanTronMenhDeNguon).toBe(
          query.theoViec!.chungNhanNguonQ11TheoNgay[i]!.chungNhan,
        );
        expect(row.chungNhanTronMenhDeNguon?.daKhoaToanBoMucQ11TrongNgay).toBe(
          row.chungNhanTronMenhDeNguon?.cacMenhDeNen.every(
            (x) => x.ketQuaDieuKien !== 'CHUA_DU_CHUNG_CU',
          ) &&
            row.chungNhanTronMenhDeNguon?.cacMenhDeKy.every(
              (x) => x.ketQuaDieuKien !== 'CHUA_DU_CHUNG_CU',
            ),
        );
        expect(row.chungNhanTronMenhDeNguon?.duocKetLuanNgay).toBe(false);
        expect(query.theoViec!.ngayChuaDuChungCuKetLuan).toContain(date.ngayDanSu);
      }
    }
  }, 20000);
  it('forged 臨日 condition, original long title, missing Ji, or Q10 verdict fail closed', () => {
    const b = bundle('2026-11-29'),
      day = lich.tinhCanChiNgay('2026-11-29');
    const source = factors.tinh({
      chiThang: b.q10.ngay.chiThangTaiGiuaNgay,
      canNgay: day.can,
      chiNgay: day.chi,
      dangThoVuong: b.thoVuong.dangThoVuong,
    });
    for (const h of sections) {
      for (const attack of [
        (x: ReturnType<typeof bundle>) => {
          x.q11.theoMuc[h.index]!.chungNhanTronMenhDeNguon!.chuHanNen = '宜天徳';
        },
        (x: ReturnType<typeof bundle>) => {
          x.q11.theoMuc[h.index]!.chungNhanTronMenhDeNguon!.cacMenhDeNen[
            h.add ? 7 : 6
          ]!.ketQuaDieuKien = 'CHUA_DU_CHUNG_CU';
        },
        (x: ReturnType<typeof bundle>) => {
          x.q11.theoMuc[h.index]!.chungNhanTronMenhDeNguon!.cacMenhDeKy[14]!.ketQuaDieuKien =
            'CHUA_DU_CHUNG_CU';
        },
        (x: ReturnType<typeof bundle>) => {
          Object.assign(x.q11.theoMuc[h.index]!.chungNhanTronMenhDeNguon!, { cacMenhDeNen: [] });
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
        const fake = structuredClone(b);
        attack(fake);
        expect(() => kiemTraTinhNhatQuanNguonQ10Q11(fake, day, source, lich)).toThrow(
          'Q11 có chứng nhận toàn mệnh đề giả',
        );
      }
    }
  });
});
