import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it, vi } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { DiaChi } from '../calendar/domain/earthly-branch';
import { ThienCan } from '../calendar/domain/heavenly-stem';
import { TietKhi } from '../calendar/domain/solar-term';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { tinhCanChiNgay } from '../calendar/sexagenary-day';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { doiChieuHaiCanNamGiaDinhThuongSocQ6Q9 } from './q11-q6-q9-shangshuo-epoch-counterfactual';
import { kiemTraTinhNhatQuanNguonQ10Q11 } from './q10-q11-source-consistency';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';

const solar = new TinhTietKhiService();
const calendar = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const zones = ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland'] as const;
const UNKNOWN = 'CHUA_DU_CHUNG_CU';
const day = (date: string, tz: string = zones[0]) =>
  lapBoChungCuNguonQ10Q11TheoNgay(date, tz, calendar, factors, rules);

// Hand transcribed ORIGINAL Q9 立成 (not imported from production lookup).
// Index 0=甲年 through 9=癸年; Gregorian anchor 1984 is 甲子 in
// project's shared calendar. The two years here are HYPOTHESES ONLY.
const exactQ9: readonly (readonly [ThienCan, DiaChi])[] = [
  [ThienCan.QUY, DiaChi.HOI],
  [ThienCan.KY, DiaChi.TI],
  [ThienCan.AT, DiaChi.HOI],
  [ThienCan.TAN, DiaChi.TI],
  [ThienCan.DINH, DiaChi.HOI],
  [ThienCan.QUY, DiaChi.TI],
  [ThienCan.KY, DiaChi.HOI],
  [ThienCan.AT, DiaChi.TI],
  [ThienCan.TAN, DiaChi.HOI],
  [ThienCan.DINH, DiaChi.TI],
];
const stems: readonly ThienCan[] = [
  ThienCan.GIAP,
  ThienCan.AT,
  ThienCan.BINH,
  ThienCan.DINH,
  ThienCan.MAU,
  ThienCan.KY,
  ThienCan.CANH,
  ThienCan.TAN,
  ThienCan.NHAM,
  ThienCan.QUY,
];

const invariantExpected = (date: string) => {
  const today = tinhCanChiNgay(date);
  return exactQ9.some(([can, chi]) => can === today.can && chi === today.chi)
    ? UNKNOWN
    : 'KHONG_KHOP_DIEU_KIEN';
};

function independentHypothesis(year: number, date: string) {
  const index = (((year - 1984) % 10) + 10) % 10;
  const expectedDay = exactQ9[index]!;
  const sourceDay = tinhCanChiNgay(date);
  return {
    namDuongLichGiaDinh: year,
    canNamGiaDinh: stems[index],
    canChiThuongSocBangGoc: { can: expectedDay[0], chi: expectedDay[1] },
    trungCanChiNgayNeuGiaDinh: expectedDay[0] === sourceDay.can && expectedDay[1] === sourceDay.chi,
  };
}

describe('Q6/Q9 上朔: Jan–Feb two adjacent year-stem counterfactuals, never an original year-boundary oracle', () => {
  it('locks exact Hán Q6/Q9 SHA+folio, original annual stem and ten rows; Vietnamese T1 PDF563–564 is an independent manuscript scan', () => {
    const source = [
      ['006', 'f7920ffe391d73acc3fd259e7d3454f58f4a906678e68d3497b24466f53a734a'],
      ['009', '22a7783d06d7b63a3927b60f62f76342f80115e8e919d0e624cfdd137e975a8a'],
    ] as const;
    for (const [file, hash] of source) {
      const bytes = readFileSync(
        resolve(process.cwd(), 'src/sources/source-archive/KR3g0051_' + file + '.txt'),
      );
      expect(createHash('sha256').update(bytes).digest('hex')).toBe(hash);
      const text = bytes.toString('utf8');
      if (file === '006') {
        expect(text).toContain('<pb:KR3g0051_WYG_006-70b>');
        expect(text).toContain('堪輿經曰上朔日忌宴㑹嫁娶逺行上官');
        expect(text).toContain('年以年干加寅順數至亥隂年以年干加丑順數至巳');
      } else {
        const folio = text.slice(text.indexOf('<pb:KR3g0051_WYG_009-33a>'));
        expect(folio).toContain('上朔　　　　　　甲年癸亥　乙年己巳　丙年乙亥');
        expect(folio).toContain('癸年丁巳');
      }
    }
    expect(exactQ9).toHaveLength(10);
    const shadow = doiChieuHaiCanNamGiaDinhThuongSocQ6Q9(
      '2026-02-04',
      zones[0],
      tinhCanChiNgay('2026-02-04'),
    )!;
    expect(shadow).toMatchObject({
      chuHan: '上朔',
      nguonHanQ6: 'WYG_006-70b..71a',
      nguonHanQ9: 'WYG_009-33a..33b',
      nguonVietQ6: 'T1_Q6_IN556_557_PDF563_564',
      phamVi: 'CHI_DOI_CHIEU_HAI_CAN_NAM_GIA_DINH_THANG_1_2_KHONG_DINH_NGHIA_MOC_NAM_GOC',
      ketQuaMenhDeNguon: UNKNOWN,
      phuChuQ11Muc02: UNKNOWN,
      duocQuyetDinhCanNamGoc: false,
      duocPhepPhoChu: false,
      duocKetLuanNgay: false,
    });
  });

  it('201 years × 3 IANA × Jan/Feb: both year hypotheses remain UNKNOWN; Q9 source can refute only outside all ten rows', () => {
    let different = 0,
      bothMiss = 0,
      previousHit = 0,
      currentHit = 0;
    for (let year = 1900; year <= 2100; year++) {
      for (const tz of zones) {
        for (let offset = 0; offset < 60; offset++) {
          const date = congNgayDanSu(String(year) + '-01-01', offset);
          if (Number(date.slice(5, 7)) > 2) break;
          const cc = tinhCanChiNgay(date);
          const result = doiChieuHaiCanNamGiaDinhThuongSocQ6Q9(date, tz, cc)!;
          const before = independentHypothesis(year - 1, date);
          const after = independentHypothesis(year, date);
          expect(result.giaDinhCanNamTruoc).toEqual(before);
          expect(result.giaDinhCanNamHienTai).toEqual(after);
          expect(result.haiGiaDinhChoKetQuaKhacNhau).toBe(
            before.trungCanChiNgayNeuGiaDinh !== after.trungCanChiNgayNeuGiaDinh,
          );
          expect(result.canChiNgay).toEqual(cc);
          expect(result.ketQuaMenhDeNguon).toBe(UNKNOWN);
          expect(result.duocQuyetDinhCanNamGoc).toBe(false);
          expect(result.duocPhepPhoChu).toBe(false);
          expect(result.duocKetLuanNgay).toBe(false);
          if (result.haiGiaDinhChoKetQuaKhacNhau) different++;
          if (!before.trungCanChiNgayNeuGiaDinh && !after.trungCanChiNgayNeuGiaDinh) bothMiss++;
          if (before.trungCanChiNgayNeuGiaDinh) previousHit++;
          if (after.trungCanChiNgayNeuGiaDinh) currentHit++;
        }
      }
    }
    expect(different).toBeGreaterThan(600);
    expect(bothMiss).toBeGreaterThan(30_000);
    expect(previousHit).toBeGreaterThan(250);
    expect(currentHit).toBeGreaterThan(250);
  }, 90000);

  it('731 actual 2026+leap 2028 days: 119 Jan/Feb epoch unknown, Q9 invariant-negative only; Q11 §2 stays blocked', () => {
    let seenShadow = 0,
      notInWindow = 0;
    for (const [start, count] of [
      ['2026-01-01', 365],
      ['2028-01-01', 366],
    ] as const) {
      for (let i = 0; i < count; i++) {
        const date = congNgayDanSu(start, i);
        const bundle = day(date);
        const expected = doiChieuHaiCanNamGiaDinhThuongSocQ6Q9(
          date,
          zones[0],
          tinhCanChiNgay(date),
        );
        expect(bundle.giaDinhRanhCanNamThuongSocQ6Q9).toEqual(expected);
        expect(bundle.quanHeCauPhucCauTuPC12.thuongSocNguon).toBe(bundle.thuongSocQ6Q9);
        if (expected) {
          seenShadow++;
          expect(bundle.thuongSocQ6Q9.ketQuaDieuKien).toBe(invariantExpected(date));
        } else {
          notInWindow++;
        }
        expect(
          bundle.q11.theoMuc[1]!.chungNhanTronMenhDeNguon!.cacMenhDeKy.at(-1)!.ketQuaDieuKien,
        ).toBe(UNKNOWN);
        expect(bundle.soLanTinhYeuToNgay).toBe(1);
        expect(bundle.nguonSauKhoanConLaiQ10.duocKetLuanNgay).toBe(false);
      }
    }
    expect(seenShadow).toBe(119);
    expect(notInWindow).toBe(612);
  }, 90000);

  it('12 Lập Xuân ×3 IANA ×3 adjacent dates: only Q9 invariant-negative, both year hypotheses remain separate', () => {
    for (const year of [2000, 2001, 2002, 2010, 2016, 2024, 2025, 2026, 2027, 2028, 2029, 2030]) {
      for (const tz of zones) {
        const near = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(year, TietKhi.LAP_XUAN), tz);
        for (const delta of [-1, 0, 1]) {
          const date = congNgayDanSu(near, delta);
          const b = day(date, tz);
          expect(b.giaDinhRanhCanNamThuongSocQ6Q9).not.toBeNull();
          expect(b.thuongSocQ6Q9.ketQuaDieuKien).toBe(invariantExpected(date));
          expect(
            b.q11.theoMuc[1]!.chungNhanTronMenhDeNguon!.cacMenhDeKy.at(-1)!.ketQuaDieuKien,
          ).toBe(UNKNOWN);
          expect(b.soLanTinhYeuToNgay).toBe(1);
        }
      }
    }
  }, 90000);

  it('29-day Q11 source kernel reads original status with exactly one factor pass per day, no second epoch evaluator', () => {
    const spy = vi.fn((ctx: Parameters<TinhYeuToNgayService['tinh']>[0]) => factors.tinh(ctx));
    for (let i = 0; i < 29; i++) {
      const date = congNgayDanSu('2028-02-01', i);
      const b = lapBoChungCuNguonQ10Q11TheoNgay(date, zones[0], calendar, { tinh: spy }, rules);
      const source = b.giaDinhRanhCanNamThuongSocQ6Q9!;
      expect(source.ngayDanSu).toBe(date);
      expect(source.phuChuQ11Muc02).toBe(UNKNOWN);
      expect(source.duocKetLuanNgay).toBe(false);
      expect(b.thuongSocQ6Q9.ketQuaDieuKien).toBe(invariantExpected(date));
      expect(b.q11.theoMuc[1]!.chungNhanTronMenhDeNguon!.cacMenhDeKy.at(-1)!.ketQuaDieuKien).toBe(
        UNKNOWN,
      );
      expect(b.soLanTinhYeuToNgay).toBe(1);
    }
    expect(spy).toHaveBeenCalledTimes(29);
  }, 90000);

  it('calendar rejects fake day stem, unsupported year and blank zone; independent consistency rejects forged year/permission/source', () => {
    expect(() =>
      doiChieuHaiCanNamGiaDinhThuongSocQ6Q9('2026-02-04', zones[0], {
        can: ThienCan.GIAP,
        chi: DiaChi.TY,
      }),
    ).toThrow('Can Chi ngày');
    expect(() =>
      doiChieuHaiCanNamGiaDinhThuongSocQ6Q9('2026-02-04', '', tinhCanChiNgay('2026-02-04')),
    ).toThrow('múi giờ');
    for (const date of ['1800-02-04', '2200-01-01', '2026-03-01']) {
      expect(
        doiChieuHaiCanNamGiaDinhThuongSocQ6Q9(date, zones[0], tinhCanChiNgay(date)),
      ).toBeNull();
    }
    for (const date of ['2026-01-15', '2026-11-29']) {
      const b = day(date);
      const cc = calendar.tinhCanChiNgay(date);
      const f = factors.tinh({
        chiThang: b.q10.ngay.chiThangTaiGiuaNgay,
        canNgay: cc.can,
        chiNgay: cc.chi,
        dangThoVuong: b.thoVuong.dangThoVuong,
      });
      expect(() => kiemTraTinhNhatQuanNguonQ10Q11(b, cc, f, calendar)).not.toThrow();
      if (!b.giaDinhRanhCanNamThuongSocQ6Q9) {
        const fake = structuredClone(b);
        Object.assign(fake, { giaDinhRanhCanNamThuongSocQ6Q9: { duocKetLuanNgay: false } });
        expect(() => kiemTraTinhNhatQuanNguonQ10Q11(fake, cc, f, calendar)).toThrow(
          'hai giả thuyết',
        );
        continue;
      }
      const attacks: readonly object[] = [
        { ngayDanSu: '2026-01-01' },
        { nguonHanQ9: 'WYG_009-32a' },
        { nguonVietQ6: 'VIET_NAM_MOI_NAM_TU_LAP_XUAN' },
        { ketQuaMenhDeNguon: 'KHOP_DIEU_KIEN' },
        { duocQuyetDinhCanNamGoc: true },
        { duocPhepPhoChu: true },
        { haiGiaDinhChoKetQuaKhacNhau: true },
        {
          giaDinhCanNamTruoc: {
            ...b.giaDinhRanhCanNamThuongSocQ6Q9.giaDinhCanNamTruoc,
            namDuongLichGiaDinh: 2020,
          },
        },
        {
          giaDinhCanNamHienTai: {
            ...b.giaDinhRanhCanNamThuongSocQ6Q9.giaDinhCanNamHienTai,
            trungCanChiNgayNeuGiaDinh: true,
          },
        },
      ];
      for (const poison of attacks) {
        const fake = structuredClone(b);
        Object.assign(fake.giaDinhRanhCanNamThuongSocQ6Q9!, poison);
        expect(() => kiemTraTinhNhatQuanNguonQ10Q11(fake, cc, f, calendar)).toThrow(
          'hai giả thuyết',
        );
      }
    }
  });
});
