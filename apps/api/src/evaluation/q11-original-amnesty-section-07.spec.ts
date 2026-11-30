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

const sec = DANH_MUC_73_DUNG_SU_Q11[6]!;
const YI = '宜天徳月徳天徳合月徳合天恩天赦天願王日開日';
const TOKENS = ['天徳', '月徳', '天徳合', '月徳合', '天恩', '天赦', '天願', '王日', '開日'];
const YI_STATUSES = (
  grace: boolean,
  open: boolean,
  month: DiaChi,
  day: { can: ThienCan; chi: DiaChi },
  original: readonly YeuToNgay[],
  changing: boolean,
) =>
  [
    expectedQ5Yi(MaYeuTo.THIEN_DUC, month, day, original, changing),
    expectedQ5Yi(MaYeuTo.NGUYET_DUC, month, day, original, changing),
    expectedQ5Yi(MaYeuTo.THIEN_DUC_HOP, month, day, original, changing),
    expectedQ5Yi(MaYeuTo.NGUYET_DUC_HOP, month, day, original, changing),
    grace ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN',
    expectedQ5Yi(MaYeuTo.THIEN_XA, month, day, original, changing),
    expectedQ5Yi(MaYeuTo.THIEN_NGUYEN, month, day, original, changing),
    expectedQ5Yi(MaYeuTo.VUONG_NHAT, month, day, original, changing),
    changing ? 'CHUA_DU_CHUNG_CU' : open ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN',
  ] as const;
const GRACE = new Set([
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
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const zone = 'Asia/Ho_Chi_Minh';
const bundle = (date: string, z = zone) =>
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

describe('D4 §7 覃恩肆赦 Việt I p845 / Q11 WYG_011-7b nine original Yi, 忌無', () => {
  it('locks the exact source text, no Ki or vertical, no unexpected Yang/Yin Đức Yi', () => {
    expect(sec).toMatchObject({
      maMucNguon: 'Q11:SECTION_07',
      so: 7,
      tenHan: '覃恩肆赦',
      trangHanMoDau: '7b',
      coVerticalHienTai: false,
    });
    expect(sec.maVerticalHienTai).toBeUndefined();
    expect(layNguyenVanHanMucQ11(sec.maMucNguon)).toMatchObject({
      tieuDeHan: '覃恩肆赦',
      trangHanMoDau: '7b',
      nenHan: YI,
      kyHan: '忌無',
    });
    expect(layDauHieuNguPhapHanMucQ11(sec.maMucNguon)?.dauHieu).toContainEqual(
      expect.objectContaining({
        loai: 'KHONG_CO_DONG_KI_RIENG',
        phia: 'JI',
        chuHanNguon: '忌無',
      }),
    );
    const cert = chungNhanTronMenhDeNguonQ11(sec, [])!;
    expect(cert).toMatchObject({
      maMucNguon: 'Q11:SECTION_07',
      trangViet: 845,
      trangHanMoDau: '7b',
      chuHanNen: YI,
      chuHanKy: '忌無',
      soMenhDeKyGoc: 0,
      cacMenhDeKy: [],
      daKhoaVanBanHaiChungBan: true,
      daKhoaToanBoMucQ11TrongNgay: false,
      duocKetLuanNgay: false,
    });
    expect(cert.cacMenhDeNen.map((x) => x.chuHan)).toEqual(TOKENS);
    expect(cert.cacMenhDeNen).toHaveLength(9);
    expect(cert.cacMenhDeNen.some((x) => x.loai === 'CHUA_KHOA')).toBe(false);
    expect(cert.cacMenhDeNen.map((x) => x.ketQuaDieuKien)).toEqual(
      Array.from({ length: 9 }, () => 'CHUA_DU_CHUNG_CU'),
    );
    expect(cert).not.toHaveProperty('ngayTot');
  });

  it('720 month×sexagenary inputs independently prove Tianen and Kai; seven other Yi still UNKNOWN', () => {
    let graceCount = 0,
      openCount = 0;
    for (const month of DIA_CHI_THEO_THU_TU) {
      for (let i = 0; i < 60; i++) {
        const day = {
          can: THIEN_CAN_THEO_THU_TU[i % 10]!,
          chi: DIA_CHI_THEO_THU_TU[i % 12]!,
        };
        const original = factors.tinh({
          chiThang: month,
          canNgay: day.can,
          chiNgay: day.chi,
          dangThoVuong: false,
        });
        const cert = chungNhanTronMenhDeNguonQ11(sec, [], {
          chiThangTheoTiet: month,
          canChiNgay: day,
          tietKhiDoiChiThangTrongNgay: [],
          yeuTo: original,
        })!;
        const grace = GRACE.has(day.can + '-' + day.chi);
        const khai = tinhThapNhiTruc(month, day.chi) === ThapNhiTruc.KHAI;
        expect(cert.cacMenhDeNen.map((x) => x.ketQuaDieuKien)).toEqual(
          YI_STATUSES(grace, khai, month, day, original, false),
        );
        expect(cert.cacMenhDeKy).toEqual([]);
        expect(cert.trangThai).toBe(
          FOUR_TRIGRAM_MONTHS.includes(month)
            ? 'CHUA_CO_ORACLE_DINH_NGAY_YEU_TO'
            : 'DA_KHOA_MENH_DE_TRONG_NGAY',
        );
        expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(!FOUR_TRIGRAM_MONTHS.includes(month));
        expect(cert.duocKetLuanNgay).toBe(false);
        if (grace) graceCount++;
        if (khai) openCount++;
      }
    }
    expect(graceCount).toBe(180);
    expect(openCount).toBe(60);
  }, 20000);

  it('365 real dates retain exactly 14 bilingual source texts, 10 daily complete other sections, one factor pass', () => {
    let graceHits = 0;
    for (let i = 0; i < 365; i++) {
      const date = congNgayDanSu('2026-01-01', i);
      const b = bundle(date);
      expect(b.q11.theoMuc.filter((x) => x.chungNhanTronMenhDeNguon !== null)).toHaveLength(73);
      const row = b.q11.theoMuc[6]!;
      const cert = row.chungNhanTronMenhDeNguon!;
      expect(row.nenCoChungCu).toEqual([]);
      expect(row.kyCoChungCu).toEqual([]);
      expect(cert.cacMenhDeNen).toHaveLength(9);
      expect(cert.cacMenhDeKy).toEqual([]);
      const day = lich.tinhCanChiNgay(date);
      const month = b.q10.ngay.chiThangTaiGiuaNgay;
      const changing = b.q10.ngay.tietKhiDoiChiThangTrongNgay.length > 0;
      const expectedComplete = !changing && !FOUR_TRIGRAM_MONTHS.includes(month);
      expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(expectedComplete);
      const original = factors.tinh({
        chiThang: month,
        canNgay: day.can,
        chiNgay: day.chi,
        dangThoVuong: b.thoVuong.dangThoVuong,
      });
      const grace = GRACE.has(day.can + '-' + day.chi);
      const open = tinhThapNhiTruc(month, day.chi) === ThapNhiTruc.KHAI;
      expect(cert.cacMenhDeNen.map((x) => x.ketQuaDieuKien)).toEqual(
        YI_STATUSES(grace, open, month, day, original, changing),
      );
      expect(cert.duocKetLuanNgay).toBe(false);
      expect(b.soLanTinhYeuToNgay).toBe(1);
      expect(
        b.q11.theoMuc
          .filter((x) => x.chungNhanTronMenhDeNguon?.daKhoaToanBoMucQ11TrongNgay)
          .map((x) => x.maMucNguon)
          .includes('Q11:SECTION_07'),
      ).toBe(expectedComplete);

      expect(cert.cacMenhDeNen[4]?.ketQuaDieuKien).toBe(
        grace ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN',
      );
      if (grace) graceHits++;
    }
    expect(graceHits).toBeGreaterThan(0);
  }, 90000);

  it('12 changing-month Jie × 3 zones: Q5 fixed Tianen remains known, officer Kai UNKNOWN', () => {
    for (const z of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland']) {
      for (const term of jie) {
        const date = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, term), z);
        const b = bundle(date, z);
        const cert = b.q11.theoMuc[6]!.chungNhanTronMenhDeNguon!;
        expect(b.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(term);
        const day = lich.tinhCanChiNgay(date);
        expect(cert.cacMenhDeNen[4]?.ketQuaDieuKien).toBe(
          GRACE.has(day.can + '-' + day.chi) ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN',
        );
        expect(cert.cacMenhDeNen[8]?.ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
        expect(cert.cacMenhDeKy).toEqual([]);
        expect(cert.trangThai).toBe('CHUA_DU_NGU_CANH_CA_NGAY_GIAO_TIET');
        expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(false);
      }
    }
  }, 20000);

  it('29 days are traced both ways with exactly one factor pass/day, never selected', () => {
    const dates = Array.from({ length: 29 }, (_, i) => congNgayDanSu('2026-11-01', i));
    const spy = vi.fn((ctx: Parameters<TinhYeuToNgayService['tinh']>[0]) => factors.tinh(ctx));
    const query = traChungCuHaiChieuQ11(
      dates,
      zone,
      { lich, yeuTo: { tinh: spy }, quyTac: rules },
      'Q11:SECTION_07',
    );
    expect(spy).toHaveBeenCalledTimes(dates.length);
    for (const [i, day] of query.theoNgay.entries()) {
      const selected = query.theoViec!.chiTietChungCuTheoNgay[i]!.mucNguon;
      expect(selected.chungNhanTronMenhDeNguon?.maMucNguon).toBe('Q11:SECTION_07');
      const cert = selected.chungNhanTronMenhDeNguon!;
      const m = query.theoNgay[i]!.ngayDanSu;
      const d = bundle(m);
      const month = d.q10.ngay.chiThangTaiGiuaNgay;
      const complete =
        d.q10.ngay.tietKhiDoiChiThangTrongNgay.length === 0 && !FOUR_TRIGRAM_MONTHS.includes(month);
      expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(complete);
      expect(day.mucDaKhoaTronNguonQ11.map((x) => x.maMucNguon).includes('Q11:SECTION_07')).toBe(
        complete,
      );
      expect(query.theoViec!.ngayChuaDuChungCuKetLuan).toContain(day.ngayDanSu);
    }
  }, 20000);

  it('forged nine Yi, invented Ji, or complete flag blocked by independent Q10/Q11 gate', () => {
    const b = bundle('2026-11-29');
    const pair = lich.tinhCanChiNgay('2026-11-29');
    const original = factors.tinh({
      chiThang: b.q10.ngay.chiThangTaiGiuaNgay,
      canNgay: pair.can,
      chiNgay: pair.chi,
      dangThoVuong: b.thoVuong.dangThoVuong,
    });
    for (const mutate of [
      (x: ReturnType<typeof bundle>) => {
        x.q11.theoMuc[6]!.chungNhanTronMenhDeNguon!.chuHanNen = '宜陰徳';
      },
      (x: ReturnType<typeof bundle>) => {
        x.q11.theoMuc[6]!.chungNhanTronMenhDeNguon!.cacMenhDeNen[0]!.ketQuaDieuKien =
          'CHUA_DU_CHUNG_CU';
      },
      (x: ReturnType<typeof bundle>) => {
        Object.assign(x.q11.theoMuc[6]!.chungNhanTronMenhDeNguon!, {
          cacMenhDeKy: [
            {
              chuHan: '閉日',
              loai: 'TRUC',
              truc: ThapNhiTruc.BE,
              ketQuaDieuKien: 'KHOP_DIEU_KIEN',
            },
          ],
        });
      },
      (x: ReturnType<typeof bundle>) => {
        x.q11.theoMuc[6]!.chungNhanTronMenhDeNguon!.daKhoaToanBoMucQ11TrongNgay = false;
      },
    ]) {
      const fake = structuredClone(b);
      mutate(fake);
      expect(() => kiemTraTinhNhatQuanNguonQ10Q11(fake, pair, original, lich)).toThrow(
        'Q11 có chứng nhận toàn mệnh đề giả',
      );
    }
  });
});
