import { describe, expect, it, vi } from 'vitest';

import { TacDongDungSu } from '../activities/activity-rule';
import { DungSuService } from '../activities/activities.service';
import { QUY_TAC_QUET_DON_NHA_CUA } from '../activities/quet-don-nha-cua-rules';
import { QUY_TAC_TROC_NA_BAT_BO } from '../activities/troc-na-bat-bo-rules';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { DIA_CHI_THEO_THU_TU, DiaChi } from '../calendar/domain/earthly-branch';
import { THIEN_CAN_THEO_THU_TU } from '../calendar/domain/heavenly-stem';
import { THAP_NHI_TRUC_THEO_THU_TU, ThapNhiTruc } from '../calendar/domain/twelve-officer';
import { TietKhi } from '../calendar/domain/solar-term';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { MaYeuTo } from '../factors/domain/factor-code';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { kiemTraTinhNhatQuanNguonQ10Q11 } from './q10-q11-source-consistency';
import { traChungCuHaiChieuQ11 } from './q11-dual-source-query';
import {
  chungNhanTronMenhDeNguonQ11,
  MenhDeDaDoiChieuGocQ11,
} from './q11-original-section-closure';

const solar = new TinhTietKhiService();
const lich = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const zone = 'Asia/Ho_Chi_Minh';
const sec = (i: number) => DANH_MUC_73_DUNG_SU_Q11[i - 1]!;
const bundle = (date: string, z = zone) =>
  lapBoChungCuNguonQ10Q11TheoNgay(date, z, lich, factors, rules);
const row = (out: ReturnType<typeof bundle>, n: number) => out.q11.theoMuc[n - 1]!;
const status = (condition: boolean) => (condition ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN');
const matches = (source: readonly MenhDeDaDoiChieuGocQ11[]) =>
  source
    .filter((x) => x.ketQuaDieuKien === 'KHOP_DIEU_KIEN')
    .map((x) =>
      x.loai === 'TRUC'
        ? 'TRUC:' + x.truc
        : x.loai === 'YEU_TO'
          ? 'YEU_TO:' + x.maYeuTo
          : x.loai === 'CHI_NGAY'
            ? 'CHI_NGAY:' + x.chi
            : x.loai === 'CAN_NGAY'
              ? 'CAN_NGAY:' + x.can
              : x.loai === 'NGAY_AM'
                ? 'NGAY_AM:' + x.ngay
                : 'CHUA_KHOA:' + x.maDieuKienNguon,
    )
    .sort();
const traces = (source: readonly ReturnType<typeof row>['nenCoChungCu'][number][]) =>
  source
    .map((x) =>
      x.loaiDieuKien === 'TRUC'
        ? 'TRUC:' + x.maTruc
        : x.loaiDieuKien === 'YEU_TO'
          ? 'YEU_TO:' + x.maYeuTo
          : 'OTHER:' + x.maRule,
    )
    .sort();

// Independent Q6 WYG_006 往亡 month-branch/day-branch oracle. NOT a
// derived lookup from the same factor service being tested.
const q6WangWangByMonth: Readonly<Record<DiaChi, DiaChi>> = {
  [DiaChi.DAN]: DiaChi.DAN,
  [DiaChi.MAO]: DiaChi.TI,
  [DiaChi.THIN]: DiaChi.THAN,
  [DiaChi.TI]: DiaChi.HOI,
  [DiaChi.NGO]: DiaChi.MAO,
  [DiaChi.MUI]: DiaChi.NGO,
  [DiaChi.THAN]: DiaChi.DAU,
  [DiaChi.DAU]: DiaChi.TY,
  [DiaChi.TUAT]: DiaChi.THIN,
  [DiaChi.HOI]: DiaChi.MUI,
  [DiaChi.TY]: DiaChi.TUAT,
  [DiaChi.SUU]: DiaChi.SUU,
};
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
const stableContext = (
  month: DiaChi,
  sex: { can: (typeof THIEN_CAN_THEO_THU_TU)[number]; chi: DiaChi },
) => {
  const yeuTo = factors.tinh({
    chiThang: month,
    canNgay: sex.can,
    chiNgay: sex.chi,
    dangThoVuong: false,
  });
  return { chiThangTheoTiet: month, tietKhiDoiChiThangTrongNgay: [], canChiNgay: sex, yeuTo };
};

describe('D4 three COMPLETE bilingual Q11 original-source sections through ONE mixed Yi/Ji grammar compiler', () => {
  it('§59 掃舍宇 and §64 捕捉 exact whole Hán source and exact independent Vietnamese printed refs', () => {
    const rows = [
      {
        n: 59,
        han: '掃舍宇',
        page: '22b',
        viet: 859,
        yi: '宜除日除神',
        ji: '忌無',
        rules: QUY_TAC_QUET_DON_NHA_CUA,
        expectedYi: ['除日', '除神'],
        expectedJi: [],
      },
      {
        n: 64,
        han: '捕捉',
        page: '23b',
        viet: 860,
        yi: '宜執日收日',
        ji: '忌往亡',
        rules: QUY_TAC_TROC_NA_BAT_BO,
        expectedYi: ['執日', '收日'],
        expectedJi: ['往亡'],
      },
    ] as const;
    for (const example of rows) {
      const source = layNguyenVanHanMucQ11(sec(example.n).maMucNguon)!;
      expect(source).toMatchObject({
        tieuDeHan: example.han,
        trangHanMoDau: example.page,
        nenHan: example.yi,
        kyHan: example.ji,
      });
      expect(example.rules.length).toBe(example.expectedYi.length + example.expectedJi.length);
      expect(example.rules.every((r) => r.nguon.length === 2)).toBe(true);
      for (const original of example.rules) {
        expect(
          original.nguon.some(
            (r) =>
              r.loaiNguon === 'BAN_VIET' && r.tap === 1 && r.trang === example.viet && r.daXacMinh,
          ),
        ).toBe(true);
        expect(
          original.nguon.some(
            (r) =>
              r.loaiNguon === 'HAN_BAN' &&
              r.ghiChu?.includes('WYG_011-' + example.page) &&
              r.daXacMinh,
          ),
        ).toBe(true);
      }
      const proof = chungNhanTronMenhDeNguonQ11(sec(example.n), example.rules)!;
      expect(proof.chuHanNen).toBe(example.yi);
      expect(proof.chuHanKy).toBe(example.ji);
      expect(proof.cacMenhDeNen.map((r) => r.chuHan)).toEqual(example.expectedYi);
      expect(proof.cacMenhDeKy.map((r) => r.chuHan)).toEqual(example.expectedJi);
      expect(proof.soMenhDeKyGoc).toBe(example.expectedJi.length);
      expect(proof.daKhoaVanBanHaiChungBan).toBe(true);
      expect(proof.daKhoaToanBoMucQ11TrongNgay).toBe(false);
      expect(proof.duocKetLuanNgay).toBe(false);
      expect(proof).not.toHaveProperty('ngayTot');
    }
  });

  it('12 actual season-month branches × 60 canonical CanChi: Q5 除神 and Q6 往亡 independent oracle', () => {
    for (const month of DIA_CHI_THEO_THU_TU) {
      for (let i = 0; i < 60; i++) {
        const pair = { can: THIEN_CAN_THEO_THU_TU[i % 10]!, chi: DIA_CHI_THEO_THU_TU[i % 12]! };
        const ctx = stableContext(month, pair);
        const offset =
          (DIA_CHI_THEO_THU_TU.indexOf(pair.chi) - DIA_CHI_THEO_THU_TU.indexOf(month) + 12) % 12;
        const officer = THAP_NHI_TRUC_THEO_THU_TU[offset]!;
        const cleaning = chungNhanTronMenhDeNguonQ11(sec(59), QUY_TAC_QUET_DON_NHA_CUA, ctx)!;
        expect(cleaning.cacMenhDeNen.map((x) => x.ketQuaDieuKien)).toEqual([
          status(officer === ThapNhiTruc.TRU),
          status(pair.chi === DiaChi.THAN || pair.chi === DiaChi.DAU),
        ]);
        expect(cleaning.cacMenhDeKy).toEqual([]);
        expect(cleaning.soMenhDeKyGoc).toBe(0);
        expect(cleaning.daKhoaToanBoMucQ11TrongNgay).toBe(true);
        const arrest = chungNhanTronMenhDeNguonQ11(sec(64), QUY_TAC_TROC_NA_BAT_BO, ctx)!;
        expect(arrest.cacMenhDeNen.map((x) => x.ketQuaDieuKien)).toEqual([
          status(officer === ThapNhiTruc.CHAP),
          status(officer === ThapNhiTruc.THU),
        ]);
        expect(arrest.cacMenhDeKy.map((x) => x.ketQuaDieuKien)).toEqual([
          status(pair.chi === q6WangWangByMonth[month]),
        ]);
        expect(arrest.soMenhDeKyGoc).toBe(1);
        expect(arrest.daKhoaToanBoMucQ11TrongNgay).toBe(true);
        expect(cleaning.duocKetLuanNgay).toBe(false);
        expect(arrest.duocKetLuanNgay).toBe(false);
      }
    }
  }, 20000);

  it('365 real civil days: original §17/§59/§64 certificates are each complete outside month-change Jie', () => {
    let seenTru = 0,
      seenRemove = 0,
      seenChap = 0,
      seenThu = 0,
      seenVangVong = 0,
      unknown = 0;
    for (let i = 0; i < 365; i++) {
      const date = congNgayDanSu('2026-01-01', i);
      const out = bundle(date);
      const fullRows = out.q11.theoMuc.filter((x) => x.chungNhanTronMenhDeNguon !== null);
      expect(fullRows.map((x) => x.maMucNguon)).toEqual([
        'Q11:SECTION_01',
        'Q11:SECTION_04',
        'Q11:SECTION_05',
        'Q11:SECTION_06',
        'Q11:SECTION_07',
        'Q11:SECTION_08',
        'Q11:SECTION_09',
        'Q11:SECTION_10',
        'Q11:SECTION_11',
        'Q11:SECTION_12',
        'Q11:SECTION_13',
        'Q11:SECTION_14',
        'Q11:SECTION_15',
        'Q11:SECTION_16',
        'Q11:SECTION_17',
        'Q11:SECTION_18',
        'Q11:SECTION_19',
        'Q11:SECTION_20',
        'Q11:SECTION_21',
        'Q11:SECTION_22',
        'Q11:SECTION_23',
        'Q11:SECTION_24',
        'Q11:SECTION_25',
        'Q11:SECTION_26',
        'Q11:SECTION_27',
        'Q11:SECTION_28',
        'Q11:SECTION_29',
        'Q11:SECTION_30',
        'Q11:SECTION_31',
        'Q11:SECTION_32',
        'Q11:SECTION_33',
        'Q11:SECTION_34',
        'Q11:SECTION_35',
        'Q11:SECTION_37',
        'Q11:SECTION_38',
        'Q11:SECTION_39',
        'Q11:SECTION_40',
        'Q11:SECTION_41',
        'Q11:SECTION_42',
        'Q11:SECTION_43',
        'Q11:SECTION_44',
        'Q11:SECTION_45',
        'Q11:SECTION_46',
        'Q11:SECTION_47',
        'Q11:SECTION_48',
        'Q11:SECTION_49',
        'Q11:SECTION_50',
        'Q11:SECTION_51',
        'Q11:SECTION_52',
        'Q11:SECTION_53',
        'Q11:SECTION_54',
        'Q11:SECTION_55',
        'Q11:SECTION_56',
        'Q11:SECTION_57',
        'Q11:SECTION_58',
        'Q11:SECTION_59',
        'Q11:SECTION_60',
        'Q11:SECTION_61',
        'Q11:SECTION_62',
        'Q11:SECTION_63',
        'Q11:SECTION_64',
        'Q11:SECTION_65',
        'Q11:SECTION_66',
        'Q11:SECTION_67',
        'Q11:SECTION_68',
        'Q11:SECTION_69',
        'Q11:SECTION_70',
        'Q11:SECTION_71',
        'Q11:SECTION_72',
        'Q11:SECTION_73',
      ]);
      for (const n of [59, 64]) {
        const source = row(out, n);
        const certified = source.chungNhanTronMenhDeNguon!;
        expect(matches(certified.cacMenhDeNen)).toEqual(traces(source.nenCoChungCu));
        expect(matches(certified.cacMenhDeKy)).toEqual(traces(source.kyCoChungCu));
        expect(source.soRuleChuaDuNguon).toBe(0);
        expect(certified.chuHanKy).toBe(n === 59 ? '忌無' : '忌往亡');
        expect(source.daKhoaToanBoMucQ11).toBe(false);
        expect(certified.duocKetLuanNgay).toBe(false);
      }
      const clean = row(out, 59),
        arrest = row(out, 64);
      if (out.q10.ngay.tietKhiDoiChiThangTrongNgay.length) {
        unknown++;
        expect(clean.chungNhanTronMenhDeNguon?.daKhoaToanBoMucQ11TrongNgay).toBe(false);
        expect(arrest.chungNhanTronMenhDeNguon?.daKhoaToanBoMucQ11TrongNgay).toBe(false);
        expect(arrest.chungNhanTronMenhDeNguon?.cacMenhDeKy[0]?.ketQuaDieuKien).toBe(
          'CHUA_DU_CHUNG_CU',
        );
      } else {
        expect(clean.chungNhanTronMenhDeNguon?.daKhoaToanBoMucQ11TrongNgay).toBe(true);
        expect(arrest.chungNhanTronMenhDeNguon?.daKhoaToanBoMucQ11TrongNgay).toBe(true);
      }
      if (clean.nenCoChungCu.some((x) => x.maTruc === ThapNhiTruc.TRU)) seenTru++;
      if (clean.nenCoChungCu.some((x) => x.maYeuTo === MaYeuTo.NGU_LY)) seenRemove++;
      if (arrest.nenCoChungCu.some((x) => x.maTruc === ThapNhiTruc.CHAP)) seenChap++;
      if (arrest.nenCoChungCu.some((x) => x.maTruc === ThapNhiTruc.THU)) seenThu++;
      if (arrest.kyCoChungCu.some((x) => x.maYeuTo === MaYeuTo.VANG_VONG)) seenVangVong++;
      expect(out.soLanTinhYeuToNgay).toBe(1);
      expect(out.q10).not.toHaveProperty('chuNen');
      expect(out).not.toHaveProperty('ngayTot');
    }
    for (const value of [seenTru, seenRemove, seenChap, seenThu, seenVangVong, unknown])
      expect(value).toBeGreaterThan(0);
  }, 20000);

  it('12 month-changing Jie × three IANA timezones: Trực & Q6 monthly Ji are UNKNOWN', () => {
    for (const z of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland']) {
      for (const term of jie) {
        const date = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, term), z);
        const out = bundle(date, z);
        expect(out.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(term);
        const cleaning = row(out, 59).chungNhanTronMenhDeNguon!;
        const arrest = row(out, 64).chungNhanTronMenhDeNguon!;
        expect(cleaning.daKhoaVanBanHaiChungBan).toBe(true);
        expect(cleaning.daKhoaToanBoMucQ11TrongNgay).toBe(false);
        expect(cleaning.cacMenhDeNen[0]?.ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
        expect(arrest.daKhoaToanBoMucQ11TrongNgay).toBe(false);
        expect(arrest.cacMenhDeNen.every((x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU')).toBe(
          true,
        );
        expect(arrest.cacMenhDeKy[0]?.ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
        expect(row(out, 64).kyCoChungCu).toEqual([]);
        expect(out.soLanTinhYeuToNgay).toBe(1);
      }
    }
  }, 20000);

  it('even a known Q4 officer is not a full source certificate without Q5/Q6 factor oracle', () => {
    const sex = lich.tinhCanChiNgay('2026-11-29');
    const month = DiaChi.TUAT;
    for (const [n, rules] of [
      [59, QUY_TAC_QUET_DON_NHA_CUA],
      [64, QUY_TAC_TROC_NA_BAT_BO],
    ] as const) {
      const without = chungNhanTronMenhDeNguonQ11(sec(n), rules, {
        chiThangTheoTiet: month,
        tietKhiDoiChiThangTrongNgay: [],
        canChiNgay: sex,
      })!;
      expect(without.daKhoaToanBoMucQ11TrongNgay).toBe(false);
      expect(
        [...without.cacMenhDeNen, ...without.cacMenhDeKy].some(
          (x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU',
        ),
      ).toBe(true);
      expect(without.duocKetLuanNgay).toBe(false);
    }
  });

  it('source text/rule tampering or missing/duplicated/borrowed references FAIL CLOSED', () => {
    for (const [n, originalRules] of [
      [59, QUY_TAC_QUET_DON_NHA_CUA],
      [64, QUY_TAC_TROC_NA_BAT_BO],
    ] as const) {
      const original = sec(n);
      const edits = [
        originalRules.slice(0, 1),
        [...originalRules, originalRules[0]!],
        originalRules.map((x) => ({
          ...x,
          tacDong: x.tacDong === TacDongDungSu.NEN ? TacDongDungSu.KY : TacDongDungSu.NEN,
        })),
        originalRules.map((x) => ({ ...x, nguon: [] })),
        originalRules.map((x) => ({ ...x, nguon: x.nguon.map((r) => ({ ...r, quyen: 10 })) })),
        originalRules.map((x) => ({ ...x, nguon: x.nguon.map((r) => ({ ...r, trang: 861 })) })),
        originalRules.map((x) => ({
          ...x,
          dieuKien: { loai: 'TRUC' as const, truc: ThapNhiTruc.MAN },
        })),
        originalRules.map((x) => ({ ...x, ma: 'REUSED_BOOK_RULE' })),
        // A malicious source may copy one existing rule into the slot of
        // another with a different synthetic ID, keeping the rule COUNT.
        originalRules.map((x, i) =>
          i === 1 ? { ...originalRules[0]!, ma: 'FAKE_DIFFERENT_ID' } : x,
        ),
      ];
      for (const changed of edits) {
        expect(() => chungNhanTronMenhDeNguonQ11(original, changed)).toThrow(/Q11/);
      }
      expect(() =>
        chungNhanTronMenhDeNguonQ11({ ...original, tenHan: '偽' }, originalRules),
      ).toThrow(/Q11/);
    }
    // §63 is now text-certified, but the winter AND 危/午/申 Yi and
    // 生氣 Ji stay UNKNOWN; it remains non-selection source-only.
    const winter = chungNhanTronMenhDeNguonQ11(sec(63), [])!;
    expect(winter).toMatchObject({
      daKhoaVanBanHaiChungBan: true,
      daKhoaToanBoMucQ11TrongNgay: false,
      duocKetLuanNgay: false,
    });
    expect(winter.cacMenhDeNen[0]!.ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
    expect(winter.cacMenhDeKy[3]!.ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
    expect(() => chungNhanTronMenhDeNguonQ11(sec(63), QUY_TAC_QUET_DON_NHA_CUA)).toThrow();
  });

  it('a forged whole-source Ji claim, source identity, matched month factor or lost certificate is rejected', () => {
    const date = '2026-11-29',
      out = bundle(date),
      canChi = lich.tinhCanChiNgay(date);
    const month = out.q10.ngay.chiThangTaiGiuaNgay;
    const canonicalFactors = factors.tinh({
      chiThang: month,
      canNgay: canChi.can,
      chiNgay: canChi.chi,
      dangThoVuong: out.thoVuong.dangThoVuong,
    });
    for (const n of [59, 64]) {
      const certified = row(out, n).chungNhanTronMenhDeNguon!;
      const bad = [
        null,
        { ...certified, chuHanNen: '宜偽' },
        { ...certified, chuHanKy: '忌無伪' },
        { ...certified, soMenhDeKyGoc: certified.soMenhDeKyGoc + 1 },
        { ...certified, duocKetLuanNgay: true },
        { ...certified, cacMenhDeNen: certified.cacMenhDeNen.slice(0, 1) },
        {
          ...certified,
          cacMenhDeKy: [
            ...certified.cacMenhDeKy,
            {
              chuHan: '偽',
              loai: 'YEU_TO',
              maYeuTo: MaYeuTo.VANG_VONG,
              ketQuaDieuKien: 'KHOP_DIEU_KIEN',
            },
          ],
        },
      ];
      for (const fake of bad) {
        const attack = structuredClone(out);
        Object.assign(row(attack, n), { chungNhanTronMenhDeNguon: fake });
        expect(() => kiemTraTinhNhatQuanNguonQ10Q11(attack, canChi, canonicalFactors)).toThrow(
          'Q11 có chứng nhận toàn mệnh đề giả',
        );
      }
    }
  });

  it('bidirectional source projections reuse identical §59/64 certificates; one factor calculation per day', () => {
    const dates = Array.from({ length: 30 }, (_, i) => congNgayDanSu('2026-11-01', i));
    for (const n of [59, 64]) {
      const spy = vi.fn((ctx: Parameters<TinhYeuToNgayService['tinh']>[0]) => factors.tinh(ctx));
      const two = traChungCuHaiChieuQ11(
        dates,
        zone,
        {
          lich,
          yeuTo: { tinh: spy },
          quyTac: rules,
        },
        sec(n).maMucNguon,
      );
      expect(spy).toHaveBeenCalledTimes(dates.length);
      expect(two.theoViec?.ngayChuaDuChungCuKetLuan).toEqual(dates);
      for (const [i, day] of two.theoNgay.entries()) {
        const selected = two.theoViec!.chiTietChungCuTheoNgay[i]!.mucNguon;
        const proof = two.theoViec!.chungNhanNguonQ11TheoNgay[i]!.chungNhan;
        expect(proof).toBe(selected.chungNhanTronMenhDeNguon);
        if (proof?.daKhoaToanBoMucQ11TrongNgay) {
          expect(day.mucDaKhoaTronNguonQ11).toContain(selected);
        } else {
          expect(day.mucDaKhoaTronNguonQ11).not.toContain(selected);
          expect(proof?.cacMenhDeNen.some((c) => c.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU')).toBe(
            true,
          );
        }
        expect(proof?.duocKetLuanNgay).toBe(false);
      }
    }
  }, 20000);

  it('existing source-complete sections, including source-only §30, NEVER have Q10 day-selection permission', () => {
    const out = bundle('2026-11-29');
    const cert = out.q11.theoMuc.filter(
      (x) => x.chungNhanTronMenhDeNguon?.daKhoaToanBoMucQ11TrongNgay,
    );
    expect(cert.map((x) => x.maMucNguon)).toEqual([
      'Q11:SECTION_01', // 16 original Hán Yi/2 Ji now decidable on this stable date
      'Q11:SECTION_07',
      'Q11:SECTION_10',
      'Q11:SECTION_11',
      'Q11:SECTION_13',
      'Q11:SECTION_14',
      'Q11:SECTION_15',
      'Q11:SECTION_16',
      'Q11:SECTION_17',
      'Q11:SECTION_18',
      'Q11:SECTION_19',
      'Q11:SECTION_25',
      'Q11:SECTION_26',
      'Q11:SECTION_27',
      'Q11:SECTION_28',
      'Q11:SECTION_29',
      'Q11:SECTION_30',
      'Q11:SECTION_31',
      'Q11:SECTION_32',
      'Q11:SECTION_34',
      'Q11:SECTION_35',
      'Q11:SECTION_37',
      'Q11:SECTION_39',
      'Q11:SECTION_45',
      'Q11:SECTION_47',
      'Q11:SECTION_48',
      'Q11:SECTION_49',
      'Q11:SECTION_50',
      'Q11:SECTION_51',
      'Q11:SECTION_52',
      'Q11:SECTION_54',
      'Q11:SECTION_59',
      'Q11:SECTION_64',
      'Q11:SECTION_67',
      'Q11:SECTION_72',
      'Q11:SECTION_73',
    ]);
    expect(cert.every((x) => x.daKhoaToanBoMucQ11 === false)).toBe(true);
    expect(out).not.toHaveProperty('ngayTot');
    expect(out).not.toHaveProperty('xepLoai');
    expect(out).not.toHaveProperty('chuNen');
    expect(out).not.toHaveProperty('chuKy');
  });
});
