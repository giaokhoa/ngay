import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it, vi } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import {
  taoThoiDiemGiuaNgayTaiMuiGio,
  tinhNgayDanSuTaiMuiGio,
} from '../calendar/civil-date-timezone';
import { DiaChi } from '../calendar/domain/earthly-branch';
import { ThienCan, THIEN_CAN_THEO_THU_TU } from '../calendar/domain/heavenly-stem';
import { TietKhi } from '../calendar/domain/solar-term';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { laThuongSoc } from '../factors/q6-lunar-context-definitions';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { kiemTraTinhNhatQuanNguonQ10Q11 } from './q10-q11-source-consistency';
import {
  lapChungCuThuongSocQ6Q9TheoNgay,
  layBangThuongSocQ9GhimNguon,
} from './q11-q6-q9-shangshuo-original-source';

const solar = new TinhTietKhiService();
const calendar = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const zone = 'Asia/Ho_Chi_Minh';
const day = (date: string, z = zone) =>
  lapBoChungCuNguonQ10Q11TheoNgay(date, z, calendar, factors, rules);
const UNKNOWN = 'CHUA_DU_CHUNG_CU';
const FALSE = 'KHONG_KHOP_DIEU_KIEN';
const TRUE = 'KHOP_DIEU_KIEN';

// Literal Q9 Hán 009-33a..33b transcribed INDEPENDENTLY from source,
// never imported from production factor's q6-lunar-context-definitions.
const ten = [
  [ThienCan.GIAP, ThienCan.QUY, DiaChi.HOI],
  [ThienCan.AT, ThienCan.KY, DiaChi.TI],
  [ThienCan.BINH, ThienCan.AT, DiaChi.HOI],
  [ThienCan.DINH, ThienCan.TAN, DiaChi.TI],
  [ThienCan.MAU, ThienCan.DINH, DiaChi.HOI],
  [ThienCan.KY, ThienCan.QUY, DiaChi.TI],
  [ThienCan.CANH, ThienCan.KY, DiaChi.HOI],
  [ThienCan.TAN, ThienCan.AT, DiaChi.TI],
  [ThienCan.NHAM, ThienCan.TAN, DiaChi.HOI],
  [ThienCan.QUY, ThienCan.DINH, DiaChi.TI],
] as const;

const invariantExpected = (date: string) => {
  const day = calendar.tinhCanChiNgay(date);
  return ten.some(([, can, chi]) => can === day.can && chi === day.chi) ? UNKNOWN : FALSE;
};

describe('Q6/Q9 上朔 independent SOURCE operand for Q11 §2 note, never a final Ji', () => {
  it('pins exact unmodified Q9/Q6/Q10/Q11 Hán bytes, table/meaning/§2 等日 source gap and two Vietnamese scan pages', () => {
    for (const [file, sha] of [
      ['009', '22a7783d06d7b63a3927b60f62f76342f80115e8e919d0e624cfdd137e975a8a'],
      ['006', 'f7920ffe391d73acc3fd259e7d3454f58f4a906678e68d3497b24466f53a734a'],
      ['010', '48327766b9f9b1acaaac986e7f86a653d06a15e532d835dce9316ef40d8acdd5'],
      ['011', 'b81db33eba341b0de0e2cc36b704db8e6d89200fb8182b6cb85e69df619df1be'],
    ] as const) {
      const raw = readFileSync(
        resolve(process.cwd(), 'src/sources/source-archive/KR3g0051_' + file + '.txt'),
      );
      expect(createHash('sha256').update(raw).digest('hex')).toBe(sha);
      const han = raw.toString('utf8');
      if (file === '009') {
        expect(han).toContain('<pb:KR3g0051_WYG_009-33a>');
        expect(han).toContain('上朔　　　　　　甲年癸亥　乙年己巳　丙年乙亥');
        expect(han).toContain('丁年辛巳　戊年丁亥　己年癸巳');
        expect(han).toContain('庚年己亥　辛年乙巳　壬年辛亥');
        expect(han).toContain('癸年丁巳');
      } else if (file === '006') {
        expect(han).toContain('<pb:KR3g0051_WYG_006-70b>');
        expect(han).toContain('堪輿經曰上朔日忌宴㑹嫁娶逺行上官');
        expect(han).toContain('○歴例曰陽¶\n年以年干加寅順數至亥隂年以年干加丑順數至巳');
      } else if (file === '010') {
        expect(han).toContain('上朔　四離　四絶　晦日');
        expect(han).toContain('止不忌祭祀解除沐浴整容剃頭整手足甲補垣塞穴');
      } else {
        expect(han).toContain('(又忌禄空上朔等日/見鋪註條例餘倣此)');
      }
    }
    expect(ten).toHaveLength(10);
  });

  it('literal 10 original year-stem → day-CanChi pairs, and independent production Q6 table agree for ALL 10×60 combinations', () => {
    const table = layBangThuongSocQ9GhimNguon();
    expect(Object.keys(table)).toHaveLength(10);
    expect(Object.isFrozen(table)).toBe(true);
    expect(Object.isFrozen(table[ThienCan.GIAP])).toBe(true);
    expect(() => Object.assign(table[ThienCan.GIAP], { can: ThienCan.GIAP })).toThrow();
    let matches = 0;
    for (const [yearCan, exactCan, exactChi] of ten) {
      expect(table[yearCan]).toEqual({ can: exactCan, chi: exactChi });
      for (let i = 0; i < 60; i++) {
        const can = THIEN_CAN_THEO_THU_TU[i % 10]!;
        const chi = [
          DiaChi.TY,
          DiaChi.SUU,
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
        ][i % 12]!;
        const expected = exactCan === can && exactChi === chi;
        expect(
          laThuongSoc({
            canChiNam: { can: yearCan, chi: DiaChi.TY },
            canNgay: can,
            chiNgay: chi,
            chiThang: DiaChi.DAN,
            dangThoVuong: false,
          }),
        ).toBe(expected);
        if (expected) matches++;
      }
    }
    expect(matches).toBe(10);
  });

  it('2024–2033 covers all TEN annual stems; shared Lập Xuân year+Q9 pairs agree with calendar, never original §2 note', () => {
    const yearStems = new Set<string>();
    for (let year = 2024; year <= 2033; year++) {
      const date = year + '-06-20';
      const witness = lapChungCuThuongSocQ6Q9TheoNgay(
        date,
        zone,
        calendar.tinhCanChiNgay(date),
        calendar,
      );
      const annual = calendar.tinhCanChiNamTaiThoiDiem(taoThoiDiemGiuaNgayTaiMuiGio(date, zone));
      expect(witness.canNamTheoLapXuan).toBe(annual.can);
      expect(witness.canChiThuongSocTuBangQ9).toEqual(layBangThuongSocQ9GhimNguon()[annual.can]);
      expect(witness.ketQuaDieuKien).not.toBe(UNKNOWN);
      expect(witness.phuChuGocQ11Muc02).toBe(UNKNOWN);
      expect(witness.duocPhepPhoChu).toBe(false);
      expect(witness.duocKetLuanNgay).toBe(false);
      yearStems.add(annual.can);
    }
    expect(yearStems.size).toBe(10);
  });

  it('2026 full 365 days + leap 2028 full 366: original Q9 matches iff actual annual stem and exact DAY CanChi match', () => {
    let found = 0,
      unknown = 0,
      absent = 0;
    for (const [start, count] of [
      ['2026-01-01', 365],
      ['2028-01-01', 366],
    ] as const) {
      for (let i = 0; i < count; i++) {
        const date = congNgayDanSu(start, i);
        const b = day(date);
        const proof = b.thuongSocQ6Q9;
        const pc12 = b.quanHeCauPhucCauTuPC12;
        const noon = taoThoiDiemGiuaNgayTaiMuiGio(date, zone);
        const annual = calendar.tinhCanChiNamTaiThoiDiem(noon);
        const actualDay = calendar.tinhCanChiNgay(date);
        const sourceYearNotPinnedByQ6Q9 = Number(date.slice(5, 7)) <= 2;
        const sourcePair = ten.find(([can]) => can === annual.can)!;
        const expected = sourceYearNotPinnedByQ6Q9
          ? invariantExpected(date)
          : actualDay.can === sourcePair[1] && actualDay.chi === sourcePair[2]
            ? TRUE
            : FALSE;
        expect(proof.ketQuaDieuKien).toBe(expected);
        expect(proof.canNamTheoLapXuan).toBe(sourceYearNotPinnedByQ6Q9 ? null : annual.can);
        expect(pc12.thuongSocNguon).toBe(proof);
        expect(pc12.duocPhepPhoChu).toBe(false);
        expect(pc12.duocKetLuanNgay).toBe(false);
        expect(b.q11.theoMuc[1]!.chungNhanTronMenhDeNguon!.cacMenhDeKy.at(-1)!.ketQuaDieuKien).toBe(
          UNKNOWN,
        );
        expect(b.q11.theoMuc[1]!.chungNhanTronMenhDeNguon!.duocKetLuanNgay).toBe(false);
        expect(b.soLanTinhYeuToNgay).toBe(1);
        if (expected === TRUE) found++;
        else if (expected === FALSE) absent++;
        else unknown++;
      }
    }
    expect(found).toBeGreaterThan(8);
    expect(absent).toBeGreaterThan(590);
    expect(unknown).toBeGreaterThan(0);
    expect(unknown).toBeLessThan(30);
  }, 90000);

  it('12 Lập Xuân ×3 IANA dates: only year-invariant negative allowed ±1; March/December stable', () => {
    for (const year of [2000, 2001, 2002, 2010, 2016, 2024, 2025, 2026, 2027, 2028, 2029, 2030])
      for (const timezone of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland']) {
        const t = calendar.tinhThoiDiemTietKhi(year, TietKhi.LAP_XUAN);
        const boundary = tinhNgayDanSuTaiMuiGio(t, timezone);
        for (let delta = -1; delta <= 1; delta++) {
          const date = congNgayDanSu(boundary, delta);
          const proof = lapChungCuThuongSocQ6Q9TheoNgay(
            date,
            timezone,
            calendar.tinhCanChiNgay(date),
            calendar,
          );
          expect(proof.canNamTheoLapXuan).toBeNull();
          expect(proof.ketQuaDieuKien).toBe(invariantExpected(date));
          expect(proof.phuDinhBatBienCanNam).toBe(invariantExpected(date));
          expect(proof.phamViCanNam).toBe(
            'CHI_KHOA_CAN_NAM_THANG_3_12_CHI_PHU_DINH_NGOAI_10_CAN_CHI_Q9',
          );
          expect(proof.phuChuGocQ11Muc02).toBe(UNKNOWN);
          expect(proof.duocPhepPhoChu).toBe(false);
        }
        for (const date of [year + '-03-01', year + '-12-30']) {
          const proof = lapChungCuThuongSocQ6Q9TheoNgay(
            date,
            timezone,
            calendar.tinhCanChiNgay(date),
            calendar,
          );
          expect(proof.canNamTheoLapXuan).toBe(
            calendar.tinhCanChiNamTaiThoiDiem(taoThoiDiemGiuaNgayTaiMuiGio(date, timezone)).can,
          );
          expect(proof.ketQuaDieuKien).not.toBe(UNKNOWN);
          expect(proof.duocPhepPhoChu).toBe(false);
        }
      }
  });

  it('29 source date bundles and bidirectional §2 original Q11 never upgrade note from one 上朔 operand, exactly one factor pass', () => {
    const spy = vi.fn((...args: Parameters<TinhYeuToNgayService['tinh']>) => factors.tinh(...args));
    for (let i = 0; i < 29; i++) {
      const date = congNgayDanSu('2028-02-01', i);
      const b = lapBoChungCuNguonQ10Q11TheoNgay(date, zone, calendar, { tinh: spy }, rules);
      expect(b.quanHeCauPhucCauTuPC12.thuongSocNguon).toBe(b.thuongSocQ6Q9);
      expect(b.thuongSocQ6Q9.ketQuaDieuKien).toBe(invariantExpected(date));
      const q11Note = b.q11.theoMuc[1]!.chungNhanTronMenhDeNguon!.cacMenhDeKy.at(-1)!;
      expect(q11Note.loai).toBe('CHUA_KHOA');
      if (q11Note.loai !== 'CHUA_KHOA') throw new Error('Q11 §2 note not source UNKNOWN');
      expect(q11Note.maDieuKienNguon).toBe('Q11:SECTION_02:PHU_CHU_Q10_CHUA_KHOA');
      expect(b.q11.theoMuc[1]!.chungNhanTronMenhDeNguon!.cacMenhDeKy.at(-1)!.ketQuaDieuKien).toBe(
        UNKNOWN,
      );
      expect(
        b.nguonSauKhoanConLaiQ10.pc01.trangThaiNguonTheoNgay.daKhoaCanCatHungVaNgoaiLeQ10,
      ).toBe(false);
      expect(b.soLanTinhYeuToNgay).toBe(1);
    }
    expect(spy).toHaveBeenCalledTimes(29);
  }, 90000);

  it('anti-tamper: BOTH direct Q9 witness and its PC12 mirror reject false→TRUE, year, day, source refs and fake Q10 release', () => {
    const date = '2026-11-29';
    const good = day(date);
    const pair = calendar.tinhCanChiNgay(date);
    const sourceFactors = factors.tinh({
      chiThang: good.q10.ngay.chiThangTaiGiuaNgay,
      canNgay: pair.can,
      chiNgay: pair.chi,
      dangThoVuong: false,
    });
    expect(() => kiemTraTinhNhatQuanNguonQ10Q11(good, pair, sourceFactors, calendar)).not.toThrow();
    const attacks: Array<(x: ReturnType<typeof day>) => void> = [
      (x) => {
        Object.assign(x.thuongSocQ6Q9, { ketQuaDieuKien: TRUE });
      },
      (x) => {
        Object.assign(x.thuongSocQ6Q9, { ketQuaDieuKien: UNKNOWN });
      },
      (x) => {
        Object.assign(x.thuongSocQ6Q9, { canNamTheoLapXuan: ThienCan.GIAP });
      },
      (x) => {
        Object.assign(x.thuongSocQ6Q9, {
          canChiThuongSocTuBangQ9: { can: ThienCan.GIAP, chi: DiaChi.TY },
        });
      },
      (x) => {
        Object.assign(x.thuongSocQ6Q9, { phamViCanNam: 'TOAN_NAM_DA_KHOA' });
      },
      (x) => {
        Object.assign(x.thuongSocQ6Q9, { chuHan: '血忌' });
      },
      (x) => {
        Object.assign(x.thuongSocQ6Q9, { nguonHanQ9: 'WYG_009-32a' });
      },
      (x) => {
        Object.assign(x.thuongSocQ6Q9, { muiGio: 'America/New_York' });
      },
      (x) => {
        Object.assign(x.thuongSocQ6Q9, { duocPhepPhoChu: true });
      },
      (x) => {
        Object.assign(x.thuongSocQ6Q9, { phuChuGocQ11Muc02: TRUE });
      },
      (x) => {
        Object.assign(x.quanHeCauPhucCauTuPC12, { duocKetLuanNgay: true });
      },
      (x) => {
        Object.assign(x.quanHeCauPhucCauTuPC12, {
          thuongSocNguon: { ...x.thuongSocQ6Q9, ketQuaDieuKien: TRUE },
        });
      },
    ];
    for (const poison of attacks) {
      const fake = structuredClone(good);
      poison(fake);
      expect(() => kiemTraTinhNhatQuanNguonQ10Q11(fake, pair, sourceFactors, calendar)).toThrow();
    }
  }, 90000);

  it('January/February all 3 IANA zones: 10/60 eligible Q9 pairs UNKNOWN, every other day source-negative', () => {
    for (const year of [2026, 2028]) {
      for (const timezone of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland']) {
        const days = year === 2028 ? 60 : 59;
        for (let i = 0; i < days; i++) {
          const date = congNgayDanSu(year + '-01-01', i);
          const proof = lapChungCuThuongSocQ6Q9TheoNgay(
            date,
            timezone,
            calendar.tinhCanChiNgay(date),
            calendar,
          );
          expect(proof.ketQuaDieuKien).toBe(invariantExpected(date));
          expect(proof.phuDinhBatBienCanNam).toBe(invariantExpected(date));
          expect(proof.canNamTheoLapXuan).toBeNull();
          expect(proof.canChiThuongSocTuBangQ9).toBeNull();
          expect(proof.duocPhepPhoChu).toBe(false);
        }
      }
    }
  }, 30000);

  it('out-of-range dates remain UNKNOWN with no implied Q11 note closure', () => {
    for (const date of ['1800-07-01', '2200-01-01']) {
      const source = lapChungCuThuongSocQ6Q9TheoNgay(
        date,
        zone,
        calendar.tinhCanChiNgay(date),
        calendar,
      );
      expect(source).toMatchObject({
        canNamTheoLapXuan: null,
        canChiThuongSocTuBangQ9: null,
        ketQuaDieuKien: UNKNOWN,
        phuChuGocQ11Muc02: UNKNOWN,
        duocPhepPhoChu: false,
        duocKetLuanNgay: false,
      });
    }
  });
});
