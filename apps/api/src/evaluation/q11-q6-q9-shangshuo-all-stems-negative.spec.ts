import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it, vi } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { DiaChi, DIA_CHI_THEO_THU_TU } from '../calendar/domain/earthly-branch';
import { ThienCan, THIEN_CAN_THEO_THU_TU } from '../calendar/domain/heavenly-stem';
import { tinhCanChiNgay } from '../calendar/sexagenary-day';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { kiemTraTinhNhatQuanNguonQ10Q11 } from './q10-q11-source-consistency';
import {
  lapChungCuThuongSocQ6Q9TheoNgay,
  phuDinhThuongSocNgoaiMuoiCanChiQ9,
  layBangThuongSocQ9GhimNguon,
} from './q11-q6-q9-shangshuo-original-source';

const calendar = new TinhLichService(
  new TinhTietKhiService(),
  new TinhThoVuongService(new TinhTietKhiService()),
);
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const zones = ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland'] as const;
const UNKNOWN = 'CHUA_DU_CHUNG_CU';
const FALSE = 'KHONG_KHOP_DIEU_KIEN';

// Independently hand-transcribed original Hán Q9 WYG_009-33a..33b.
// These TEN day-CanChi, not a conventional two-year hypothesis, exhaust
// ALL possible original named 上朔 days regardless of which 年干 applies.
const q9Ten = [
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
] as const;
const independent = (can: ThienCan, chi: DiaChi) =>
  q9Ten.some(([c, b]) => c === can && b === chi) ? UNKNOWN : FALSE;

describe('Q6/Q9 上朔: necessary-negative over ALL ten original annual stems; never year rollover or day verdict', () => {
  it('pins Q6+Q9 original Hán SHA/folios and full ten-item source list; separate Vietnamese original pp556–557', () => {
    for (const [no, sha] of [
      ['006', 'f7920ffe391d73acc3fd259e7d3454f58f4a906678e68d3497b24466f53a734a'],
      ['009', '22a7783d06d7b63a3927b60f62f76342f80115e8e919d0e624cfdd137e975a8a'],
    ] as const) {
      const raw = readFileSync(
        resolve(process.cwd(), 'src/sources/source-archive/KR3g0051_' + no + '.txt'),
      );
      expect(createHash('sha256').update(raw).digest('hex')).toBe(sha);
      const han = raw.toString('utf8');
      if (no === '006') {
        expect(han).toContain('<pb:KR3g0051_WYG_006-70b>');
        expect(han).toContain('年以年干加寅順數至亥隂年以年干加丑順數至巳');
      } else {
        expect(han).toContain('<pb:KR3g0051_WYG_009-33a>');
        for (const word of [
          '甲年癸亥',
          '乙年己巳',
          '丙年乙亥',
          '丁年辛巳',
          '戊年丁亥',
          '己年癸巳',
          '庚年己亥',
          '辛年乙巳',
          '壬年辛亥',
          '癸年丁巳',
        ])
          expect(han).toContain(word);
      }
    }
    expect(new Set(q9Ten.map(([can, chi]) => can + chi)).size).toBe(10);
    const table = layBangThuongSocQ9GhimNguon();
    for (let i = 0; i < 10; i++) {
      expect(table[THIEN_CAN_THEO_THU_TU[i]!]).toEqual({ can: q9Ten[i]![0], chi: q9Ten[i]![1] });
    }
  });

  it('60 sexagenary day combinations ×10 possible year stems: 50 impossible independent of annual epoch, 10 remain UNKNOWN', () => {
    let possible = 0,
      impossible = 0;
    for (let day = 0; day < 60; day++) {
      const can = THIEN_CAN_THEO_THU_TU[day % 10]!;
      const chi = DIA_CHI_THEO_THU_TU[day % 12]!;
      const expected = independent(can, chi);
      const actual = phuDinhThuongSocNgoaiMuoiCanChiQ9({ can, chi });
      expect(actual).toBe(expected);
      if (expected === UNKNOWN) possible++;
      else impossible++;
      for (let yearStem = 0; yearStem < 10; yearStem++) {
        const sourceDay = q9Ten[yearStem]!;
        if (expected === FALSE) expect(sourceDay).not.toEqual([can, chi]);
      }
    }
    expect([impossible, possible]).toEqual([50, 10]);
  });

  it('201 years × 3 IANA zones × Jan/Feb actual days: invariant negatives, never a false positive or selected day', () => {
    let negatives = 0,
      unresolved = 0;
    for (let year = 1900; year <= 2100; year++) {
      for (const zone of zones) {
        for (let i = 0; i < 60; i++) {
          const date = congNgayDanSu(String(year) + '-01-01', i);
          if (Number(date.slice(5, 7)) > 2) break;
          const day = tinhCanChiNgay(date);
          const expected = independent(day.can, day.chi);
          const witness = lapChungCuThuongSocQ6Q9TheoNgay(date, zone, day, calendar);
          expect(witness.ketQuaDieuKien).toBe(expected);
          expect(witness.phuDinhBatBienCanNam).toBe(expected);
          expect(witness.canNamTheoLapXuan).toBeNull();
          expect(witness.canChiThuongSocTuBangQ9).toBeNull();
          expect(witness.phuChuGocQ11Muc02).toBe(UNKNOWN);
          expect(witness.duocKetLuanNgay).toBe(false);
          expect(witness.duocPhepPhoChu).toBe(false);
          if (expected === FALSE) negatives++;
          else unresolved++;
        }
      }
    }
    expect(negatives).toBeGreaterThan(29_000);
    expect(unresolved).toBeGreaterThan(5_000);
  }, 90000);

  it('29 real leap-February source bundles use ONE factor pass and keep original Q11 §2 等日 unknown', () => {
    const spy = vi.fn((context: Parameters<TinhYeuToNgayService['tinh']>[0]) =>
      factors.tinh(context),
    );
    for (let i = 0; i < 29; i++) {
      const date = congNgayDanSu('2028-02-01', i);
      const b = lapBoChungCuNguonQ10Q11TheoNgay(date, zones[0], calendar, { tinh: spy }, rules);
      const cc = tinhCanChiNgay(date);
      expect(b.thuongSocQ6Q9.ketQuaDieuKien).toBe(independent(cc.can, cc.chi));
      expect(b.quanHeCauPhucCauTuPC12.thuongSocNguon).toBe(b.thuongSocQ6Q9);
      expect(b.q11.theoMuc[1]!.chungNhanTronMenhDeNguon!.cacMenhDeKy.at(-1)!.ketQuaDieuKien).toBe(
        UNKNOWN,
      );
      expect(b.nguonSauKhoanConLaiQ10.duocKetLuanNgay).toBe(false);
      expect(b.soLanTinhYeuToNgay).toBe(1);
    }
    expect(spy).toHaveBeenCalledTimes(29);
  }, 90000);

  it('source integrity rejects forged invariant/UNKNOWN/TRUE in January without running another evaluator', () => {
    const date = Array.from({ length: 59 }, (_, i) => congNgayDanSu('2026-01-01', i)).find((d) => {
      const cc = tinhCanChiNgay(d);
      return independent(cc.can, cc.chi) === FALSE;
    })!;
    const good = lapBoChungCuNguonQ10Q11TheoNgay(date, zones[0], calendar, factors, rules);
    const cc = tinhCanChiNgay(date);
    const srcFactors = factors.tinh({
      chiThang: good.q10.ngay.chiThangTaiGiuaNgay,
      canNgay: cc.can,
      chiNgay: cc.chi,
      dangThoVuong: false,
    });
    expect(() => kiemTraTinhNhatQuanNguonQ10Q11(good, cc, srcFactors, calendar)).not.toThrow();
    const attacks = [
      { phuDinhBatBienCanNam: UNKNOWN },
      { ketQuaDieuKien: UNKNOWN },
      { ketQuaDieuKien: 'KHOP_DIEU_KIEN' },
      { canNamTheoLapXuan: ThienCan.GIAP },
      { canChiThuongSocTuBangQ9: { can: ThienCan.QUY, chi: DiaChi.HOI } },
      { duocKetLuanNgay: true },
    ];
    for (const attack of attacks) {
      const modified = structuredClone(good);
      Object.assign(modified.thuongSocQ6Q9, attack);
      expect(() => kiemTraTinhNhatQuanNguonQ10Q11(modified, cc, srcFactors, calendar)).toThrow();
    }
    const fake = structuredClone(good);
    Object.assign(fake.quanHeCauPhucCauTuPC12, {
      thuongSocNguon: { ...good.thuongSocQ6Q9, ketQuaDieuKien: UNKNOWN },
    });
    expect(() => kiemTraTinhNhatQuanNguonQ10Q11(fake, cc, srcFactors, calendar)).toThrow();
  }, 90000);
});
