import { describe, expect, it, vi } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { DIA_CHI_THEO_THU_TU, DiaChi } from '../calendar/domain/earthly-branch';
import { THIEN_CAN_THEO_THU_TU, ThienCan } from '../calendar/domain/heavenly-stem';
import { TietKhi } from '../calendar/domain/solar-term';
import { ThapNhiTruc } from '../calendar/domain/twelve-officer';
import { tinhThapNhiTruc } from '../calendar/twelve-officer';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { MaYeuTo } from '../factors/domain/factor-code';
import type { YeuToNgay } from '../factors/domain/day-factor';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import { layDauHieuNguPhapHanMucQ11 } from './q11-original-grammar-ledger';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { kiemTraTinhNhatQuanNguonQ10Q11 } from './q10-q11-source-consistency';
import { traChungCuHaiChieuQ11 } from './q11-dual-source-query';
import { chungNhanTronMenhDeNguonQ11 } from './q11-original-section-closure';
import { expectedQ5Yi, FOUR_TRIGRAM_MONTHS } from './q11-q5-seven-yi-test-helper';

const TARGETS = [
  { id: 'Q11:SECTION_11', index: 10, han: '施恩惠恤孤惸', page: '9a' },
  { id: 'Q11:SECTION_14', index: 13, han: '行惠愛雪寃枉緩刑獄', page: '9b' },
] as const;
const YI = '宜天徳月徳天徳合月徳合天恩天赦天願陽徳隂徳王日開日';
const YI_TERMS = [
  '天徳',
  '月徳',
  '天徳合',
  '月徳合',
  '天恩',
  '天赦',
  '天願',
  '陽徳',
  '隂徳',
  '王日',
  '開日',
] as const;

// Q5 Thiên Ân 15 fixed CanChi p404 and TWO independent Q6 tháng→chi
// original orbits p527 陽徳 and p529 隂徳. Other seven Yi still UNKNOWN.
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
];
const YANG = [
  DiaChi.TUAT,
  DiaChi.TY,
  DiaChi.DAN,
  DiaChi.THIN,
  DiaChi.NGO,
  DiaChi.THAN,
  DiaChi.TUAT,
  DiaChi.TY,
  DiaChi.DAN,
  DiaChi.THIN,
  DiaChi.NGO,
  DiaChi.THAN,
];
const YIN = [
  DiaChi.DAU,
  DiaChi.MUI,
  DiaChi.TI,
  DiaChi.MAO,
  DiaChi.SUU,
  DiaChi.HOI,
  DiaChi.DAU,
  DiaChi.MUI,
  DiaChi.TI,
  DiaChi.MAO,
  DiaChi.SUU,
  DiaChi.HOI,
];
const yangDay = (month: DiaChi) => YANG[MONTHS.indexOf(month)]!;
const yinDay = (month: DiaChi) => YIN[MONTHS.indexOf(month)]!;
const HEAVEN_GRACE = new Set([
  'GIAP-TY',
  'AT-SUU',
  'BINH-DAN',
  'DINH-MAO',
  'MAU-THIN',
  'KY-MAO',
  'CANH-THIN',
  'TAN-TI',
  'NHAM-NGO',
  'QUY-MUI',
  'KY-DAU',
  'CANH-TUAT',
  'TAN-HOI',
  'NHAM-TY',
  'QUY-SUU',
]);
const solar = new TinhTietKhiService();
const lich = new TinhLichService(solar, new TinhThoVuongService(solar));
const factor = new TinhYeuToNgayService();
const rules = new DungSuService();
const zone = 'Asia/Ho_Chi_Minh';
const bundle = (date: string, z = zone) =>
  lapBoChungCuNguonQ10Q11TheoNgay(date, z, lich, factor, rules);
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
const known = (value: boolean) => (value ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN');
const sourceStatuses = (
  month: DiaChi,
  pair: { can: ThienCan; chi: DiaChi },
  factorsAtDay: readonly YeuToNgay[],
  changing: boolean,
) => [
  expectedQ5Yi(MaYeuTo.THIEN_DUC, month, pair, factorsAtDay, changing),
  expectedQ5Yi(MaYeuTo.NGUYET_DUC, month, pair, factorsAtDay, changing),
  expectedQ5Yi(MaYeuTo.THIEN_DUC_HOP, month, pair, factorsAtDay, changing),
  expectedQ5Yi(MaYeuTo.NGUYET_DUC_HOP, month, pair, factorsAtDay, changing),
  known(HEAVEN_GRACE.has(pair.can + '-' + pair.chi)),
  expectedQ5Yi(MaYeuTo.THIEN_XA, month, pair, factorsAtDay, changing),
  expectedQ5Yi(MaYeuTo.THIEN_NGUYEN, month, pair, factorsAtDay, changing),
  changing ? 'CHUA_DU_CHUNG_CU' : known(pair.chi === yangDay(month)),
  changing ? 'CHUA_DU_CHUNG_CU' : known(pair.chi === yinDay(month)),
  expectedQ5Yi(MaYeuTo.VUONG_NHAT, month, pair, factorsAtDay, changing),
  changing ? 'CHUA_DU_CHUNG_CU' : known(tinhThapNhiTruc(month, pair.chi) === ThapNhiTruc.KHAI),
];

describe('D4 §11/§14 Vietnamese p847 + Q11 Hán 9a/9b: 11 Yi, 忌無, never infer missing Yi or Q10 verdict', () => {
  it('certifies two exact bilingual 11-clause texts and their shared semantics without legacy vertical', () => {
    for (const target of TARGETS) {
      const sec = DANH_MUC_73_DUNG_SU_Q11[target.index]!;
      expect(sec).toMatchObject({
        maMucNguon: target.id,
        tenHan: target.han,
        trangHanMoDau: target.page,
        coVerticalHienTai: false,
      });
      expect(sec.maVerticalHienTai).toBeUndefined();
      expect(layNguyenVanHanMucQ11(target.id)).toMatchObject({
        tieuDeHan: target.han,
        trangHanMoDau: target.page,
        nenHan: YI,
        kyHan: '忌無',
      });
      expect(layDauHieuNguPhapHanMucQ11(target.id)?.dauHieu).toContainEqual(
        expect.objectContaining({
          phia: 'JI',
          loai: 'KHONG_CO_DONG_KI_RIENG',
          chuHanNguon: '忌無',
        }),
      );
      const proof = chungNhanTronMenhDeNguonQ11(sec, [])!;
      expect(proof).toMatchObject({
        maMucNguon: target.id,
        tenHan: target.han,
        trangHanMoDau: target.page,
        trangViet: 847,
        chuHanNen: YI,
        chuHanKy: '忌無',
        cacMenhDeKy: [],
        soMenhDeKyGoc: 0,
        daKhoaVanBanHaiChungBan: true,
        daKhoaToanBoMucQ11TrongNgay: false,
        duocKetLuanNgay: false,
      });
      expect(proof.cacMenhDeNen.map((x) => x.chuHan)).toEqual(YI_TERMS);
      expect(proof.cacMenhDeNen.map((x) => x.ketQuaDieuKien)).toEqual(
        Array.from({ length: 11 }, () => 'CHUA_DU_CHUNG_CU'),
      );
      expect(proof.cacMenhDeNen[7]).toEqual({
        chuHan: '陽徳',
        loai: 'YEU_TO',
        maYeuTo: MaYeuTo.DUONG_DUC,
        ketQuaDieuKien: 'CHUA_DU_CHUNG_CU',
      });
      expect(proof.cacMenhDeNen[8]).toEqual({
        chuHan: '隂徳',
        loai: 'YEU_TO',
        maYeuTo: MaYeuTo.AM_DUC,
        ketQuaDieuKien: 'CHUA_DU_CHUNG_CU',
      });
      expect(proof).not.toHaveProperty('ngayTot');
    }
  });

  it('720 month × 60 sexagenary pairs: fixed Q5 天恩 and Q4 開日 can be read; seven other Yi stay UNKNOWN', () => {
    let grace = 0,
      open = 0,
      noKnown = 0;
    for (const month of DIA_CHI_THEO_THU_TU) {
      for (let i = 0; i < 60; i++) {
        const pair = { can: THIEN_CAN_THEO_THU_TU[i % 10]!, chi: DIA_CHI_THEO_THU_TU[i % 12]! };
        const y = factor.tinh({
          chiThang: month,
          canNgay: pair.can,
          chiNgay: pair.chi,
          dangThoVuong: false,
        });
        const expectedGrace = HEAVEN_GRACE.has(pair.can + '-' + pair.chi);
        const expectedOpen = tinhThapNhiTruc(month, pair.chi) === ThapNhiTruc.KHAI;
        const context = {
          chiThangTheoTiet: month,
          canChiNgay: pair,
          tietKhiDoiChiThangTrongNgay: [],
          yeuTo: y,
        };
        for (const target of TARGETS) {
          const cert = chungNhanTronMenhDeNguonQ11(
            DANH_MUC_73_DUNG_SU_Q11[target.index]!,
            [],
            context,
          )!;
          expect(cert.cacMenhDeKy).toEqual([]);
          expect(cert.cacMenhDeNen.map((x) => x.ketQuaDieuKien)).toEqual(
            sourceStatuses(month, pair, y, false),
          );
          expect(cert.trangThai).toBe(
            FOUR_TRIGRAM_MONTHS.includes(month)
              ? 'CHUA_CO_ORACLE_DINH_NGAY_YEU_TO'
              : 'DA_KHOA_MENH_DE_TRONG_NGAY',
          );
          expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(!FOUR_TRIGRAM_MONTHS.includes(month));
          expect(cert.duocKetLuanNgay).toBe(false);
        }
        if (expectedGrace) grace++;
        if (expectedOpen) open++;
        if (!expectedGrace && !expectedOpen) noKnown++;
      }
    }
    expect(grace).toBe(180);
    expect(open).toBe(60);
    expect(noKnown).toBeGreaterThan(0);
  }, 20000);

  it('365 actual days: 13 bilingual text contracts, ONLY 10 stable-day complete, one shared factor pass', () => {
    let graceHits = 0;
    for (let i = 0; i < 365; i++) {
      const date = congNgayDanSu('2026-01-01', i);
      const b = bundle(date);
      expect(b.q11.theoMuc.filter((x) => x.chungNhanTronMenhDeNguon !== null)).toHaveLength(36);
      expect(b.soLanTinhYeuToNgay).toBe(1);
      for (const t of TARGETS) {
        const r = b.q11.theoMuc[t.index]!;
        const cert = r.chungNhanTronMenhDeNguon!;
        expect(r.nenCoChungCu).toEqual([]);
        expect(r.kyCoChungCu).toEqual([]);
        expect(r.daKhoaToanBoMucQ11).toBe(false);
        expect(cert.cacMenhDeKy).toEqual([]);
        expect(cert.cacMenhDeNen).toHaveLength(11);
        const month = b.q10.ngay.chiThangTaiGiuaNgay;
        const day = lich.tinhCanChiNgay(date);
        const unknownJie = b.q10.ngay.tietKhiDoiChiThangTrongNgay.length > 0;
        expect(cert.cacMenhDeNen[7]?.ketQuaDieuKien).toBe(
          unknownJie ? 'CHUA_DU_CHUNG_CU' : known(day.chi === yangDay(month)),
        );
        expect(cert.cacMenhDeNen[8]?.ketQuaDieuKien).toBe(
          unknownJie ? 'CHUA_DU_CHUNG_CU' : known(day.chi === yinDay(month)),
        );
        const originalFactors = factor.tinh({
          chiThang: month,
          canNgay: day.can,
          chiNgay: day.chi,
          dangThoVuong: b.thoVuong.dangThoVuong,
        });
        expect(cert.cacMenhDeNen.map((x) => x.ketQuaDieuKien)).toEqual(
          sourceStatuses(month, day, originalFactors, unknownJie),
        );
        const complete = !unknownJie && !FOUR_TRIGRAM_MONTHS.includes(month);
        expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(complete);
        expect(cert.duocKetLuanNgay).toBe(false);
        expect(
          b.q11.theoMuc
            .filter((x) => x.chungNhanTronMenhDeNguon?.daKhoaToanBoMucQ11TrongNgay)
            .map((x) => x.maMucNguon)
            .includes(t.id),
        ).toBe(complete);
        const pair = lich.tinhCanChiNgay(date);
        const expectedGrace = HEAVEN_GRACE.has(pair.can + '-' + pair.chi);
        expect(cert.cacMenhDeNen[4]?.ketQuaDieuKien).toBe(known(expectedGrace));
      }
      const pair = lich.tinhCanChiNgay(date);
      if (HEAVEN_GRACE.has(pair.can + '-' + pair.chi)) graceHits++;
      expect(b).not.toHaveProperty('ngayTot');
    }
    expect(graceHits).toBeGreaterThan(0);
  }, 20000);

  it('12 changing-month Jie × 3 IANA zones: Q5 fixed Thiên Ân known, Q4 開日 unknown, 陽徳/隂徳 UNKNOWN', () => {
    for (const z of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland']) {
      for (const term of JIE) {
        const date = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, term), z);
        const b = bundle(date, z);
        expect(b.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(term);
        const pair = lich.tinhCanChiNgay(date);
        for (const t of TARGETS) {
          const cert = b.q11.theoMuc[t.index]!.chungNhanTronMenhDeNguon!;
          expect(cert.cacMenhDeNen[4]?.ketQuaDieuKien).toBe(
            known(HEAVEN_GRACE.has(pair.can + '-' + pair.chi)),
          );
          expect(cert.cacMenhDeNen[7]?.ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
          expect(cert.cacMenhDeNen[8]?.ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
          expect(cert.cacMenhDeNen[10]?.ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
          expect(cert.trangThai).toBe('CHUA_DU_NGU_CANH_CA_NGAY_GIAO_TIET');
          expect(cert.cacMenhDeKy).toEqual([]);
          expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(false);
        }
      }
    }
  }, 20000);

  it('Q6 阳德/阴德 provenance forgery, missing month factor, duplicate and name swap all fail the Q11 gate', () => {
    const samples = [
      { code: MaYeuTo.DUONG_DUC, branch: DiaChi.TUAT, stem: THIEN_CAN_THEO_THU_TU[0]! },
      { code: MaYeuTo.AM_DUC, branch: DiaChi.DAU, stem: THIEN_CAN_THEO_THU_TU[1]! },
    ] as const;
    for (const { code, branch, stem } of samples) {
      const month = DiaChi.DAN;
      const day = { can: stem, chi: branch };
      const factorsAtDay = factor.tinh({
        chiThang: month,
        canNgay: stem,
        chiNgay: branch,
        dangThoVuong: false,
      });
      expect(factorsAtDay.filter((x) => x.ma === code)).toHaveLength(1);
      const context = {
        chiThangTheoTiet: month,
        canChiNgay: day,
        tietKhiDoiChiThangTrongNgay: [],
        yeuTo: factorsAtDay,
      };
      for (const t of TARGETS) {
        const sec = DANH_MUC_73_DUNG_SU_Q11[t.index]!;
        const cert = chungNhanTronMenhDeNguonQ11(sec, [], context)!;
        const offset = code === MaYeuTo.DUONG_DUC ? 7 : 8;
        expect(cert.cacMenhDeNen[offset]?.ketQuaDieuKien).toBe('KHOP_DIEU_KIEN');
        for (const fakes of [
          factorsAtDay.filter((x) => x.ma !== code),
          [...factorsAtDay, ...factorsAtDay.filter((x) => x.ma === code)],
          factorsAtDay.map((x) => (x.ma === code ? { ...x, nguon: [] } : x)),
        ]) {
          expect(() =>
            chungNhanTronMenhDeNguonQ11(sec, [], {
              ...context,
              yeuTo: fakes,
            }),
          ).toThrow();
        }
      }
    }
  });

  it('date→section and section→dates use same text certificate object, never a completed Yi', () => {
    const dates = Array.from({ length: 29 }, (_, i) => congNgayDanSu('2026-11-01', i));
    for (const target of TARGETS) {
      const spy = vi.fn((ctx: Parameters<TinhYeuToNgayService['tinh']>[0]) => factor.tinh(ctx));
      const twoWay = traChungCuHaiChieuQ11(
        dates,
        zone,
        { lich, yeuTo: { tinh: spy }, quyTac: rules },
        target.id,
      );
      expect(spy).toHaveBeenCalledTimes(dates.length);
      for (const [i, day] of twoWay.theoNgay.entries()) {
        const selected = twoWay.theoViec!.chiTietChungCuTheoNgay[i]!.mucNguon;
        expect(selected.chungNhanTronMenhDeNguon).toBe(
          twoWay.theoViec!.chungNhanNguonQ11TheoNgay[i]!.chungNhan,
        );
        const b = bundle(day.ngayDanSu);
        const complete =
          b.q10.ngay.tietKhiDoiChiThangTrongNgay.length === 0 &&
          !FOUR_TRIGRAM_MONTHS.includes(b.q10.ngay.chiThangTaiGiuaNgay);
        expect(day.mucDaKhoaTronNguonQ11.map((x) => x.maMucNguon).includes(target.id)).toBe(
          complete,
        );
        expect(selected.chungNhanTronMenhDeNguon).toMatchObject({
          maMucNguon: target.id,
          chuHanKy: '忌無',
          daKhoaVanBanHaiChungBan: true,
          daKhoaToanBoMucQ11TrongNgay: complete,
          duocKetLuanNgay: false,
        });
        expect(twoWay.theoViec!.ngayChuaDuChungCuKetLuan).toContain(day.ngayDanSu);
      }
    }
  }, 20000);

  it('forged original source certificate or invented complete Yi blocked by independent Q10/Q11 consistency', () => {
    const b = bundle('2026-11-29');
    const day = lich.tinhCanChiNgay('2026-11-29');
    const original = factor.tinh({
      chiThang: b.q10.ngay.chiThangTaiGiuaNgay,
      canNgay: day.can,
      chiNgay: day.chi,
      dangThoVuong: b.thoVuong.dangThoVuong,
    });
    for (const target of TARGETS) {
      for (const mutate of [
        (x: ReturnType<typeof bundle>) => {
          x.q11.theoMuc[target.index]!.chungNhanTronMenhDeNguon!.chuHanNen = '宜陽徳';
        },
        (x: ReturnType<typeof bundle>) => {
          x.q11.theoMuc[target.index]!.chungNhanTronMenhDeNguon!.cacMenhDeNen[7]!.ketQuaDieuKien =
            'CHUA_DU_CHUNG_CU';
        },
        (x: ReturnType<typeof bundle>) => {
          x.q11.theoMuc[target.index]!.chungNhanTronMenhDeNguon!.cacMenhDeNen[8]!.ketQuaDieuKien =
            'CHUA_DU_CHUNG_CU';
        },
        (x: ReturnType<typeof bundle>) => {
          Object.assign(x.q11.theoMuc[target.index]!.chungNhanTronMenhDeNguon!, {
            cacMenhDeKy: [
              {
                chuHan: '收日',
                loai: 'TRUC',
                truc: ThapNhiTruc.THU,
                ketQuaDieuKien: 'KHOP_DIEU_KIEN',
              },
            ],
          });
        },
        (x: ReturnType<typeof bundle>) => {
          x.q11.theoMuc[target.index]!.chungNhanTronMenhDeNguon!.daKhoaToanBoMucQ11TrongNgay =
            false;
        },
      ]) {
        const forged = structuredClone(b);
        mutate(forged);
        expect(() => kiemTraTinhNhatQuanNguonQ10Q11(forged, day, original, lich)).toThrow(
          'Q11 có chứng nhận toàn mệnh đề giả',
        );
      }
    }
  });
});
