import { describe, expect, it, vi } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { DIA_CHI_THEO_THU_TU, DiaChi } from '../calendar/domain/earthly-branch';
import { THIEN_CAN_THEO_THU_TU, ThienCan } from '../calendar/domain/heavenly-stem';
import { ThapNhiTruc } from '../calendar/domain/twelve-officer';
import { tinhThapNhiTruc } from '../calendar/twelve-officer';
import { TietKhi } from '../calendar/domain/solar-term';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { kiemTraTinhNhatQuanNguonQ10Q11 } from './q10-q11-source-consistency';
import { traChungCuHaiChieuQ11 } from './q11-dual-source-query';
import { chungNhanTronMenhDeNguonQ11 } from './q11-original-section-closure';

const solar = new TinhTietKhiService();
const lich = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const tz = 'Asia/Ho_Chi_Minh';
const source = (n: number) => DANH_MUC_73_DUNG_SU_Q11[n - 1]!;
const bundle = (d: string, zone = tz) =>
  lapBoChungCuNguonQ10Q11TheoNgay(d, zone, lich, factors, rules);
const row = (b: ReturnType<typeof bundle>, n: number) => b.q11.theoMuc[n - 1]!;
const unknown = 'CHUA_DU_CHUNG_CU';
const truth = (v: boolean) => (v ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN');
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
/** Independent Vietnamese T1 printed p504–505 / Hán Q6 WYG_006-28b..
 * 29a original 12×4 table; NOT the Q4 military officer aliases. */
const BINH_CAT_MONTH: Readonly<Record<DiaChi, readonly DiaChi[]>> = {
  [DiaChi.DAN]: [DiaChi.TY, DiaChi.SUU, DiaChi.DAN, DiaChi.MAO],
  [DiaChi.MAO]: [DiaChi.HOI, DiaChi.TY, DiaChi.SUU, DiaChi.DAN],
  [DiaChi.THIN]: [DiaChi.TUAT, DiaChi.HOI, DiaChi.TY, DiaChi.SUU],
  [DiaChi.TI]: [DiaChi.DAU, DiaChi.TUAT, DiaChi.HOI, DiaChi.TY],
  [DiaChi.NGO]: [DiaChi.THAN, DiaChi.DAU, DiaChi.TUAT, DiaChi.HOI],
  [DiaChi.MUI]: [DiaChi.MUI, DiaChi.THAN, DiaChi.DAU, DiaChi.TUAT],
  [DiaChi.THAN]: [DiaChi.NGO, DiaChi.MUI, DiaChi.THAN, DiaChi.DAU],
  [DiaChi.DAU]: [DiaChi.TI, DiaChi.NGO, DiaChi.MUI, DiaChi.THAN],
  [DiaChi.TUAT]: [DiaChi.THIN, DiaChi.TI, DiaChi.NGO, DiaChi.MUI],
  [DiaChi.HOI]: [DiaChi.MAO, DiaChi.THIN, DiaChi.TI, DiaChi.NGO],
  [DiaChi.TY]: [DiaChi.DAN, DiaChi.MAO, DiaChi.THIN, DiaChi.TI],
  [DiaChi.SUU]: [DiaChi.SUU, DiaChi.DAN, DiaChi.MAO, DiaChi.THIN],
};
const baseYi = [
  '天徳',
  '月徳',
  '天徳合',
  '月徳合',
  '天赦',
  '天願',
  '王日',
  '守日',
  '兵福',
  '兵寶',
  '兵吉',
  '危日',
  '成日',
];
const baseJi = [
  '月破',
  '平日',
  '死神',
  '收日',
  '劫煞',
  '災煞',
  '月煞',
  '月刑',
  '月害',
  '月厭',
  '大時',
  '天吏',
  '死氣',
  '四擊',
  '四耗',
  '四廢',
  '四忌',
  '四窮',
  '五墓',
  '兵禁',
  '大煞',
  '往亡',
  '八專',
  '專日',
  '伐日',
];
const sharedJi =
  '忌月破平日死神收日劫煞災煞月煞月刑月害月厭大時天吏死氣四擊四耗四廢四忌四窮五墓兵禁大煞往亡八專專日伐日';
const militaryUnknown = ['專日', '伐日'];
/** Independent Q5 專/伐 twelve-day Hán/Việt source tables, not 八專. */
const CHUYEN_CAN_CHI: readonly (readonly [ThienCan, DiaChi])[] = [
  [ThienCan.GIAP, DiaChi.DAN],
  [ThienCan.AT, DiaChi.MAO],
  [ThienCan.DINH, DiaChi.TI],
  [ThienCan.BINH, DiaChi.NGO],
  [ThienCan.CANH, DiaChi.THAN],
  [ThienCan.TAN, DiaChi.DAU],
  [ThienCan.QUY, DiaChi.HOI],
  [ThienCan.NHAM, DiaChi.TY],
  [ThienCan.MAU, DiaChi.THIN],
  [ThienCan.MAU, DiaChi.TUAT],
  [ThienCan.KY, DiaChi.SUU],
  [ThienCan.KY, DiaChi.MUI],
];
const PHAT_CAN_CHI: readonly (readonly [ThienCan, DiaChi])[] = [
  [ThienCan.CANH, DiaChi.NGO],
  [ThienCan.TAN, DiaChi.TI],
  [ThienCan.BINH, DiaChi.TY],
  [ThienCan.MAU, DiaChi.DAN],
  [ThienCan.KY, DiaChi.MAO],
  [ThienCan.QUY, DiaChi.MUI],
  [ThienCan.QUY, DiaChi.SUU],
  [ThienCan.GIAP, DiaChi.THAN],
  [ThienCan.AT, DiaChi.DAU],
  [ThienCan.DINH, DiaChi.HOI],
  [ThienCan.NHAM, DiaChi.THIN],
  [ThienCan.NHAM, DiaChi.TUAT],
];
const isFixedDay = (
  table: readonly (readonly [ThienCan, DiaChi])[],
  pair: Readonly<{ can: ThienCan; chi: DiaChi }>,
) => table.some(([can, chi]) => can === pair.can && chi === pair.chi);

/** Original Li Dingzuo Q6 大煞 + Vietnamese Tập I printed 545–546, 12 Jie months. */
const DAI_SAT_MONTH: Readonly<Record<DiaChi, DiaChi>> = {
  [DiaChi.DAN]: DiaChi.TUAT,
  [DiaChi.MAO]: DiaChi.TI,
  [DiaChi.THIN]: DiaChi.NGO,
  [DiaChi.TI]: DiaChi.MUI,
  [DiaChi.NGO]: DiaChi.DAN,
  [DiaChi.MUI]: DiaChi.MAO,
  [DiaChi.THAN]: DiaChi.THIN,
  [DiaChi.DAU]: DiaChi.HOI,
  [DiaChi.TUAT]: DiaChi.TY,
  [DiaChi.HOI]: DiaChi.SUU,
  [DiaChi.TY]: DiaChi.THAN,
  [DiaChi.SUU]: DiaChi.DAU,
};
/** Direct Q6 兵禁 Hán WYG_006-52b and Việt I p534: six Yang day branches
 * backwards from 寅, repeated across the second six Jie months. */
const BINH_CAM_MONTH: ReadOnlyBinhCam = {
  [DiaChi.DAN]: DiaChi.DAN,
  [DiaChi.MAO]: DiaChi.TY,
  [DiaChi.THIN]: DiaChi.TUAT,
  [DiaChi.TI]: DiaChi.THAN,
  [DiaChi.NGO]: DiaChi.NGO,
  [DiaChi.MUI]: DiaChi.THIN,
  [DiaChi.THAN]: DiaChi.DAN,
  [DiaChi.DAU]: DiaChi.TY,
  [DiaChi.TUAT]: DiaChi.TUAT,
  [DiaChi.HOI]: DiaChi.THAN,
  [DiaChi.TY]: DiaChi.NGO,
  [DiaChi.SUU]: DiaChi.THIN,
};
type ReadOnlyBinhCam = Readonly<Record<DiaChi, DiaChi>>;
const cases = [
  {
    n: 20,
    title: '安撫邊境',
    han: '11b',
    viet: 849,
    yi: '宜天徳月徳天徳合月徳合天赦天願王日守日兵福兵寶兵吉危日成日',
    ji: sharedJi,
    yiNames: baseYi,
    jiNames: baseJi,
  },
  {
    n: 21,
    title: '選將訓兵',
    han: '11b',
    viet: 849,
    yi: '宜天徳月徳天徳合月徳合天赦天願王日兵福兵寶兵吉危日',
    ji: sharedJi,
    yiNames: baseYi.filter((x) => !['守日', '成日'].includes(x)),
    jiNames: baseJi,
  },
  {
    n: 22,
    title: '出師',
    han: '12a',
    viet: 850,
    yi: '宜天徳月徳天徳合月徳合兵福兵寶兵吉',
    ji: '忌月破平日死神收日閉日劫煞災煞月煞月刑月害月厭大時天吏死氣四擊四耗四廢四忌四窮五墓兵禁大煞往亡八專專日伐日',
    yiNames: baseYi.filter((x) =>
      ['天徳', '月徳', '天徳合', '月徳合', '兵福', '兵寶', '兵吉'].includes(x),
    ),
    jiNames: [...baseJi.slice(0, 4), '閉日', ...baseJi.slice(4)],
  },
] as const;

describe('D4 original Q11 §§20/21/22 frontier, generals and deployment: exact military names UNKNOWN if Q4/Q5/Q6 day oracle absent', () => {
  it('pins all Hán and Việt original labels, pages, independent Yi and 25/25/26 exact Ji, not a 39th vertical', () => {
    for (const c of cases) {
      const sec = source(c.n);
      expect(sec).toMatchObject({
        so: c.n,
        maMucNguon: `Q11:SECTION_${c.n}`,
        tenHan: c.title,
        trangHanMoDau: c.han,
        coVerticalHienTai: false,
      });
      expect(layNguyenVanHanMucQ11(sec.maMucNguon)).toMatchObject({
        tieuDeHan: c.title,
        trangHanMoDau: c.han,
        nenHan: c.yi,
        kyHan: c.ji,
      });
      const cert = chungNhanTronMenhDeNguonQ11(sec, [])!;
      expect(cert).toMatchObject({
        trangViet: c.viet,
        trangHanMoDau: c.han,
        chuHanNen: c.yi,
        chuHanKy: c.ji,
        daKhoaVanBanHaiChungBan: true,
        soMenhDeKyGoc: c.jiNames.length,
        daKhoaToanBoMucQ11TrongNgay: false,
        duocKetLuanNgay: false,
      });
      expect(cert.cacMenhDeNen.map((x) => x.chuHan)).toEqual(c.yiNames);
      expect(cert.cacMenhDeKy.map((x) => x.chuHan)).toEqual(c.jiNames);
      expect(cert).not.toHaveProperty('ngayTot');
    }
    expect(cases[0].yiNames).toHaveLength(13);
    expect(cases[1].yiNames).toHaveLength(11);
    expect(cases[2].yiNames).toHaveLength(7);
    expect(cases[0].jiNames).toHaveLength(25);
    expect(cases[1].jiNames).toHaveLength(25);
    expect(cases[2].jiNames).toHaveLength(26);
    expect(cases[0].jiNames).not.toContain('閉日');
    expect(cases[1].jiNames).not.toContain('閉日');
    expect(cases[2].jiNames[4]).toBe('閉日');
    expect(baseJi).toContain('八專');
    expect(baseJi).toContain('專日');
    expect(baseJi).toContain('伐日');
  });

  it('military-only 兵吉/兵禁/大煞/四擊/專日/伐日 never masquerade as verified Q4/Q5/Q6 factors or one another', () => {
    for (const c of cases) {
      const proof = chungNhanTronMenhDeNguonQ11(source(c.n), [])!;
      const unknownYi = proof.cacMenhDeNen.filter((x) => x.ketQuaDieuKien === unknown);
      const unknownJi = proof.cacMenhDeKy.filter((x) => x.ketQuaDieuKien === unknown);
      expect(unknownYi.map((x) => x.chuHan)).toContain('兵吉');
      expect(unknownYi.map((x) => x.chuHan)).toContain('兵福');
      expect(unknownYi.map((x) => x.chuHan)).toContain('兵寶');
      expect(unknownJi.map((x) => x.chuHan)).toContain('兵禁');
      expect(unknownJi.map((x) => x.chuHan)).toContain('大煞');
      // With NO day context, *all* Q4/Q5/Q6 methods are UNKNOWN too.
      // Q5 四擊 now has a real 4-season source-day Ji oracle, but
      // the other FOUR military Ji below still lack a proved day oracle.
      expect(
        unknownJi.filter((x) => militaryUnknown.includes(x.chuHan)).map((x) => x.chuHan),
      ).toEqual(militaryUnknown);
      expect(proof.cacMenhDeKy.filter((x) => x.chuHan === '八專')).toHaveLength(1);
      expect(proof.cacMenhDeKy.filter((x) => x.chuHan === '專日')).toHaveLength(1);
      expect(proof.cacMenhDeKy.filter((x) => x.chuHan === '伐日')).toHaveLength(1);
    }
  });

  it('720 month×60 CanChi: Q4 Trực Bình/Thu/(§22 Bế), 死神 Bình, 死氣 Định, Q20 月破 read independently', () => {
    let ping = 0,
      thu = 0,
      be = 0,
      breaks = 0;
    for (const month of DIA_CHI_THEO_THU_TU)
      for (let i = 0; i < 60; i++) {
        const pair = { can: THIEN_CAN_THEO_THU_TU[i % 10]!, chi: DIA_CHI_THEO_THU_TU[i % 12]! };
        const fact = factors.tinh({
          chiThang: month,
          canNgay: pair.can,
          chiNgay: pair.chi,
          dangThoVuong: false,
        });
        const ctx = {
          chiThangTheoTiet: month,
          canChiNgay: pair,
          tietKhiDoiChiThangTrongNgay: [],
          yeuTo: fact,
        };
        const officer = tinhThapNhiTruc(month, pair.chi);
        for (const c of cases) {
          const proof = chungNhanTronMenhDeNguonQ11(source(c.n), [], ctx)!;
          const at = (name: string) =>
            proof.cacMenhDeKy.find((x) => x.chuHan === name)!.ketQuaDieuKien;
          expect(at('平日')).toBe(truth(officer === ThapNhiTruc.BINH));
          expect(at('死神')).toBe(truth(officer === ThapNhiTruc.BINH));
          expect(at('收日')).toBe(truth(officer === ThapNhiTruc.THU));
          expect(at('死氣')).toBe(truth(officer === ThapNhiTruc.DINH));
          expect(at('月破')).toBe(
            truth(pair.chi === DIA_CHI_THEO_THU_TU[(DIA_CHI_THEO_THU_TU.indexOf(month) + 6) % 12]),
          );
          if (c.n === 22) expect(at('閉日')).toBe(truth(officer === ThapNhiTruc.BE));
          if (c.n === 20) {
            const guard = [DiaChi.DAN, DiaChi.MAO, DiaChi.THIN].includes(month)
              ? DiaChi.THIN
              : [DiaChi.TI, DiaChi.NGO, DiaChi.MUI].includes(month)
                ? DiaChi.MUI
                : [DiaChi.THAN, DiaChi.DAU, DiaChi.TUAT].includes(month)
                  ? DiaChi.TUAT
                  : DiaChi.SUU;
            expect(proof.cacMenhDeNen.find((x) => x.chuHan === '守日')?.ketQuaDieuKien).toBe(
              truth(pair.chi === guard),
            );
          }
          const season = [DiaChi.DAN, DiaChi.MAO, DiaChi.THIN].includes(month)
            ? DiaChi.TUAT
            : [DiaChi.TI, DiaChi.NGO, DiaChi.MUI].includes(month)
              ? DiaChi.SUU
              : [DiaChi.THAN, DiaChi.DAU, DiaChi.TUAT].includes(month)
                ? DiaChi.THIN
                : DiaChi.MUI;
          expect(at('四擊')).toBe(truth(pair.chi === season));
          expect(at('兵禁')).toBe(truth(pair.chi === BINH_CAM_MONTH[month]));
          expect(at('大煞')).toBe(truth(pair.chi === DAI_SAT_MONTH[month]));
          expect(at('專日')).toBe(truth(isFixedDay(CHUYEN_CAN_CHI, pair)));
          expect(at('伐日')).toBe(truth(isFixedDay(PHAT_CAN_CHI, pair)));
          expect(proof.cacMenhDeNen.find((x) => x.chuHan === '兵吉')?.ketQuaDieuKien).toBe(
            truth(BINH_CAT_MONTH[month].includes(pair.chi)),
          );
          for (const [han, officerTarget] of [
            ['兵福', ThapNhiTruc.KIEN],
            ['兵寶', ThapNhiTruc.TRU],
          ] as const) {
            const clause = proof.cacMenhDeNen.find((x) => x.chuHan === han)!;
            expect(clause.ketQuaDieuKien).toBe(
              officer === officerTarget ? unknown : 'KHONG_KHOP_DIEU_KIEN',
            );
            expect(clause.ketQuaDieuKien).not.toBe('KHOP_DIEU_KIEN');
            expect(clause.viTriNguonQ4?.ketQuaNenQuanSuQ11).toBe(unknown);
          }
          expect(
            proof.cacMenhDeKy
              .filter((x) => militaryUnknown.includes(x.chuHan))
              .every((x) => x.ketQuaDieuKien !== unknown),
          ).toBe(true);
          expect(proof.daKhoaToanBoMucQ11TrongNgay).toBe(
            [...proof.cacMenhDeNen, ...proof.cacMenhDeKy].every(
              (x) => x.ketQuaDieuKien !== unknown,
            ),
          );
          expect(proof.duocKetLuanNgay).toBe(false);
        }
        if (officer === ThapNhiTruc.BINH) ping++;
        if (officer === ThapNhiTruc.THU) thu++;
        if (officer === ThapNhiTruc.BE) be++;
        if (pair.chi === DIA_CHI_THEO_THU_TU[(DIA_CHI_THEO_THU_TU.indexOf(month) + 6) % 12])
          breaks++;
      }
    expect(ping).toBe(60);
    expect(thu).toBe(60);
    expect(be).toBe(60);
    expect(breaks).toBe(60);
  }, 40000);

  it('365 real 2026 dates: 59 complete original TEXT sections, all three military sections have ZERO raw and no full-day inference', () => {
    for (let i = 0; i < 365; i++) {
      const date = congNgayDanSu('2026-01-01', i),
        b = bundle(date),
        canChi = lich.tinhCanChiNgay(date);
      expect(b.soLanTinhYeuToNgay).toBe(1);
      expect(b.q11.theoMuc.filter((x) => x.chungNhanTronMenhDeNguon !== null)).toHaveLength(73);
      for (const c of cases) {
        const r = row(b, c.n),
          proof = r.chungNhanTronMenhDeNguon!;
        expect(r.nenCoChungCu).toEqual([]);
        expect(r.kyCoChungCu).toEqual([]);
        expect(proof.cacMenhDeNen).toHaveLength(c.yiNames.length);
        expect(proof.cacMenhDeKy.find((x) => x.chuHan === '大煞')?.ketQuaDieuKien).toBe(
          b.q10.ngay.tietKhiDoiChiThangTrongNgay.length > 0
            ? unknown
            : truth(canChi.chi === DAI_SAT_MONTH[b.q10.ngay.chiThangTaiGiuaNgay]),
        );
        expect(proof.cacMenhDeKy.find((x) => x.chuHan === '專日')?.ketQuaDieuKien).toBe(
          truth(isFixedDay(CHUYEN_CAN_CHI, canChi)),
        );
        expect(proof.cacMenhDeKy.find((x) => x.chuHan === '伐日')?.ketQuaDieuKien).toBe(
          truth(isFixedDay(PHAT_CAN_CHI, canChi)),
        );
        expect(proof.cacMenhDeKy.find((x) => x.chuHan === '兵禁')?.ketQuaDieuKien).toBe(
          b.q10.ngay.tietKhiDoiChiThangTrongNgay.length > 0
            ? unknown
            : truth(canChi.chi === BINH_CAM_MONTH[b.q10.ngay.chiThangTaiGiuaNgay]),
        );
        expect(proof.cacMenhDeNen.find((x) => x.chuHan === '兵吉')?.ketQuaDieuKien).toBe(
          b.q10.ngay.tietKhiDoiChiThangTrongNgay.length > 0
            ? unknown
            : truth(BINH_CAT_MONTH[b.q10.ngay.chiThangTaiGiuaNgay].includes(canChi.chi)),
        );
        expect(proof.cacMenhDeKy).toHaveLength(c.jiNames.length);
        expect(
          proof.cacMenhDeKy
            .filter((x) => militaryUnknown.includes(x.chuHan))
            .every((x) => x.ketQuaDieuKien !== unknown),
        ).toBe(true);
        expect(proof.cacMenhDeKy.find((x) => x.chuHan === '四擊')?.ketQuaDieuKien).toBe(
          b.q10.ngay.tietKhiDoiChiThangTrongNgay.length
            ? unknown
            : truth(
                b.q10.ngay.chiThangTaiGiuaNgay &&
                  canChi.chi ===
                    ([DiaChi.DAN, DiaChi.MAO, DiaChi.THIN].includes(b.q10.ngay.chiThangTaiGiuaNgay)
                      ? DiaChi.TUAT
                      : [DiaChi.TI, DiaChi.NGO, DiaChi.MUI].includes(b.q10.ngay.chiThangTaiGiuaNgay)
                        ? DiaChi.SUU
                        : [DiaChi.THAN, DiaChi.DAU, DiaChi.TUAT].includes(
                              b.q10.ngay.chiThangTaiGiuaNgay,
                            )
                          ? DiaChi.THIN
                          : DiaChi.MUI),
              ),
        );
        expect(proof.daKhoaToanBoMucQ11TrongNgay).toBe(
          [...proof.cacMenhDeNen, ...proof.cacMenhDeKy].every((x) => x.ketQuaDieuKien !== unknown),
        );
        expect(proof.duocKetLuanNgay).toBe(false);
        expect(r.daKhoaToanBoMucQ11).toBe(false);
      }
    }
  }, 90000);

  it('36 month-changing Jie ×3 IANA zones: Q4/Q6 month-dependent named Ji remain UNKNOWN, never noontime conclusion', () => {
    for (const z of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland'])
      for (const term of jie) {
        const date = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, term), z),
          b = bundle(date, z);
        expect(b.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(term);
        for (const c of cases) {
          const proof = row(b, c.n).chungNhanTronMenhDeNguon!;
          for (const name of [
            '月破',
            '平日',
            '死神',
            '收日',
            '劫煞',
            '月煞',
            '死氣',
            '四擊',
            '兵禁',
            '大煞',
          ]) {
            // Q6 兵吉's four day branches depend on the complete Jie-month.
            expect(proof.cacMenhDeNen.find((x) => x.chuHan === '兵吉')?.ketQuaDieuKien).toBe(
              unknown,
            );
            expect(proof.cacMenhDeKy.find((x) => x.chuHan === name)?.ketQuaDieuKien).toBe(unknown);
          }
          const fixed = lich.tinhCanChiNgay(date);
          expect(proof.cacMenhDeKy.find((x) => x.chuHan === '專日')?.ketQuaDieuKien).toBe(
            truth(isFixedDay(CHUYEN_CAN_CHI, fixed)),
          );
          expect(proof.cacMenhDeKy.find((x) => x.chuHan === '伐日')?.ketQuaDieuKien).toBe(
            truth(isFixedDay(PHAT_CAN_CHI, fixed)),
          );
          expect(proof.daKhoaToanBoMucQ11TrongNgay).toBe(false);
          expect(proof.duocKetLuanNgay).toBe(false);
        }
      }
  }, 30000);

  it('29 date↔work source lookups each preserve one original-source witness and one factor pass per calendar date', () => {
    const dates = Array.from({ length: 29 }, (_, i) => congNgayDanSu('2026-11-01', i));
    for (const c of cases) {
      const spy = vi.fn((ctx: Parameters<TinhYeuToNgayService['tinh']>[0]) => factors.tinh(ctx));
      const result = traChungCuHaiChieuQ11(
        dates,
        tz,
        { lich, yeuTo: { tinh: spy }, quyTac: rules },
        source(c.n).maMucNguon,
      );
      expect(spy).toHaveBeenCalledTimes(dates.length);
      expect(result.theoViec?.chungNhanNguonQ11TheoNgay).toHaveLength(dates.length);
      expect(result.theoViec?.ngayCoChungCuNenNguon).toEqual([]);
      expect(result.theoViec?.ngayCoChungCuKyNguon).toEqual([]);
      for (let i = 0; i < dates.length; i++) {
        const cert = result.theoViec!.chungNhanNguonQ11TheoNgay[i]!.chungNhan!;
        const original = result.theoViec!.chiTietChungCuTheoNgay[i]!.mucNguon;
        expect(original.chungNhanTronMenhDeNguon).toBe(cert);
        expect(
          cert.cacMenhDeKy
            .filter((x) => militaryUnknown.includes(x.chuHan))
            .every((x) => x.ketQuaDieuKien !== unknown),
        ).toBe(true);
        expect(cert.duocKetLuanNgay).toBe(false);
        expect(result.theoViec!.ngayChuaDuChungCuKetLuan).toContain(dates[i]);
      }
    }
  }, 45000);

  it('reject fabricated source title/page/vertical and fake military-day positive, fake unverified Ji, and counterfeit day verdict', () => {
    for (const c of cases) {
      const src = source(c.n);
      expect(() =>
        chungNhanTronMenhDeNguonQ11({ ...src, tenHan: '假' + src.tenHan }, []),
      ).toThrow();
      expect(() => chungNhanTronMenhDeNguonQ11({ ...src, trangHanMoDau: '13a' }, [])).toThrow();
      expect(() => chungNhanTronMenhDeNguonQ11({ ...src, coVerticalHienTai: true }, [])).toThrow();
    }
    const date = '2026-11-29',
      b = bundle(date),
      canChi = lich.tinhCanChiNgay(date);
    const f = factors.tinh({
      chiThang: b.q10.ngay.chiThangTaiGiuaNgay,
      canNgay: canChi.can,
      chiNgay: canChi.chi,
      dangThoVuong: b.thoVuong.dangThoVuong,
    });
    for (const c of cases) {
      for (const poison of [
        (x: ReturnType<typeof bundle>) => {
          x.q11.theoMuc[c.n - 1]!.chungNhanTronMenhDeNguon!.cacMenhDeNen.find(
            (t) => t.chuHan === '兵吉',
          )!.ketQuaDieuKien = 'CHUA_DU_CHUNG_CU';
        },
        (x: ReturnType<typeof bundle>) => {
          const clause = x.q11.theoMuc[c.n - 1]!.chungNhanTronMenhDeNguon!.cacMenhDeNen.find(
            (t) => t.chuHan === '兵福',
          )!;
          clause.ketQuaDieuKien =
            clause.ketQuaDieuKien === 'KHONG_KHOP_DIEU_KIEN'
              ? 'CHUA_DU_CHUNG_CU'
              : 'KHOP_DIEU_KIEN';
        },
        (x: ReturnType<typeof bundle>) => {
          x.q11.theoMuc[c.n - 1]!.chungNhanTronMenhDeNguon!.cacMenhDeNen.find(
            (t) => t.chuHan === '兵寶',
          )!.ketQuaDieuKien = 'KHOP_DIEU_KIEN';
        },
        (x: ReturnType<typeof bundle>) => {
          x.q11.theoMuc[c.n - 1]!.chungNhanTronMenhDeNguon!.cacMenhDeKy.find(
            (t) => t.chuHan === '兵禁',
          )!.ketQuaDieuKien = 'CHUA_DU_CHUNG_CU';
        },
        (x: ReturnType<typeof bundle>) => {
          x.q11.theoMuc[c.n - 1]!.chungNhanTronMenhDeNguon!.cacMenhDeKy.find(
            (t) => t.chuHan === '大煞',
          )!.ketQuaDieuKien = 'CHUA_DU_CHUNG_CU';
        },
        (x: ReturnType<typeof bundle>) => {
          x.q11.theoMuc[c.n - 1]!.chungNhanTronMenhDeNguon!.cacMenhDeKy.find(
            (t) => t.chuHan === '專日',
          )!.ketQuaDieuKien = 'CHUA_DU_CHUNG_CU';
        },
        (x: ReturnType<typeof bundle>) => {
          x.q11.theoMuc[c.n - 1]!.chungNhanTronMenhDeNguon!.cacMenhDeKy.find(
            (t) => t.chuHan === '伐日',
          )!.ketQuaDieuKien = 'CHUA_DU_CHUNG_CU';
        },
        (x: ReturnType<typeof bundle>) => {
          Object.assign(x.q11.theoMuc[c.n - 1]!.chungNhanTronMenhDeNguon!, {
            daKhoaToanBoMucQ11TrongNgay:
              !x.q11.theoMuc[c.n - 1]!.chungNhanTronMenhDeNguon!.daKhoaToanBoMucQ11TrongNgay,
          });
        },
        (x: ReturnType<typeof bundle>) => {
          Object.assign(x.q11.theoMuc[c.n - 1]!.chungNhanTronMenhDeNguon!, {
            duocKetLuanNgay: true,
          });
        },
      ]) {
        const copy = structuredClone(b);
        poison(copy);
        expect(() => kiemTraTinhNhatQuanNguonQ10Q11(copy, canChi, f, lich)).toThrow();
      }
    }
  });
});
